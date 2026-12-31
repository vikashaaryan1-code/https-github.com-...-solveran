# 01 — Brand Identity, Design System & Screen Specifications

## 1. International Luxury Brand Recommendation

Per your decision to create a new international luxury brand while keeping **Akul Dravin Realty** as the parent group:

- **Recommended Brand Name:** **AURELION** (`aurelion.global` / `Aurelion — Global AI Real Estate OS`)
- **Endorsement Line:** *An Akul Dravin Realty Group Platform*
- **Why Aurelion:** Evokes gold/luxury (*aurum*), timeless architectural authority, and global pronunciation clarity across India, UAE, UK, USA, and Europe.
- **Alternative Brand Names (if you prefer another option):**
  1. **VERIDIAN** — Emphasizes trust, verification, and global green/sustainable estates.
  2. **DRAVIN GLOBAL** — Direct international luxury extension of the parent name.
  3. **SOVEREIGNTY AI** / **KESTREL ESTATES** — Ultra-high-net-worth private client positioning.

---

## 2. Dual-Mode Visual Architecture

1. **Public Marketplace Mode (Light-First, Editorial Luxury):**
   - Background: Pearl White (`#FAFAFA`), Card Surface: Pure White (`#FFFFFF`) with subtle `1px solid rgba(11,19,43,0.08)` borders.
   - Primary Accents: Midnight Navy (`#0B132B`) & Champagne Gold (`#D4AF37`).
   - Focus: Large cinematic property imagery, 3D Digital Twin entry points, natural-language AI search bar, and the 4-axis **Property Status Engine**.
2. **Business OS & AI Command Center Mode (Dark/Light Adaptive, Data-Dense):**
   - Background: Deep Graphite (`#0F172A`), Elevated Glass Panels: Frosted Glass (`rgba(15, 23, 42, 0.72)` with `backdrop-filter: blur(16px)`).
   - AI Telemetry Accent: Electric Blue (`#2563EB`) & Cyan (`#06B6D4`).
   - Focus: Real-time KPIs, CRM pipelines, 30+ AI Agent execution logs, Ad budget utilization, Developer inventory grids, and Finance ledgers.

---

## 3. Property Status Engine UI Component (Mandatory on Every Listing)

Every property card and detail page renders **4 independent status pills** (never a single misleading "Verified" badge):

| Axis | Example Values | Visual Rule |
| :--- | :--- | :--- |
| **Listing Availability** | `Available`, `Reserved`, `Under Offer`, `Under Negotiation`, `Booking in Progress`, `Sold`, `Rented`, `Withdrawn`, `Expired` | Color-coded status dot + label |
| **Verification** | `Unverified`, `Verification Pending`, `Identity Verified`, `Ownership Verified`, `Authority Verified` (e.g. RERA/DLD QR), `Fully Verified`, `Disputed` | Country-specific authority badge + last checked timestamp |
| **Construction** | `Proposed`, `Approved`, `Foundation`, `Superstructure`, `Finishing`, `Ready to Move`, `Handed Over`, `Delayed` | Progress % bar for off-plan; explicit label separating **Proposed 3D** vs **Actual Site Progress** |
| **Ownership & Title** | `Freehold`, `Leasehold`, `Individual Owner`, `Developer Owned`, `Mortgage Registered`, `Title Disputed` | Tooltip explaining legal tenure |

---

## 4. Complete Screen Inventory & Specifications

| Portal / App | Screen Count | Key Screens & Core Functional Requirements |
| :--- | :---: | :--- |
| **Public Website** | 25+ | Home (AI Search + Country Selector), Buy/Rent/Sell/Invest, New Projects, Off-Plan, Commercial, Land, Luxury, International, Auction, Interactive Global Map, Property Detail (4-Axis Status + 3D Twin + Valuation + Investment Calc), AI Assistant, Mortgage Calc, Agents/Agencies/Developers Directories, Market Intelligence, News/AEO Guides |
| **Buyer Portal** | 12+ | Saved Searches & Alerts, Shortlist & Side-by-Side Compare, Virtual Tour History, Site Visit Calendar, Offer & Negotiation Tracker, Booking & Document Vault, Financing Pre-Check |
| **Seller Portal** | 10+ | Guided Listing Wizard, AI Photo/Doc Analyzer, Ownership Evidence Upload, Verification Tracker, Price & Status Controls, Lead Inquiries, Offer Review |
| **Agent Portal** | 15+ | Today's AI Brief, Lead Inbox (0–100 AI Score), Omnichannel Thread (WhatsApp/Voice/Email), Automated Follow-up Queue, Site Visit Scheduler, Brochure & Price-List Generator, Commission Tracker |
| **Agency Portal** | 15+ | Team Roster & Attendance (QR/Schedule), Round-Robin Lead Routing, Agency Listings, Campaign ROI Dashboard, Revenue & Split Ledger, Compliance & License Alerts |
| **Developer Portal** | 18+ | Company & Project Setup, Tower/Floor/Unit Matrix (Real-time Sync), Payment Plans, Construction Milestone & Photo Logs, Channel Partner Network, Booking & Agreement Pipeline |
| **Franchise Portal** | 12+ | Territory Map, Sub-Partner Onboarding & KYC, Royalty & Commission Split Rules, Partner Wallet & Payouts, Regional Performance Leaderboard |
| **Property Manager** | 12+ | Portfolio Occupancy, Lease Lifecycle, Automated Rent Collection, AI Maintenance Triage & Work Orders, Vendor Dispatch, Owner Statements |
| **Tenant Portal** | 10+ | Rental Applications, E-Sign Lease, Rent Payments & Receipts, Maintenance Ticket (Photo/Video Upload), Renewal Requests, Move-In/Out Inspections |
| **AI Command Center** | 12+ | 30+ Agent Fleet Monitor, Orchestrator Event Stream, Level 2 Approval Queue (Human-in-the-Loop), Content Factory Studio (18 Agents), Ad Budget Guardrails, Prompt & Policy Audit |
| **Finance Portal** | 12+ | Multi-Currency Ledger, Invoice Generator, Commission Split Engine, Payout Approvals, Tax/GST/VAT Rules, Refund & Reconciliation Queue |
| **Master Admin** | 25+ | Global Overview (Drill-down KPIs), Country Adapter Configs, Verification Queue, Compliance & Privacy (GDPR/DPDP), Integration Health, Security & Immutable Audit Logs |

### Key Screen Specification: Property Detail Page (PDP)
1. **Above the Fold:** Gallery + 3D Digital Twin toggle (`Proposed 3D` vs `Actual Progress`), Price in local & user-selected currency, 4-Axis Status Bar, Primary CTAs (`Book Visit`, `Ask AI Agent`, `Make Offer`).
2. **Intelligence Tabs:** Overview, Floor Plans (2D/3D), Construction Timeline (if off-plan), AI Valuation & Investment Calculator (Gross/Net Yield, 5/10-yr projection with explicit assumptions), Neighborhood & Map (Schools, Metro, Hospitals), Verification & Provenance Record.
3. **Sticky Conversion Rail:** Assigned Verified Agent/Developer card + instant WhatsApp/AI Assistant trigger.
