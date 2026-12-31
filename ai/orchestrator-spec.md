# AI Orchestrator & Multi-Model Governance Specification

## 1. Event-Driven Execution Pipeline
1. **Incoming Business Event:** New listing, inbound WhatsApp message, ad lead, maintenance ticket, or scheduled cron.
2. **AI Orchestrator (FastAPI + Kafka/Redpanda):** Classifies intent, resolves `country_code` adapter, checks `consent_records`, and routes to specialist agent(s) from [agents-catalog.json](agents-catalog.json).
3. **Model Router:** Abstracts OpenAI, Anthropic Claude, and Google Gemini with per-task cost tracking, latency budgets, and automatic fallback.
4. **Policy & Approval Engine:**
   - **Level 1 (Autonomous):** Executes immediately and writes to `ai_agent_runs`.
   - **Level 2 (Approval Required):** Halts before external side effect (e.g., ad spend launch, social publish, outbound voice call) and inserts a record into `ai_approval_queue`.
   - **Level 3 (Restricted):** Produces a structured recommendation only; human specialist must execute (title clearance, commission payouts, legal disputes, refunds beyond policy).

## 2. Hard Compliance Guardrails
- **Fair Housing & Non-Discrimination:** Buyer/renter matching and recommendations must strictly filter by objective property criteria (budget, bedrooms, location radius, amenities) and never discriminate on protected classes.
- **Valuation Disclaimer:** `VALUATION_AGENT` outputs are always labeled as *AI Estimated Market Value* with confidence score and data freshness — never as a certified appraisal.
- **Proposed 3D vs Actual Progress:** Content and 3D agents must never present proposed off-plan renders as completed construction.
- **Telecom & Messaging Consent:** `WHATSAPP_AGENT` and `VOICE_AGENT` must verify opt-in in `consent_records` and honor local quiet hours and recording disclosures before outbound contact.
