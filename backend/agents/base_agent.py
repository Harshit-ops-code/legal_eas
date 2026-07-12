"""Base agent class that all specialist agents extend."""
from abc import ABC, abstractmethod
from typing import Any


class BaseAgent(ABC):
    """Abstract base agent providing a common interface."""

    agent_id: str = ""
    name: str = ""
    description: str = ""

    def __init__(self, ai_service: Any):
        self.ai = ai_service

    @abstractmethod
    def get_system_prompt(self) -> str:
        """Return the system prompt for this agent."""
        ...

    async def respond(self, user_message: str, context: list[dict] | None = None) -> dict:
        """
        Generate a response for the given user message.
        Returns {'message': str, 'sources': list}
        """
        from rag.retriever import retrieve_legal_citations
        citations = retrieve_legal_citations(user_message)

        # Ground the user query with RAG context
        grounded_content = user_message
        if citations:
            context_str = "\n\n".join(
                [f"Reference from {c['title']} (§ {c['section']}):\n{c['content']}" for c in citations]
            )
            grounded_content = (
                f"Use the following legal references if relevant to help answer the user's question:\n\n"
                f"{context_str}\n\n"
                f"User Question:\n{user_message}"
            )

        messages = context or []
        messages.append({"role": "user", "content": grounded_content})

        response = await self.ai.chat(
            system_prompt=self.get_system_prompt(),
            messages=messages,
        )
        # Populate citations into the response sources
        response["sources"] = citations
        return response
