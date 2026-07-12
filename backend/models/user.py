from pydantic import BaseModel, EmailStr
from typing import Optional, List


class UserBase(BaseModel):
    email: EmailStr
    full_name: str


class UserCreate(UserBase):
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class OnboardingUpdate(BaseModel):
    age_range: str
    state: str
    occupation: str
    income_range: Optional[str] = None


class UserResponse(UserBase):
    id: str
    avatar_url: Optional[str] = None
    age_range: Optional[str] = None
    state: Optional[str] = None
    occupation: Optional[str] = None
    income_range: Optional[str] = None
    legal_health_score: int
    onboarding_complete: bool

    class Config:
        from_attributes = True
