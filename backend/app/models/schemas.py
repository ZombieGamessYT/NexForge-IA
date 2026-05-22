from pydantic import BaseModel, Field
from typing import Optional, List
from enum import Enum


class Role(str, Enum):
    user = "user"
    assistant = "assistant"
    system = "system"


class Message(BaseModel):
    role: Role
    content: str


class ChatRequest(BaseModel):
    model: str = Field(default="deepseek-r1")
    messages: List[Message]
    session_id: Optional[str] = None
    stream: bool = True
    use_memory: bool = True
    use_rag: bool = False
    temperature: float = Field(default=0.7, ge=0.0, le=2.0)


class ChatResponse(BaseModel):
    content: str
    model: str
    session_id: str
    tokens_used: Optional[int] = None


class ModelInfo(BaseModel):
    name: str
    size: Optional[str] = None
    modified_at: Optional[str] = None
    digest: Optional[str] = None


class AgentTask(BaseModel):
    task: str
    model: str = "deepseek-r1"
    tools: List[str] = []
    session_id: Optional[str] = None


class AgentResponse(BaseModel):
    result: str
    steps: List[str] = []
    model: str
    session_id: str


class MemoryEntry(BaseModel):
    session_id: str
    content: str
    metadata: dict = {}


class FileUploadResponse(BaseModel):
    filename: str
    file_id: str
    size: int
    content_type: str
    indexed: bool = False
