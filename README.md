# AURELION — Global AI Real Estate Operating System (AI-REOS)

> **Parent Group:** Akul Dravin Realty  
> **Vision:** *One Platform. Every Property. Every Market. One AI Workforce.*  
> **Phase 1 Markets:** India (`IN`), UAE (`AE`), United Kingdom (`GB`), United States (`US`)

This repository contains the complete **Development Handoff Package** for the Global AI Real Estate Super Platform, translating the A-to-Z PRD into engineering-ready specifications, database schemas, API contracts, AI agent definitions, country compliance adapters, and deployment configurations.

---

## Package Structure

| Deliverable | Path | Description |
| :--- | :--- | :--- |
| **Brand & Design System** | [docs/01-brand-and-design-system.md](docs/01-brand-and-design-system.md) | New international luxury brand identity, dual-mode UX, screen inventory, and screen-by-screen specs |
| **Design Tokens (Figma-Ready)** | [design-system/tokens.json](design-system/tokens.json) | W3C/Figma-compatible color, typography, glassmorphism, spacing, and elevation tokens |
| **Database Schema (Migration)** | [database/migrations/001_initial_schema.sql](database/migrations/001_initial_schema.sql) | Production PostgreSQL 16 + PostGIS + pgvector schema across all 21 domains |
| **Multi-Region Seed Data** | [database/seeds/002_global_multi_region_seed.sql](database/seeds/002_global_multi_region_seed.sql) | Demo dataset for India, UAE, UK, and USA with 4-axis property statuses |
| **OpenAPI 3.1 Specification** | [api/openapi.yaml](api/openapi.yaml) | Complete REST API contract, request/response schemas, auth, and idempotency |
| **AI Workforce Catalog** | [ai/agents-catalog.json](ai/agents-catalog.json) | 30+ specialist AI agents with tools, prompts, and Level 1/2/3 execution policies |
| **AI Orchestrator & Governance** | [ai/orchestrator-spec.md](ai/orchestrator-spec.md) | Event-driven orchestration, WhatsApp/Voice flows, and Fair Housing/compliance guardrails |
| **Country Adapters** | [config/country-adapters.json](config/country-adapters.json) | Regulatory, currency, measurement, tax, and data-interoperability rules for IN, AE, GB, US |
| **Epics, Tickets & QA** | [docs/02-epics-tickets-acceptance-tests.md](docs/02-epics-tickets-acceptance-tests.md) | M1–M12 roadmap tickets, user stories, and acceptance test criteria |
| **Security & Deployment** | [docs/03-security-and-deployment.md](docs/03-security-and-deployment.md) | AWS multi-region architecture, GDPR/DPDP compliance, and OpenTelemetry observability |
| **Local Stack** | [infra/docker-compose.yml](infra/docker-compose.yml) | PostGIS + pgvector, Redis, OpenSearch, Redpanda (Kafka), and MinIO (S3) |
| **CI/CD Pipeline** | [infra/github-actions-ci.yml](infra/github-actions-ci.yml) | Lint, typecheck, migration check, OpenAPI validation, and container build |

---

## Phase 1 MVP Applications & Portals

- **Web Platform (`apps/web`, Port `8700`):**
  - `/` — Global Marketplace, Natural Language AI Search, 4-Axis Status Engine, 3D Digital Twin Viewer, Investment Calculator & 24x7 WhatsApp AI Widget
  - `/map` — Global Property Map & Market Intelligence
  - `/portal` — Buyer & Seller Self-Service Portal
  - `/developer` — Developer & Construction OS (Live Unit Matrix)
  - `/marketing` — 18-Agent Content Factory & Ad Budget Studio
  - `/franchise` — Global Franchise & Commission Split Engine
  - `/property-management` — Property Management & Maintenance AI
  - `/workforce` — Workforce QR Attendance & Scheduling
  - `/admin` — Master Admin Control Center
  - `/command-center` — 30+ AI Agents Monitor & Level 2 Approval Queue
- **Core API (`apps/api`, Port `4000`):** TypeScript Express service with PostgreSQL pool + persistent JSON store, multi-role auth, RERA updates, live Brochure/Deck endpoints, and idempotent booking protection (`apps/api/test/api.test.ts`).
- **AI Orchestrator (`apps/ai-orchestrator`, Port `8000`):** Python FastAPI service enforcing Level 1/2/3 governance, consent checks, and AI valuation (`apps/ai-orchestrator/test_orchestrator.py`).
- **Mobile App (`apps/mobile` — Expo Router iOS & Android):** Native luxury app with Marketplace, 4-Axis Status, AI Search, Role-Isolated Login, and Online/Offline Booking (`npm run dev:mobile`).

