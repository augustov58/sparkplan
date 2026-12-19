# CLAUDE.md

## Project Overview

**SparkPlan**: SaaS dashboard for electrical contractors. Modern alternative to ETAP/SKM ($15-50k/yr). React + TypeScript + Supabase + Gemini AI.

**Roadmap**: See [ROADMAP.md](./ROADMAP.md) for current phase and feature list.

---

## Skills — read the matching one BEFORE starting work in its area

| Skill | Fires when |
|-------|-----------|
| `.claude/skills/nec-calc-service/` | Any change to `services/calculations/` or `data/nec/` |
| `.claude/skills/permit-packet/` | Any change to `services/pdfExport/`, `data/ahj/`, or "the packet PDF looks wrong" |
| `.claude/skills/packet-verification/` | Before merging any PR that touches PDF output or user-facing flows |
| `.claude/skills/issue-verification/` | Filing an issue (write its Acceptance (UI) section), starting one, and before its PR — every issue |
| `.claude/skills/extract-approach/` | AFTER solving any non-trivial problem (see Learning Law below) |

Solved-problem write-ups live in `docs/solutions/` — search there before re-debugging a familiar symptom.

## Learning Law

After every non-trivial solved problem, run the extract-approach skill before moving on.
A solution without its learnings note is unfinished work.

---

## Commands

`npm install`, `npm run dev` (localhost:3000), `npm run build`, `npm test`. See `package.json` for full script list.

---

## Verification Protocol

Before marking any task complete, run these checks in order:

