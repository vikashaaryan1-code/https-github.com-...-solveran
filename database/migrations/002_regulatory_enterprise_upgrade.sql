-- ============================================================================
-- AURELION — Regulatory, Document Intelligence & Enterprise Hierarchy Upgrade
-- Migration: 002_regulatory_enterprise_upgrade.sql
-- ============================================================================

-- 1. Organization, Multi-Branch & 15-Department Hierarchy
CREATE TABLE IF NOT EXISTS organizations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(200) NOT NULL,
  entity_type VARCHAR(32) NOT NULL, -- HEAD_OFFICE | COUNTRY_HQ | FRANCHISE | SUBSIDIARY
  parent_id UUID REFERENCES organizations(id),
  country_code CHAR(2) REFERENCES countries(code),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS branches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  branch_code VARCHAR(32) UNIQUE NOT NULL,
  organization_id UUID REFERENCES organizations(id),
  name VARCHAR(160) NOT NULL,
  country_code CHAR(2) NOT NULL REFERENCES countries(code),
  state_province VARCHAR(120),
  city VARCHAR(120) NOT NULL,
  manager_user_id UUID REFERENCES users(id),
  monthly_target NUMERIC(16,2) DEFAULT 0,
  status VARCHAR(24) NOT NULL DEFAULT 'ACTIVE',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS departments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(64) UNIQUE NOT NULL,
  name VARCHAR(160) NOT NULL,
  head_user_id UUID REFERENCES users(id)
);

-- 2. Regulatory Jurisdictions & Legal Rules (GRICE)
CREATE TABLE IF NOT EXISTS regulatory_jurisdictions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  country_code CHAR(2) NOT NULL REFERENCES countries(code),
  state_code VARCHAR(32),
  authority_name VARCHAR(200) NOT NULL,
  legal_status JSONB NOT NULL DEFAULT '{}'::jsonb, -- e.g. FinCEN configurable vacatur/appeal state
  last_checked_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Global Document Intelligence & 5-Stage Verification
CREATE TYPE document_verification_stage AS ENUM (
  'UPLOADED',
  'AI_EXTRACTED',
  'STRUCTURALLY_VALID',
  'SOURCE_VERIFIED',
  'LEGALLY_REVIEWED'
);

CREATE TABLE IF NOT EXISTS document_templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  country_code CHAR(2) NOT NULL REFERENCES countries(code),
  state_code VARCHAR(32),
  category VARCHAR(64) NOT NULL, -- RERA_BIHAR | DLD_CONTRACT_A | DLD_CONTRACT_B | DLD_CONTRACT_F | UK_AML | US_PSA
  name VARCHAR(200) NOT NULL,
  source_authority VARCHAR(200) NOT NULL,
  version VARCHAR(32) NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  published_date DATE
);

CREATE TABLE IF NOT EXISTS document_instances (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  uploaded_by UUID REFERENCES users(id),
  document_type VARCHAR(80) NOT NULL,
  country_code CHAR(2) NOT NULL REFERENCES countries(code),
  state_code VARCHAR(32),
  source_authority VARCHAR(200),
  document_number VARCHAR(160),
  verification_stage document_verification_stage NOT NULL DEFAULT 'UPLOADED',
  privacy_classification VARCHAR(32) NOT NULL DEFAULT 'CONFIDENTIAL', -- PUBLIC | INTERNAL | CONFIDENTIAL | RESTRICTED
  version INT NOT NULL DEFAULT 1,
  issue_date DATE,
  expiry_date DATE,
  storage_uri TEXT NOT NULL,
  extracted_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS property_due_diligence (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  overall_clearance VARCHAR(48) NOT NULL DEFAULT 'NOT_ESTABLISHED',
  checklist JSONB NOT NULL DEFAULT '[]'::jsonb,
  reviewed_by UUID REFERENCES users(id),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
