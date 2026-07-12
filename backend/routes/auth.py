from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, EmailStr
from utils.supabase import get_supabase_client

router = APIRouter()


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class SignupRequest(BaseModel):
    name: str
    email: EmailStr
    password: str


@router.post("/login")
async def login(body: LoginRequest):
    sb = get_supabase_client()
    try:
        res = sb.auth.sign_in_with_password({"email": body.email, "password": body.password})
        user = res.user
        return {
            "user": {"id": user.id, "email": user.email, "name": user.user_metadata.get("name", "")},
            "token": res.session.access_token,
        }
    except Exception as e:
        raise HTTPException(status_code=401, detail="Invalid credentials")


@router.post("/signup")
async def signup(body: SignupRequest):
    sb = get_supabase_client()
    try:
        res = sb.auth.sign_up({
            "email": body.email,
            "password": body.password,
            "options": {"data": {"name": body.name}},
        })
        user = res.user
        return {
            "user": {"id": user.id, "email": user.email, "name": body.name},
            "token": res.session.access_token if res.session else None,
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/logout")
async def logout():
    return {"message": "Logged out successfully"}
