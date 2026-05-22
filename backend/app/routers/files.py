from fastapi import APIRouter, UploadFile, File, HTTPException
import uuid, os, aiofiles
from app.core.config import settings
from app.services.rag_service import rag_service
from app.models.schemas import FileUploadResponse

router = APIRouter()

ALLOWED_TYPES = {
    "application/pdf", "text/plain", "text/markdown",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
}


async def extract_text(path: str, content_type: str) -> str:
    if content_type == "application/pdf":
        from pypdf import PdfReader
        reader = PdfReader(path)
        return "\n".join(p.extract_text() or "" for p in reader.pages)
    elif "wordprocessingml" in content_type:
        from docx import Document
        doc = Document(path)
        return "\n".join(p.text for p in doc.paragraphs)
    else:
        async with aiofiles.open(path, "r", errors="ignore") as f:
            return await f.read()


@router.post("/upload", response_model=FileUploadResponse)
async def upload_file(file: UploadFile = File(...)):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(400, f"File type not supported: {file.content_type}")

    file_id = str(uuid.uuid4())
    filename = f"{file_id}_{file.filename}"
    filepath = os.path.join(settings.UPLOADS_PATH, filename)

    async with aiofiles.open(filepath, "wb") as f:
        content = await file.read()
        await f.write(content)

    indexed = False
    try:
        text = await extract_text(filepath, file.content_type)
        if text.strip():
            indexed = rag_service.index_document(file_id, file.filename, text)
    except Exception as e:
        print(f"Indexing error: {e}")

    return FileUploadResponse(
        filename=file.filename,
        file_id=file_id,
        size=len(content),
        content_type=file.content_type,
        indexed=indexed,
    )


@router.delete("/{file_id}")
async def delete_file(file_id: str):
    deleted = rag_service.delete_document(file_id)
    return {"success": deleted, "file_id": file_id}
