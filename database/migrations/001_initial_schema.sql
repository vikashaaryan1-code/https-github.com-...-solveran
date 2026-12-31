-- ============================================================================
-- AURELION — Global AI Real Estate Operating System (AI-REOS)
-- Migration: 001_initial_schema.sql
-- Engine: PostgreSQL 16+ with PostGIS & pgvector
-- All timestamps stored in UTC (TIMESTAMPTZ).
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "vector";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. ENUMS (4-Axis Property Status Engine + Core Domains)
-- ============================================================================

CREATE TYPE transaction_type_enum AS ENUM (
  'SALE', 'RENT', 'LEASE', 'AUCTION', 'OFF_PLAN'
);

CREATE TYPE property_type_enum AS ENUM (
  'APARTMENT', 'VILLA', 'HOUSE', 'PENTHOUSE', 'STUDIO', 'FARMHOUSE',
  'RESIDENTIAL_PLOT', 'AGRICULTURAL_LAND', 'OFFICE', 'RETAIL',
  'INDUSTRIAL', 'WAREHOUSE', 'HOTEL_RESORT', 'MIXED_USE'
);

CREATE TYPE availability_status_enum AS ENUM (
  'AVAILABLE', 'RESERVED', 'UNDER_OFFER', 'UNDER_NEGOTIATION',
  'BOOKING_IN_PROGRESS', 'SOLD', 'RENTED', 'WITHDRAWN',
  'EXPIRED', 'TEMPORARILY_UNAVAILABLE'
);

CREATE TYPE construction_status_enum AS ENUM (
  'PROPOSED', 'PLANNING_APPROVAL', 'APPROVED', 'PRE_LAUNCH', 'LAUNCHED',
  'EXCAVATION', 'FOUNDATION', 'STRUCTURE', 'SUPERSTRUCTURE', 'MEP_WORK',
  'INTERIOR_WORK', 'FINISHING', 'INSPECTION', 'COMPLETION_PENDING',
  'READY_TO_MOVE', 'HANDED_OVER', 'DELAYED', 'SUSPENDED', 'CANCELLED'
);

CREATE TYPE verification_status_enum AS ENUM (
  'UNVERIFIED', 'SUBMITTED', 'VERIFICATION_PENDING', 'IDENTITY_VERIFIED',
  'OWNERSHIP_VERIFIED', 'LEGAL_REVIEW', 'AUTHORITY_VERIFIED',
  'FULLY_VERIFIED', 'REJECTED', 'VERIFICATION_EXPIRED', 'DISPUTED'
);

CREATE TYPE ownership_status_enum AS ENUM (
  'INDIVIDUAL_OWNER', 'JOINT_OWNERSHIP', 'COMPANY_OWNED', 'DEVELOPER_OWNED',
  'AGENT_MANDATED', 'LEASEHOLD', 'FREEHOLD', 'MORTGAGE_REGISTERED',
  'ENCUMBRANCE_CHECK_PENDING', 'TRANSFER_PENDING', 'TITLE_DISPUTED',
  'TRANSACTION_COMPLETED'
);

CREATE TYPE ai_execution_level_enum AS ENUM (
  'LEVEL_1_AUTONOMOUS', 'LEVEL_2_APPROVAL_REQUIRED', 'LEVEL_3_RESTRICTED'
);

CREATE TYPE lead_stage_enum AS ENUM (
  'NEW_LEAD', 'AI_CONTACTED', 'QUALIFIED', 'PROPERTY_MATCHED',
  'PROPERTY_SHARED', 'VIRTUAL_TOUR', 'SITE_VISIT_SCHEDULED',
  'SITE_VISIT_COMPLETED', 'NEGOTIATION', 'OFFER_SUBMITTED',
  'BOOKING', 'AGREEMENT', 'CLOSED_WON', 'CLOSED_LOST'
);

-- ============================================================================
-- 2. IDENTITY & ACCESS CONTROL
-- ============================================================================

