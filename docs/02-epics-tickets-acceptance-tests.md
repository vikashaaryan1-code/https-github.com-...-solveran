# 02 — Epics, Development Tickets & Acceptance Tests (M1–M12)

## Milestone Tickets & User Stories

| Milestone | Ticket ID | Epic / Deliverable | User Story | Acceptance Criteria |
| :--- | :--- | :--- | :--- | :--- |
| **M1 — Foundation** | `AUR-101` | Auth, RBAC & Design System | As a user, I sign in via OAuth2/OIDC with MFA and see my role-scoped portal. | RBAC enforces role permissions; tokens expire/refresh cleanly; dual-mode UI tokens load. |
| **M2 — Marketplace** | `AUR-201` | Global Search & PostGIS Map | As a buyer, I search by NL query or map polygon across IN/AE/GB/US. | `GET /api/v1/properties` p95 < 500ms; returns localized currency & area units. |
| **M3 — Intelligence** | `AUR-301` | 4-Axis Property Status Engine | As a buyer, I see independent Availability, Verification, Construction, and Ownership statuses. | Updating one axis via `PATCH /properties/{id}/status` creates an immutable `property_status_events` row without mutating other axes. |
| **M3 — Intelligence** | `AUR-302` | Verification & Evidence Vault | As a compliance reviewer, I inspect SHA-256 checksummed documents per country adapter. | UAE requires Trakheesi QR; IN requires RERA ID; no universal fake "Verified" badge is shown. |
| **M4 — CRM** | `AUR-401` | Lead Scoring & Pipeline | As an agent, inbound leads are scored 0–100 and routed round-robin. | `POST /leads/{id}/score` classifies Hot (85–100), Warm (65–84), Nurture (35–64), Cold (0–34). |
| **M5 — AI Workforce** | `AUR-501` | WhatsApp 24x7 Agent & Orchestrator | As a buyer on WhatsApp, I get property matches and book a site visit 24/7. | Opt-in consent verified in `consent_records`; visit booked in agent calendar; CRM updated. |
| **M6 — Marketing** | `AUR-601` | 18-Agent Content Factory & Ad Caps | As an agency owner, AI drafts reels/ads but never exceeds my monthly budget cap. | `AD_AGENT` & `BUDGET_AGENT` pause at `LEVEL_2_APPROVAL_REQUIRED` before spend; daily/monthly caps enforced. |
| **M7 — 3D Experience** | `AUR-701` | Digital Twin & Off-Plan Toggle | As a buyer, I explore a 3D tour with a clear toggle between Proposed 3D and Actual Site Progress. | `is_proposed_render` flag strictly separates conceptual 3D models from actual site photos. |
| **M8 — Business OS** | `AUR-801` | Developer Inventory Sync | As a developer, booking a unit syncs inventory across all portals instantly. | Concurrent `POST /bookings` with same property returns `409 Conflict` for the second request. |
| **M9 — Finance** | `AUR-901` | Multi-Currency Ledger & Splits | As a franchise partner, I see exact FX-stamped commission splits. | `commission_ledgers` records original/settlement currency, FX rate, timestamp; no hard deletes. |
| **M10 — Globalization** | `AUR-1001` | Country Adapters & RESO | As an admin, I onboard new countries via `country-adapters.json` without core code changes. | `GET /countries/{code}/config` drives UI units, currency, tax, and compliance checklists. |
| **M11 — Production** | `AUR-1101` | Security, Load & DR Drills | As SRE, I verify 99.9% availability target, backups, and penetration test sign-off. | Automated DB backups tested; OpenTelemetry traces & alerts active. |
| **M12 — Expansion** | `AUR-1201` | Enterprise & Multi-Region Scale | As an enterprise client, I operate across EU/APAC with data residency controls. | Region-pinned storage and country retention policies verified. |
