# SparkPlan - Roadmap

**Last Updated:** 2026-12-19

## Current Phase: 3.14 (PE-review NEC correctness + cron storage fix) - ✅ COMPLETE 2026-09-27

## Latest Completed Phase: 3.14 (PRs #118, #119, #120, #122, #123 merged 2026-07-09 → 2026-09-27)
## Also Recently Shipped: 3.13 (panel-PDF demand + CI gate) + 3.12 (Sprint 2C M2) + 3.11 (220.83 routing) + 3.10 (Sprint 2C M1) + 3.9 (Sprint 2B) + 3.8 (T&M Billing) + 3.7 (Estimating) + 3.6 (Permits) — all complete or Phase 1 implemented (May 2026)
## Sprint 2A: ✅ COMPLETE (19/19 findings; 5 themed PRs merged)
## Sprint 2B: ✅ COMPLETE (4 PRs merged — PR #45 + PR #47 + PR #49 + PR #51 Orlando manifest scaffold)
## Sprint 2C M1: ✅ COMPLETE 2026-05-14 (PR #54 engine + PR #56 4 manifests — Pompano / Miami-Dade / Davie / Hillsborough-Tampa)
## Sprint 2C M2: ✅ COMPLETE 2026-05-16 (6 PRs merged #70–#75 — Orlando-populate + 4 Tier 1 AHJs + flexibility gaps)
## Sprint 2C M3: ✅ COMPLETE 2026-05-17 (3 stacked PRs #79/#80/#81 — Existing/New construction end-to-end across SF / MF / Commercial)

---

## Phase 3.14: PE-review NEC correctness + cron storage fix - ✅ COMPLETE 2026-09-27

Five PRs (2026-07-09 → 2026-09-27). Four came out of PE review of packet output and fix NEC correctness: the math or citations were wrong on documents that get stamped. The fifth fixed a database-storage problem that would have made the DB read-only. Each NEC fix has a row in the Mistake Ledger (`docs/MISTAKE_LEDGER.md`) and a write-up in `docs/solutions/`.

| PR | Status | What it shipped |
|---|---|---|
| **PR #118** (NEC 220.87(2) measured demand + agent operating manual) | ✅ Merged 2026-07-09 (`44ca8bc`) | Measured demand (`utility_bill` / `load_study`) now taken at 125% per 220.87(2). Before, it was used direct, understating existing load (the unsafe direction). The fix touches 3 sites that must stay in sync: `serviceUpgrade.ts`, `NEC22087NarrativePage`, `multiFamilyEV.ts`. Also: CLAUDE.md rewritten as an operating manual, 4 subsystem skills, `docs/solutions/`. |
| **PR #119** (Cron maintenance) | ✅ Merged 2026-09-21 (`e8919bc`) | DB was at 376 / 500 MB (Free-plan read-only ceiling), 95% of it cron/pg_net bookkeeping. `support-inbound-poll` now runs `*/5`, with a 7-day prune of `cron.job_run_details` and a weekly `VACUUM FULL`. DB down to 27 MB after a one-off repair. |
| **PR #120** (220.87 help text + method label) | ✅ Merged 2026-09-27 (`76a5ebf`) | Generator form copy stated the multiplier rule backwards; the `calculated` label cited 220.82/220.84 for every occupancy. Copy-only. |
| **PR #122** (Narrative cites the Part that ran) | ✅ Merged 2026-09-27 (`94bf7a6`) | E-102 cites the runtime references from the calculation (`summarizeCalculationRefs`): Part IV only when 220.84 actually ran, otherwise Part III with the applied sections. No numbers change. |
| **PR #123** (EVSE load follows NEC edition) | ✅ Merged 2026-09-27 (`de2b151`) | FL = NEC 2020, which has no §220.57. Per-EVSE load = nameplate on 2020, max(7,200 VA, nameplate) on 2023, both at 100%. Single source `data/nec/evse-load.ts`; edition resolved via `resolveNecEdition()`. New projects default to NEC 2020. |

**Open follow-ups**:
1. ~~**#121**: single-family E-101 vs E-102 existing-load method mismatch.~~ Fixed 2026-10-13 (`fix/sf-e102-dwelling-optional-method`): E-102 uses 220.83/220.82 like E-101. EVSE follow-up fixed 2026-10-14 (`fix/sf-optional-method-evse-100pct`): EVSE at `getEvseLoadVA` in the 220.82/220.83 bucket (2023 floor included), no continuous ×1.25 in the single-family calc (PE ruling).
2. Playwright packet-verification pass on `new 4-plex` + a single-family existing project. Left unchecked in the #122 / #123 test plans.
3. The chatbot prompts still default to "2023 edition unless specified" (`services/geminiService.ts`).
4. FBC 9th Ed. takes effect 2026-12-31. Update the manifests' `necEdition` once its NEC edition is confirmed.

---

## Phase 3.13: Post-Sprint-2C panel-PDF demand surfacing + type baseline + CI gate - ✅ COMPLETE 2026-05-24

Six PRs over two days (2026-05-23 + 2026-05-24) close out three independent threads deferred during Sprint 2C: a tsc baseline at 447 errors with no CI gate to enforce it, panel-schedule PDF pages that showed only raw connected-load sums with no NEC-demand reference for AHJ reviewers, and the in-app per-load-type NEC 220 breakdown that lived nowhere in the printed packet. After this phase, the panel-schedule PDF is in a fundamentally different posture — every panel surfaces the NEC-applied demand inline with a per-load-type audit table, and the type system is locked at 0 errors with CI enforcement.

| PR | Status | What it shipped |
|---|---|---|
| **PR #94** (Type baseline cleanup) | ✅ Merged 2026-05-23 | Eliminates all 447 tsc baseline errors. Mostly mechanical (missing annotations, optional-chain narrowing). Surfaced one real bug (`MultiFamilyEVInput.evChargersPerUnit` stale field that Vite's transpile-only build had silently shipped past). |
| **PR #95** (CI tsc gate) | ✅ Merged 2026-05-23 | First GitHub Actions workflow in the repo. Runs `tsc --noEmit` + `npm run build` + `npm test` on every push / PR to main. Tsc gate is the load-bearing addition — Vite skips type validation, so without this the 0-error baseline drifts. |
| **PR #96** (Regen database.types.ts) | ✅ Merged 2026-05-23 | Replaces PR #94's hand-patched dedup with a fresh Supabase MCP regen. 31-line diff vs hand-patched proves the dedup was correct. Surfaced a Postgres-enums > CHECK-constraints lesson for future schema. |
| **PR #97** (Panel PDF demand display) | ✅ Merged 2026-05-23 | Threads `calculateAggregatedLoad` into the renderer. Three Load Summary modes by panel type: dwelling unit (5-col card with General@Tiered + Climate@100%), aggregator/EVEMS-clamped (4-col with NEC article inline), default. Consolidates former separate Dwelling Demand Breakdown card to eliminate page-overflow. |
| **PR #98** (Demand on every panel + NEC 220 audit table) | ✅ Merged 2026-05-24 | Loosens trigger so commercial sub-panels also surface Demand kVA/Amps. Adds compact per-load-type breakdown table sourced from `aggregatedLoad.demandBreakdown` (5 cols: Type / Connected / Demand / Factor / NEC). Layout tightening recovered ~80pt — `tableRow.paddingVertical 4→2.5` × 21 rows = 31.5pt is the load-bearing change. |
| **PR #99** (NEC 220.82/.83 dwelling breakdown) | ✅ Merged 2026-05-24 | Same audit-table treatment on dwelling panels. Title routes 220.82 (new construction) vs 220.83 (existing) by `showExistingNewMarkers`. Breakdown table renders tier-split explicitly (`first 10 kVA @ 100%` + `remainder @ 40%`) with Climate row at `220.60` for non-coincident HVAC. |

