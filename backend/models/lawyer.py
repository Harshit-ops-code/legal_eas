from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime


class LawyerResponse(BaseModel):
    id: str
    full_name: str
    bar_council_no: str
    verified: bool
    practice_areas: List[str]
    languages: List[str]
    state: str
    consultation_fee: int
    rating: float
    review_count: int
    bio: Optional[str] = None

    class Config:
        from_attributes = True


class BookingCreate(BaseModel):
    date: str
    time: str


class ConsultationResponse(BaseModel):
    id: str
    user_id: str
    lawyer_id: str
    conversation_id: Optional[str] = None
    scheduled_at: datetime
    status: str
    meeting_url: Optional[str] = None
    notes: Optional[str] = None
