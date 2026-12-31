-- ============================================================================
-- AURELION — Global Multi-Region Demo Seed Data
-- Markets: India (IN), UAE (AE), United Kingdom (GB), United States (US)
-- ============================================================================

-- 1. Countries
INSERT INTO countries (code, name, default_currency, default_area_unit, timezone, privacy_framework, regulatory_framework)
VALUES
  ('IN', 'India', 'INR', 'SQ_FT', 'Asia/Kolkata', 'DPDP_2023', '{"regulator":"RERA","requires_project_id":true,"gst_applicable":true}'::jsonb),
  ('AE', 'United Arab Emirates', 'AED', 'SQ_FT', 'Asia/Dubai', 'UAE_PDPL', '{"regulator":"DLD_RERA","requires_trakheesi_qr":true,"vat_rate":0.05}'::jsonb),
  ('GB', 'United Kingdom', 'GBP', 'SQ_FT', 'Europe/London', 'UK_GDPR', '{"regulator":"NTSELAT","requires_epc":true,"aml_checks":true}'::jsonb),
  ('US', 'United States', 'USD', 'SQ_FT', 'America/New_York', 'US_STATE', '{"standard":"RESO_WEB_API","fair_housing":true,"state_licensing":true}'::jsonb)
ON CONFLICT (code) DO NOTHING;

-- 2. Roles
INSERT INTO roles (code, name, permissions)
VALUES
  ('MASTER_ADMIN', 'Global Master Admin', '["*"]'::jsonb),
  ('COUNTRY_PARTNER', 'Country Master Franchise', '["franchise.manage","listings.verify","finance.view"]'::jsonb),
  ('DEVELOPER', 'Property Developer', '["projects.manage","units.manage","bookings.view"]'::jsonb),
  ('AGENCY', 'Brokerage Agency', '["agents.manage","leads.route","campaigns.manage"]'::jsonb),
  ('AGENT', 'Real Estate Agent', '["leads.work","visits.schedule","listings.create"]'::jsonb),
  ('BUYER', 'Property Buyer / Investor', '["listings.search","tours.view","offers.submit"]'::jsonb)
ON CONFLICT (code) DO NOTHING;

-- 3. Cities
INSERT INTO cities (id, country_code, name, state_province, center_point)
VALUES
  ('11111111-1111-1111-1111-111111111101', 'IN', 'Mumbai', 'Maharashtra', ST_SetSRID(ST_MakePoint(72.8777, 19.0760), 4326)::geography),
  ('11111111-1111-1111-1111-111111111102', 'AE', 'Dubai', 'Dubai', ST_SetSRID(ST_MakePoint(55.2708, 25.2048), 4326)::geography),
  ('11111111-1111-1111-1111-111111111103', 'GB', 'London', 'Greater London', ST_SetSRID(ST_MakePoint(-0.1276, 51.5072), 4326)::geography),
  ('11111111-1111-1111-1111-111111111104', 'US', 'Miami', 'Florida', ST_SetSRID(ST_MakePoint(-80.1918, 25.7617), 4326)::geography)
ON CONFLICT (id) DO NOTHING;

