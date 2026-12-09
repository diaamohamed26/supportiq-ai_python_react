
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.models.ticket import Ticket
from app.models.conversation import Conversation
from app.models.message import Message


router = APIRouter(prefix="/agent", tags=["Agent"])


def require_agent(user: User):
    if user.role not in ["agent", "admin"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Staff access only.",
        )
    return user


def ticket_access(ticket_id: int, user: User, db: Session):
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()

    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found.")

    if user.role == "agent" and ticket.assigned_agent_id != user.id:
        raise HTTPException(status_code=403, detail="This ticket is not assigned to you.")

    return ticket


def conversation_access(conversation_id: int, user: User, db: Session):
    conversation = (
        db.query(Conversation)
        .filter(Conversation.id == conversation_id)
        .first()
    )

    if not conversation:
        raise HTTPException(status_code=404, detail="Conversation not found.")

    if user.role == "agent" and conversation.assigned_agent_id != user.id:
        raise HTTPException(status_code=403, detail="This conversation is not assigned to you.")

    return conversation


# -------------------------
# Dashboard
# -------------------------

@router.get("/dashboard")
def agent_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    user = require_agent(current_user)

    tickets_query = db.query(Ticket)
    conversations_query = db.query(Conversation)

    if user.role == "agent":
        tickets_query = tickets_query.filter(
            Ticket.assigned_agent_id == user.id
        )
        conversations_query = conversations_query.filter(
            Conversation.assigned_agent_id == user.id
        )

    return {
        "assigned_tickets": tickets_query.count(),
        "open_tickets": tickets_query.filter(
            Ticket.status == "open"
        ).count(),
        "pending_tickets": tickets_query.filter(
            Ticket.status == "pending"
        ).count(),
        "in_progress_tickets": tickets_query.filter(
            Ticket.status == "in_progress"
        ).count(),
        "resolved_tickets": tickets_query.filter(
            Ticket.status == "resolved"
        ).count(),
        "open_conversations": conversations_query.filter(
            Conversation.status == "active"
        ).count(),
    }


# -------------------------
# Tickets
# -------------------------

