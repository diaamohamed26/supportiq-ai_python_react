import re
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.contact_message import ContactMessage
from app.models.user import User


public_router = APIRouter(
    prefix="/contact",
    tags=["Contact"],
)

agent_router = APIRouter(
    prefix="/agent/contact-messages",
    tags=["Agent Contact Messages"],
)


def require_agent(user: User):
    if user.role not in ["admin", "agent"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Staff access only.",
        )
    return user


def serialize_contact_message(item: ContactMessage):
    return {
        "id": item.id,
        "name": item.name,
        "email": item.email,
        "phone": item.phone,
        "subject": item.subject,
        "message": item.message,
        "status": item.status,
        "created_at": item.created_at,
        "updated_at": item.updated_at,
    }


@public_router.post("/messages", status_code=status.HTTP_201_CREATED)
def create_contact_message(
    data: dict,
    db: Session = Depends(get_db),
):
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    phone = str(data.get("phone", "")).strip() or None
    subject = str(data.get("subject", "")).strip()
    message = str(data.get("message", "")).strip()

    if not name or not email or not subject or not message:
        raise HTTPException(
            status_code=400,
            detail="Name, email, subject, and message are required.",
        )

    if len(name) > 150:
        raise HTTPException(status_code=400, detail="Name is too long.")

    if len(email) > 255 or not re.fullmatch(
        r"[^@\s]+@[^@\s]+\.[^@\s]+",
        email,
    ):
        raise HTTPException(status_code=400, detail="Please provide a valid email.")

    if phone and len(phone) > 30:
        raise HTTPException(status_code=400, detail="Phone number is too long.")

    if len(subject) > 200:
        raise HTTPException(status_code=400, detail="Subject is too long.")

    if len(message) > 10000:
        raise HTTPException(status_code=400, detail="Message is too long.")

    contact_message = ContactMessage(
        name=name,
        email=email,
        phone=phone,
        subject=subject,
        message=message,
        status="new",
    )

    db.add(contact_message)
    db.commit()
    db.refresh(contact_message)

    return {
        "message": "Your message has been sent successfully.",
        "contact_message": serialize_contact_message(contact_message),
    }


@agent_router.get("")
def get_contact_messages(
    message_status: str | None = Query(default=None, alias="status"),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_agent(current_user)

    query = db.query(ContactMessage)

    if message_status:
        allowed_statuses = ["new", "in_progress", "resolved"]

        if message_status not in allowed_statuses:
            raise HTTPException(
                status_code=400,
                detail="Invalid contact message status.",
            )

        query = query.filter(ContactMessage.status == message_status)

    messages = query.order_by(
        ContactMessage.created_at.desc()
    ).all()

    return [serialize_contact_message(item) for item in messages]


@agent_router.patch("/{message_id}")
def update_contact_message(
    message_id: int,
    data: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_agent(current_user)

    contact_message = db.query(ContactMessage).filter(
        ContactMessage.id == message_id
    ).first()

    if not contact_message:
        raise HTTPException(
            status_code=404,
            detail="Contact message not found.",
        )

    new_status = data.get("status")

    allowed_statuses = ["new", "in_progress", "resolved"]

    if new_status not in allowed_statuses:
        raise HTTPException(
            status_code=400,
            detail="Status must be new, in_progress, or resolved.",
        )

    contact_message.status = new_status
    contact_message.updated_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(contact_message)

    return {
        "message": "Contact message updated successfully.",
        "contact_message": serialize_contact_message(contact_message),
    }
