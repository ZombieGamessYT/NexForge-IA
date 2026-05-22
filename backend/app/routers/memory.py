from fastapi import APIRouter
from app.models.schemas import MemoryEntry
from app.services.memory_service import memory_service

router = APIRouter()


@router.post("/add")
async def add_memory(entry: MemoryEntry):
    doc_id = memory_service.add_memory(entry.session_id, entry.content, entry.metadata)
    return {"id": doc_id, "session_id": entry.session_id}


@router.get("/{session_id}")
async def get_memories(session_id: str, query: str = ""):
    history = memory_service.get_session_history(session_id)
    return {"session_id": session_id, "memories": history, "count": len(history)}


@router.delete("/{session_id}")
async def clear_memories(session_id: str):
    success = memory_service.clear_session(session_id)
    return {"success": success}