-- 4. Demo Properties across IN, AE, GB, US (Independent 4-Axis Statuses)
INSERT INTO properties (
  id, local_property_id, source_provider_id, country_code, city_id, title,
  transaction_type, property_type,
  availability_status, construction_status, verification_status, ownership_status,
  price_amount, currency, area_value, area_unit, bedrooms, bathrooms,
  amenities, location, ai_estimated_value, ai_valuation_confidence, last_status_confirmed_at
)
VALUES
  (
    '22222222-2222-2222-2222-222222222201', 'MH-RERA-P5190001', 'DIRECT', 'IN',
    '11111111-1111-1111-1111-111111111101',
    'Sea-View Penthouse, Worli Sea Face, Mumbai',
    'SALE', 'PENTHOUSE',
    'AVAILABLE', 'READY_TO_MOVE', 'AUTHORITY_VERIFIED', 'FREEHOLD',
    185000000.00, 'INR', 4200, 'SQ_FT', 4, 5,
    '["private_pool","concierge","ev_charging","sea_view"]'::jsonb,
    ST_SetSRID(ST_MakePoint(72.8152, 19.0022), 4326)::geography,
    182000000.00, 0.91, NOW()
  ),
  (
    '22222222-2222-2222-2222-222222222202', 'DLD-TRK-994821', 'DIRECT', 'AE',
    '11111111-1111-1111-1111-111111111102',
    '3BR Signature Villa with Private Pool, Dubai Hills Estate',
    'SALE', 'VILLA',
    'AVAILABLE', 'READY_TO_MOVE', 'FULLY_VERIFIED', 'FREEHOLD',
    2850000.00, 'AED', 3450, 'SQ_FT', 3, 4,
    '["private_pool","smart_home","near_schools","garden"]'::jsonb,
    ST_SetSRID(ST_MakePoint(55.2450, 25.1060), 4326)::geography,
    2890000.00, 0.94, NOW()
  ),
  (
    '22222222-2222-2222-2222-222222222203', 'UK-EPC-A-4410', 'AUTHORIZED_PARTNER', 'GB',
    '11111111-1111-1111-1111-111111111103',
    'Mayfair Heritage Townhouse Suite, London W1K',
    'SALE', 'APARTMENT',
    'UNDER_OFFER', 'READY_TO_MOVE', 'OWNERSHIP_VERIFIED', 'LEASEHOLD',
    3400000.00, 'GBP', 2150, 'SQ_FT', 3, 3,
    '["porter","period_features","elevator"]'::jsonb,
    ST_SetSRID(ST_MakePoint(-0.1502, 51.5095), 4326)::geography,
    3350000.00, 0.88, NOW()
  ),
  (
    '22222222-2222-2222-2222-222222222204', 'RESO-MIA-88321', 'RESO_WEB_API', 'US',
    '11111111-1111-1111-1111-111111111104',
    'Brickell Bayfront Off-Plan Residence — Tower B',
    'OFF_PLAN', 'APARTMENT',
    'AVAILABLE', 'SUPERSTRUCTURE', 'VERIFICATION_PENDING', 'DEVELOPER_OWNED',
    1950000.00, 'USD', 1980, 'SQ_FT', 3, 3,
    '["bay_view","marina","spa","3d_digital_twin"]'::jsonb,
    ST_SetSRID(ST_MakePoint(-80.1912, 25.7580), 4326)::geography,
    1985000.00, 0.84, NOW()
  )
ON CONFLICT (id) DO NOTHING;

-- 5. Core AI Agents Seed
INSERT INTO ai_agents (code, name, category, execution_level, allowed_tools)
VALUES
  ('WHATSAPP_AGENT', '24x7 Multilingual WhatsApp Agent', 'SALES', 'LEVEL_1_AUTONOMOUS', '["search_properties","check_calendar","create_lead","send_whatsapp"]'::jsonb),
  ('VALUATION_AGENT', 'AI Property Valuation Agent', 'INTELLIGENCE', 'LEVEL_1_AUTONOMOUS', '["fetch_comps","run_valuation_model"]'::jsonb),
  ('VERIFICATION_AGENT', 'Property Verification Agent', 'COMPLIANCE', 'LEVEL_2_APPROVAL_REQUIRED', '["ocr_document","query_rera_dld","flag_discrepancy"]'::jsonb),
  ('AD_BUDGET_AGENT', 'Ads & Budget Optimization Agent', 'MARKETING', 'LEVEL_2_APPROVAL_REQUIRED', '["propose_campaign","reallocate_within_cap"]'::jsonb),
  ('FINANCE_PAYOUT_AGENT', 'Commission & Payout Agent', 'FINANCE', 'LEVEL_3_RESTRICTED', '["calculate_splits","draft_payout_batch"]'::jsonb)
ON CONFLICT (code) DO NOTHING;
