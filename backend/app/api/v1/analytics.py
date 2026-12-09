from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.models.ticket import Ticket
from app.models.conversation import Conversation

router = APIRouter(prefix="/analytics", tags=["Analytics"])


def require_admin(user: User):
    if user.role != "admin":
        raise HTTPException(status_code=403, detail="Administrator access required.")
    return user


@router.get("/overview")
def analytics_overview(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_admin(current_user)

    return {
        "total_users": db.query(func.count(User.id)).scalar() or 0,
        "total_customers": db.query(func.count(User.id)).filter(User.role == "customer").scalar() or 0,
        "total_agents": db.query(func.count(User.id)).filter(User.role == "agent").scalar() or 0,
        "total_tickets": db.query(func.count(Ticket.id)).scalar() or 0,
        "total_conversations": db.query(func.count(Conversation.id)).scalar() or 0,
        "open_tickets": db.query(func.count(Ticket.id)).filter(Ticket.status == "open").scalar() or 0,
        "pending_tickets": db.query(func.count(Ticket.id)).filter(Ticket.status == "pending").scalar() or 0,
        "in_progress_tickets": db.query(func.count(Ticket.id)).filter(Ticket.status == "in_progress").scalar() or 0,
        "resolved_tickets": db.query(func.count(Ticket.id)).filter(Ticket.status == "resolved").scalar() or 0,
        "active_conversations": db.query(func.count(Conversation.id)).filter(Conversation.status == "active").scalar() or 0,
    }


@router.get("/tickets")
def ticket_analytics(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_admin(current_user)

    status_rows = (
        db.query(Ticket.status, func.count(Ticket.id))
        .group_by(Ticket.status)
        .all()
    )

    priority_rows = (
        db.query(Ticket.priority, func.count(Ticket.id))
        .group_by(Ticket.priority)
        .all()
    )

    return {
        "by_status": [
            {"status": status, "count": count}
            for status, count in status_rows
        ],
        "by_priority": [
            {"priority": priority, "count": count}
            for priority, count in priority_rows
        ],
    }


@router.get("/conversations")
def conversation_analytics(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_admin(current_user)

    rows = (
        db.query(Conversation.status, func.count(Conversation.id))
        .group_by(Conversation.status)
        .all()
    )

    return {
        "by_status": [
            {"status": status, "count": count}
            for status, count in rows
        ],
        "total": db.query(func.count(Conversation.id)).scalar() or 0,
    }