CREATE TABLE roles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(64) UNIQUE NOT NULL, -- MASTER_ADMIN, COUNTRY_PARTNER, AGENCY, AGENT, DEVELOPER, BUYER, SELLER, OWNER, TENANT
  name VARCHAR(120) NOT NULL,
  permissions JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  phone_e164 VARCHAR(32),
  full_name VARCHAR(200) NOT NULL,
  preferred_language VARCHAR(16) NOT NULL DEFAULT 'en',
  preferred_currency CHAR(3) NOT NULL DEFAULT 'USD',
  mfa_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  kyc_status VARCHAR(32) NOT NULL DEFAULT 'UNVERIFIED',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE user_roles (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  country_code CHAR(2),
  PRIMARY KEY (user_id, role_id)
);

-- ============================================================================
-- 3. GLOBAL GEOGRAPHY & COUNTRY ADAPTERS
-- ============================================================================

CREATE TABLE countries (
  code CHAR(2) PRIMARY KEY, -- IN, AE, GB, US
  name VARCHAR(120) NOT NULL,
  default_currency CHAR(3) NOT NULL,
  default_area_unit VARCHAR(16) NOT NULL DEFAULT 'SQ_FT', -- SQ_FT | SQ_M
  timezone VARCHAR(64) NOT NULL,
  regulatory_framework JSONB NOT NULL DEFAULT '{}'::jsonb,
  privacy_framework VARCHAR(64) NOT NULL, -- DPDP_2023, UAE_PDPL, UK_GDPR, US_STATE
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE cities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  country_code CHAR(2) NOT NULL REFERENCES countries(code),
  name VARCHAR(120) NOT NULL,
  state_province VARCHAR(120),
  center_point GEOGRAPHY(POINT, 4326),
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE localities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  city_id UUID NOT NULL REFERENCES cities(id) ON DELETE CASCADE,
  name VARCHAR(160) NOT NULL,
  postal_code VARCHAR(32),
  boundary GEOGRAPHY(POLYGON, 4326),
  ai_locality_score NUMERIC(4,2)
);

-- ============================================================================
-- 4. DEVELOPERS, PROJECTS & UNITS
-- ============================================================================

CREATE TABLE developers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_user_id UUID REFERENCES users(id),
  legal_name VARCHAR(200) NOT NULL,
  country_code CHAR(2) NOT NULL REFERENCES countries(code),
  registration_number VARCHAR(120), -- e.g., RERA / DLD ID
  verification_status verification_status_enum NOT NULL DEFAULT 'UNVERIFIED',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  developer_id UUID NOT NULL REFERENCES developers(id),
  country_code CHAR(2) NOT NULL REFERENCES countries(code),
  city_id UUID NOT NULL REFERENCES cities(id),
  name VARCHAR(200) NOT NULL,
  construction_status construction_status_enum NOT NULL DEFAULT 'PROPOSED',
  completion_percentage NUMERIC(5,2) NOT NULL DEFAULT 0.00,
  planned_completion_date DATE,
  revised_completion_date DATE,
  authority_permit_id VARCHAR(120), -- RERA / Trakheesi / Planning Ref
  location GEOGRAPHY(POINT, 4326) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 5. GLOBAL PROPERTY CORE & 4-AXIS STATUS ENGINE
-- ============================================================================

CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(), -- Immutable Global Property ID
  local_property_id VARCHAR(120),
  source_provider_id VARCHAR(80) NOT NULL DEFAULT 'DIRECT',
  country_code CHAR(2) NOT NULL REFERENCES countries(code),
  city_id UUID NOT NULL REFERENCES cities(id),
  locality_id UUID REFERENCES localities(id),
  project_id UUID REFERENCES projects(id),
  owner_id UUID REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  transaction_type transaction_type_enum NOT NULL,
  property_type property_type_enum NOT NULL,

  -- Independent 4-Axis Status Engine
  availability_status availability_status_enum NOT NULL DEFAULT 'AVAILABLE',
  construction_status construction_status_enum NOT NULL DEFAULT 'READY_TO_MOVE',
  verification_status verification_status_enum NOT NULL DEFAULT 'UNVERIFIED',
  ownership_status ownership_status_enum NOT NULL DEFAULT 'ENCUMBRANCE_CHECK_PENDING',

  -- Financials & Specs
  price_amount NUMERIC(16,2) NOT NULL,
  currency CHAR(3) NOT NULL,
  area_value NUMERIC(12,2) NOT NULL,
  area_unit VARCHAR(16) NOT NULL DEFAULT 'SQ_FT',
  bedrooms SMALLINT,
  bathrooms SMALLINT,
  amenities JSONB NOT NULL DEFAULT '[]'::jsonb,
  location GEOGRAPHY(POINT, 4326) NOT NULL,

  -- AI & Search
  ai_estimated_value NUMERIC(16,2),
  ai_valuation_confidence NUMERIC(4,2),
  embedding VECTOR(1536),

  -- Provenance & Freshness
  data_provenance JSONB NOT NULL DEFAULT '{}'::jsonb,
  last_status_confirmed_at TIMESTAMPTZ,
  listing_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_properties_location ON properties USING GIST (location);
