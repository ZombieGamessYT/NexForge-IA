"""
Ollama Service — AI Runtime Interface
"""
import httpx
import json
from typing import AsyncIterator, List
from app.core.config import settings
from app.models.schemas import Message


class OllamaService:
    def __init__(self):
        self.base_url = settings.OLLAMA_BASE_URL
        self.client = httpx.AsyncClient(timeout=120.0)

    async def list_models(self) -> List[dict]:
        try:
            response = await self.client.get(f"{self.base_url}/api/tags")
            response.raise_for_status()
            return response.json().get("models", [])
        except Exception as e:
            return []

    async def chat(self, model: str, messages: List[Message], temperature: float = 0.7) -> str:
        payload = {
            "model": model,
            "messages": [{"role": m.role, "content": m.content} for m in messages],
            "stream": False,
            "options": {"temperature": temperature},
        }
        response = await self.client.post(f"{self.base_url}/api/chat", json=payload)
        response.raise_for_status()
        return response.json()["message"]["content"]

    async def chat_stream(
        self, model: str, messages: List[Message], temperature: float = 0.7
    ) -> AsyncIterator[str]:
        payload = {
            "model": model,
            "messages": [{"role": m.role, "content": m.content} for m in messages],
            "stream": True,
            "options": {"temperature": temperature},
        }
        async with self.client.stream("POST", f"{self.base_url}/api/chat", json=payload) as response:
            async for line in response.aiter_lines():
                if line:
                    try:
                        data = json.loads(line)
                        if content := data.get("message", {}).get("content", ""):
                            yield content
                    except json.JSONDecodeError:
                        continue

    async def pull_model(self, model: str) -> AsyncIterator[str]:
        async with self.client.stream(
            "POST", f"{self.base_url}/api/pull", json={"name": model}
        ) as response:
            async for line in response.aiter_lines():
                if line:
                    yield line

    async def close(self):
        await self.client.aclose()


ollama_service = OllamaService()
