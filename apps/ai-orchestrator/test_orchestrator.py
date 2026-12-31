from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_health():
    res = client.get("/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_whatsapp_agent_blocked_without_consent():
    res = client.post(
        "/v1/orchestrate",
        json={
            "agent_code": "WHATSAPP_AGENT",
            "trigger_event": "OUTBOUND_FOLLOWUP",
            "country_code": "AE",
            "consent_verified": False,
            "input_payload": {"lead_id": "123"},
        },
    )
    assert res.status_code == 200
    assert res.json()["status"] == "BLOCKED"


def test_level_2_agent_pauses_for_human_approval():
    res = client.post(
        "/v1/orchestrate",
        json={
            "agent_code": "AD_AGENT",
            "trigger_event": "LAUNCH_CAMPAIGN",
            "country_code": "IN",
            "consent_verified": True,
            "input_payload": {"monthly_budget_cap": 100000},
        },
    )
    assert res.status_code == 200
    assert res.json()["status"] == "AWAITING_APPROVAL"


def test_valuation_includes_disclaimer():
    res = client.post(
        "/v1/valuation",
        json={
            "property_id": "22222222-2222-2222-2222-222222222202",
            "asking_price": 2850000,
            "currency": "AED",
            "estimated_monthly_rent": 18500,
        },
    )
    assert res.status_code == 200
    body = res.json()
    assert body["gross_rental_yield_pct"] > 0
    assert "not a certified appraisal" in body["disclaimer"]
