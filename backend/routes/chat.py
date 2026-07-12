from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.ai_service import AIService
from agents.router import route_message, AGENT_MAP

router = APIRouter()
ai_service = AIService()


class ChatRequest(BaseModel):
    content: str
    agentId: str = "auto"
    context: list[dict] | None = None


@router.post("/send")
async def send_message(body: ChatRequest):
    agent_id = route_message(body.content, body.agentId)
    agent_cls = AGENT_MAP.get(agent_id)

    if not agent_cls:
        raise HTTPException(status_code=400, detail=f"Unknown agent: {agent_id}")

    agent = agent_cls(ai_service)
    response = await agent.respond(body.content, body.context)
    return {"agentId": agent_id, **response}


@router.get("/history/{session_id}")
async def get_history(session_id: str):
    # TODO: fetch from Supabase
    return {"sessionId": session_id, "messages": []}
