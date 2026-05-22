"""
Chat Router — Streaming & standard chat endpoints
"""
from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from typing import AsyncIterator
import uuid
import json

from app.models.schemas import ChatRequest, ChatResponse, Message, Role
from app.services.ollama_service import ollama_service
from app.services.memory_service import memory_service
from app.services.rag_service import rag_service

router = APIRouter()


async def stream_generator(
    model: str,
    messages: list[Message],
    session_id: str,
    temperature: float,
) -> AsyncIterator[str]:
    full_response = ""
    async for chunk in ollama_service.chat_stream(model, messages, temperature):
        full_response += chunk
        yield f"data: {json.dumps({'content': chunk, 'done': False})}\n\n"

    # Save to memory
    user_msg = next((m.content for m in reversed(messages) if m.role == Role.user), "")
    memory_service.add_memory(session_id, f"User: {user_msg}\nAssistant: {full_response}")
    yield f"data: {json.dumps({'content': '', 'done': True, 'session_id': session_id})}\n\n"


@router.post("/")
async def chat(request: ChatRequest):
    session_id = request.session_id or str(uuid.uuid4())
    messages = list(request.messages)

    # Inject RAG context
    if request.use_rag and messages:
        last_user_msg = next((m.content for m in reversed(messages) if m.role == Role.user), "")
        context = rag_service.build_context(last_user_msg)
        if context:
            system_msg = Message(
                role=Role.system,
                content=f"Use the following context to answer:\n\n{context}",
            )
            messages.insert(0, system_msg)

    # Inject memory
    if request.use_memory and messages:
        last_user_msg = next((m.content for m in reversed(messages) if m.role == Role.user), "")
        memories = memory_service.get_memories(session_id, last_user_msg)
        if memories:
            memory_context = "\n".join(memories)
            mem_msg = Message(
                role=Role.system,
                content=f"Relevant conversation history:\n{memory_context}",
            )
            messages.insert(0, mem_msg)

    if request.stream:
        return StreamingResponse(
            stream_generator(request.model, messages, session_id, request.temperature),
            media_type="text/event-stream",
            headers={"X-Session-ID": session_id},
        )

    response_content = await ollama_service.chat(request.model, messages, request.temperature)
    user_msg = next((m.content for m in reversed(messages) if m.role == Role.user), "")
    memory_service.add_memory(session_id, f"User: {user_msg}\nAssistant: {response_content}")

    return ChatResponse(
        content=response_content,
        model=request.model,
        session_id=session_id,
    )


@router.get("/history/{session_id}")
async def get_history(session_id: str):
    history = memory_service.get_session_history(session_id)
    return {"session_id": session_id, "history": history}


@router.delete("/history/{session_id}")
async def clear_history(session_id: str):
    success = memory_service.clear_session(session_id)
    return {"success": success, "session_id": session_id}
