from pydantic import BaseModel
from typing import Dict, Any


class DocumentGenerateRequest(BaseModel):
    templateId: str
    fields: Dict[str, str]


class DocumentGenerateResponse(BaseModel):
    downloadUrl: str
    message: str
