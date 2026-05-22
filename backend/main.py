"""
NexForge IA — Backend Entry Point
Nexora Labs LLC © 2026
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager
import os

from app.core.config import settings
from app.routers import chat, models, agents, memory, files


@asynccontextmanager
async def lifespan(app: FastAPI):
    os.makedirs(settings.UPLOADS_PATH, exist_ok=True)
    os.makedirs(settings.CHROMA_DB_PATH, exist_ok=True)
    print("⚡ NexForge IA Backend — Online")
    yield
    print("🔴 NexForge IA Backend — Shutdown")


app = FastAPI(
    title="NexForge IA API",
    description="Advanced Offline AI Agent Platform — Nexora Labs LLC",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat.router, prefix="/api/chat", tags=["Chat"])
app.include_router(models.router, prefix="/api/models", tags=["Models"])
app.include_router(agents.router, prefix="/api/agents", tags=["Agents"])
app.include_router(memory.router, prefix="/api/memory", tags=["Memory"])
app.include_router(files.router, prefix="/api/files", tags=["Files"])

app.mount("/uploads", StaticFiles(directory=settings.UPLOADS_PATH), name="uploads")


@app.get("/", tags=["Health"])
async def root():
    return {
        "platform": "NexForge IA",
        "version": "1.0.0",
        "status": "online",
        "company": "Nexora Labs LLC",
    }


@app.get("/health", tags=["Health"])
async def health():
    return {"status": "ok"}
