from datetime import datetime
from pydantic import BaseModel, ConfigDict


class ConversationRead(BaseModel):
    id: int
    customer_id: int
    customer_name: str
    title: str
    status: str
    created_at: datetime
    updated_at: datetime
    last_message: str | None = None

    model_config = ConfigDict(from_attributes=True)


class ConversationDetail(BaseModel):
    id: int
    customer_id: int
    customer_name: str
    title: str
    status: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)