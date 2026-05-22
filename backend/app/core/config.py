from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    OLLAMA_BASE_URL: str = "http://localhost:11434"
    DEFAULT_MODEL: str = "deepseek-r1"
    CHROMA_DB_PATH: str = "./chroma_db"
    UPLOADS_PATH: str = "./uploads"
    CORS_ORIGINS: List[str] = ["http://localhost:3000"]
    LOG_LEVEL: str = "info"

    class Config:
        env_file = ".env"


settings = Settings()
