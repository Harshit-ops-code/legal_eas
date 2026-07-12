from fastapi import APIRouter
from services.score_service import ScoreService

router = APIRouter()
score_svc = ScoreService()


@router.get("/score")
async def get_health_score():
    score = await score_svc.calculate()
    return {"score": score}


@router.get("")
async def health_check():
    return {"status": "healthy"}
