from fastapi import APIRouter

from app.api.v1 import (
    auth,
    customers,
    ai,
    conversations,
    messages,
    notifications,
    tickets,
    agent,
    analytics,
    users,
    knowledge,
    contact,
)

api_router = APIRouter()

api_router.include_router(auth.router)
api_router.include_router(customers.router)
api_router.include_router(ai.router)
api_router.include_router(conversations.router)
api_router.include_router(messages.router)
api_router.include_router(notifications.router)
api_router.include_router(tickets.router)
api_router.include_router(agent.router)
api_router.include_router(analytics.router)
api_router.include_router(users.router)
api_router.include_router(knowledge.router)

api_router.include_router(contact.public_router)
api_router.include_router(contact.agent_router)


@api_router.get("/health", tags=["System"])
def health_check():
    return {
        "status": "healthy",
        "service": "SupportIQ AI API",
    }
