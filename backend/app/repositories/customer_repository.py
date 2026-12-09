
from sqlalchemy import or_
from sqlalchemy.orm import Session

from app.models.ticket import Ticket
from app.models.conversation import Conversation
from app.models.notification import Notification


class CustomerRepository:
    def __init__(self, db: Session):
        self.db = db

    def dashboard(self, customer_id: int):
        tickets = self.db.query(Ticket).filter(
            Ticket.customer_id == customer_id
        )

        total = tickets.count()

        open_count = tickets.filter(
            or_(
                Ticket.status == "open",
                Ticket.status == "pending",
                Ticket.status == "in_progress",
            )
        ).count()

        resolved = tickets.filter(
            Ticket.status.in_(["resolved", "closed"])
        ).count()

        conversations = self.db.query(Conversation).filter(
            Conversation.customer_id == customer_id
        ).count()

        recent = (
            tickets.order_by(Ticket.created_at.desc())
            .limit(5)
            .all()
        )

        return {
            "total_tickets": total,
            "open_tickets": open_count,
            "resolved_tickets": resolved,
            "total_conversations": conversations,
            "recent_tickets": recent,
        }

    def list_tickets(self, customer_id: int):
        return (
            self.db.query(Ticket)
            .filter(Ticket.customer_id == customer_id)
            .order_by(Ticket.created_at.desc())
            .all()
        )

    def get_ticket(self, customer_id: int, ticket_id: int):
        return (
            self.db.query(Ticket)
            .filter(
                Ticket.id == ticket_id,
                Ticket.customer_id == customer_id,
            )
            .first()
        )

    def create_ticket(self, customer_id: int, data: dict):
        ticket = Ticket(customer_id=customer_id, **data)

        self.db.add(ticket)
        self.db.flush()

        notification = Notification(
            user_id=customer_id,
            title="Support ticket created",
            message=(
                f"Your ticket #{ticket.id} has been created successfully. "
                "Our support team will review it."
            ),
            type="success",
            is_read=False,
        )

        self.db.add(notification)
        self.db.commit()
        self.db.refresh(ticket)

        return ticket
