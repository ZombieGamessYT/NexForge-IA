from fastapi import APIRouter, HTTPException
import uuid
from app.models.schemas import AgentTask, AgentResponse
from app.services.ollama_service import ollama_service
from app.models.schemas import Message, Role

router = APIRouter()

SYSTEM_AGENT_PROMPT = """You are NexMind, an autonomous AI agent built by Nexora Labs.
You have access to tools and can execute multi-step tasks.
Think step by step. Plan before acting. Be precise and efficient.
Format your response with clear steps and a final result."""


@router.post("/run")
async def run_agent(task: AgentTask) -> AgentResponse:
    session_id = task.session_id or str(uuid.uuid4())
    messages = [
        Message(role=Role.system, content=SYSTEM_AGENT_PROMPT),
        Message(role=Role.user, content=f"Task: {task.task}\nAvailable tools: {', '.join(task.tools) if task.tools else 'none'}"),
    ]
    try:
        result = await ollama_service.chat(task.model, messages)
        steps = [line for line in result.split("\n") if line.strip().startswith(("1.", "2.", "3.", "Step", "-"))]
        return AgentResponse(
            result=result,
            steps=steps,
            model=task.model,
            session_id=session_id,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/templates")
async def get_agent_templates():
    return {
        "templates": [
            {"id": "code-review", "name": "Code Review Agent", "description": "Reviews and improves code"},
            {"id": "research", "name": "Research Agent", "description": "Deep research on any topic"},
            {"id": "writer", "name": "Writer Agent", "description": "Generates structured documents"},
            {"id": "debugger", "name": "Debug Agent", "description": "Finds and fixes bugs"},
            {"id": "sql", "name": "SQL Agent", "description": "Generates optimized SQL queries"},
        ]
    }
