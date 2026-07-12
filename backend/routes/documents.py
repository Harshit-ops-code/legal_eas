from fastapi import APIRouter
from fastapi.responses import FileResponse
from pydantic import BaseModel
from services.document_service import DocumentService

router = APIRouter()
doc_svc = DocumentService()


class GenerateRequest(BaseModel):
    templateId: str
    fields: dict[str, str]


@router.get("/templates")
async def get_templates():
    return doc_svc.list_templates()


@router.post("/generate")
async def generate_document(body: GenerateRequest):
    result = await doc_svc.generate(body.templateId, body.fields)
    return result
