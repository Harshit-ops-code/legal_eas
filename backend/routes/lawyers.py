from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.ai_service import AIService

router = APIRouter()
ai_svc = AIService()


MOCK_LAWYERS = [
    {
        "id": "1",
        "full_name": "Adv. Priya Mehta",
        "bar_council_no": "MAH/1234/2009",
        "verified": True,
        "practice_areas": ["consumer", "property"],
        "languages": ["English", "Hindi"],
        "state": "Maharashtra",
        "consultation_fee": 499,
        "rating": 4.8,
        "review_count": 124,
        "bio": "15+ years experience in consumer protection, civil disputes, and RTI applications. Has represented clients before District Consumer Forums, State Commissions, and High Courts."
    },
    {
        "id": "2",
        "full_name": "Adv. Rajesh Kumar",
        "bar_council_no": "D/5678/2012",
        "verified": True,
        "practice_areas": ["criminal", "cyber"],
        "languages": ["English", "Hindi", "Punjabi"],
        "state": "Delhi",
        "consultation_fee": 799,
        "rating": 4.6,
        "review_count": 89,
        "bio": "Experienced criminal defense lawyer specializing in bail applications, FIR filings, and cybercrime defense."
    },
    {
        "id": "3",
        "full_name": "Adv. Anita Singh",
        "bar_council_no": "UP/4321/2015",
        "verified": False,
        "practice_areas": ["family", "property"],
        "languages": ["English", "Hindi"],
        "state": "Uttar Pradesh",
        "consultation_fee": 599,
        "rating": 4.9,
        "review_count": 203,
        "bio": "Specialist in family disputes, mutual consent divorce, custody disputes, and property inheritance cases."
    }
]


@router.get("")
async def list_lawyers(specialization: str = "All", min_rating: float = 0.0):
    results = []
    spec_lower = specialization.lower()
    for l in MOCK_LAWYERS:
        if min_rating > 0 and l["rating"] < min_rating:
            continue
        if specialization != "All" and spec_lower not in l["practice_areas"]:
            continue
        results.append(l)
    return results


@router.get("/{lawyer_id}")
async def get_lawyer(lawyer_id: str):
    for l in MOCK_LAWYERS:
        if l["id"] == lawyer_id:
            return l
    raise HTTPException(status_code=404, detail="Lawyer not found")


@router.get("/{lawyer_id}/availability")
async def get_availability(lawyer_id: str):
    # Return next 3 days of booking slots
    import datetime
    today = datetime.date.today()
    slots = []
    for i in range(1, 4):
        day = today + datetime.timedelta(days=i)
        for hour in ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"]:
            slots.append(f"{day.isoformat()}T{hour}")
    return {"slots": slots}


class BookingRequest(BaseModel):
    date: str
    time: str


@router.post("/{lawyer_id}/book")
async def book_lawyer(lawyer_id: str, body: BookingRequest):
    import uuid
    # Validate lawyer exists
    lawyer = None
    for l in MOCK_LAWYERS:
        if l["id"] == lawyer_id:
            lawyer = l
            break
    if not lawyer:
        raise HTTPException(status_code=404, detail="Lawyer not found")

    meeting_id = str(uuid.uuid4())
    return {
        "bookingId": meeting_id,
        "status": "confirmed",
        "lawyer": lawyer,
        "date": body.date,
        "time": body.time,
        "meetingUrl": f"https://meet.google.com/{meeting_id[:8]}"
    }
