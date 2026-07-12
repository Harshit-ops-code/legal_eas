from fastapi import APIRouter
from services.benefits_service import BenefitsService

router = APIRouter()
benefits_svc = BenefitsService()


@router.get("")
async def get_all_benefits():
    return await benefits_svc.get_all()


@router.get("/eligible")
async def get_eligible_benefits():
    return await benefits_svc.get_eligible()


@router.post("/{benefit_id}/apply")
async def apply_benefit(benefit_id: str):
    return await benefits_svc.apply(benefit_id)
