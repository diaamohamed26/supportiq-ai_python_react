import logging

from app.ai.fallback import get_fallback_response
from app.ai.providers.groq_provider import GroqProvider
from app.ai.prompts.system_prompts import SYSTEM_PROMPT

logger = logging.getLogger(__name__)


class AIService:
    async def generate_response(
        self,
        conversation_history: list[dict],
    ) -> str:
        messages = [
            {
                "role": "system",
                "content": SYSTEM_PROMPT,
            },
            *conversation_history,
        ]

        provider = None

        try:
            provider = GroqProvider()
            return await provider.generate_response(messages)
        except Exception:
            logger.exception("AI response generation failed.")
            return get_fallback_response()