**Inspector ergonomics shift**: AHJ reviewer no longer flips between panel page and Load Calculation Summary to verify bus rating compliance. The NEC 220 cascade application now appears on the same page as the panel schedule. Time-to-permit-approval savings accumulate across the AHJ's review queue.

**No DB migrations.** All six PRs are pure-code: type cleanup, CI infrastructure, types regen, and PDF rendering changes. Backward compat preserved everywhere.

**Visual proofs in `example_reports/`** (regeneratable via `E2E_DUMP_PDFS=1 npm test`):
- `Permit_Packet_MF_EV_Existing_2026-05-17.pdf` — multifamily packet with MDP + H1 sub-panel pages showing aggregator card + breakdown table
- `PanelSchedule_Dwelling_Existing_22083.pdf` — single-page dwelling MDP with NEC 220.83 card + tier-split breakdown
- `PanelSchedule_Dwelling_New_22082.pdf` — same fixture rendered as new-construction (NEC 220.82 routing)

**Open follow-ups** (documented in `docs/SESSION_LOG.md`):
1. STRATEGIC_ANALYSIS.md + DISTRIBUTION_PLAYBOOK.md feature-inventory sweep (still owed from prior session — needs the audit-breakdown story added as a competitive differentiator since no competing SaaS surfaces the NEC 220 cascade on the panel page itself).
2. Commercial demand-factor coverage extension — specialty loads (welders @ NEC 220.55, restaurant kitchen equipment @ 220.56) currently bucket into "Other @ 100%". Not wrong but conservative.
3. Migrate CHECK-constrained text columns to Postgres enums — surfaced by PR #96 (`cover_mode` is the known one).
4. Apply audit-breakdown pattern to other multi-rule results — short circuit AIC, voltage drop, conductor sizing all render as single numbers without per-rule visibility.

---

## Phase 3.12: AHJ Coverage Expansion + Manifest Reuse Flexibility (Sprint 2C M2) - ✅ COMPLETE 2026-05-16

Closes two gaps that surfaced once Sprint 2C M1 landed: (1) the FL pilot AHJs only covered ~30% of the metro populations they're in (Orlando-metro alone has 30+ AHJs; we'd modeled 1), and (2) contractors in unmodeled cities could fall back to all-on defaults but couldn't reuse an existing manifest as a starting template without misrepresenting their AHJ on the cover sheet. M2 ships 4 new AHJ manifests (Tier 1 from the audit) **plus** 3 UX flexibility gaps so every unmodeled FL city is one dropdown click away from a workable packet. After M2, ~9 AHJs cover ~3.5M FL population directly; the unmodeled tail is unblocked by template reuse.

| PR | Status | Closes |
|---|---|---|
| **PR #70** (Orlando manifest populate) | ✅ Merged | Backports Sprint 2C M1's requirements[] schema onto Orlando's manifest (PR #56 missed it). 17 reqs + 28 tests. |
| **PR #71** (Manifest flexibility gaps) | ✅ Merged | Gap 1: `manifest_template_id` separation from `jurisdiction_id`. Gap 2: artifact-slot toggle UI. Gap 3: per-project string overrides for `general_notes` / `code_references` / `sheet_id_prefix`. 19 tests. |
| **PR #72** (City of Miami manifest) | ✅ Merged | Biggest single-AHJ gap in FL (~440k pop). Independent of Miami-Dade County RER. HVHZ ON. 17 reqs + 44 tests. |
| **PR #73** (Orange County unincorporated manifest) | ✅ Merged | Closes Orlando-metro gap. NOC threshold = $2,500 (lower than statewide $5k). NOT in HVHZ. 15 reqs + 33 tests. |
| **PR #74** (City of St. Petersburg manifest) | ✅ Merged | Closes Tampa Bay gap. NOT in HVHZ, IS in Wind-Borne Debris Region 140 mph. 24 reqs + 51 tests. |
| **PR #75** (Jacksonville/Duval consolidated manifest) | ✅ Merged | Largest untouched FL market (~920k pop). First North-FL AHJ. NOT in HVHZ. 25 reqs + 44 tests. |

**Coverage delta**: 5 → 9 AHJs registered; ~2.3M → ~3.5M FL population served directly; every other FL city unblocked via Gap 1's manifest-template dropdown.

**No DB migrations.** Sprint 2C M2 is pure data + UI extensions on existing jsonb. Backward compat preserved — projects without manifest_template_id or string-overrides behave IDENTICALLY to today.

