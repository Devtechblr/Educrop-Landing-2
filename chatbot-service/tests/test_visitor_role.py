"""Tests for the visitor role sent by the website (parent, teacher, ...)."""

from fastapi.testclient import TestClient

from app.api.chat import get_llm_client
from app.llm.base import LLMClient, LLMResponse
from app.main import app
from app.prompts import build_role_instruction, build_system_prompt


class CapturingLLMClient(LLMClient):
    """Dummy client that records the system prompt it was given."""

    def __init__(self) -> None:
        self.system_prompt = None

    async def generate_response(self, system_prompt, history, user_message):
        self.system_prompt = system_prompt
        return LLMResponse(
            answer="Open Fee Management in the parent app to pay.",
            page_key="tutorials",
            answer_type="answered",
            suggestion_keys=["tutorials", "pricing"],
        )


def test_role_instruction_known_and_unknown() -> None:
    assert "PARENT" in build_role_instruction("parent", "EduCrop")
    assert "TEACHER" in build_role_instruction(" Teacher ", "EduCrop")
    assert build_role_instruction(None, "EduCrop") == ""
    assert build_role_instruction("hacker", "EduCrop") == ""


def test_system_prompt_mentions_role_and_tutorials() -> None:
    prompt = build_system_prompt(visitor_role="school_leader")
    assert "SCHOOL OWNER or PRINCIPAL" in prompt
    assert '"tutorials"' in prompt
    assert "Rs 250 per student per year" in prompt
    assert "PARENT using" not in prompt


def test_chat_passes_visitor_role_to_prompt() -> None:
    client_llm = CapturingLLMClient()
    app.dependency_overrides[get_llm_client] = lambda: client_llm
    try:
        with TestClient(app) as client:
            res = client.post(
                "/api/chat",
                json={
                    "session_id": "test-role-1",
                    "message": "How do I pay fees?",
                    "visitor_role": "parent",
                },
            )
            assert res.status_code == 200
            data = res.json()
            assert data["page"] == {"key": "tutorials", "label": "Tutorials", "url": "/tutorials"}
            assert "Video tutorials" in data["suggestions"]
            assert "PARENT using" in client_llm.system_prompt
    finally:
        app.dependency_overrides.clear()


def test_chat_without_role_still_works() -> None:
    client_llm = CapturingLLMClient()
    app.dependency_overrides[get_llm_client] = lambda: client_llm
    try:
        with TestClient(app) as client:
            res = client.post("/api/chat", json={"session_id": "test-role-2", "message": "Hi"})
            assert res.status_code == 200
            assert "This visitor is" not in client_llm.system_prompt
    finally:
        app.dependency_overrides.clear()
