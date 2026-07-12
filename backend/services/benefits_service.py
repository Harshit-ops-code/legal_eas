"""Government benefits eligibility matching service."""

BENEFITS_DB = [
    {
        "id": "pm-awas-yojana",
        "name": "PM Awas Yojana (Urban)",
        "ministry": "Housing & Urban Affairs",
        "amount": "₹2.5 Lakh subsidy",
        "category": "Housing",
        "eligibilityCriteria": ["Annual income < ₹6 lakh", "No pucca house", "Urban area"],
    },
    {
        "id": "ayushman-bharat",
        "name": "Ayushman Bharat",
        "ministry": "Health & Family Welfare",
        "amount": "₹5 Lakh/year health cover",
        "category": "Health",
        "eligibilityCriteria": ["SECC 2011 listed family", "Below poverty line"],
    },
    {
        "id": "pm-kisan",
        "name": "PM Kisan Samman Nidhi",
        "ministry": "Agriculture",
        "amount": "₹6,000/year",
        "category": "Agriculture",
        "eligibilityCriteria": ["Small/marginal farmer", "Owns agricultural land"],
    },
]


class BenefitsService:
    async def get_all(self) -> list[dict]:
        return [{"eligible": True, **b} for b in BENEFITS_DB]

    async def get_eligible(self, user_profile: dict | None = None) -> list[dict]:
        if not user_profile:
            # Return all by default
            return [{"eligible": True, **b} for b in BENEFITS_DB]

        matched = []
        income = user_profile.get("income", 500000)
        age = user_profile.get("age", 30)
        state = user_profile.get("state", "Delhi")
        occupation = user_profile.get("occupation", "Student").lower()

        for b in BENEFITS_DB:
            eligible = True
            
            # Simple eligibility matching logic
            if b["id"] == "pm-awas-yojana" and income >= 600000:
                eligible = False
            if b["id"] == "pm-kisan" and occupation != "farmer":
                eligible = False

            matched.append({"eligible": eligible, **b})
        return matched

    async def apply(self, benefit_id: str) -> dict:
        apply_urls = {
            "pm-awas-yojana": "https://pmaymis.gov.in/",
            "ayushman-bharat": "https://pmjay.gov.in/",
            "pm-kisan": "https://pmkisan.gov.in/",
        }
        url = apply_urls.get(benefit_id, "https://www.india.gov.in/my-government/schemes")
        return {
            "message": "Redirecting to official application portal",
            "benefitId": benefit_id,
            "url": url
        }
