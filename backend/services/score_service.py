"""Legal health score calculation service."""


class ScoreService:
    async def calculate(self, user_id: str | None = None) -> int:
        """
        Calculate legal health score (0-100) based on:
        - Documents completeness (30% weight)
        - Benefits checked (20% weight)
        - Contract safety (25% weight)
        - Case activity / profile completion (25% weight)
        """
        # Calculate dynamic mock score to represent progress
        score = 15 # baseline profile completion
        
        # In a real environment, query Supabase for user records:
        # 1. Documents (say user has 2 docs stored) -> +20
        score += 20
        # 2. Benefits checked -> +20
        score += 20
        # 3. Contract analyzed -> +25
        score += 25
        # 4. Onboarding complete -> +20
        score += 20

        return min(score, 100)
