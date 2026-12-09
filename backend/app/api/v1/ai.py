import logging

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.ai.ai_service import AIService
from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.conversation import Conversation
from app.models.message import Message
from app.schemas.ai import AIChatRequest, AIChatResponse

router = APIRouter(prefix="/ai", tags=["AI Assistant"])
logger = logging.getLogger(__name__)


@router.post(
    "/chat",
    response_model=AIChatResponse,
    status_code=status.HTTP_200_OK,
)
async def chat(
    payload: AIChatRequest,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    if current_user.role != "customer":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only customer accounts can use the customer AI assistant.",
        )

    try:
        conversation = None

        if payload.conversation_id is not None:
            conversation = (
                db.query(Conversation)
                .filter(
                    Conversation.id == payload.conversation_id,
                    Conversation.customer_id == current_user.id,
                )
                .first()
            )

            if conversation is None:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Conversation not found.",
                )

        else:
            conversation = Conversation(
                customer_id=current_user.id,
                title=payload.message[:200],
                status="active",
            )
            db.add(conversation)
            db.flush()

        # Load recent conversation history before adding the new message.
        previous_messages = (
            db.query(Message)
            .filter(Message.conversation_id == conversation.id)
            .order_by(Message.created_at.desc(), Message.id.desc())
            .limit(10)
            .all()
        )

        previous_messages.reverse()

        history = [
            {
                "role": (
                    "assistant"
                    if message.sender_type == "assistant"
                    else "user"
                ),
                "content": message.content,
            }
            for message in previous_messages
            if message.sender_type in ("customer", "assistant")
        ]

        history.append({
            "role": "user",
            "content": payload.message,
        })

        customer_message = Message(
            conversation_id=conversation.id,
            sender_type="customer",
            content=payload.message,
        )
        db.add(customer_message)

        answer = await AIService().generate_response(history)

        assistant_message = Message(
            conversation_id=conversation.id,
            sender_type="assistant",
            content=answer,
        )
        db.add(assistant_message)

        db.commit()
        db.refresh(assistant_message)

        return AIChatResponse(
            conversation_id=conversation.id,
            response=answer,
            message_id=assistant_message.id,
        )

    except HTTPException:
        db.rollback()
        raise

    except Exception:
        db.rollback()
        logger.exception("Customer AI chat request failed.")

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to process your message. Please try again.",
        )
