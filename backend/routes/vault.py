from fastapi import APIRouter, UploadFile, File, HTTPException
from services.vault_service import VaultService

router = APIRouter()
vault_svc = VaultService()


@router.get("/documents")
async def list_documents():
    return await vault_svc.list()


@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    contents = await file.read()
    result = await vault_svc.upload(contents, file.filename, file.content_type)
    return result


@router.delete("/documents/{doc_id}")
async def delete_document(doc_id: str):
    await vault_svc.delete(doc_id)
    return {"message": "Deleted"}


@router.get("/documents/{doc_id}/download")
async def download_document(doc_id: str):
    return await vault_svc.get_download_url(doc_id)
