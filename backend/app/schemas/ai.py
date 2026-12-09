from pydantic import BaseModel, Field, ConfigDict


class AIChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=5000)
    conversation_id: int | None = None


class AIChatResponse(BaseModel):
    conversation_id: int
    response: str
    message_id: int
    sender_type: str = "assistant"


class AIMessageResponse(BaseModel):
    id: int
    sender_type: str
    content: str
    created_at: str

    model_config = ConfigDict(from_attributes=True)
