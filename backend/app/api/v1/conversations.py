
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.conversation import Conversation
from app.models.message import Message
from app.models.user import User

router = APIRouter(prefix="/conversations", tags=["Conversations"])


def check_conversation_access(
    conversation_id: int,
    current_user: User,
    db: Session,
):
    conversation = (
        db.query(Conversation)
        .filter(Conversation.id == conversation_id)
        .first()
    )

    if not conversation:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Conversation not found",
        )

    role = (current_user.role or "").lower()

    if role == "customer" and conversation.customer_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You cannot access this conversation",
        )

    if role not in ("admin", "agent", "customer"):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to access conversations",
        )

    return conversation


@router.get("")
def get_conversations(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    query = (
        db.query(Conversation, User.full_name)
        .join(User, User.id == Conversation.customer_id)
    )

    if (current_user.role or "").lower() == "customer":
        query = query.filter(
            Conversation.customer_id == current_user.id
        )
    elif (current_user.role or "").lower() not in ("admin", "agent"):
        raise HTTPException(
            status_code=403,
            detail="You do not have permission to view conversations",
        )

    results = query.order_by(
        Conversation.updated_at.desc()
    ).all()

    response = []

    for conversation, customer_name in results:
        last_message = (
            db.query(Message.content)
            .filter(Message.conversation_id == conversation.id)
            .order_by(Message.created_at.desc(), Message.id.desc())
            .first()
        )

        response.append({
            "id": conversation.id,
            "customer_id": conversation.customer_id,
            "customer_name": customer_name,
            "title": conversation.title,
            "status": conversation.status,
            "created_at": conversation.created_at,
            "updated_at": conversation.updated_at,
            "last_message": last_message[0] if last_message else None,
        })

    return response


@router.get("/{conversation_id}")
def get_conversation(
    conversation_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    conversation = check_conversation_access(
        conversation_id,
        current_user,
        db,
    )

    customer = db.query(User).filter(
        User.id == conversation.customer_id
    ).first()

    return {
        "id": conversation.id,
        "customer_id": conversation.customer_id,
        "customer_name": customer.full_name if customer else "Customer",
        "title": conversation.title,
        "status": conversation.status,
        "created_at": conversation.created_at,
        "updated_at": conversation.updated_at,
    }
