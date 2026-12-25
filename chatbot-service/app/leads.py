"""Customer details the voice agent picks up during a conversation."""

import re
from dataclasses import dataclass
from typing import Any, Mapping, Optional


@dataclass
class Lead:
    """What the caller has said about themselves so far. Unknown fields are empty."""

    name: str = ""
    phone: str = ""
    role: str = ""
    school: str = ""
    students: str = ""
    needs: str = ""
    consent: bool = False


def clean_phone(value: str) -> str:
    """Return a 10-digit Indian mobile number, or "" if it is not a complete one."""
    digits = re.sub(r"\D", "", value)
    if len(digits) == 12 and digits.startswith("91"):
        digits = digits[2:]
    elif len(digits) == 11 and digits.startswith("0"):
        digits = digits[1:]
    return digits if re.fullmatch(r"[6-9][0-9]{9}", digits) else ""


def parse_lead(data: Mapping[str, Any]) -> Optional[Lead]:
    """Read the lead_* fields of a model reply. Returns None if nothing is known yet."""

    def text(key: str, limit: int) -> str:
        value = data.get(f"lead_{key}")
        value = value if isinstance(value, (str, int)) and not isinstance(value, bool) else ""
        value = re.sub(r"\s+", " ", str(value)).strip()[:limit]
        return "" if value.lower() in ("null", "none", "unknown", "n/a") else value

    lead = Lead(
        name=text("name", 120),
        phone=clean_phone(text("phone", 40)),
        role=text("role", 60),
        school=text("school", 200),
        students=text("students", 30),
        needs=text("needs", 1000),
    )
    if lead == Lead():
        return None
    # Agreement only counts once there is a number to agree about
    lead.consent = data.get("lead_consent") is True and bool(lead.phone)
    return lead
