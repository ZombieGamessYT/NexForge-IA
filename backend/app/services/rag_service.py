"""
RAG Service — Retrieval-Augmented Generation
"""
import chromadb
from chromadb.config import Settings as ChromaSettings
from typing import List, Optional
from pathlib import Path
import uuid
from app.core.config import settings


class RAGService:
    def __init__(self):
        self.client = chromadb.PersistentClient(
            path=settings.CHROMA_DB_PATH,
            settings=ChromaSettings(anonymized_telemetry=False),
        )
        self.collection = self.client.get_or_create_collection(
            name="nexforge_rag",
            metadata={"hnsw:space": "cosine"},
        )

    def index_document(self, file_id: str, filename: str, content: str) -> bool:
        try:
            chunks = self._chunk_text(content, chunk_size=512, overlap=64)
            ids = [f"{file_id}_{i}" for i in range(len(chunks))]
            metadatas = [{"file_id": file_id, "filename": filename, "chunk": i} for i in range(len(chunks))]
            self.collection.add(ids=ids, documents=chunks, metadatas=metadatas)
            return True
        except Exception as e:
            print(f"RAG indexing error: {e}")
            return False

    def query(self, query: str, n_results: int = 4, file_ids: Optional[List[str]] = None) -> List[str]:
        try:
            where = {"file_id": {"$in": file_ids}} if file_ids else None
            results = self.collection.query(
                query_texts=[query],
                n_results=n_results,
                where=where,
            )
            return results["documents"][0] if results["documents"] else []
        except Exception:
            return []

    def build_context(self, query: str, file_ids: Optional[List[str]] = None) -> str:
        chunks = self.query(query, file_ids=file_ids)
        if not chunks:
            return ""
        return "\n\n---\n\n".join(chunks)

    def _chunk_text(self, text: str, chunk_size: int = 512, overlap: int = 64) -> List[str]:
        words = text.split()
        chunks = []
        for i in range(0, len(words), chunk_size - overlap):
            chunk = " ".join(words[i:i + chunk_size])
            chunks.append(chunk)
        return chunks or [text]

    def delete_document(self, file_id: str) -> bool:
        try:
            results = self.collection.get(where={"file_id": file_id})
            if results["ids"]:
                self.collection.delete(ids=results["ids"])
            return True
        except Exception:
            return False


rag_service = RAGService()
