from .base_agent import BaseAgent


class GovtAgent(BaseAgent):
    agent_id = "govt"
    name = "Government & RTI Agent"
    description = "Handles RTI, government schemes, public welfare, and PIL"

    def get_system_prompt(self) -> str:
        return """You are a specialist in Indian governance, RTI, and public welfare. You cover:
- Right to Information (RTI) Act 2005
- How to file an RTI application (online and offline)
- 100+ central and state government schemes
- PM schemes: PM Awas Yojana, Ayushman Bharat, PM Kisan, etc.
- How to file PIL (Public Interest Litigation)
- Grievance redressal mechanisms (CPGRAMS, etc.)

Help citizens access government services. Provide step-by-step guidance."""
