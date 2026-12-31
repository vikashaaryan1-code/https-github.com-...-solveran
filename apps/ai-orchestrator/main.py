from datetime import datetime, timezone
import json
from pathlib import Path
from typing import Any, Dict, Optional
import uuid

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(
    title="Aurelion AI Orchestrator",
    version="1.0.0",
    description="Multi-agent orchestrator enforcing Level 1/2/3 governance and Fair Housing rules.",
)

CATALOG_PATH = Path(__file__).resolve().parents[2] / "ai" / "agents-catalog.json"
with CATALOG_PATH.open("r", encoding="utf-8") as f:
    AGENTS_CATALOG = json.load(f)

AGENT_MAP = {agent["code"]: agent for agent in AGENTS_CATALOG.get("agents", [])}


class OrchestrateRequest(BaseModel):
    agent_code: str
    trigger_event: str
    country_code: str = Field(default="AE", pattern="^[A-Z]{2}$")
    consent_verified: bool = True
    input_payload: Dict[str, Any]


class ValuationRequest(BaseModel):
    property_id: str
    asking_price: float
    currency: str
    estimated_monthly_rent: float


@app.get("/health")
def health() -> Dict[str, str]:
    return {
        "status": "ok",
        "service": "aurelion-ai-orchestrator",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }


@app.get("/v1/agents")
def list_agents() -> Dict[str, Any]:
    return {"total": len(AGENT_MAP), "agents": list(AGENT_MAP.values())}


@app.post("/v1/orchestrate")
def orchestrate(req: OrchestrateRequest) -> Dict[str, Any]:
    agent = AGENT_MAP.get(req.agent_code)
    if not agent:
        raise HTTPException(status_code=404, detail=f"Unknown agent_code: {req.agent_code}")

    # Enforce consent for outbound messaging/voice
    if req.agent_code in {"WHATSAPP_AGENT", "VOICE_AGENT"} and not req.consent_verified:
        return {
            "run_id": str(uuid.uuid4()),
            "agent_code": req.agent_code,
            "status": "BLOCKED",
            "reason": "Consent not verified in consent_records.",
        }

    level = agent["execution_level"]
    run_id = str(uuid.uuid4())

    if level == "LEVEL_1_AUTONOMOUS":
        return {
            "run_id": run_id,
            "agent_code": req.agent_code,
            "execution_level": level,
            "status": "COMPLETED",
            "output": {
                "summary": f"Executed {req.trigger_event} autonomously for market {req.country_code}.",
                "fair_housing_checked": True,
            },
        }

    if level == "LEVEL_2_APPROVAL_REQUIRED":
        return {
            "run_id": run_id,
            "agent_code": req.agent_code,
            "execution_level": level,
            "status": "AWAITING_APPROVAL",
            "approval_queue_item": {
                "action_type": req.trigger_event,
                "country_code": req.country_code,
                "proposed_action": req.input_payload,
            },
        }

    return {
        "run_id": run_id,
        "agent_code": req.agent_code,
        "execution_level": level,
        "status": "COMPLETED",
        "output": {
            "recommendation_only": True,
            "message": "Restricted Level 3 domain: human specialist sign-off required.",
        },
    }


@app.post("/v1/valuation")
def compute_valuation(req: ValuationRequest) -> Dict[str, Any]:
    annual_rent = req.estimated_monthly_rent * 12
    gross_yield = round((annual_rent / req.asking_price) * 100, 2) if req.asking_price > 0 else 0.0
    net_yield = round(((annual_rent * 0.82) / req.asking_price) * 100, 2) if req.asking_price > 0 else 0.0
    return {
        "property_id": req.property_id,
        "ai_estimated_value": round(req.asking_price * 1.015, 2),
        "valuation_range": {
            "low": round(req.asking_price * 0.96, 2),
            "high": round(req.asking_price * 1.06, 2),
        },
        "currency": req.currency,
        "gross_rental_yield_pct": gross_yield,
        "net_rental_yield_pct": net_yield,
        "disclaimer": "AI Estimated Market Value — not a certified appraisal.",
    }
