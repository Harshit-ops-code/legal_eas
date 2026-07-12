"""AI service with Claude → Gemini → Groq fallback chain."""
import os
import anthropic
import google.generativeai as genai
from groq import AsyncGroq


class AIService:
    def __init__(self):
        self.anthropic_key = os.getenv("ANTHROPIC_API_KEY")
        self.google_key = os.getenv("GOOGLE_API_KEY")
        self.groq_key = os.getenv("GROQ_API_KEY")

        if self.google_key:
            genai.configure(api_key=self.google_key)

    async def chat(self, system_prompt: str, messages: list[dict]) -> dict:
        """Try Claude first, fall back to Gemini, then Groq."""
        # Try Claude
        if self.anthropic_key:
            try:
                return await self._claude_chat(system_prompt, messages)
            except Exception as e:
                print(f"Claude failed: {e}. Trying Gemini...")

        # Try Gemini
        if self.google_key:
            try:
                return await self._gemini_chat(system_prompt, messages)
            except Exception as e:
                print(f"Gemini failed: {e}. Trying Groq...")

        # Try Groq
        if self.groq_key:
            try:
                return await self._groq_chat(system_prompt, messages)
            except Exception as e:
                print(f"All AI services failed: {e}")

        return {
            "message": "I'm temporarily unavailable. Please try again shortly.",
            "sources": [],
        }

    async def _claude_chat(self, system_prompt: str, messages: list[dict]) -> dict:
        client = anthropic.AsyncAnthropic(api_key=self.anthropic_key)
        resp = await client.messages.create(
            model="claude-3-5-haiku-20241022",
            max_tokens=2048,
            system=system_prompt,
            messages=messages,
        )
        return {"message": resp.content[0].text, "sources": []}

    async def _gemini_chat(self, system_prompt: str, messages: list[dict]) -> dict:
        model = genai.GenerativeModel(
            model_name="gemini-1.5-flash",
            system_instruction=system_prompt,
        )
        history = [
            {"role": m["role"] if m["role"] != "assistant" else "model", "parts": [m["content"]]}
            for m in messages[:-1]
        ]
        chat = model.start_chat(history=history)
        response = await chat.send_message_async(messages[-1]["content"])
        return {"message": response.text, "sources": []}

    async def _groq_chat(self, system_prompt: str, messages: list[dict]) -> dict:
        client = AsyncGroq(api_key=self.groq_key)
        all_messages = [{"role": "system", "content": system_prompt}] + messages
        resp = await client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=all_messages,
            max_tokens=2048,
        )
        return {"message": resp.choices[0].message.content, "sources": []}