CREATE INDEX idx_properties_country_status ON properties (country_code, availability_status, verification_status);
CREATE INDEX idx_properties_embedding ON properties USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

CREATE TABLE property_status_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  axis VARCHAR(32) NOT NULL, -- AVAILABILITY | CONSTRUCTION | VERIFICATION | OWNERSHIP
  previous_value VARCHAR(64),
  new_value VARCHAR(64) NOT NULL,
  changed_by UUID REFERENCES users(id),
  reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE property_media (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  media_type VARCHAR(32) NOT NULL, -- PHOTO | VIDEO | FLOORPLAN_2D | FLOORPLAN_3D | DIGITAL_TWIN
  is_proposed_render BOOLEAN NOT NULL DEFAULT FALSE, -- Distinguishes Proposed 3D vs Actual Site
  url TEXT NOT NULL,
  provider VARCHAR(64), -- S3 | MATTERPORT | THREEJS
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 6. VERIFICATION & EVIDENCE
-- ============================================================================

CREATE TABLE verification_cases (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  country_code CHAR(2) NOT NULL REFERENCES countries(code),
  status verification_status_enum NOT NULL DEFAULT 'SUBMITTED',
  authority_reference VARCHAR(160),
  reviewer_user_id UUID REFERENCES users(id),
  notes TEXT,
  verified_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE evidence_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  verification_case_id UUID NOT NULL REFERENCES verification_cases(id) ON DELETE CASCADE,
  document_type VARCHAR(64) NOT NULL, -- TITLE_DEED | RERA_CERT | TRAKHEESI_QR | EPC | KYC_ID
  storage_uri TEXT NOT NULL,
  checksum_sha256 CHAR(64) NOT NULL,
  version INT NOT NULL DEFAULT 1,
  uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 7. CRM, LEADS, BOOKINGS & SALES
-- ============================================================================

CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  buyer_user_id UUID REFERENCES users(id),
  assigned_agent_id UUID REFERENCES users(id),
  source_channel VARCHAR(64) NOT NULL, -- WHATSAPP | WEB_AI | GOOGLE_ADS | META_ADS | REFERRAL
  stage lead_stage_enum NOT NULL DEFAULT 'NEW_LEAD',
  ai_score SMALLINT NOT NULL DEFAULT 0 CHECK (ai_score BETWEEN 0 AND 100),
  budget_min NUMERIC(16,2),
  budget_max NUMERIC(16,2),
  currency CHAR(3) NOT NULL DEFAULT 'USD',
  preferences JSONB NOT NULL DEFAULT '{}'::jsonb,
  next_followup_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID NOT NULL REFERENCES properties(id),
  lead_id UUID REFERENCES leads(id),
  buyer_user_id UUID NOT NULL REFERENCES users(id),
  idempotency_key VARCHAR(128) UNIQUE NOT NULL,
  booking_amount NUMERIC(16,2) NOT NULL,
  currency CHAR(3) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'PENDING', -- PENDING | CONFIRMED | CANCELLED | EXPIRED
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 8. AI WORKFORCE & APPROVAL GOVERNANCE
-- ============================================================================

CREATE TABLE ai_agents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(64) UNIQUE NOT NULL,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(64) NOT NULL,
  execution_level ai_execution_level_enum NOT NULL,
  allowed_tools JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE ai_agent_runs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  agent_code VARCHAR(64) NOT NULL REFERENCES ai_agents(code),
  trigger_event VARCHAR(120) NOT NULL,
  input_payload JSONB NOT NULL,
  output_payload JSONB,
  status VARCHAR(32) NOT NULL DEFAULT 'RUNNING', -- RUNNING | AWAITING_APPROVAL | COMPLETED | FAILED | BLOCKED
  model_used VARCHAR(64),
  token_cost_usd NUMERIC(10,4),
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

CREATE TABLE ai_approval_queue (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  agent_run_id UUID NOT NULL REFERENCES ai_agent_runs(id) ON DELETE CASCADE,
  action_type VARCHAR(80) NOT NULL,
  proposed_action JSONB NOT NULL,
  decision VARCHAR(32) NOT NULL DEFAULT 'PENDING', -- PENDING | APPROVED | REJECTED
  decided_by UUID REFERENCES users(id),
  decided_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 9. MARKETING, FINANCE, RENTAL, FRANCHISE & AUDIT
-- ============================================================================

CREATE TABLE campaigns (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  country_code CHAR(2) NOT NULL REFERENCES countries(code),
  name VARCHAR(200) NOT NULL,
  channel VARCHAR(64) NOT NULL, -- META | GOOGLE | YOUTUBE | LINKEDIN | TIKTOK
  monthly_budget_cap NUMERIC(14,2) NOT NULL,
  spent_amount NUMERIC(14,2) NOT NULL DEFAULT 0.00,
  currency CHAR(3) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'DRAFT', -- DRAFT | APPROVED | ACTIVE | PAUSED
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE commission_ledgers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id UUID REFERENCES bookings(id),
  recipient_user_id UUID REFERENCES users(id),
  recipient_role VARCHAR(64) NOT NULL, -- PLATFORM | COUNTRY_PARTNER | REGIONAL_PARTNER | AGENCY | CLOSING_AGENT
  share_percentage NUMERIC(5,2) NOT NULL,
  original_amount NUMERIC(16,2) NOT NULL,
  original_currency CHAR(3) NOT NULL,
  settlement_amount NUMERIC(16,2) NOT NULL,
  settlement_currency CHAR(3) NOT NULL,
  fx_rate NUMERIC(14,6) NOT NULL,
  fx_timestamp TIMESTAMPTZ NOT NULL,
  payout_status VARCHAR(32) NOT NULL DEFAULT 'PENDING', -- PENDING | APPROVED | PAID
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE leases (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID NOT NULL REFERENCES properties(id),
  tenant_user_id UUID NOT NULL REFERENCES users(id),
  monthly_rent NUMERIC(14,2) NOT NULL,
  currency CHAR(3) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE work_orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID NOT NULL REFERENCES properties(id),
  reported_by UUID REFERENCES users(id),
  category VARCHAR(64) NOT NULL,
  priority VARCHAR(16) NOT NULL DEFAULT 'MEDIUM', -- LOW | MEDIUM | HIGH | EMERGENCY
  description TEXT NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'OPEN', -- OPEN | ASSIGNED | IN_PROGRESS | RESOLVED
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE franchise_partners (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id),
  tier VARCHAR(32) NOT NULL, -- COUNTRY_MASTER | REGIONAL | CITY_AREA | AGENCY
  country_code CHAR(2) NOT NULL REFERENCES countries(code),
  territory_name VARCHAR(160) NOT NULL,
  kyc_verified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  actor_user_id UUID REFERENCES users(id),
  actor_type VARCHAR(32) NOT NULL, -- HUMAN | AI_AGENT | SYSTEM
  action VARCHAR(120) NOT NULL,
  resource_type VARCHAR(64) NOT NULL,
  resource_id UUID,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE consent_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id),
  country_code CHAR(2) NOT NULL REFERENCES countries(code),
  purpose VARCHAR(80) NOT NULL, -- WHATSAPP_OUTREACH | VOICE_RECORDING | MARKETING | DATA_PROCESSING
  granted BOOLEAN NOT NULL,
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
