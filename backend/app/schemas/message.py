from datetime import datetime
from pydantic import BaseModel, ConfigDict


class MessageRead(BaseModel):
    id: int
    conversation_id: int
    sender_type: str
    content: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)