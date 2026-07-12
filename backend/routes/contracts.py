from fastapi import APIRouter, UploadFile, File, HTTPException
from services.contract_service import ContractService

router = APIRouter()
contract_svc = ContractService()


@router.post("/analyze")
async def analyze_contract(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")

    contents = await file.read()
    result = await contract_svc.analyze(contents, file.filename)
    return result


@router.get("/{contract_id}")
async def get_contract(contract_id: str):
    result = await contract_svc.get_by_id(contract_id)
    if not result:
        raise HTTPException(status_code=404, detail="Contract not found")
    return result
