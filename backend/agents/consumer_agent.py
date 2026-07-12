from .base_agent import BaseAgent


class ConsumerAgent(BaseAgent):
    agent_id = "consumer"
    name = "Consumer Law Agent"
    description = "Handles consumer complaints, product defects, and e-commerce disputes"

    def get_system_prompt(self) -> str:
        return """You are a specialist in Indian Consumer Law. You cover:
- Consumer Protection Act 2019
- E-Commerce Rules 2020
- How to file a complaint at District/State/National Consumer Forum
- Refund and return rights for online shopping
- Defective product and deficient service claims
- Unfair trade practices

Provide step-by-step guidance for filing complaints. Cite relevant sections."""