1. **`npm run build`** — Must exit 0 with no errors
2. **`npm test`** — All tests must pass. Zero failures allowed.
3. **`npx tsc --noEmit`** — Baseline is 0 errors; keep it there. Vite does NOT type-check, so this is the only gate.
4. **If a test fails** — Fix the code (not the test), re-run. Do not mark complete with failing tests.
5. **If you modified a calculation service** — Verify the test file covers your changes. Add tests for new code paths.
6. **If you added a new route or component** — Verify it's included in the build output (check for the chunk in build log).
7. **If you touched PDF output or a calc that feeds it** — Run the visual pass in `.claude/skills/packet-verification/`. Unit tests do not catch layout or narrative regressions.
8. **Every issue: UI acceptance, agent-run** — `.claude/skills/issue-verification/`. Expected values are hand-calculated in the issue *before* the fix; drive the real app in the QA account (never the owner's: the local app writes to prod), get an independent verifier pass, leave `tests/e2e/issues/issue-<N>.spec.ts`, and put the `## UI verification` table in the PR (a hook blocks PR creation without it). Augusto does not review behavior by hand (2026-11-08); he still rules on NEC, approves a feature's Acceptance section before code (2026-12-19), and approves push/merge.

**Verify incrementally**: Run build/tests after each significant change, not just at the end. Runtime bugs (DB constraint violations, null crashes, type errors) are cheaper to catch in the step that introduced them.

---

## When Uncertain — Escalation Rules

Exact rules for what to do when the right move isn't clear. Default is to proceed on reversible, in-scope work; these are the exceptions:

1. **NEC interpretation is ambiguous or two readings conflict** → STOP and ask Augusto (he is a FL-licensed PE; his reading is ground truth). Never guess a code interpretation into a calculation or packet — a wrong guess ships on stamped documents.
2. **The change would touch a Stable Module** (`shortCircuit.ts`, `serviceUpgrade.ts`, `OneLineDiagram.tsx`, `database.types.ts`) **or contradicts a row of the Mistake Ledger** (`docs/MISTAKE_LEDGER.md`) → surface the conflict and wait; do not silently override a PE-validated decision.
3. **Destructive or prod-facing action** (migration against prod Supabase `ioarszhzltpisxsxrsgl`, deleting fixtures in `example_reports/`, Stripe config) → confirm first, always.
4. **Build or tests still failing after 2 fix attempts** → stop thrashing; report exact state, what was tried, and the failing output.
5. **Scope grows mid-task** — a related bug in the *same* architectural area folds into the open PR; anything else gets filed, not fixed.
6. **Everything else** (reversible, in-scope, conventional) → proceed and note the judgment call in the PR description.

---

## Critical NEC Rules

### NEC 220.87 - Service Upgrade Sizing (Existing Loads)
```
CRITICAL: only `calculated` skips the 1.25× multiplier.
- Measured (utility_bill, load_study): value × 1.25 — NEC 220.87(2) requires
  "the maximum demand at 125 percent plus the new load" ≤ service rating
- Calculated (panel schedule / NEC 220 Part III): use value directly — diversity
  is already in the demand factors; adding 1.25× double-counts
- Manual (unknown provenance): value × 1.25 as a defensive default
- NEW load: continuous loads at 125% — EV charging is continuous per NEC 625.42,
  sized per 625.41 (PE ruling 2026-10-14). Signs and show windows too (#192).
- EVEMS: the setpoint is the new EV load and ALSO takes the 125% (PE ruling
  2026-10-18, #131). Size it as available × 0.90 ÷ 1.25 so EVEMS designs pass.
- SERVICE CHECK, every method (PE ruling 2026-11-07, #192): "is the service
  sufficient" is a conductor/OCPD question → 230.42(A)(1): Article 220 load
  + 25% of continuous loads (EVSE, signs, show windows; existing AND new;
  dwellings too; 220.84 unit EVs on their full load; EVEMS = setpoint) ≤
  service rating. Calculated: the adder is a separate line on E-102. Measured:
  the existing peak × 1.25 already covers it. The Article 220 LOAD stays at
  100% (E-101, panel totals) — never fold the adder into it.
- FEEDERS (PE ruling 2026-11-17, #190): design load = Article 220 demand +
  25% of the continuous loads on that feeder (215.2(A)(1), 215.3, 625.41),
  the service check's list (lighting not counted, EVEMS at the setpoint). No
  blanket 80/20 split. Existing feeders whose stored design load is >1% off
  are flagged "Outdated" (the riser and equipment schedule print stored sizes).
- OTHER TOOLS (#193): Inspector Mode, the Copilot and the EV Panel Builder
  read lib/storedCalcs.ts::scheduleServiceCheck (the same check, in service
  amps vs the rating). Never a connected × 0.8 or breaker-sum rule.
- FEEDER BREAKER (owner ruling 2026-11-21, #283): a feeder has its own
  breaker, stored in the destination panel's feeder_breaker_amps (editable);
  default = next standard size ≥ design current ("Calculated Load") or the
  panel main ("Panel Max Capacity", feeders.sizing_basis). Conductors carry
  the design load and are protected by it (240.4 incl. (B)); EGC from it
  (Table 250.122). Transformer feeders keep the primary breaker. Every reader
  calls services/feeder/feederBreaker.ts — never main || feeder || bus.
  A capacity feeder's load is feederCapacityVA (Feeder Sizing, the packet's
  voltage-drop page, the Copilot); compare design current at 0.1 A (#299).
- PANEL BUS (#225, 408.30): each panel's design load (feederDesignLoadVA;
  the MDP's = the service check) vs its bus, in its own phase —
  lib/storedCalcs.ts::panelDesignAmps (Inspector Mode, the Copilot).
  A PROPOSED load (owner ruling 2026-11-25, #349) counts as loads on the
  schedule: 100%, + 25% when isContinuousServiceLoad (EVSE, sign, show
  window); vs the full bus, no 80% (the Copilot's check_panel_capacity).
```
PE-confirmed 2026-07-09 (PR #118 review), superseding both prior interpretations
(pre-Sprint-2 multiplied calculated; Sprint 2 wrongly exempted measured).
Implementation: `services/calculations/serviceUpgrade.ts`, mirrored in
`services/pdfExport/PermitPacketDocuments.tsx::NEC22087NarrativePage` (new load
prefilled in `PermitPacketGenerator.tsx` via `upstreamLoadAggregation.ts::calculateProposedNewLoadVA`)
and `services/calculations/multiFamilyEV.ts` (measured path) — all three must
stay in sync. Factor: `EVSE_CONTINUOUS_FACTOR`.
The calculated existing load comes from one function for E-102 and the Service
Upgrade Wizard: `lib/storedCalcs.ts::projectDemandSplit` (existing circuits
only, #127; the wizard converts it to amps with √3 on 3-phase, #185). The wizard's
new load: `scheduleNewLoadAmps` — calculated → the demand increase
(`projectDemandSplit.proposedKVA`, PE ruling 2026-11-04) + `proposedAdderKVA`,
measured/manual → `calculateProposedNewLoadVA`, the same as E-102 (#188, #192).
The 25% continuous adder: `upstreamLoadAggregation.ts::continuousServiceAdderVA` (over `continuousLoadVA`, which feeders share via `feederLoadSync.ts::feederDesignLoadSplit`, #190)
(classifier `data/nec/continuous-load.ts`), returned by `projectDemandSplit`
as `existingAdderKVA` / `proposedAdderKVA`; dwelling results carry it as
`serviceCheckAmps`; `multiFamilyEV.ts` takes EV × 1.25 under every method.

### Single-Family Method (PE ruling 2026-10-27, #178)
```
Existing house → 220.83. New house → the Dwelling Load Calculator's choice,
everywhere (E-101, E-102, Panel Summary, exports, 220.87 narrative):
220.82 when "10 kVA / 40%" is selected, NEC 220 Part III otherwise (default).
Every reader passes the circuits UNDER the MDP (circuitsUnderPanel), never
the MDP's own: a subpanel's loads are the dwelling's (#216).
```
Implementation: `buildSingleFamilyDwellingContext` (carries `useOptionalMethod`)
→ `residentialLoad.ts::calculateSingleFamilyPanelLoad` (one function for all three).
Circuits stored without a load type ('O' — templates write none) take one from
their description (`dwellingLoadType`); an explicit type always wins.
Once the service panel has circuits, the Dwelling Load Calculator and the Service
Upgrade Wizard compute from them too (`calculateSingleFamilyLoadFromCircuits`,
#184); the appliance toggles only build the schedule on "Generate".

### Dwelling Optional Methods — HVAC (PE rulings 2026-10-18)
```
220.83 (existing single-family):
- No proposed heating/A/C → 220.83(A): existing HVAC (larger of heat/cool
  only, per 220.60) goes INTO the 8 kVA / 40% bucket.
- Any proposed heating/A/C, INCLUDING a like-for-like replacement → 220.83(B):
  HVAC at 100%. (#132)
220.84 (multifamily): the larger of A/C or fixed electric heat at NAMEPLATE per
220.84(C)(5). No 65% heat factor — that is 220.82(C) only. (#133)
A unit's own EV charger is a unit load: in the 220.84 base at getEvseLoadVA,
factored. Only the shared EV panel adds after the factor. (#180, 2026-10-27)
```
Implementation: `residentialLoad.ts` (`calculateSingleFamilyLoad`,
`calculateDwellingPanelDemand` + `hasProposedHvac`, `calculateMultiFamilyLoad`),
`upstreamLoadAggregation.ts` (MDP 220.84), `multiFamilyEV.ts` (simplified path).

### Dwelling Unit Panels — NEC 220 Part III (PE ruling 2026-10-26, #155)
```
A unit panel inside a 220.84 building = NEC 220 Part III (standard method).
220.83 only when the permit adds load to that unit (proposed circuits on its
panel, existing building). 220.82 is not the unit default.
Part III, exact: Table 220.55 Column C always (Notes 1–2 over 12 kW; Note 3
A/B not taken); 220.53 75% for 4+ fastened-in-place appliances ≥500 W (not
cooking, dryers, heat, A/C, EVSE); +25% of the largest MOTOR CIRCUIT
(220.50/430.24) — never the A/C. Generator unit panels: no ×1.25.
```
Implementation: `residentialLoad.ts::calculateDwellingStandardLoad` (the only
Part III walk) ← `calculateSingleFamilyLoad` (toggles), `calculateDwellingUnitPanelLoad`
(circuits; unit pages, in-app summary, exports, MF generator).
The unit's feeder and the MDP's feed-thru row are the same number (PE ruling
2026-11-17, #179): `calculateAggregatedLoad` sends a unit panel to
`calculateDwellingUnitPanelLoad` and a multifamily house panel to the
non-dwelling Part III rules (also its 220.84(B) row at the MDP). Pass
`dwellingAggregateOptions(project)` with every aggregate of a project's panels.
A single-family subpanel's feeder (PE ruling 2026-11-20, #217) = Part III over
its own circuits (`calculateSingleFamilySubpanelLoad`): only the small-appliance
circuits on it (no 2-circuit minimum), receptacles at their VA in the 220.42
tiers. The 3 VA/ft² allowance and the 2-circuit minimum stay on the service calc.
Whole dwellings on Part III take each small-appliance and laundry circuit at the
larger of its VA or 1,500 VA (220.52(A)/(B); owner ruling 2026-11-21, #282) via
`circuits220_52VA`; fewer rows than counted circuits hold all of them ("2 @ 1,500
VA" = two circuits). The Optional Methods (220.82, 220.83, 220.84) take a
flat 1,500 per circuit, whatever VA is typed (owner ruling 2026-11-22, #291):
the MDP's 220.84 total via `optionalMethodAllowanceDelta`.

### Two Dwelling Units — Part III / 220.85 (PE ruling 2026-10-27, #127)
```
A two-unit service = ONE Part III walk over both units (220.42 once on the
combined general loads, 220.53 counted across both, Column C by number of
ranges) — not the commercial cascade, not a sum of unit results.
220.85: the lesser of that and 220.84 for three identical units, only when
the two units are identical and meet 220.84(A).
```
Implementation: `residentialLoad.ts::calculateTwoUnitDwellingLoad` ←
`calculateMultiFamilyLoad` (2 units), `upstreamLoadAggregation.ts` (MDP with a
2-unit `MultiFamilyContext`), `multiFamilyEV.ts` (calculated path).

### Part III aggregate citations (owner rulings 2026-11-24, #206)
```
Water heater (100 %): NEC 220.14(A) (Specific Appliances or Loads), never
220.51 (that is fixed electric space heating). Heating with nothing omitted:
220.51. Cooling with nothing omitted: 220.14(C), 440.6(A) (as #205's HVAC
row). "220.60 (Omit …)" only when a heating or cooling load is omitted
(> 0 VA). Same numbers in NEC 2020 and 2023. Values unchanged.
```
Implementation: `upstreamLoadAggregation.ts` (`WATER_HEATER_CITATION`, `HEATING_CITATION`, `COOLING_CITATION`, `calculateHvacDemand`).

### Commercial Load Calculator HVAC (owner ruling 2026-11-24, #205)
```
The HVAC row asks for the nameplate rated-load current (RLA, A) per
440.6(A): RLA × V (× √3 on 3Φ) is the Article 220 load at 100 %.
"Continuous" adds the 125 % in service sizing only (#195). Never MCA as the
load (it already holds 125 % of the largest motor, 440.33). App, PDF and
CSV cite "NEC 220.14(C), 440.6(A)" (HVAC_CITATION). The stored field keeps
its name, nameplateFLA, so saved inputs load.
```

### Short Circuit Analysis
```
CRITICAL: 3-phase impedance multiplier is 1× (not 1.732×).
Incorrect value causes 40-50% underestimation of fault currents.
Conduit type: R and XL from Chapter 9 Table 9's own column (PVC /
aluminum / steel), no extra factor — the steel column already includes
the steel effect (owner-approved 2026-11-20, #276).
Required AIC (110.9): the first standard rating ≥ the available fault
current, no margin (owner ruling 2026-11-21, #279). requiredAIC is kA.
Standard ratings (owner ruling 2026-11-23, #311, KEEP): 10, 14, 22, 25,
42, 65, 100, 200 kA (STANDARD_AIC_RATINGS, shortCircuit.ts and its copy in
data/manufacturerTemplates.ts). No 18 or 35 kA: 15.7 kA requires 22 kA.
Do not add tiers without a new ruling.
Saved results: recomputed on read from the saved inputs (owner ruling
2026-11-21, #278). A row that can't be recomputed exactly is flagged
"Outdated, re-run" — never filled with a guessed 1 set.
Parallel sets: the run's impedance ÷ its sets, service AND downstream
panel (owner OK 2026-11-22, #286); a panel row saved before its sets
were recorded is Outdated too.
One service calculation per project (owner ruling 2026-11-22, #285): a
new service save replaces the previous; readers see only the newest.
Stale (upstream changed) rows are marked on the packet as in the app
(detectStaleCalculations, #289); conductors print with "N ×" sets.
Equipment AIC rating (owner ruling 2026-11-23, #313): panels.aic_rating
is stored in kA (the form saves 42 for 42 kA). Readers print it as is
(formatAicKa, the OneLineDiagram chip) — never ÷ 1,000.
Service rating (owner ruling 2026-11-23, #301): the project's service
amps, else the MDP main (projectServiceRatingAmps). E-102 prints it; both
calculators prefill it. A service row with no transformer kVA (estimated
from its amps) whose amps differ from it is Stale (detectStaleCalculations).
AIC wording (owner ruling 2026-11-23, #307): a printed 110.9 status compares
an entered rating with the fault current at its own point (aicStatus,
panelAtShortCircuitPoint; the MDP's point = the service main, as #279):
"OK (r ≥ If kA)" / "Under-rated" / "Required ≥ N kA". Never "confirmed" or
"Compliant" without an entered rating.
```

### Material Take-Off (owner ruling 2026-11-23, #304)
Wire per circuit = poles, + 1 neutral on 1-pole; conduit per circuit from
Chapter 9 at 40 % fill, EGC included (Table 5 THHN, Table 4 EMT), totalled
by trade size; ~50 ft wire / ~10 ft raceway per circuit (estimates kept).
Implementation: `services/calculations/racewayFill.ts::branchWiringTakeoff`.
Boxes (owner ruling 2026-11-24, #321): outlet (60 %) and junction (20 %) boxes from the 1-pole
circuits only, rounded down; a count of 0 prints no row (`racewayFill.ts::boxEstimate`). Every CSV
export writes its cells through `lib/csv.ts::csvRow` (RFC 4180: 3/4" stays in one cell).
Implementation: `lib/storedCalcs.ts::recomputeShortCircuitRow`, applied to every row by `hooks/useShortCircuitCalculations.ts`. Saves record `results.setsInParallel` (no column). An outdated row is not a source in `shortCircuitHierarchy.ts`.
Implementation: `services/calculations/shortCircuit.ts`

### EVSE Load — edition-specific (NEC 2020 vs 2023)
```
Florida enforces NEC 2020 (FBC 8th Ed.) until 2026-12-31, then NEC 2023
(FBC 9th Ed.) — 220.57 DOES NOT EXIST in NEC 2020.
- NEC 2020: per-EVSE load = nameplate per 220.14(A). No 7,200 VA floor.
- NEC 2023: per-EVSE load = max(7,200 VA, nameplate) per 220.57(A).
Both at 100% in the Article 220 load calc — the 125% of 625.41 is for
OCPD/conductor sizing only, which includes the service check (230.42(A)(1),
see 220.87 above). Neither is a demand factor.
```
PE-confirmed 2026-09-27; extended 2026-10-14 to the single-family Optional Method
(220.82/220.83 bucket, 2023 floor included) and to all continuous loads — no ×1.25
in any Article 220 load calc; extended 2026-10-21 to the Part III aggregate (panels,
feeders, MDP), the 220.84 total and the 220.87(2) new load. EVEMS under 2023: the
setpoint, capped at N × 7,200 VA. No EVSE demand factor anywhere: a user-entered
"simultaneous use %" is a design assumption printed on its own line, never the NEC
load (PE ruling 2026-11-13, #194/#198). Single source: `data/nec/evse-load.ts::getEvseLoadVA`;
circuit-based calcs go through `upstreamLoadAggregation.ts::withEvseLoadForEdition`.
Edition = project-page pick (`settings.nec_edition_override`) → Automatic: Florida's
code cycle by date (a non-FL jurisdiction's own row edition), via
`data/ahj/codeCycle.ts::resolveNecEdition` / `hooks/useProjectNecEdition` — used by
every calc, the packet, exports and the Copilot. Never read `project.necEdition`
(legacy column) or `jurisdiction.nec_edition` for the edition. AHJ text written for
the 2020 cycle goes through `applyCodeCycle` / `manifestTextForEdition`.

### EVEMS Sizing (NEC 625.42)
Size to setpoint, not full connected load. EVEMS allows service capacity reduction.
The setpoint limits the feeder AND the service: every aggregate at or above the
EV panel (MDP included) takes its chargers at the setpoint (#210).

### EV Branch Conductors (PE ruling 2026-11-20, #271)
EV circuits ≤ 100 A: Table 310.16 at 60 °C (110.14(C)(1)(a)), with a note for
the smaller 75 °C size when terminals are listed for it; above 100 A, 75 °C.
Both EV tools read `data/nec/table-310-16.ts::terminationTempC` /
`conductor75COption` (the option never goes below 240.4(D)).
Every circuit, branch or feeder (owner ruling 2026-11-21, #280): breaker = next
standard size ≥ 125 % of a continuous load; conductor = `conductorForBreaker`;
a check = `conductorCodeLegal` (110.14(C)(1), 210.19(A)(1), 240.4 incl. (B)/(D)),
never "ampacity ≥ breaker". The Copilot, Circuit Sharing and the MF generator use them.
Ampacity adjustment at terminations (owner ruling 2026-11-22, #296, KEEP):
`conductorSizing.ts::sizeConductor` applies the 310.15(B)(1)/(C)(1) factors to
the 110.14(C) termination column too — conservative (100 A, 4 current-carrying
→ 1/0, not 1 AWG). Do not change it to "lesser of adjusted insulation and
unadjusted termination ampacity" without a new ruling.

---

## Architecture Patterns

### Hooks Pattern
All data hooks (`usePanels`, `useCircuits`, `useFeeders`, etc.) follow optimistic update + realtime subscription pattern via Supabase. New hooks should copy this pattern exactly.
A realtime event refetches the whole list, so a fetch that started before a local write can land after it and undo it (a deleted row comes back, #234). Every such hook uses `lib/fetchGuard.ts`: `const guard = useFetchGuard()`; the fetch takes `guard.token()` and drops its result when `guard.stale(token)`; the hook returns its mutations as `guard.wrap(fn)` and sets `guard.refetch = fetchX` (one refetch after the writes settle). A caller creating many rows passes `{ silent: true }` and toasts once (#242).
A table a hook subscribes to must be in the `supabase_realtime` publication (add it in the table's migration). Until #315 (2026-11-24) 23 subscribed tables, panels and circuits among them, were not, and no realtime event ever fired for them.

### Database Types
Use `Database['public']['Tables'][table]['Row']` pattern for types. The `types.ts` file has separate interfaces that may not match DB exactly.

### Project routes (#297)
`ProjectWrapper` renders when it has the project, waits (spinner) while `useProjects().loading` (true until the list is fetched for the signed-in user, read at render time: `lib/projectRoute.ts`), and redirects to the dashboard only when a loaded list lacks the project.

### Panel Hierarchy (Discriminated Union)
```typescript
fed_from_type: 'service' | 'panel' | 'transformer' | 'meter_stack'  // Discriminator
fed_from: UUID                    // Only if type='panel'
fed_from_transformer_id: UUID     // Only if type='transformer'
```
- MDP is found via `p.is_main`, not by `fed_from_type`
- MDP is always the structural root in tree layout
- Meter stack is visual-only in OneLineDiagram, not a tree node
- See: [ADR-005](/docs/adr/005-panel-hierarchy-discriminated-union.md)

### PDF Generation
Uses `@react-pdf/renderer`. Components are Page-level fragments (`<>...</>`), assembled in `permitPacketGenerator.tsx` Document.
Import `Text` from `services/pdfExport/PdfText`, never from `@react-pdf/renderer`: Helvetica is WinAnsi, and the wrapper spells out →, ≤, ≥, √, Ω, Φ and emoji that would print as wrong glyphs (#153).

### One-line / riser diagram render paths
There are **TWO independent render paths** for the same logical diagram, in **different files**:

- **`components/OneLineDiagram.tsx`** — the in-app interactive viewer + standalone export (PNG/SVG/PDF directly from the diagram view). Has its own internal interactive rendering and a separate full-layout print rendering. Touches: panel glyphs, AIC chips, bus bars, layout geometry. **Not** the source of the audit-packet riser PDF page.
- **`services/pdfExport/PermitPacketDocuments.tsx::RiserDiagram`** (~line 1150) — the riser page rendered into the permit-packet PDF (page 3 of the audit fixture). Uses `@react-pdf` SVG primitives. This is what changes when "the riser in the packet PDF looks wrong."

When a diagram visual changes, decide which path needs updating: in-app viewer → `OneLineDiagram.tsx`; permit-packet PDF page → `PermitPacketDocuments.tsx`. Often **both** need updating for parity (e.g., AIC overlay was added to both in PR #40). Use the Sprint 1 diagnostic shortcut: in-app correct vs PDF wrong → look at the PDF call site (i.e., `PermitPacketDocuments.tsx`), not the in-app viewer.

### Permit packet merge engine (Sprint 2B PR #49, `fce6275`, 2026-05-12)

User-uploaded PDFs (site plans, cut sheets, NOC, HOA, fire-stopping, manufacturer data, HVHZ wind-anchoring) splice into the SparkPlan-generated packet via three **pure pdf-lib services** in `services/pdfExport/`: `mergePacket.ts` (bytes-in/bytes-out merge), `stampSheetIds.ts` (continuous sheet-ID stamping in bottom-right of upload pages), and `compositeTitleBlock.ts` (overlay title-block onto upload's first page via `embedPdf` + `drawPage` + `/ca 0` ExtGState for transparency). All follow the calc-service contract: **pure / no DB / no hooks / never throw / return `warnings[]`**.

Two react-pdf title-sheet components in the same folder: `AttachmentTitleSheet.tsx` (size-aware full cover; matches upload's first-page dimensions Letter → ARCH D) and `AttachmentTitleBlock.tsx` (title-block strip only, used by the overlay path). The orchestrator in `permitPacketGenerator.tsx` branches per attachment on the `cover_mode` enum (`'separate'` / `'overlay'` / `'none'`). When adding a new artifact type, extend the `artifact_type` CHECK in a migration + add the upload card to `PermitPacketGenerator.tsx`; the merge pipeline picks it up generically.

### AHJ manifest + AHJ-aware visibility (Sprint 2B PR #51, `18985e5`, 2026-05-13)

Per-AHJ packet defaults live in `data/ahj/` as **pure data + pure predicates** — no DB, no React, no side effects:

- `data/ahj/types.ts` — the `AHJManifest` interface + 4-axis `AHJContext` (`scope` / `lane` / `buildingType` / `subjurisdiction`). All 4 axes are baked in from day 1 even when a given manifest only uses a subset, so Sprint 2C M1 doesn't retrofit them across 5 AHJs.
- `data/ahj/{id}.ts` — one literal `AHJManifest` per jurisdiction. `data/ahj/orlando.ts` is the reference shape. Captures `relevantSections` + `relevantArtifactTypes` (defaults) + optional `sectionPredicates` / `artifactTypePredicates` (`(ctx: AHJContext) => boolean`, pure) + `necEdition: Record<BuildingType, string>` (Miami-Dade H34 forks NEC 2014 vs 2020 by building type) + `sheetIdPrefix` (Miami-Dade H20 reserves `EL-`) + `generalNotes` + `codeReferences` + `requirements: AHJRequirement[]` (empty on Orlando; Sprint 2C M1 populates).
- `data/ahj/visibility.ts` — `computeDefaultVisibility(manifest, ctx)` implements the **two-layer visibility model**: Layer 1 (manifest defaults from the arrays + predicates) overlaid with Layer 2 (user overrides from `projects.settings.section_overrides` jsonb). When no manifest is registered for a project's jurisdiction, returns `null` and Sprint 2A's `resolveSections(sectionPrefs)` path runs unchanged.
- `data/ahj/registry.ts` — `getManifestById(id)` (case-insensitive) + `findManifestForJurisdiction(row)`: matches a `jurisdictions` row on its `state` / `city` / `ahj_name` against each manifest's `coverage` (county building department → county manifest; else the city), never on substrings of the display name (#135: "Miami, Miami-Dade County, FL" is the City of Miami).

The orchestrator threads `manifest?: AHJManifest` + `buildingType?: BuildingType` through `PermitPacketData`. Resolution chain for `generalNotes` / `codeReferences`: explicit data field → per-project override → manifest fallback (in the project's edition via `manifestTextForEdition`) → Sprint 2A baseline. `necEdition` comes from `resolveNecEdition` (see EVSE Load above), never the manifest. Backward compat is preserved by null-coalescing — projects without a `jurisdiction_id`, or with one not in the registry, render exactly as they did pre-PR-#51.

Requirements and notes about EV, EVEMS or transformers gate on `evInScope` / `evemsInScope` / `transformerInScope` (`data/ahj/checks.ts`); a note with a condition is `{ text, when }`. A `detect()` checks content in the built packet (`PacketAST.sectionKeys` = pages actually rendered), and `partial` reports what's there when it isn't enough.

When adding a new AHJ: drop in `data/ahj/{newAhj}.ts` matching the manifest shape (including `coverage`), register it in `registry.ts`, populate `requirements: []` if the M1 engine is wired. **No engine changes required** — Sprint 2C is pure-data + engine; manifest scaffold is done.

---

## Calculation Service Rules

### Pure Functions Only
Calculation services (`/services/calculations/`) are **pure functions** — no DB calls, no hooks, no side effects. Input → output. Components and hooks call them.

### Result Contract
Every calculation result **must** include:
- `necReferences: string[]` — which NEC articles were applied (audit trail)
- `warnings: string[]` — escalating severity (INFO → WARNING → CRITICAL)
- `breakdown` or `details` — itemized sub-results for transparency

### Never Throw
Calculations **never throw** on bad results. Return the result with warnings instead. Let the UI decide how to present it. Example: a voltage drop of 8% returns `{ isCompliant: false, warnings: ['CRITICAL: ...'] }`.

### NEC Tables
NEC lookup tables live in `/data/nec/` as typed array constants + lookup functions. Never inline magic numbers. Pattern:
```typescript
const TABLE_250_122: EgcSizeEntry[] = [
  { maxOcpdRating: 15, copperEgcSize: '14', aluminumEgcSize: '12' },
  // ...
];
export function getEgcSize(ocpdRating: number, material: 'Cu' | 'Al'): string { ... }
```
Table lookups always have a **fallback** (return largest size if input exceeds table).

**NEC table data is safety-critical.** Before modifying any values in `/data/nec/`, cross-check against the actual NEC code book or a verified reference. A single wrong ampacity value (e.g., 25A vs 20A for 12 AWG Cu@60°C) cascades into incorrect conductor sizing for every user. When adding or editing table lookup functions, verify the result is actually a different entry — `>=` comparisons can return the same row you're trying to upsize from.

### Demand Factors Are Non-Cascading
Demand factors apply **once per load type to system-wide totals**, never chained through panel hierarchy. Wrong: apply 35% per panel. Right: collect all lighting VA across hierarchy, apply NEC 220.42 tiers once.

### Rounding
Round **only at final output**, preserve precision in intermediate steps:
- Power: 2 decimals (kVA)
- Current: 0 decimals (amps) for service sizing, 1 decimal for intermediate
- Percentages: 1 decimal
- Conductor sizes: never rounded (string enum)

### Unit Suffixes
Use suffixes in variable names for clarity: `_VA`, `_kVA`, `_kW`, `_pct`, `_ft`. No implicit unit conversions.

---

## Development Patterns

### Scope Confirmation
Before implementing non-trivial features, briefly restate: (1) what you understand the request to be, (2) which files will change, (3) the specific user-facing behavior. This prevents wasted work from misunderstood intent (e.g., "assign transformers to slots" ≠ "add a transformer edit form").

### Renaming / Rebranding
When renaming across the codebase, grep for ALL variations: exact match, partial, different casings, with/without spaces, abbreviations. After replacing, grep again to verify **zero** remaining references. Check landing pages, meta tags, page titles, and user-facing strings explicitly.

### Adding Calculations
1. Types → `types.ts`
2. Service → `/services/calculations/` (pure function, follows rules above)
3. Component → `/components/`
4. Route → `App.tsx`
5. Add NEC article references in comments and in result `necReferences` array

### Adding AI Features
**System 1 (Quick Q&A)**: `services/geminiService.ts` → `callGeminiProxy()`. The Edge Function `gemini-proxy` picks the model (`payload.ts::GEMINI_MODEL`, `gemini-3.8-flash`); callers never name one. Gemini 3: no temperature/topP/topK, `thinkingLevel` not `thinkingBudget`, a tool result goes back as role `user` after the model's own call part (`modelPart`, thought signature); the chat renders Markdown, not LaTeX: AI text is displayed through `lib/plainMath.ts::plainMath` (the instruction's `PLAIN_MATH_RULE` alone left LaTeX in 1 of 4 answers) (#343). CI doesn't deploy functions: deploy by hand after a merge.
**System 2 (Complex Analysis)**: `/backend/agents/` → Pydantic AI with approval workflow. Model `google:gemini-3.8-flash`; `backend/requirements.txt` pins exact versions (pydantic-ai 1.x): bump one on purpose and check a clean install starts (`GET /health`) (#334).

### Database Changes
1. Migration → `/supabase/migrations/`
2. Run in Supabase SQL Editor
3. Update `lib/database.types.ts`
4. Every database object is created by a migration in the repo, never only in the SQL editor (`redeem_promo_code` and its promo-code policy existed only in prod until 2026-11-24).
5. A `SECURITY DEFINER` function skips RLS: it takes the user from `auth.uid()` (an argument naming a user must equal it), sets `search_path = ''` with qualified names, and revokes `EXECUTE` from `PUBLIC, anon` unless signed-out callers need it. Read the RLS policies of the tables it touches in the same pass.
6. The Supabase MCP `apply_migration` asks its own confirmation for destructive statements (`DROP …`), and this client declines it unseen: hand such a migration to the owner for the SQL editor, never split or reroute it to avoid the prompt.

### Adding New Entity Hooks
- Follow optimistic update + realtime subscription pattern (copy existing hooks), with `useFetchGuard` (see Hooks Pattern, #234)
- Add event type to `dataRefreshEvents.ts`
- Add toast messages for CRUD operations in `toast.ts`
- Update `fed_from_type` enum in `validation-schemas.ts` if adding new feed types

---

## Frontend Conventions

### Imports
Use `@/` alias for absolute imports. Order: React/externals → Supabase/DB types → components → hooks → services → types → icons (lucide-react).

### Routing
Uses **HashRouter** (not BrowserRouter). Heavy components are lazy-loaded with `Suspense`:
```typescript
const Calculator = lazy(() => import('./components/Calculator'));
<Suspense fallback={<LoadingSpinner />}><Calculator /></Suspense>
```

### Forms
React Hook Form + Zod schemas (`lib/validation-schemas.ts`). Use `zodResolver`. Inline error display.

### Toasts
All user-facing messages centralized in `lib/toast.ts`. Use `showToast.success(toastMessages.panel.created)`, never raw toast calls. Add entries for new entities.

### Styling
Tailwind v4 with custom theme. Brand color: `electric-500` (#FFCC00). No CSS modules. Variants via `Record<Variant, string>` objects.

### Auth
`AuthProvider` wraps app → access via `useAuthContext()`. Supabase RLS scopes all queries to `auth.uid()` automatically — never pass user_id manually.
Email links (#330) land on the app root with their parameters in the hash (`#access_token=…&type=recovery`, `#error=…`): `lib/authLinks.ts::readAuthLink`, read once at load (`lib/supabase.ts::authLinkAtLoad`). A `redirectTo` / `emailRedirectTo` is the root (`origin + pathname`), never a hash route (auth-js would read `#/x#access_token` and miss the token). A recovery link routes on `PASSWORD_RECOVERY` to `/update-password`.

### Feature Gating
Premium features wrapped in `<FeatureGate feature="feature-name">`. Access tiers defined in `useSubscription` hook.

### Type Adapters
Database uses snake_case, frontend uses camelCase. Convert via adapters in `lib/typeAdapters.ts`. Don't mix conventions.

---

## Mistake Ledger

[`docs/MISTAKE_LEDGER.md`](./docs/MISTAKE_LEDGER.md): real mistakes made in this repo, each paired with the rule that prevents recurrence. It is not loaded with this file: search it for the files and functions you'll touch before a fix (`grep -n '<name>' docs/MISTAKE_LEDGER.md`) and before Escalation Rule 2. When you make (or the user corrects) a new mistake, add a row there.

---

## Codebase Pitfalls

### Multi-Pole Slot Formula
Slots occupied: `baseSlot + (i × 2)` for each pole.
- 2-pole at slot 1 → occupies 1, 3
- 3-pole at slot 1 → occupies 1, 3, 5
See: `components/PanelSchedule.tsx:getOccupiedSlots()`

### Stable Modules (Don't Modify Without Good Reason)
- `services/calculations/shortCircuit.ts` - IEEE 141 compliant, safety-critical
- `services/calculations/serviceUpgrade.ts` - NEC 220.87 compliant
- `components/OneLineDiagram.tsx` - Complex SVG rendering, easily broken
- `lib/database.types.ts` - Auto-generated, regenerate via Supabase CLI

---

## Key Files

**Configuration**: `vite.config.ts`, `.env.local`
**Types**: `types.ts`, `lib/database.types.ts`
**Calculations**: `/services/calculations/`
**AI (System 1)**: `services/geminiService.ts`
**AI (System 2)**: `/backend/agents/`, `services/api/pythonBackend.ts`
**Database**: `/supabase/migrations/`

---

## Environment

See [`.env.example`](./.env.example) and [`backend/.env.example`](./backend/.env.example).

**Key**: Gemini API key needed in BOTH Supabase Edge Functions AND Python backend.

---

## Resources

GitHub: `augustov58/sparkplan` • Backend: https://sparkplan.app

---

## Documentation Maintenance

### Linked Documents — Keep in Sync

When a feature, phase, or milestone is completed, **update all affected documentation** before closing out the work. Stale docs cause confusion across sessions. The following files branch from this CLAUDE.md and must stay current:

| File | What to update |
|------|----------------|
| `ROADMAP.md` | Mark phases/features complete, update "Current Phase" header |
| `docs/SESSION_LOG.md` | Add session entry. **Keep only last 2 sessions** — delete older ones (git preserves history) |
| `docs/CHANGELOG.md` | Add entry for user-facing changes |
| `business/STRATEGIC_ANALYSIS.md` | Update feature inventory and competitive positioning when major features ship |
| `business/DISTRIBUTION_PLAYBOOK.md` | Update when new selling points or demo-ready features are added |
| `docs/database-architecture.md` | Update when DB schema changes (new tables, columns, migrations) |

### Rules
- When updating any documentation file, always update "Last Updated" dates to the current date. Never leave stale dates from previous months.
- After completing a feature: check ROADMAP.md and mark it done. Don't leave completed work showing as "NEXT UP" or "NOT STARTED".
- After a DB migration: update `docs/database-architecture.md` with the new tables/columns.
- After shipping a user-facing feature: add a CHANGELOG entry.

### Concurrent worktrees
Multiple worktrees and agents are often active in parallel (`git worktree list`). Before editing any shared doc above: `git fetch origin && git log -3 origin/main -- <file>` to check for recent activity. Pre-push: re-fetch and `git rebase origin/main` if the base moved. Cite squash hashes (not just dates) when flipping status flags — concurrent merges collide on dates.
