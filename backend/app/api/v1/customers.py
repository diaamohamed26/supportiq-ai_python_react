from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.customer import (
    CustomerDashboardResponse,
    TicketCreate,
    TicketResponse,
)
from app.services.customer_service import CustomerService

router = APIRouter(prefix="/customer", tags=["Customer"])


def require_customer(user: User):
    if user.role != "customer":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Customer access only.",
        )
    return user


@router.get("/dashboard", response_model=CustomerDashboardResponse)
def customer_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_customer(current_user)
    return CustomerService(db).get_dashboard(current_user.id)


@router.get("/tickets", response_model=list[TicketResponse])
def list_customer_tickets(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_customer(current_user)
    return CustomerService(db).get_tickets(current_user.id)


@router.post(
    "/tickets",
    response_model=TicketResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_customer_ticket(
    data: TicketCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_customer(current_user)
    return CustomerService(db).create_ticket(
        current_user.id,
        data.model_dump(),
    )


@router.get("/tickets/{ticket_id}", response_model=TicketResponse)
def get_customer_ticket(
    ticket_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    require_customer(current_user)
    ticket = CustomerService(db).get_ticket(current_user.id, ticket_id)

    if not ticket:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Ticket not found.",
        )

    return ticket
