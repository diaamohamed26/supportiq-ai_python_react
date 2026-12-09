
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.ticket import Ticket
from app.models.notification import Notification
from app.models.user import User

router = APIRouter(prefix="/tickets", tags=["Agent Tickets"])


def require_staff(user: User):
    if user.role not in ["admin", "agent"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Staff access only.",
        )
    return user


@router.get("")
def list_tickets(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_staff(current_user)

    tickets = (
        db.query(Ticket)
        .order_by(Ticket.created_at.desc())
        .all()
    )

    return [
        {
            "id": ticket.id,
            "customer_id": ticket.customer_id,
            "subject": ticket.subject,
            "description": ticket.description,
            "status": ticket.status,
            "priority": ticket.priority,
            "created_at": ticket.created_at,
            "updated_at": ticket.updated_at,
        }
        for ticket in tickets
    ]


@router.patch("/{ticket_id}")
def update_ticket(
    ticket_id: int,
    data: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_staff(current_user)

    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()

    if not ticket:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Ticket not found.",
        )

    allowed_statuses = [
        "open",
        "pending",
        "in_progress",
        "resolved",
        "closed",
    ]

    allowed_priorities = ["low", "normal", "high", "urgent"]

    old_status = ticket.status
    old_priority = ticket.priority

    if "status" in data:
        if data["status"] not in allowed_statuses:
            raise HTTPException(400, "Invalid ticket status.")
        ticket.status = data["status"]

    if "priority" in data:
        if data["priority"] not in allowed_priorities:
            raise HTTPException(400, "Invalid ticket priority.")
        ticket.priority = data["priority"]

    changes = []

    if ticket.status != old_status:
        changes.append(f"Status changed from {old_status} to {ticket.status}")

    if ticket.priority != old_priority:
        changes.append(f"Priority changed from {old_priority} to {ticket.priority}")

    if changes:
        notification = Notification(
            user_id=ticket.customer_id,
            title=f"Ticket #{ticket.id} updated",
            message=f"Your ticket '{ticket.subject}' has been updated. " + ". ".join(changes),
            type="success" if ticket.status in ["resolved", "closed"] else "info",
            is_read=False,
        )

        db.add(notification)

    db.commit()
    db.refresh(ticket)

    return {
        "message": "Ticket updated successfully.",
        "ticket": {
            "id": ticket.id,
            "customer_id": ticket.customer_id,
            "subject": ticket.subject,
            "status": ticket.status,
            "priority": ticket.priority,
            "updated_at": ticket.updated_at,
        },
    }
