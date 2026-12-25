"""Tests for the customer details collected by the voice agent."""

import pytest
from fastapi.testclient import TestClient
from google import genai
from google.genai import _transformers as transformers

from app.api.chat import get_llm_client, get_rate_limiter
from app.guards.rate_limiter import InMemoryRateLimiter
from app.leads import Lead, clean_phone, parse_lead
from app.llm.base import LLMClient, LLMResponse
from app.llm.gemini import GeminiResponseSchema
from app.main import app


@pytest.mark.parametrize(
    "raw,expected",
    [
        ("98765 43210", "9876543210"),
        ("+91 98765-43210", "9876543210"),
        ("098765 43210", "9876543210"),
        ("98765", ""),
        ("12345 67890", ""),
        ("", ""),
    ],
)
def test_clean_phone(raw: str, expected: str) -> None:
    assert clean_phone(raw) == expected


def test_parse_lead() -> None:
    lead = parse_lead(
        {"lead_name": " Ravi ", "lead_phone": "98765 43210", "lead_students": 400,
         "lead_school": "null", "lead_consent": True}
    )
    assert lead == Lead(name="Ravi", phone="9876543210", students="400", consent=True)


def test_nothing_known_is_none() -> None:
    assert parse_lead({"lead_name": "", "lead_consent": True}) is None
    assert parse_lead({}) is None


@pytest.mark.parametrize("phone,consent", [("98765", True), ("9876543210", "true"), ("9876543210", None)])
def test_no_consent_without_full_number_and_clear_yes(phone, consent) -> None:
    lead = parse_lead({"lead_name": "Ravi", "lead_phone": phone, "lead_consent": consent})
    assert lead.consent is False


def test_gemini_accepts_the_schema() -> None:
    client = genai.Client(api_key="test")
    schema = transformers.t_schema(client._api_client, GeminiResponseSchema)
    assert "lead_consent" in schema.properties


class LeadLLMClient(LLMClient):
    """Dummy client whose caller has shared their details."""

    async def generate_response(self, system_prompt, history, user_message):
        return LLMResponse(
            answer="Thank you", page_key=None, lead=Lead(name="Ravi", phone="9876543210", consent=True)
        )


@pytest.mark.parametrize("mode,has_lead", [("voice", True), ("text", False)])
def test_chat_returns_lead_for_voice_only(mode: str, has_lead: bool) -> None:
    app.dependency_overrides[get_llm_client] = LeadLLMClient
    limiter = InMemoryRateLimiter()
    app.dependency_overrides[get_rate_limiter] = lambda: limiter
    try:
        with TestClient(app) as client:
            body = client.post(
                "/api/chat", json={"session_id": f"test-lead-{mode}", "message": "yes", "input_mode": mode}
            ).json()
            assert bool(body["lead"]) is has_lead
            if has_lead:
                assert body["lead"]["phone"] == "9876543210"
                assert body["lead"]["consent"] is True
    finally:
        app.dependency_overrides.clear()
