from groq import AsyncGroq

from app.ai.providers.base_provider import BaseAIProvider
from app.core.config import settings


class GroqProvider(BaseAIProvider):
    def __init__(self):
        if not settings.GROQ_API_KEY:
            raise RuntimeError("GROQ_API_KEY is not configured.")

        self.client = AsyncGroq(api_key=settings.GROQ_API_KEY)
        self.model = (
            settings.GROQ_MODEL.strip()
            or "openai/gpt-oss-120b"
        )

    async def generate_response(self, messages: list[dict]) -> str:
        try:
            completion = await self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                temperature=0.4,
                max_completion_tokens=1024,
            )

            answer = completion.choices[0].message.content

            if not answer:
                raise RuntimeError("The AI provider returned an empty response.")

            return answer.strip()
        finally:
            await self.client.close()
