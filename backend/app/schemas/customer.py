from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field


class TicketCreate(BaseModel):
    subject: str = Field(min_length=3, max_length=200)
    description: str = Field(min_length=10)
    priority: str = Field(default="normal", pattern="^(low|normal|high|urgent)$")


class TicketResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    subject: str
    description: str
    status: str
    priority: str
    created_at: datetime
    updated_at: datetime


class RecentTicket(BaseModel):
    id: int
    subject: str
    status: str
    priority: str
    created_at: datetime


class CustomerDashboardResponse(BaseModel):
    total_tickets: int
    open_tickets: int
    resolved_tickets: int
    total_conversations: int
    recent_tickets: list[RecentTicket]
