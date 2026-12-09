from abc import ABC, abstractmethod


class BaseAIProvider(ABC):
    @abstractmethod
    async def generate_response(self, messages: list[dict]) -> str:
        """Generate an AI response from chat messages."""
        raise NotImplementedError
