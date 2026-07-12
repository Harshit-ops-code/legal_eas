"""Auto-routes user messages to the correct specialist agent."""
from .criminal_agent import CriminalAgent
from .property_agent import PropertyAgent
from .family_agent import FamilyAgent
from .health_agent import HealthAgent
from .education_agent import EducationAgent
from .work_agent import WorkAgent
from .consumer_agent import ConsumerAgent
from .cyber_agent import CyberAgent
from .govt_agent import GovtAgent

AGENT_MAP = {
    "criminal": CriminalAgent,
    "property": PropertyAgent,
    "family": FamilyAgent,
    "health": HealthAgent,
    "education": EducationAgent,
    "work": WorkAgent,
    "consumer": ConsumerAgent,
    "cyber": CyberAgent,
    "govt": GovtAgent,
}

ROUTING_KEYWORDS = {
    "criminal": ["fir", "police", "arrest", "ipc", "bail", "crime", "theft", "murder", "assault"],
    "property": ["rent", "tenant", "landlord", "property", "rera", "eviction", "land", "flat"],
    "family": ["divorce", "marriage", "custody", "maintenance", "alimony", "inheritance", "will"],
    "health": ["hospital", "doctor", "negligence", "insurance", "patient", "mental health"],
    "education": ["school", "college", "university", "rte", "fee", "scholarship", "ragging"],
    "work": ["salary", "employer", "job", "pf", "esic", "termination", "harassment", "leave"],
    "consumer": ["refund", "product", "defective", "complaint", "amazon", "flipkart", "consumer"],
    "cyber": ["hack", "fraud", "phishing", "data", "privacy", "cyber", "online scam"],
    "govt": ["rti", "scheme", "yojana", "pension", "subsidy", "grievance", "government"],
}


def route_message(message: str, agent_id: str = "auto") -> str:
    """Returns the agent_id to use for this message."""
    if agent_id != "auto" and agent_id in AGENT_MAP:
        return agent_id

    msg_lower = message.lower()
    scores = {agent: 0 for agent in AGENT_MAP}

    for agent, keywords in ROUTING_KEYWORDS.items():
        for kw in keywords:
            if kw in msg_lower:
                scores[agent] += 1

    best = max(scores, key=scores.get)
    return best if scores[best] > 0 else "consumer"