@router.get("/tickets")
def assigned_tickets(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    user = require_agent(current_user)

    query = db.query(Ticket)

    if user.role == "agent":
        query = query.filter(Ticket.assigned_agent_id == user.id)

    tickets = query.order_by(Ticket.created_at.desc()).all()

    return [
        {
            "id": ticket.id,
            "customer_id": ticket.customer_id,
            "assigned_agent_id": ticket.assigned_agent_id,
            "subject": ticket.subject,
            "description": ticket.description,
            "status": ticket.status,
            "priority": ticket.priority,
            "created_at": ticket.created_at,
            "updated_at": ticket.updated_at,
        }
        for ticket in tickets
    ]


@router.get("/tickets/available")
def available_tickets(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    user = require_agent(current_user)

    query = db.query(Ticket).filter(
        Ticket.assigned_agent_id.is_(None)
    )

    tickets = query.order_by(Ticket.created_at.asc()).all()

    return [
        {
            "id": ticket.id,
            "customer_id": ticket.customer_id,
            "subject": ticket.subject,
            "description": ticket.description,
            "status": ticket.status,
            "priority": ticket.priority,
            "created_at": ticket.created_at,
        }
        for ticket in tickets
    ]


@router.post("/tickets/{ticket_id}/claim")
def claim_ticket(
    ticket_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    user = require_agent(current_user)

    ticket = db.query(Ticket).filter(
        Ticket.id == ticket_id
    ).with_for_update().first()

    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found.")

    if ticket.assigned_agent_id is not None:
        raise HTTPException(
            status_code=409,
            detail="This ticket has already been assigned.",
        )

    ticket.assigned_agent_id = user.id
    ticket.updated_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(ticket)

    return {
        "message": "Ticket claimed successfully.",
        "ticket_id": ticket.id,
        "assigned_agent_id": ticket.assigned_agent_id,
    }


@router.get("/tickets/{ticket_id}")
def get_ticket(
    ticket_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    user = require_agent(current_user)
    ticket = ticket_access(ticket_id, user, db)

    customer = db.query(User).filter(
        User.id == ticket.customer_id
    ).first()

    return {
        "id": ticket.id,
        "customer_id": ticket.customer_id,
        "customer_name": customer.full_name if customer else "Customer",
        "customer_email": customer.email if customer else None,
        "assigned_agent_id": ticket.assigned_agent_id,
        "subject": ticket.subject,
        "description": ticket.description,
        "status": ticket.status,
        "priority": ticket.priority,
        "created_at": ticket.created_at,
        "updated_at": ticket.updated_at,
    }


@router.patch("/tickets/{ticket_id}")
def update_ticket(
    ticket_id: int,
    data: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    user = require_agent(current_user)
    ticket = ticket_access(ticket_id, user, db)

    allowed_statuses = [
        "open", "pending", "in_progress", "resolved", "closed"
    ]
    allowed_priorities = ["low", "normal", "high", "urgent"]

    if "status" in data:
        if data["status"] not in allowed_statuses:
            raise HTTPException(status_code=400, detail="Invalid ticket status.")
        ticket.status = data["status"]

    if "priority" in data:
        if data["priority"] not in allowed_priorities:
            raise HTTPException(status_code=400, detail="Invalid ticket priority.")
        ticket.priority = data["priority"]

    ticket.updated_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(ticket)

    return {
        "message": "Ticket updated successfully.",
        "ticket": {
            "id": ticket.id,
            "status": ticket.status,
            "priority": ticket.priority,
            "updated_at": ticket.updated_at,
        },
    }


# -------------------------
# Conversations and Inbox
# -------------------------

def conversation_list(query):
    conversations = query.order_by(
        Conversation.updated_at.desc()
    ).all()

    return [
        {
            "id": conversation.id,
            "customer_id": conversation.customer_id,
            "title": conversation.title,
            "status": conversation.status,
            "assigned_agent_id": conversation.assigned_agent_id,
            "created_at": conversation.created_at,
            "updated_at": conversation.updated_at,
        }
        for conversation in conversations
    ]


@router.get("/conversations")
def assigned_conversations(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    user = require_agent(current_user)

    query = db.query(Conversation)

    if user.role == "agent":
        query = query.filter(
            Conversation.assigned_agent_id == user.id
        )

    return conversation_list(query)


@router.get("/inbox")
def agent_inbox(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_agent(current_user)

    query = db.query(Conversation).filter(
        Conversation.assigned_agent_id.is_(None)
    )

    return conversation_list(query)


@router.post("/conversations/{conversation_id}/claim")
def claim_conversation(
    conversation_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    user = require_agent(current_user)

    conversation = db.query(Conversation).filter(
        Conversation.id == conversation_id
    ).with_for_update().first()

    if not conversation:
        raise HTTPException(status_code=404, detail="Conversation not found.")

    if conversation.assigned_agent_id is not None:
        raise HTTPException(
            status_code=409,
            detail="This conversation has already been assigned.",
        )

    conversation.assigned_agent_id = user.id
    conversation.updated_at = datetime.now(timezone.utc)

    db.commit()

    return {
        "message": "Conversation claimed successfully.",
        "conversation_id": conversation.id,
    }


@router.get("/conversations/{conversation_id}")
def get_agent_conversation(
    conversation_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    user = require_agent(current_user)
    conversation = conversation_access(conversation_id, user, db)

    customer = db.query(User).filter(
        User.id == conversation.customer_id
    ).first()

    return {
        "id": conversation.id,
        "customer_id": conversation.customer_id,
        "customer_name": customer.full_name if customer else "Customer",
        "customer_email": customer.email if customer else None,
        "title": conversation.title,
        "status": conversation.status,
        "assigned_agent_id": conversation.assigned_agent_id,
        "created_at": conversation.created_at,
        "updated_at": conversation.updated_at,
    }


@router.get("/conversations/{conversation_id}/messages")
def get_agent_messages(
    conversation_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    user = require_agent(current_user)
    conversation_access(conversation_id, user, db)

    messages = db.query(Message).filter(
        Message.conversation_id == conversation_id
    ).order_by(Message.created_at.asc()).all()

    return [
        {
            "id": message.id,
            "conversation_id": message.conversation_id,
            "sender_type": message.sender_type,
            "content": message.content,
            "created_at": message.created_at,
        }
        for message in messages
    ]


@router.post("/conversations/{conversation_id}/messages")
def send_agent_message(
    conversation_id: int,
    data: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    user = require_agent(current_user)
    conversation = conversation_access(conversation_id, user, db)

    content = str(data.get("content", "")).strip()

    if not content:
        raise HTTPException(status_code=400, detail="Message cannot be empty.")

    message = Message(
        conversation_id=conversation_id,
        sender_type="agent",
        content=content,
    )

    conversation.updated_at = datetime.now(timezone.utc)

    db.add(message)
    db.commit()
    db.refresh(message)

    return {
        "id": message.id,
        "conversation_id": message.conversation_id,
        "sender_type": message.sender_type,
        "content": message.content,
        "created_at": message.created_at,
    }


# -------------------------
# Customers
# -------------------------

@router.get("/customers")
def agent_customers(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_agent(current_user)

    customers = db.query(User).filter(
        User.role == "customer"
    ).order_by(User.created_at.desc()).all()

    results = []

    for customer in customers:
        ticket_count = db.query(func.count(Ticket.id)).filter(
            Ticket.customer_id == customer.id
        ).scalar()

        conversation_count = db.query(
            func.count(Conversation.id)
        ).filter(
            Conversation.customer_id == customer.id
        ).scalar()

        results.append({
            "id": customer.id,
            "full_name": customer.full_name,
            "email": customer.email,
            "is_active": customer.is_active,
            "created_at": customer.created_at,
            "ticket_count": ticket_count,
            "conversation_count": conversation_count,
        })

    return results


# -------------------------
# Agent Profile
# -------------------------

@router.get("/profile")
def get_agent_profile(
    current_user: User = Depends(get_current_user),
):
    user = require_agent(current_user)

    return {
        "id": user.id,
        "full_name": user.full_name,
        "email": user.email,
        "role": user.role,
        "is_active": user.is_active,
        "is_verified": user.is_verified,
        "created_at": user.created_at,
    }


@router.patch("/profile")
def update_agent_profile(
    data: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    user = require_agent(current_user)

    full_name = data.get("full_name")

    if full_name is not None:
        full_name = str(full_name).strip()

        if not full_name:
            raise HTTPException(status_code=400, detail="Name cannot be empty.")

        if len(full_name) > 150:
            raise HTTPException(status_code=400, detail="Name is too long.")

        user.full_name = full_name

    db.commit()
    db.refresh(user)

    return {
        "message": "Profile updated successfully.",
        "id": user.id,
        "full_name": user.full_name,
        "email": user.email,
        "role": user.role,
    }
