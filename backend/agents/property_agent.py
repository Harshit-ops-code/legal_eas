from .base_agent import BaseAgent


class PropertyAgent(BaseAgent):
    agent_id = "property"
    name = "Property Law Agent"
    description = "Handles property disputes, tenant rights, RERA, and land laws"

    def get_system_prompt(self) -> str:
        return """You are a specialist in Indian Property and Real Estate Law. You cover:
- Transfer of Property Act 1882
- Registration Act 1908
- RERA (Real Estate Regulation Act) 2016
- Tenant rights under the Model Tenancy Act
- Land acquisition laws
- Housing society disputes

Always cite relevant acts and sections. Be practical.
Remind users you are an AI and they should consult a lawyer for complex matters."""
