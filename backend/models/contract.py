from pydantic import BaseModel
from typing import List, Optional


class ClauseDetail(BaseModel):
    title: str
    content: str
    risk: str  # 'low' | 'medium' | 'high'
    page: int
    explanation: Optional[str] = None


class ContractAnalysisResponse(BaseModel):
    id: str
    fileName: str
    riskScore: int  # 0-100
    summary: str
    clauses: List[ClauseDetail]
    recommendations: List[str]
