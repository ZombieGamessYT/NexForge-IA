from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from app.services.ollama_service import ollama_service

router = APIRouter()

RECOMMENDED_MODELS = [
    {"name": "deepseek-r1", "description": "Best for reasoning & coding", "size": "~4.7GB"},
    {"name": "llama3", "description": "Balanced general purpose", "size": "~4.7GB"},
    {"name": "qwen2.5", "description": "Multilingual & efficient", "size": "~4.4GB"},
    {"name": "phi3", "description": "Lightweight & fast", "size": "~2.2GB"},
    {"name": "gemma", "description": "Google's open model", "size": "~5.0GB"},
]


@router.get("/")
async def list_models():
    models = await ollama_service.list_models()
    return {"models": models, "recommended": RECOMMENDED_MODELS}


@router.post("/pull/{model_name}")
async def pull_model(model_name: str):
    return StreamingResponse(
        ollama_service.pull_model(model_name),
        media_type="text/event-stream",
    )
