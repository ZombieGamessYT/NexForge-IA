"""
Memory Service — ChromaDB persistent memory
"""
import chromadb
from chromadb.config import Settings as ChromaSettings
from typing import List, Optional
from app.core.config import settings


class MemoryService:
    def __init__(self):
        self.client = chromadb.PersistentClient(
            path=settings.CHROMA_DB_PATH,
            settings=ChromaSettings(anonymized_telemetry=False),
        )
        self.collection = self.client.get_or_create_collection(
            name="nexforge_memory",
            metadata={"hnsw:space": "cosine"},
        )

    def add_memory(self, session_id: str, content: str, metadata: dict = {}) -> str:
        import uuid
        doc_id = str(uuid.uuid4())
        self.collection.add(
            ids=[doc_id],
            documents=[content],
            metadatas=[{"session_id": session_id, **metadata}],
        )
        return doc_id

    def get_memories(self, session_id: str, query: str, n_results: int = 5) -> List[str]:
        try:
            results = self.collection.query(
                query_texts=[query],
                n_results=n_results,
                where={"session_id": session_id},
            )
            return results["documents"][0] if results["documents"] else []
        except Exception:
            return []

    def get_session_history(self, session_id: str, limit: int = 20) -> List[dict]:
        try:
            results = self.collection.get(
                where={"session_id": session_id},
                limit=limit,
            )
            return [
                {"id": id_, "content": doc, "metadata": meta}
                for id_, doc, meta in zip(
                    results["ids"], results["documents"], results["metadatas"]
                )
            ]
        except Exception:
            return []

    def clear_session(self, session_id: str) -> bool:
        try:
            results = self.collection.get(where={"session_id": session_id})
            if results["ids"]:
                self.collection.delete(ids=results["ids"])
            return True
        except Exception:
            return False


memory_service = MemoryService()
