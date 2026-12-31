# 03 — Security, Compliance, Observability & Deployment Architecture

## 1. Cloud & Multi-Region Architecture (AWS)
- **Compute:** ECS Fargate / EKS running Next.js (Frontend), NestJS (Core API Gateway & Business Services), and Python FastAPI (AI Orchestrator & Valuation Engine).
- **Data Layer:** Amazon RDS PostgreSQL 16 (Multi-AZ) with PostGIS + pgvector, ElastiCache Redis, Amazon OpenSearch, Amazon MSK (Kafka), and S3 (encrypted with KMS + versioning for `evidence_records`).
- **Edge & Security:** CloudFront + AWS WAF + Shield, OAuth2/OIDC (Cognito/Auth0/Keycloak), Secrets Manager.

## 2. Security & Privacy Controls
- **Encryption:** TLS 1.3 in transit; AES-256 KMS at rest for PII, title documents, and financial records.
- **Immutability:** `audit_logs`, `property_status_events`, and `commission_ledgers` are append-only (no `DELETE` or `UPDATE` on historical ledger entries).
- **Privacy Compliance:**
  - **India:** DPDP Act 2023 consent & data principal rights workflows.
  - **UK / EU:** UK GDPR / GDPR data export & erasure (subject to statutory financial retention).
  - **UAE:** UAE PDPL & DLD/RERA advertising permit rules.
  - **USA:** Fair Housing Act non-discrimination filters + state privacy opt-outs.
- **Idempotency:** All booking (`POST /bookings`) and payment (`POST /payments`) endpoints require `Idempotency-Key` headers backed by Redis + unique DB constraints to prevent double-booking or duplicate charges.

## 3. Observability & Non-Functional Targets
- **Telemetry:** OpenTelemetry SDK across NestJS and FastAPI exporting traces, metrics, and structured JSON logs to Grafana/Datadog/CloudWatch.
- **SLO Targets:**
  - `99.9%` monthly service availability.
  - Core property search (`GET /api/v1/properties`) `p95 < 500ms`.
  - Zero duplicate bookings under concurrent load.