**Open follow-ups** (non-blocking, documented in per-AHJ research docs + sprint doc): 4 Beaches munis around Jacksonville; Pinellas surrounding munis (Clearwater / Largo / Dunedin); Tier 2 AHJs (Fort Lauderdale, Miami Beach, Coral Gables, Hialeah, Sanford, Naples/Cape Coral); ~10 phone-call research-gap closures; pre-commit conflict-marker hook (one orphan marker leaked through to build during this sprint's sequential merges).

---

## Phase 3.11: NEC 220.83 routing for existing dwellings - ✅ COMPLETE (May 2026)

Residential dwelling load calculations now route through **NEC 220.83** (Optional Method for Existing Dwelling Units — 8 kVA / 40% general-loads knee + HVAC additive) when the project's Project Status is set to *Existing Construction*. New construction continues to use NEC 220.82. The previously confusing three-option Permit Scope dropdown is promoted into a single **Project Status** field in General Information; the `'service-upgrade'` union value collapses into the existing `scope_flags.service_upgrade` checkbox, which is what H17 exemption screening and the packet narrative already keyed off.

| PR | Status | Closes |
|---|---|---|
| **PR #61** (220.83 routing + Project Status UX) | ✅ MERGED 2026-05-15 (`a9d4c9a`) | `existingDwelling` flag on `SingleFamilyInput`; bucket post-processor handles both 220.82 (10 kVA knee) and 220.83 (8 kVA knee) with shared code; NEC labels corrected (220.82 is Optional, not Standard); true 220.82 Optional Method opt-in via `dwelling_calc_mode` setting; `is_proposed` flag on circuits; Proposed New Loads workflow with voltage/continuous on `LoadTemplate` + `otherAppliances` |
| **PR #64** (JurisdictionRequirements PDF font fix) | ✅ MERGED 2026-05-15 (`405c7b9`) | Permit packet generation crashed on commercial packets — react-pdf inheritance composed `Helvetica-Bold + italic` (no registered variant) when fail-severity rows nested an italic location string. Fix: explicit `fontFamily: 'Helvetica'` on `itemLocation` |
| **PR #65** (Panel Summary + Playwright + EL-101 follow-up) | ⏳ Open | Panel Summary derives dwelling-MDP connected/demand from actual circuits (matches Dwelling Calc 48.0 / 28.1 / 117 A instead of the stale 51.8 / 29.6 / 123.5); Playwright scaffold + NEC 220.83 smoke spec + 4 in-process PDF tests (769 total, was 748); EL-101 Load Calculation Summary PDF routes dwelling MDPs through `calculateDwellingPanelDemand` |

**Migrations applied** (via Supabase MCP, project `ioarszhzltpisxsxrsgl`):
- `20260514_circuit_is_proposed.sql` (PR #61) — adds `is_proposed BOOLEAN DEFAULT false` to `circuits`; drives permit-packet existing/new circuit marking.

**Test count:** 748 passing post-PR #61; 769 once PR #65 merges. Build green.

---

## Phase 3.10: AHJ Compliance Audit Sprint 2C M1 - ✅ COMPLETE (May 2026)

Closes Sprint 2C M1. The previously decorative page-12 jurisdiction checklist is now driven by a **pure-function engine** that walks an AHJ manifest's `requirements[]` against the packet AST and emits per-item `pass` / `warn` / `fail` / `na` severity with sheet-ID locators. **4 new AHJ manifests** (Pompano Beach, Miami-Dade County RER unincorporated, Town of Davie, Hillsborough County + City of Tampa joint) join Orlando in the registry; each exercises a different architectural axis baked into `AHJContext` at PR-4 time, validating the "no engine changes per new AHJ" extensibility property.

| PR | Status | Closes |
|---|---|---|
| **PR #54** (engine + renderer + sheetIdPrefix plumbing) | ✅ MERGED 2026-05-14 (`e6d9133`) | `services/jurisdictionChecklist/checklistEngine.ts::evaluatePacket()` (pure; never throws; predicate throws degrade to `severity: 'na'`); engine-driven `JurisdictionRequirementsPages` renderer with summary banner + per-category grouping + sheet-ID locators; `manifest.sheetIdPrefix` plumbing with `SheetDiscipline` widened to `'EL' \| 'ES'` for Miami-Dade |
| **PR #56** (4 AHJ manifests populated) | ✅ MERGED 2026-05-14 (`a4bf21a`) | Pompano Beach (22 reqs — HOA + Fire Review SFR-excluded H22 + 3-form Broward intake + Zoning Compliance); Miami-Dade RER unincorporated (22 reqs — `subjurisdiction` axis + NEC-edition-per-buildingType H34 + `sheetIdPrefix: 'EL-'` H20); Town of Davie (14 reqs — commercial-only Knox-box H27 + bollard H28 + shutdown shunt H29); Hillsborough/Tampa joint (21 reqs — residential trade-permit lane H31 bypasses full plan review for SFR + contractor_exemption) |
| **PR #53** (F8 — RLS on jurisdictions) | ✅ MERGED 2026-05-13 (`c86581c`) | `20260513022548_enable_rls_on_jurisdictions.sql` enables RLS before Sprint 2C M1 populates the table. F8 closed. |

**Findings closed:** M1 (jurisdiction-checklist engine ships), H20 (Miami-Dade `EL-` sheetIdPrefix plumbing), H22 (Pompano Fire Review SFR-excluded), H27/H28/H29 (Davie commercial Knox-box / bollard / shutdown shunt), H31 (Hillsborough residential trade-permit lane), H34 (Miami-Dade NEC-edition-per-buildingType). F8 closed (RLS on jurisdictions).

**Open research gaps** (none block manifest correctness):
- Hillsborough/Tampa Knox-box stance unresolved pending FM phone calls
- H36 HillsGovHub intake-category ambiguity
- Miami-Dade NEC-edition confirmation optional

**Test count:** 22 new engine tests in PR #54; ~101 new manifest tests across 4 new test files in PR #56 (`pompanoManifest.test.ts`, `miamiDadeManifest.test.ts`, `davieManifest.test.ts`, `hillsboroughTampaManifest.test.ts`). Build green.

---

## Phase 3.9: AHJ Compliance Audit Sprint 2B - ✅ COMPLETE (May 2026)

User-supplied artifacts (site plans, cut sheets, NOC, HOA letters, fire-stopping schedules, manufacturer data, HVHZ wind-anchoring) now upload through the SparkPlan UI and splice into the generated permit packet behind SparkPlan-themed title sheets, with continuous sheet-ID stamping across the merged document. PR #51 closes Sprint 2B by adding the Orlando manifest scaffold + AHJ-aware visibility (two-layer model: manifest defaults + user overrides) + 6 new artifact_types reserved for Sprint 2C AHJs. This is also the architectural foundation Sprint 3 needs — `pdf-lib` is the same library that does PAdES digital signing for PE seals.

| PR | Status | Closes |
|---|---|---|
| **PR #45** (foundation) | ✅ MERGED 2026-05-11 | `pdf-lib` dependency + `project_attachments` table + sheet ID discipline prefixes (E / C / X / M / P / S / A) + `nextSheetId` allocator |
| **PR #47** (upload UI) | ✅ MERGED 2026-05-11 | `useProjectAttachments` hook + `AttachmentUploadCard` + `PermitPacketGenerator` integration (8 upload slots) |
| **PR #49** (merge engine) | ✅ MERGED 2026-05-12 (`fce6275`) | `mergePacket` + `stampSheetIds` + `compositeTitleBlock` (pure pdf-lib functions); `AttachmentTitleSheet` + `AttachmentTitleBlock` (size-aware react-pdf, Letter→ARCH D); 3-mode cover (`separate` / `overlay` / `none`); per-upload `custom_sheet_id` + `discipline_override`; H19 HVHZ artifact_type |
| **PR #51** (PR-4 Orlando manifest scaffold) | ✅ MERGED 2026-05-13 (`18985e5`) | `data/ahj/types.ts` (AHJManifest + 4-axis AHJContext) + `data/ahj/orlando.ts` (City of Orlando manifest) + `data/ahj/visibility.ts` (two-layer visibility math) + `data/ahj/registry.ts` (case-insensitive AHJ lookup) + 6 new artifact_types reserved for Sprint 2C; per-AHJ wiring of H5/H6/H7/H8/H16 against Orlando |

**Findings closed:** H5 (NOC — Orlando wired for non-SFR via FL Statute 713 predicate), H6 (HOA letter — OFF for Orlando per manifest, ON for Pompano in Sprint 2C), H7 (site plan / survey — ON for Orlando, all 5 AHJs), H8 (equipment cut sheets — ON for Orlando per #7 EVSE UL listings), H16 (fire stopping schedule — ON for Orlando per #8 both paths), H19 (HVHZ wind-anchoring — statewide outdoor EVSE per predicate). Sprint 2C M1 extends manifest coverage to Pompano → Miami-Dade → Davie → Hillsborough.

**Migrations applied** (via Supabase MCP, project `ioarszhzltpisxsxrsgl`):
- `20260512_project_attachments.sql` (PR #45) — table + `permit-attachments` Storage bucket + RLS.
- `20260513_attachment_hvhz_anchoring.sql` (PR #49) — extends `artifact_type` CHECK to 8 values.
- `20260514_attachment_include_sparkplan_cover.sql` (PR #49) — boolean (superseded same day).
- `20260514_attachment_cover_mode.sql` (PR #49) — replaces boolean with 3-value enum.
- `20260514_attachment_custom_sheet_id.sql` (PR #49) — nullable per-upload override.
- `20260514_attachment_discipline_override.sql` (PR #49) — nullable per-upload override.
- `20260514_attachment_types_pr4.sql` (PR #51) — extends `artifact_type` CHECK from 8 → 14 values (adds `zoning_application` H21, `fire_review_application` H22, `notarized_addendum` H25, `property_ownership_search` H26, `flood_elevation_certificate` H30, `private_provider_documentation` H33 — all reserved for Sprint 2C AHJ manifests).

**Test count (post-Sprint-2B):** 572 passing across 37 test files (+50 from PR #51; 522 baseline post-PR #49). 28 Orlando E2E tests + 22 visibility-math tests new.

**Surfaced F-tier follow-up:** F8 — Enable RLS on `public.jurisdictions` before Sprint 2C M1 populates it.

---

---

## Phase 3.8: T&M Billing Beta v1 - PHASE 1 IMPLEMENTED (May 2026)

Third contractor-pivot beta. Implements Phase 1 of T&M billing per `docs/plans/tm-billing-implementation.md`. Shipped as two stacked PRs (#34 Phase 1a + #35 Phase 1b) splitting the ~7,700 LOC scope into a reviewable foundation + invoicing layer.

| Phase | Scope | Status |
|---|---|---|
| **Phase 1a (PR #34)** | `project_billing_settings`, `time_entries`, `material_entries` tables. Tabbed `BillingPage` (Overview / Time / Materials / Settings). Pure-function `billingMath.ts`. Hooks following optimistic + realtime pattern. | ✅ MERGED 2026-05-09 |
| **Phase 1b (PR #35)** | `invoices` + `payments` tables. `generate_invoice_atomic` RPC + `sync_invoice_paid_totals` trigger. Invoice generation modal, detail drawer, payment recording. Invoice PDF via `@react-pdf/renderer`. | ✅ MERGED 2026-05-09 |
| **Phase 2** | Cost code lookup library (replaces free-text). Change orders as first-class entity. Equipment rental tracking. Retention support (% withheld + cumulative across pay applications). Tax tables per zip. | ⏳ Pending |
| **Phase 3** | AIA G702/G703-style PDF format. Multi-period pay applications. AI tools (`add_time_entry`, `summarize_unbilled`, `generate_invoice`). | ⏳ Pending |
| **Phase 4** | Stripe payment-intent integration for invoice payment. Email-invoice flow with click-to-pay. QuickBooks export. Project profitability dashboards. | ⏳ Pending |

**Implementation handoff doc**: [`docs/plans/tm-billing-implementation.md`](docs/plans/tm-billing-implementation.md).

**Tier gating**: Already done in Phase 3.5 (PR #29). `tm-billing` is in `FEATURE_TIERS` as `['business', 'enterprise']`. Trial users get access automatically.

**Migrations applied** (via Supabase MCP, project `ioarszhzltpisxsxrsgl`):
- `20260509193801_tm_billing_phase1a` — settings + time + material entries.
- `20260509193850_tm_billing_phase1b` — invoices + payments + FK retrofit + RPC + trigger.

---

## Phase 3.7: Estimating Beta v1 - PHASE 1 IMPLEMENTED (May 2026)

Second contractor-pivot beta. Implements Phase 1 of the Estimating feature
in parallel with Phase 3.6 Permits. The differentiator: SparkPlan reads the
existing project model (panels, feeders, circuits, transformers) and emits
an editable takeoff. Every other estimating tool (IntelliBid, Accubid)
starts from a blank takeoff; SparkPlan starts from a project that already
knows what's in it.

| Phase | Scope | Status |
|---|---|---|
| **Phase 1 (MVP)** | `estimates` + `estimate_line_items` tables with RLS. Pure-function math (subtotals, markup, tax). Status state machine. Auto-takeoff from project. 4-tab UI (Overview / Line Items / Bid Output). Bid PDF via `@react-pdf/renderer`. Clone-as-revision flow. | ✅ MERGED PR #33 (2026-05-09) |
| **Phase 2** | Pre-built assemblies (200A service upgrade, kitchen remodel, EV install). Per-category markup. Sales-tax tables per US zip. Custom user assemblies. | ⏳ Pending |
| **Phase 3** | AI-assisted takeoff — chatbot tools `generate_estimate_from_project`, `add_assembly`, `tune_markup`. Auto-suggest assemblies based on project shape. | ⏳ Pending |
| **Phase 4** | External price feeds (Lowe's Pro / Home Depot / Graybar). Live price snapshots. Revision diff visualization. DocuSign integration. | ⏳ Pending |

**Implementation handoff doc**: [`docs/plans/estimating-implementation.md`](docs/plans/estimating-implementation.md).

**Tier gating**: Already done in Phase 3.5 (PR #29). `estimating` is in `FEATURE_TIERS` as `['business', 'enterprise']`. Trial users get access automatically.

**Migration**: `20260511_estimates_and_line_items.sql` (additive). User must apply via Supabase SQL Editor before pulling the branch into a working dev environment.

---

## Phase 3.6: Permits Beta v1 - PHASE 1 IMPLEMENTED (May 2026)

First contractor-pivot beta selected for actual implementation. Phase 3.5's demand-discovery stubs identified Permits as the highest-leverage entry point because it absorbs the existing `Inspection & Issues` page (already built in Phase 0) and adds a permit-submission lifecycle on top — fastest path from beta stub to a real shipped feature.

| Phase | Scope | Status |
|---|---|---|
| **Phase 1 (MVP)** | Tabbed Permits page (Overview / Permits / Inspections / Issues). New `permits` + `permit_inspections` tables. Permit + inspection CRUD with status-transition state machine. Existing `IssuesLog` UI relocated as Issues tab. Redirect `/issues` → `/permits?tab=issues`. Manual permit-status updates. | ✅ IMPLEMENTED on `feat/permits-beta-v1` (awaiting migration apply + PR + merge) |
| **Phase 2** | AHJ contact integration (auto-populate from FL pilot AHJ database). Inspection scheduling via existing `CalendarView`. Expiration warnings (banner ≤30 days). Corrections-to-issue linkage in UI. | ⏳ Pending |
| **Phase 3** | AI assistance — chatbot tools `update_permit_status`, `schedule_inspection`, `summarize_corrections`. Auto-link generated permit packets to permits. Email notifications for status changes. | ⏳ Pending |
| **Phase 4** | AHJ portal scraping per-AHJ (Orange County, Miami-Dade, Pompano Beach). Automated status syncing. | ⏳ Pending |

**Implementation handoff doc**: [`docs/plans/permits-implementation.md`](docs/plans/permits-implementation.md) — 623-line self-contained plan written for handoff to a fresh Claude context after `/clear`. Includes: phase split, full data model with RLS + indexes, file tree, ASCII UI mockups, status-transition state machine, expiration thresholds, validation schemas, test plan, file-by-file implementation order, 9 decisions to confirm, 10 out-of-scope items, 16-point Definition of Done.

**Tier gating**: Already done in Phase 3.5 (PR #29). `permits` is in `FEATURE_TIERS` as `['business', 'enterprise']`. Trial users get access automatically via `effectivePlan` when `status === 'trialing'`. No tier work needed during implementation.

**Estimated PR size**: ~1,800 LOC across 3-4 commits for Phase 1.

---

## Phase 3.5: Contractor Pivot — Sidebar Betas + Chatbot Restoration - COMPLETE (May 2026)

Three-PR cluster spawned by verifying PR #25 (riser SE label + cumulative VD on diagrams/PDFs/FeederManager). Verification surfaced two follow-up gaps and one strategic UX issue.

| PR | Status | Closes |
|---|---|---|
| **#26** | ✅ MERGED 13:25 UTC | Chatbot teaches the AI about cumulative voltage drop (VD+), service-entrance feeders, NEC 215.2(A)(1) IN No. 2 + 210.19(A)(1) IN No. 4 thresholds. New `calculate_cumulative_voltage_drop` tool. `calculate_feeder_voltage_drop` augmented. All 3 system-instruction builders updated. |
| **#27** | ✅ MERGED 13:35 UTC | Inspector accuracy fixes (panel slot cap reads `num_spaces` not hard-coded 42; deleted noisy branch-conductor audit; generalized circuit-loading check from receptacle-only to all circuits with correct voltage derivation by pole count). Plus visible Slots stat card on panel header + bulk-create slot cap. |
| **#28** | ✅ MERGED 14:07 UTC | Restores chatbot write-tool functionality. Root cause: PR #13 (2026-04-24 security audit) added the `requiresConfirmation` server-side gate without shipping the matching UI. 5 write tools (`add_circuit`, `add_panel`, `fill_panel_with_test_loads`, `empty_panel`, `fill_with_spares`) unreachable for ~2 weeks. Fix: Apply / Cancel card UI + `bypassConfirmation` option + skip second Gemini round-trip on Apply. |
| **#29** | ✅ MERGED 2026-05-09 | Sidebar contractor pivot. Drops Site Visits + RFI Tracking (engineer-flavored). Adds 3 (beta) stubs: Estimating, Permits, T&M Billing — all gated to Business + Enterprise tier (matches sibling PM features; trial users get access automatically). New `feature_interest` table captures demand notes. Permits absorbs the inspection lifecycle conceptually (Phase 3.6 builds it for real). |

**Strategic context for Phase 3.5**: SparkPlan started as a calc/design tool (engineer territory), and engineer vocabulary leaked into the contractor-facing sidebar as PM features were added. Validated against external market research showing the top 3 unmet pain points for $1M-$10M small electrical shops: estimating + job costing (CRITICAL), permit + inspection lifecycle (HIGH), T&M billing (HIGH). Existing tools are either enterprise-priced (IntelliBid, Trimble Accubid) or wrong-shape for commercial T&M (Jobber, Housecall Pro). SparkPlan's electrical-specific data model (panels, circuits, feeders, transformers) is the differentiator — but only if the sidebar reflects what contractors actually do.

**Demand-discovery strategy**: betas ship as stub pages with feature description + "Tell us what you'd want from this" CTA. Each click inserts a row into `feature_interest`. Highest-signal beta gets prioritized for actual sprint work. Cheap demand validation (~150 LOC, 1 small migration) before committing build effort.

**Test count (after Phase 3.5):** 208/208 pass (was 198 post-Sprint-2A, +10 across Phase 3.5 PRs — no new tests this session, all changes covered by existing E2E + unit suites).

**Migrations applied:** `20260509_feature_interest.sql` (additive — `feature_interest` table for beta demand-discovery signals).

**Phase 1 (Permits build) → see Phase 3.6 above.** That work moved out of Phase 3.5's scope into its own dedicated phase since the implementation effort (~1,800 LOC) warrants its own planning doc + PR cycle.

---

## Phase 3.4: AHJ Compliance Audit Sprint 2A - ✅ COMPLETE (May 2026)

Form-factor and content-gap sweep on top of Sprint 1's engine-correctness fixes. Closes systemic intake-rejection vectors that affect every Florida AHJ — packet identification (cover edition stamp), per-sheet contractor signature, navigation (TOC, revision log, sheet IDs), and required content pages (general notes, EVEMS narrative, EVSE labeling, grounding detail, AIC labels). Work split into themed PRs ("Strategy C" — by category boundary, not per-commit). All 19 findings shipped.

| PR | Status | Closes |
|---|---|---|
| **PR 1** (merged `92126eb`) | ✅ MERGED 2026-05-08 | C7 (NEC edition selector), H4 (FBC + NFPA-70 reference), C8 (per-sheet contractor block), M8 (meter stack theme parity), H12 (general notes page), H13 (3/3/5 voltage drop convention), LOW (edition-stamp polish) |
| **PR #23** (merged `6859328`) | ✅ MERGED 2026-05-09 | H1 (cover TOC), H2 (revision log page), H3 (sheet IDs with `E-` prefix and category bands) — plus section toggle UI + projects.settings persistence + sheet ID styling fix + 42-circuit panel schedule overflow fix |
| **PR #31** (merged `dacaab2`) | ✅ MERGED 2026-05-10 | H14 (NEC 220.87 conditions narrative — opt-in 3-condition checklist sheet), H9 partial (Available Fault Current Calculation page sourced from service-level short-circuit calc; AIC overlay on one-line deferred to PR 4), H15 (UL-2202 + UL-2594 listings card on Equipment Specs), H10 (EVEMS operational narrative — device, setpoint, monitoring, failure mode, NEC 750 tamper), H11 (EVSE labeling page per NEC 625.43 — disconnect labels + breaker locking + commercial-only emergency shutoff) |
| **PR #40** (merged 2026-05-10) | ✅ MERGED | M3 (project-specific grounding detail with GEC sizing per NEC 250.66 / 250.122), M6 (riser diagram pagination for ≥10 panels), **H9 AIC overlay** on `OneLineDiagram.tsx` + permit-packet riser |
| **PR #41** (merged 2026-05-10) | ✅ MERGED | H17 (FS 471.003(2)(h) contractor-exemption screening engine — pure function returning `{ lane, reason, ahjOverride? }`), schema additions to `projects.settings` (service_modification_type, scope_flags, estimated_value_usd) |

**Net packet structure (post-Sprint-2A target):**

| Sheet ID | What | Source |
|---|---|---|
| `E-001` | Cover sheet (NEC 2020 + FBC 8th ed stamp, applicable codes section) | C7 + H4 (PR 1) |
| `E-002` | Table of Contents (auto-populated from rendered sections) | H1 (PR #23) |
| `E-003` | Revision Log (auto Rev 0 row on first submittal) | H2 (PR #23) |
| `E-004` | General Notes (8-item FL pilot stack default, AHJ-manifest-driven in 2C) | H12 + H13 (PR 1) |
| `E-101+` | Engineering calculations (load calc, voltage drop, short circuit, arc flash, 220.87 narrative, Available Fault Current calc) | H14 + H9 (PR #31) |
| `E-201+` | Diagrams & equipment (riser, equipment schedule/specs, grounding detail with GEC sizing) | M3 + M6 (PR 4) |
| `E-301+` | Panel schedules (one per panel; 42-circuit + Load Summary + Dwelling Unit Demand on a single sheet) | C6 (Sprint 1) + 42-ckt fix (PR #23) |
| `E-401+` | Multi-family scope (meter stack 1-per-stack, MFEV 3-per-analysis) | M8 (PR 1) + multi-page split (PR #23) |
| `E-501+` | Compliance & AHJ (NEC 2020 compliance summary, jurisdiction requirements) | C7 (PR 1) |
| `E-601+` | Specialty (EVEMS operational narrative, EVSE labeling per NEC 625.43) | H10 + H11 (PR #31) |

**Per-sheet footer on every electrical sheet:** Contractor name + License # block on the left, Signature / Date line on the right (C8). Sheet ID badge in footer center, paired with page number (H3).

**Section toggles + persistence (PR #23):** Contractors choose which sections to include before generating. **20 toggles** (after PR #31's 4 additions: NEC 220.87 narrative, Available Fault Current, EVEMS narrative, EVSE labeling) grouped into 6 categories. Cover always-on. Off-warning amber banners for ComplianceSummary + PanelSchedules. Auto-disable predicates with tooltips for missing-data sections. Preferences persist per-project to `projects.settings.section_preferences`.

**Test count (after PR #31):** 229/229 pass (5 H14 + 4 H9 + 4 H15 + 4 H10 + 4 H11 = 21 new PDF render tests). No DB migrations required.

**Audit doc:** [`docs/AHJ_COMPLIANCE_AUDIT_2026-05-04.md`](docs/AHJ_COMPLIANCE_AUDIT_2026-05-04.md).

---

## Phase 3.3: AHJ Compliance Audit Sprint 1 - COMPLETE (May 2026)

Engine-correctness sweep of the permit-packet PDF against five Florida AHJ checklists (Orlando, Miami-Dade, Pompano Beach, Davie, Hillsborough). Six critical findings — all turned out to be consumer-side wiring/validation bugs, not calculation engine bugs. After this sprint, every page of the audit packet that does arithmetic produces the right number.

| Finding | Resolved | Highlight |
|---|---|---|
| **C1** — NEC 220.84 multifamily Optional Method not applied to PDF load-calc page | PR #15 | New `buildMultiFamilyContext` helper; in-app + PDF call same path |
| **C2** — EVSE feeders shown as 14 AWG / 0 A / "Compliant" (cached `total_load_va = 0`) | PR #16 | New `computeFeederLoadVA` live-derive helper; cached column preserved for future PE seal snapshot |
| **C3** — Permit metadata advisory (TBD/test placeholder warnings) | PR #17 | Three new advisory Zod schemas (`projectAddressSchema`, `flContractorLicenseSchema`, `permitNumberSchema`); blue heads-up alert, never blocks generation |
| **B-1** — Spark Copilot AI gave stale-cache answers on feeder voltage drop | PR #17 | `chatTools.ts` live-derives via the same C2 helper; raw rows plumbed alongside lossy `ProjectContext` |
| **C6** — PDF panel-schedule phase column lumped all loads to Phase A on split-phase 1Φ panels | PR #17 | PDF was reinventing broken inline phase logic; now calls existing `getCircuitPhase` helper |
| **C4** — Per-EVSE branch math (NEC 220.57) + EVEMS feeder reduction (NEC 625.42) | **PR #19** | Branch row at full nameplate; explicit "EVEMS Aggregate Setpoint" marker carrying the calculator's exact NEC 625.42 setpoint; clamp inside `calculateAggregatedLoad`; right-sized EV panel main breaker (400→300A) per NEC 215.2(A)(1); MDP feeder synthesis for PDF panel-schedule (M4); unit panel sizing using true NEC 220.82 Optional Method (Standard Method via misnamed function was producing 200A, Optional gives 125A); EV meter orphan cleanup; in-app twin of C6 for `calculatePanelDemand` 2-pole phase split; NEC 220.82 demand surfaced on dwelling unit panel summaries |

**Net packet correctness:**

| Page | Pre-audit | Post-Sprint-1 |
|---|---|---|
| Load calc summary | 🔴 498.4 kVA / "Other 220.14 @ 100%" / 2,077A | ✅ Three correct rows: Multi-Family Dwelling 220.84 41% + House 100% + EV 625.42 clamped → 239.8 kVA / 999A |
| Voltage drop | 🔴 14 AWG / 0 A / "Compliant" on EV feeder | ✅ Live-derived from destination panel demand |
| Per-EVSE branch | 🔴 3,996 VA per branch (EVEMS-shared) | ✅ 11,520 VA nameplate per NEC 220.57(A) |
| EVEMS aggregate row | ⚠️ "EVEMS Load Management System  500 VA" (controller power placeholder) | ✅ "EVEMS Aggregate Setpoint (NEC 625.42)  47.9 kVA" callout |
| EV Sub-Panel main breaker | ⚠️ 400 A heuristic | ✅ 300 A per NEC 215.2(A)(1) (setpoint × 1.25) |
| Panel schedule phase column | 🔴 All Phase A on split-phase 1Φ panels | ✅ Alternates A/B per row pair; 240V loads split 50/50 |
| MDP panel schedule | ⚠️ "No circuits defined" | ✅ 14 synthesized feeder rows showing each downstream panel's demand |
| Unit panel rating | ⚠️ 200 A (Standard Method) | ✅ 125 A (Optional NEC 220.82) |
| Unit panel summary demand | ⚠️ 150 A on 125 A panel (raw connected) | ✅ 95 A "(NEC 220.82)" annotation |
| Meter stack | ⚠️ Orphaned EV meters from prior testing | ✅ Orchestrator deletes by `meter_type='ev'` (catches orphans) |

**Key insight from the retrospective:** All six findings were consumer-side wiring bugs, not engine bugs. The pure-function calc engines (`upstreamLoadAggregation`, `feederSizing`, `conductorSizing`, `demandFactor.getCircuitPhase`, `multiFamilyEV.calculatePerEVSELoad`) were already correct. Bugs lived at PDF call sites, autogeneration time, validation gates, and AI tool handlers reading stale caches. Diagnostic shortcut: when in-app view is correct but PDF disagrees, look at the PDF call site or autogeneration — the engine is probably fine.

**Test count:** 123 → 181 (+58 regression tests across all six findings).

**Audit doc:** [`docs/AHJ_COMPLIANCE_AUDIT_2026-05-04.md`](docs/AHJ_COMPLIANCE_AUDIT_2026-05-04.md). Open: C5 (PE seal workflow — Sprint 3); H1-H11 + M1-M8 (Sprint 2 polish + Permit Mode v1).

---

## Phase 0: Basic Project Management - COMPLETE (Dec 2025)
- RFI Tracking with AI PDF extraction
- Site Visit Logging with photo upload
- Open Items Dashboard (cross-project)
- Calendar/Timeline with events

---

## Phase 1: AI Killer Features - COMPLETE (Dec 2025)
- Inspector Mode AI (pre-inspection audit)
- Enhanced NEC Assistant (context-aware)
- Permit Packet Generator (Tier 1 + Tier 2)
- Arc Flash Calculator
- Short Circuit Calculator

---

## Phase 2: EV Niche Domination - COMPLETE (Dec 2025)
- EVEMS Load Management Calculator (NEC 625.42)
- Service Upgrade Wizard (NEC 220.87, 230.42)
- Utility Interconnection Forms (code complete, UI hidden)
- EV Panel Templates (4× & 8× Level 2, 2× DC Fast)

---

## Phase 2.5: Multi-Family EV Domination - COMPLETE (Jan 2026)

**Strategic Focus:** Highest-pain, highest-WTP segment. Contractors turning down $10K-50K jobs - we automate the $2-10K engineering calculation.

| Feature | NEC Reference | Status |
|---------|---------------|--------|
| Multi-Family EV Calculator | 220.84 + 220.57 + 625.42 | Complete |
| NEC 220.87 Measurement Path | 220.87(A) | Complete |
| Building Type Presets | - | Complete |
| Common Area Load Itemization | 220.42, 220.44, 620.14, 430.24 | Complete |
| PDF Export (Standalone) | - | Complete |
| Permit Packet Integration | - | Complete |

**Key Features:**
- NEC 220.84 multi-family demand factors (23-45% based on unit count)
- NEC 220.57 per-EVSE load calculation (max of 7,200 VA or nameplate)
- NEC 625.42 EVEMS right-sizing (size to setpoint, not full connected load)
- Dual-path load determination: Calculation (220.87(B)) OR Measurement (220.87(A))
- Measurement path often shows 30-50% MORE available capacity

---

## Phase 2.6: Enhanced AI Chatbot - COMPLETE (Jan 2026)

| Feature | Status | Impact |
|---------|--------|--------|
| Conversation Memory | Complete | Multi-turn conversations |
| Agentic Actions (12 tools) | Complete | Execute calculations via chat |

---

## Permit Packet Generator - Tier 2

| Feature | Status |
|---------|--------|
| Short Circuit Calculator | Complete |
| Arc Flash Calculator | Complete |
| Grounding Plan (NEC 250) | Complete |
| Equipment Specification Sheets | Complete |
| Voltage Drop Report | Complete |
| Jurisdiction Requirement Wizard | Complete (6 jurisdictions) |

**Result:** 100% commercial permit readiness

---

## Phase 2.7: Multi-Family Project Population - COMPLETE (Feb 2026)

**The missing link solved:** MF EV Calculator → Project Panels/Circuits → Permit Packet

### Workflow Achieved
```
MF EV Calculator → "Apply to Project" / "Add EV Infrastructure" buttons
                 → Auto-generates: MDP, meter stack, house panel,
                   EV sub-panel, unit panels, feeders, EVEMS circuits
                 → Permit Packet includes complete multi-family design
                   with meter stack schedule
```

| Feature | Status |
|---------|--------|
| Auto-Generation Service (2 generators + orchestrator) | Complete |
| Meter Stack & Meters DB Schema (migration applied) | Complete |
| CT Cabinet in One-Line Diagram (interactive + print) | Complete |
| Meter Stack Schedule in Permit Packet (PDF) | Complete |
| "Apply to Project" UI (basic MF + EV infrastructure flows) | Complete |
| Building/Unit Relationships (hooks + realtime sync) | Complete |
| Unit Feeder Stub Generation | Complete (deferred auto-sizing — users input actual distances) |

**Key Files:**
- `services/autogeneration/multiFamilyProjectGenerator.ts` — 3 generation modes
- `services/autogeneration/projectPopulationOrchestrator.ts` — DB insertion in FK order
- `services/pdfExport/MeterStackSchedulePDF.tsx` — Permit-ready meter schedule
- `supabase/migrations/20260208_meter_stacks.sql` — meter_stacks + meters tables

---

## Phase 2.8: User Profiles & Settings - COMPLETE (Feb 2026)

| Feature | Status |
|---------|--------|
| Profile creation trigger (auto-creates profile on signup) | Complete |
| Backfill existing auth.users into profiles | Complete |
| Account Settings page (/settings) | Complete |
| Permit Packet auto-fill (Prepared By, License #) | Complete |
| Sidebar display name from profile | Complete |

**Key Files:**
- `hooks/useProfile.ts` — Single-row profile fetch/update hook
- `components/UserProfile.tsx` — Settings page
- `supabase/migrations/20260217_profile_creation_trigger.sql` — Trigger + backfill

---

## Phase 2.9: Subscriptions & Feature Gating - COMPLETE (Mar 2026)

**Strategic Focus:** Monetization infrastructure. 5-tier subscription model with Stripe integration, feature gating, and 14-day trial funnel.

| Feature | Status |
|---------|--------|
| Subscriptions table + RLS + auto-create on signup | Complete |
| 5-tier plan system (Free → Starter → Pro → Business → Enterprise) | Complete |
| Feature access control (40+ features mapped to plans) | Complete |
| 14-day Business trial for new signups | Complete |
| Stripe Checkout integration (edge function) | Complete |
| Stripe Webhook handler (5 event types) | Complete |
| Stripe Billing Portal (self-service management) | Complete |
| Pricing page with feature comparison table + FAQ | Complete |
| FeatureGate component (blocking, subtle, inline modes) | Complete |
| Trial banner with countdown + urgency states | Complete |
| Promo code redemption UI | Complete |
| Real-time subscription sync via Supabase channels | Complete |

**Pricing:**
| Plan | Price | Target |
|------|-------|--------|
| Free | $0 | Entry point, 3 projects |
| Starter | $29/mo | Solo electricians |
| Pro | $49/mo | EV installers |
| Business | $149/mo | AI-powered teams |
| Enterprise | Custom | Large firms |

**Key Files:**
- `hooks/useSubscription.ts` — Plan state, feature checks, Stripe session creation
- `components/PricingPage.tsx` — Plan cards, comparison table, checkout flow
- `components/FeatureGate.tsx` — 3-mode feature access control component
- `components/TrialBanner.tsx` — Trial countdown + promo code input
- `supabase/functions/stripe-checkout/index.ts` — Checkout session creation
- `supabase/functions/stripe-webhook/index.ts` — Webhook event handler
- `supabase/functions/stripe-portal/index.ts` — Billing portal session
- `supabase/migrations/20260105_subscriptions.sql` — Subscriptions table + triggers

---

## Phase 3.0: Stripe Live Mode & Admin Panel - COMPLETE (Apr 2026)

**Strategic Focus:** Production-ready billing and admin tooling for launch.

| Feature | Status |
|---------|--------|
| Stripe test → live mode migration (new keys, products, prices) | Complete |
| Live webhook endpoint configured + signature verification | Complete |
| All edge functions redeployed with live credentials | Complete |
| Admin panel with user search (by email) | Complete |
| Admin: set user plan (bypass Stripe) | Complete |
| Admin: create user with specific plan | Complete |
| Admin: delete user (cascade) | Complete |
| Admin: confirm email manually | Complete |
| Admin: refund latest payment + cancel subscription | Complete |
| Trial expiration UI fixes (effectivePlan, button visibility) | Complete |
| Branded email confirmation template | Complete |
| SMTP setup guide (Resend + Vercel DNS) | Complete |

**Key Files:**
- `components/AdminPanel.tsx` — Full admin dashboard
- `supabase/functions/stripe-refund/index.ts` — Admin refund + cancel
- `supabase/migrations/20260212_trial_and_admin.sql` — Admin RPC functions
- `supabase/migrations/20260212_admin_user_management.sql` — Create/delete user RPCs
- `supabase/migrations/20260217_admin_confirm_user.sql` — Email confirmation RPC
- `supabase/email-templates/confirmation.html` — Branded signup email
- `supabase/email-templates/SETUP.md` — Resend SMTP setup guide

**Edge Function Versions (deployed):**
- `stripe-checkout` v16, `stripe-portal` v15, `stripe-webhook` v22, `stripe-refund` v2

---

## Phase 3.1: Commercial Load Calc UX & Export - COMPLETE (Apr 2026)

**Strategic Focus:** Make the Commercial Load Calculator submittal-ready. Fix long-standing UX paper cuts, round out the Recommended Service Sizing workflow with engineer-overrides, and produce professional PDF + CSV outputs so the tool can serve as the primary artifact for permit submittals.

| Feature | Status |
|---------|--------|
| Manual override of Main Breaker (OCPD) with auto-validated dropdown | Complete |
| Manual override of Service Bus Rating with dependency on main breaker | Complete |
| Motor FLA auto-populate from NEC 2023 Tables 430.248 / 430.250 | Complete |
| Reusable `<NumberInput>` fixing empty-field + leading-zero bugs | Complete |
| One-line diagram: UTIL symbol voltage derived from MDP (not project) | Complete |
| Commercial Load Calc PDF export (submittal-quality, single-flow) | Complete |
| Commercial Load Calc CSV export (RFC 4180, Excel-safe BOM) | Complete |

**Key Files:**
- `data/nec/table-430-248-250.ts` — NEC motor FLA tables with voltage-column mapping
- `components/common/NumberInput.tsx` — Buffered controlled numeric input
- `services/pdfExport/CommercialLoadDocument.tsx` — React-PDF document
- `services/pdfExport/commercialLoadExport.ts` — PDF + CSV export helpers
- `components/CommercialLoadCalculator.tsx` — Overrides, auto-populate, export UI
- `components/OneLineDiagram.tsx` — Effective service voltage derived from MDP

---

## Phase 3.2: In-App Support System - COMPLETE (Apr 2026)

**Strategic Focus:** Close the feedback loop with users. Replace the mailto-only support channel with a threaded in-app ticketing system that captures context (page URL, browser, plan tier), supports image attachments, and notifies both sides via email — with full bidirectional email replies so conversations can continue in Gmail or in-app interchangeably.

### 3.2a — In-App Ticketing (Apr 16, 2026)

| Feature | Status |
|---------|--------|
| Support ticket & reply schema with RLS (admin via `auth.jwt()` claim) | Complete |
| Floating support widget (bottom-left bubble, sidebar-aware positioning) | Complete |
| Ticket form with category / subject / message / image attachments | Complete |
| Ticket history + threaded reply view (user-side) | Complete |
| Admin Panel "Support" tab with search, status/priority controls, reply composer | Complete |
| Resend-powered email notifications (new ticket → inbox, admin reply → user) | Complete |
| Status-change email to user (open / in_progress / resolved / closed) | Complete |
| Realtime subscriptions (tickets + replies) + unread-reply badges | Complete |
| Per-ticket `user_last_seen_at` high-water mark for unread count | Complete |
| Image attachment storage bucket + RLS + signed-URL rendering | Complete |

### 3.2b — Inbound Email Pipeline + AI-Investigation Scaffolding (Apr 17–18, 2026)

| Feature | Status |
|---------|--------|
| Plus-addressed `Reply-To` on every outbound notification (`support+ticket-<uuid>@sparkplan.app`) | Complete |
| `support-inbound` edge function — Gmail API polling every 60s via pg_cron | Complete |
| Sender authentication (admin email OR shared mailbox OR ticket owner) | Complete |
| Quoted-reply stripping + empty-body detection | Complete |
| Admin reply auto-bumps `open → in_progress` (mirrors dashboard) | Complete |
| Cross-echo to the *other* party via `support-notify` service-role call | Complete |
| Append-only `support_ticket_events` log (7 event types, 4 sources) | Complete |
| `support_ticket_investigations` schema (forward-compatible with Claude Code runner) | Complete |
| `support-investigate` stub edge function | Complete |
| Live deployment + four-bug debug (gateway JWT, Vault placeholder, admin mailbox, service-role call) | Complete |
| 7-stage troubleshooting playbook with response-body fingerprint table | Complete |

**Key Files:**
- `components/SupportWidget.tsx` — Floating bubble, new-ticket form, ticket history, threaded reply view
- `components/AdminSupportPanel.tsx` — Admin ticket list, filters, status/priority controls, reply composer
- `hooks/useSupportTickets.ts` — CRUD + realtime + unread computation + mark-seen
- `supabase/functions/support-notify/index.ts` — Resend emails for new_ticket / admin_reply / status_changed / user_reply, with service-role internal-trust
- `supabase/functions/support-inbound/index.ts` — Gmail-polling reply ingestion
- `supabase/functions/support-investigate/index.ts` — AI-investigation stub (forward-compatible)
- `supabase/functions/_shared/gmail.ts` — Gmail API REST helpers (OAuth refresh, listing, MIME tree walk)
- `supabase/functions/_shared/supportEvents.ts` — Shared event emit + quoted-reply stripping + ticket-ID extraction
- `scripts/gmail-oauth.ts` — One-shot OAuth bootstrap (loopback-IP flow)
- `supabase/migrations/20260416161645_support_tickets.sql` — Tables + RLS + storage bucket
- `supabase/migrations/20260416193739_fix_support_rls_use_jwt.sql` — Admin policies via JWT email claim
- `supabase/migrations/20260416200057_support_tickets_last_seen.sql` — Unread-badge watermark column
- `supabase/migrations/20260417000000_support_events_and_investigations.sql` — Event log + investigations + Gmail sync state
- `supabase/migrations/20260417000001_support_inbound_cron.sql` — pg_cron schedule + pg_net call via Vault secrets

**Operational Docs:**
- `docs/SUPPORT_INBOUND_SETUP.md` — One-time setup (OAuth, Vault, secrets) + 7-stage diagnostic playbook
- `docs/database-architecture.md` — Schema docs for all 5 support tables with design-decision rationale

**Known Non-Blocking Limitations:**
- Gmail polling uses `is:unread newer_than:1d` — messages opened in the inbox before the 60s cron tick get stranded (fix: mark unread, or migrate to Gmail History API using already-provisioned `support_gmail_sync_state.last_history_id`)
- `support-investigate` is a stub that writes `status='skipped'` rows — wiring up the real Claude Code runner is a code-only change (schema is forward-compatible)

---

## Backlog

| Feature | Origin | Impact |
|---------|--------|--------|
| Streaming Responses | Phase 2.6 | Faster perceived AI response |
| Core NEC Tables RAG | Phase 2.6 | Accurate table lookups in chatbot |
| Full NEC RAG | Phase 2.6 | Complete NEC knowledge base |

---

## Phase 4: Design Copilot (Future)

AI-powered auto-design: "Design 15,000 sq ft medical office with X-ray room" → Complete electrical design

- Building type classifier
- Load schedule generator
- Panel layout optimizer

**Estimate:** 40-50 hours | **Impact:** Revolutionary

---

## Phase 5: Solar + Storage Expansion (Future)

- Battery energy storage (NEC 706)
- Hybrid inverter configuration
- Net metering calculations

---

## NEC Compliance Features

### Implemented

| Feature | NEC Reference |
|---------|---------------|
| Load Calculations | 220.82, 220.84, 220.40-220.60 (Commercial) |
| Conductor Sizing | 310.16, Table 310.16 |
| Motor Full-Load Currents | Tables 430.248 (1Φ), 430.250 (3Φ) |
| Voltage Drop | Chapter 9, Table 9 |
| Demand Factors | 220.42, 220.44, 220.55 |
| Feeder Sizing | Article 215 |
| EGC Sizing | 250.122 |
| Grounding System | Article 250 |
| EV Charging | Article 625 |
| Solar PV | Article 690 |
| Short Circuit Analysis | NEC 110.9, IEEE 141 |
| EVEMS Load Management | NEC 625.42 |
| Service Upgrade Analysis | NEC 220.87, 230.42 |
| Arc Flash Analysis | NFPA 70E |
| Multi-Family EV Analysis | NEC 220.84 + 220.57 + 625.42 |

### Planned

| Feature | NEC Reference | Priority |
|---------|---------------|----------|
| Selective Coordination | 700.27, 701.27 | Medium |
| Motor Starting | Article 430 | Medium |
| Harmonic Analysis | - | Low |
