# Changelog

All notable changes to SparkPlan.

---

## 2026-12-25: Aluminum EGC sizes above 3,000 A follow Table 250.122

- Aluminum equipment grounding conductors are now 750 kcmil at 4,000 A and 1,250 kcmil at 5,000 A and 6,000 A. They were 800, 1,200 and 1,200 kcmil. Copper sizes and every rating of 3,000 A or less are unchanged.

---

## 2026-11-25: The Copilot checks panel capacity against the full bus rating (#349)

- Asking the Copilot whether a panel can take more load now compares the panel's design load (the same one Inspector Mode uses) with its bus rating, per NEC 408.30. It no longer calls 80 % of the bus an NEC limit, so a panel at 59 A of 200 A reads 29.6 %, not 37 %.
- A proposed EV charger, sign or show window counts at 125 %, as on the service check; other loads at 100 %.
- The Copilot's project summary reports each panel's utilization the same way.

---

## 2026-11-25: The Copilot moves to Gemini 3.8 Flash; RFI PDF extraction works again (#343, #345)

- The Copilot, RFI PDF extraction and panel photo import now run on Gemini 3.8 Flash. Google retires the model they used on December 1, 2026 and reroutes it to a Gemini 3 model, where every Copilot answer that uses a tool (panel loads, voltage drop, change impact…) and every panel photo import would have failed.
- "Extract from PDF" on the RFIs page asked for an AI model Google had shut down, so it always failed. It now fills the RFI from the PDF.
- The Copilot writes formulas as plain text (200 A × 208 V × √3), not as code the chat can't display.
- Asking the Copilot what adding loads would do (e.g. "adding 2 EV chargers at 40 A") now returns the change-impact analysis instead of asking you for voltage and poles.

---

## 2026-11-25: AI analyses use the project's real service (#346)

- Change impact analysis and inspection predictions took every project's service as 240 V single-phase, so a 208 V or 480 V three-phase service looked a third to two-thirds smaller than it is and could be reported as needing an upgrade. They now use the service voltage and phase stored on the project, and the service rating the rest of the app uses (the project's service amps, else the main panel's breaker).
- AI-drafted RFIs, photo analysis and the AI's panel and feeder details now state the project's actual service, panel phase, main breaker, feeder conductor and length, instead of defaults.

---

## 2026-11-24: The AI backend starts again (#334)

- The AI features that run on SparkPlan's backend (change impact analysis, AI-drafted RFIs, site-visit photo analysis, and the Copilot's change-impact, RFI and inspection-prediction tools) had been unavailable since July: a library update made the backend crash on start. Its libraries are now pinned, and its agents use Gemini 3.8 Flash.
- When the AI service can't be reached, these features now say so in plain words ("The AI service is unavailable right now…") instead of a raw error and a developer hint.

---

## 2026-11-24: The test session stays signed in between runs (#339)

- No change in behavior. The automated tests no longer lose their saved QA session partway through a run, which meant signing the QA account in again by hand. Each run now renews the session once at the start, so it outlasts the run and the next run renews it again.

---

## 2026-11-24: Dates follow your time zone, not UTC (#327)

- In the evening (from 7 PM in Florida), several places used tomorrow's date. They now use your local day:
  - the permit packet's Revision Log, which printed tomorrow's date next to a footer that said "Generated" today;
  - an invoice due today, which showed as **Overdue** that evening;
  - the default dates for a new invoice, time entry, material entry and payment, and the month the Time and Materials tabs open on;
  - the dates in downloaded file names (panel schedules, one-line diagram, short circuit, voltage drop, equipment specs, multifamily EV, commercial load CSV, material take-off, project export).

---

## 2026-11-24: Password reset works (#330)

- **Forgot your password?** now opens a page that sends a reset link to your email. It used to open a blank page.
- The link in that email opens **Set a new password**. Before, it signed you in and left you on the dashboard with no way to change the password.
- An expired or already-used email link (password reset or sign-up confirmation) now opens the sign-in page with an explanation, instead of a blank page.

---

## 2026-11-24: Promo codes can only be redeemed by a signed-in user, for their own account (#335)

- Redeeming a promo code now requires being signed in, and the code is applied to the signed-in account only. Before, the redeem function could be called with the app's public key for any account, and the list of active codes could be read the same way.
- Nothing changes for a user redeeming a code on the Pricing page. Checked before the fix: no code had ever been redeemed.

---

## 2026-11-24: Commercial Load Calculator: the HVAC row asks for the nameplate RLA (#205)

- The HVAC row's current input is now **RLA (A)**, the rated-load current from the unit's nameplate (NEC 440.6(A)). It was labelled "MCA (Amps)", but the calculator always used the value as the unit's load. MCA is a wire-sizing value that already includes 125 % of the largest motor, so entering it overstated the load, and "Continuous" added 125 % on top.
- RLA × voltage (× √3 on three-phase) is the load at 100 %. "Continuous" still adds 125 % in service sizing only.
- The app, the PDF report and the CSV now cite **NEC 220.14(C), 440.6(A)**. The PDF used to cite 440.22, which is breaker sizing. The PDF and CSV column is now "RLA (A)".
- No numbers change for the same input (42 A at 208 V three-phase is 15.1 kVA, and 18.9 kVA for service sizing when continuous). Saved calculations load as before.

---

## 2026-11-24: Load calculations cite the right NEC sections for water heaters and HVAC (#206)

- **Water heaters** now cite NEC 220.14(A) (Specific Appliances or Loads) instead of "220.51 (Fixed Appliances)". 220.51 covers fixed electric space heating, not water heaters.
- **Heating with no cooling** cites NEC 220.51 (Fixed Electric Space Heating), and **cooling with no heating** cites NEC 220.14(C), 440.6(A). Before, both printed "220.60 (Omit 0.0kVA …)" though nothing was omitted. 220.60 still prints when a heating or cooling load is actually left out.
- **The panel schedule page (E-301) and the panel schedule PDF keep subsection letters** in their narrow NEC column: "220.14(A)" and "220.14(C), 440.6(A)". Before, every citation was cut at its first parenthesis, so both printed "220.14". Only the section titles are dropped there.
- No numbers change. These citations show in the Panel Schedule's demand table, the panel schedule PDF and the packet's load pages (E-101, E-301).

---

## 2026-11-24: Packet and one-line polish; lists update live (#315)

- **E-202** prints the main breaker with its unit ("800A"), like the bus rating. Main-lug panels still read "MLO".
- **E-201** no longer prints "MDP (MDP)". A main panel's title adds "(MDP)" only when its name doesn't already say MDP, so "Main Panel" still reads "Main Panel (MDP)". The node's "AIC 42 kA" line prints in the node's normal dark text instead of dark red: it is the equipment rating, not a warning.
- **One-line diagram:** the "AIC 42kA" chip sits just below the panel instead of on its bottom border.
- **Short Circuit page:** with no panels besides the MDP, the Downstream Panel list says "(no downstream panels)" instead of "(all panels already calculated)".
- **The packet's file name uses your local date,** the same day the pages print. An evening packet in Florida used to be named for the next day.
- **Panels, circuits, feeders, projects and the other lists now update live.** A change made in another tab or on another device shows without a reload. These tables had never been switched on for live updates.
## 2026-11-24: The test sign-in never writes the QA password to disk (#328)

- No change in behavior. When the saved test session had expired and the QA account was signed in again, a failed attempt saved the typed password in Playwright's failure files. The test sign-in now records nothing that could hold it, empties the field before anything is saved, and reports the page's own message ("Invalid login credentials").

---

## 2026-11-24: Material Take-Off: the CSV opens cleanly; boxes only for branch circuits (#321)

- **Export CSV** now escapes quotes inside a cell, so sizes like `3/4"` and `5/8" x 8ft` stay in one cell when the file opens in a spreadsheet. Before, those rows split into extra columns. The Commercial Load Calculator's CSV uses the same writer, with no change to its output.
- **Outlet and junction boxes** are estimated from 1-pole circuits only: about 60 % get an outlet box and 20 % a junction box. Feeder and equipment circuits get none, so a Retail Store lists 6 outlet boxes and 2 junction boxes (was 7 and 2). The Office and Workshop take-offs, which have only feeder and equipment circuits, list none (were 1 and 0, and 3 and 1). Couplings, connectors and wire nuts are unchanged.

---

## 2026-11-24: Equipment Specifications can clear a saved value, and no longer loops on open (#314)

- **Clearing a field now clears it.** Choosing "Select AIC rating..." (or emptying the manufacturer, model, NEMA type, UL listing or notes) and saving used to keep the old value: the form sent the emptied AIC rating as "nothing", and the save skipped it. A contractor who picked the wrong AIC rating couldn't remove it, and the packet kept printing it. Emptied fields are now saved as empty, and the one-line, E-201, the Equipment Specs sheet and the short-circuit table follow. With no rating, the table shows "Required >= 10 kA" again.
- **Opening the form no longer loops.** It used to log "Maximum update depth exceeded" every time it opened.

---

## 2026-11-24: End-to-end specs read a page after its data has loaded (#317)

- No change in behavior. Three regression specs read a page's text once after a heading appeared and could catch it before its data loaded. The multifamily MDP spec read "TOTAL DEMAND 0.0 kVA" in one run. They now wait for the values they check, through one shared reader. A new spec holds the panel and circuit responses back 3 s to prove it.

---

## 2026-11-23: Reloading a project page keeps you on it (#297)

- Reloading the browser on any project page used to send you to the dashboard. The page now waits for the project list to load and stays where it was. An unknown or deleted project still goes to the dashboard, and a session refresh no longer has any visible effect.

---

## 2026-11-23: Material Take-Off counts every conductor and sizes conduit to its wire (#304)

- **Wire:** each circuit now counts its conductors, one per pole plus a neutral on 1-pole circuits, instead of one wire per circuit. A Retail store's 12 AWG went from 500 ft to 1,000 ft; an office's 1 AWG feeders from 100 ft to 300 ft. Still ~50 ft per circuit.
- **Conduit:** each circuit's EMT is sized from NEC Chapter 9 at 40 % fill, its ground wire included, and totalled by trade size: an office chiller's 3 × 1 AWG + 8 AWG gets 1-1/4". It replaces a fixed 3/4" plus an extra 30 % of 1". Still ~10 ft per circuit.
- **Retail Store template:** its three lighting circuits are created as lighting (L), so the load calculation shows them on their own row. The total is unchanged. Exterior Signage stays a non-lighting, continuous load.
- **Template descriptions** match what they create (Office: no "step-down transformer"; Workshop: no "lighting"). The take-off says "1 circuit", not "1 circuits".

---

## 2026-11-23: The packet no longer claims equipment AIC ratings were checked when none are entered (#307)

- **E-102** used to say the equipment ratings "are confirmed against the value above" even when none were entered. With no rating entered, it now says so and gives the minimum standard rating. With ratings entered, it compares each one with the fault current at its own point (e.g. "MDP 42 kA >= 8.6 kA, OK").
- **E-103 status per row:** "OK (42 >= 8.6 kA)", "Under-rated", or "Required >= 10 kA" when no rating is entered, instead of "Compliant". Outdated and Stale marks still come first, and the summary counts follow. Its "All panels meet NEC 110.9" line now appears only when every row has a rating that passes. Source If prints whole amps ("10,459").
- **E-201's legend** reads "AIC shown where an equipment rating is entered."

---

## 2026-11-23: The standard AIC ratings stay as they are (#311)

- No change in behavior. The required interrupting rating is picked from 10, 14, 22, 25, 42, 65, 100 and 200 kA. 18 kA and 35 kA are not in the list, so an available fault current of 15.7 kA requires 22 kA. The owner ruled to keep the list, and the ruling is now recorded next to it.

---

## 2026-11-23: The packet prints the project's service rating; an estimate from other amps is Stale (#301)

- **E-102 "Service Rating" printed the short-circuit calculator's input** (it defaulted to 200 A) instead of the project's service. It now prints the project's rating: its service amps, else the MDP main breaker (800 A on an 800 A service).
- **Tools → Short Circuit prefills from the project** (service rating, voltage, phase, utility transformer), as the project's Short Circuit page does. It used to start at 200 A, 240 V, single phase. The Short Circuit page also prefills the MDP main when the project has no service amps.
- **A service calculation whose utility transformer was estimated from other amps than the project's rating is marked "Stale, re-run"** on the Short Circuit page, E-102 and E-103. Without a transformer kVA, the service amps size the estimated transformer: 200 A gives 4,297 A at the main, against 11,908 A for 800 A.

---

## 2026-11-23: Equipment AIC ratings print in kA (#313)

- **An AIC rating entered on a panel printed as "0.0 kA"** on the packet's riser (E-201), the Equipment Specs sheet and the in-app one-line diagram. The rating is saved in kA (42 for "42 kA"), but those three places divided it by 1,000. They now print it as saved: **"AIC 42 kA"**. No calculation changes.

---

## 2026-11-22: "Panel Max Capacity" feeders on three-phase panels no longer read Outdated (#299)

- **Fixes a regression from #283:** every three-phase feeder sized for "Panel Max Capacity" was marked **Outdated**, with "Design current 400.0 A exceeds the 400 A feeder breaker" and a "Recalculate" banner. Its design current (main × V × √3) came back a fraction of an amp over the main from rounding. The check now compares at 0.1 A, the precision it prints.
- **The packet's voltage-drop page now sizes a "Panel Max Capacity" feeder for the panel's capacity**, as Feeder Sizing does. It used to size it for the circuits on the panel: an empty 400 A panel printed 4/0 AWG at 0.0 A and 0.00 % voltage drop, while the riser printed 2 × 250 kcmil at 0.47 %. The Copilot's voltage-drop answer uses the same load.
- The equipment schedule prints a feeder's parallel sets ("2× 250 kcmil"), as the riser does. The voltage-drop export now counts a capacity feeder as having load, so the export button is enabled.

---

## 2026-11-22: Conductor sizing keeps derating the termination column (#296)

- No change in behavior. Conductor Sizing and Feeder Sizing apply the ambient and bundling factors to the 60 °C / 75 °C terminal limit as well as to the wire's own rating, which errs larger: a 100 A feeder with 4 current-carrying conductors gets 1/0 AWG, not 1 AWG. The owner ruled to keep this, and the ruling is now recorded next to the rule.

---

## 2026-11-22: Removed an unused breaker-sizing module (#293)

- Deleted `services/calculations/breakerSizing.ts`. Nothing in the app used it, and its conductor check didn't follow the #280 rule: it passed 8 AWG on a 50 A breaker and rejected the 240.4(B) "next size up". Conductor checks go through `conductorCodeLegal`. No user-facing change.

---

## 2026-11-22: The riser legend defines AIC correctly (#287)

- The packet's riser diagram legend defined **AIC as "Available Interrupting Current"**. AIC is the equipment's interrupting rating; the available fault current is what it is compared against (NEC 110.9). It now reads **"AIC = Ampere Interrupting Capacity (equipment interrupting rating, NEC 110.9)"**. No calculation changes.

---

## 2026-11-22: The multifamily 220.84 total counts small-appliance and laundry circuits at 1,500 VA each (#291)

- **The NEC 220.84 calculation for a multifamily service now counts each unit's small-appliance and laundry circuits at 1,500 VA each**, whatever VA is entered on the circuit. That is the Optional Methods' allowance: "1500 volt-amperes for each" (220.82(B)(1), 220.83, 220.84(C)(2)). It used to add up the circuits' entered VA, so a kitchen circuit entered at 2,400 VA added 405 VA of demand in a 3-unit building, and one entered at 1,200 VA counted less than the code's 1,500.
- The MDP's demand table shows the difference on its own row ("above 1,500 VA each (omitted)" or "raised to 1,500 VA each"), so the columns still add up.
- The single-family Optional Methods (220.82, 220.83) and the Multifamily calculator already used 1,500 VA per circuit. The standard calculation (NEC 220 Part III) keeps the larger of the circuit's VA or 1,500 VA (#282).

---

## 2026-11-22: Panel templates: circuits carry their own load (#294)

- **Eight circuits in the panel templates had a conductor smaller than their own load.** The templates set loads close to the breaker rating: a 100 A chiller at 96 A on 3 AWG, rated 85 A at the 60 °C terminals; 3,000 W of lighting on a 120 V, 20 A circuit, which is 25 A. They now carry what their breaker serves as a continuous load: 80 A on a 100 A breaker, 64 A on 80 A, 48 A on 60 A, 1,920 W on a 20 A lighting circuit. The 75 kVA transformer stays at its rating. The 100 A circuits now get 1 AWG copper and the 80 A one 3 AWG. Affected templates: Office Building, Small Workshop, Retail Store.
- Only new projects created from these templates change; existing projects keep their circuits.

---

## 2026-11-22: The packet marks stale short-circuit rows and prints parallel sets (#289)

- **The packet's short-circuit table now marks a panel calculation whose upstream changed** ("Stale, re-run"), the same rows the Short Circuit page marks "Stale". It used to print them as "Compliant". The summary counts them separately, and a note gives the old and new upstream values (for example "DP-1: was 20,344 A, now 20,069 A").
- **The number of conductor sets in parallel prints wherever the conductor does**: the Short Circuit cards, a calculation's own PDF, the Available Fault Current page and the packet table ("3 × 500 kcmil Cu · 20 ft"). The sets change the result, so a reviewer needs them to check it.
- The table's references say where the service fault current came from (the utility transformer entered, or one estimated from the service rating). They always said "utility-provided" before. The Available Fault Current page's header prints "22 kA" and "1200 A" with a space.

---

## 2026-11-22: One service short-circuit calculation per project (#285)

- **Saving a service-entrance short-circuit calculation now replaces the previous one.** Each save from Tools → Short Circuit used to add another, and the packet's short-circuit table printed all of them, including ones the app no longer showed. Its summary took "Highest Required AIC" from them too: a project re-run at 10 kA could still print 14 kA.
- The Short Circuit page, the Available Fault Current page and the packet's short-circuit table now show the same single service calculation. Projects that already hold several show the newest everywhere; the older ones are removed the next time the service is saved.

---

## 2026-11-22: Short circuit counts a feeder's parallel sets (#286)

- **The fault current at a panel now accounts for the feeder's conductor sets in parallel.** Two sets halve the feeder's impedance, so more fault current reaches the panel. The calculation used one set whatever the form said, which understated it. Example: 1,000 kVA, 480 V service (20,344 A at the MDP), then 100 ft of 4/0 copper in steel, 2 sets, to DP-1: **15,679 A, 22 kA required** (was 12,755 A and 14 kA). The service calculation already counted its sets.
- A panel calculation saved before its sets were recorded now reads **"Outdated, re-run"** with its saved values, as service calculations do since #278. Re-run it to update it.
- **The Short Circuit page fills in the project's own service.** It filled in 240 V single-phase and a 2.5 % transformer for every project; it now uses the project's voltage, phase and transformer, and a panel calculation takes the panel's own phase.

---

## 2026-11-21: A feeder has its own breaker (#283)

- **Every feeder now has its own breaker.** It defaults to the next standard size at or above the feeder's design current ("Calculated Load"), or the destination panel's main breaker ("Panel Max Capacity"). You can change it on the feeder form. It is shown on the feeder card and on the panel schedule's feeder row, and it is saved when the feeder is sized.
- **The conductors carry the design load and are protected by that breaker** (NEC 240.4, including the "next size up" rule), and **the ground wire is sized from it** (NEC 250.122). Example: a 5.4 kVA pool subpanel feeder gets a 25 A breaker, 10 AWG copper and a 10 AWG ground (the ground was 8 AWG, sized from the panel's 100 A main). Change the breaker to 60 A and the conductors become 4 AWG.
- A feeder is marked **Outdated** when its conductors aren't protected by its breaker or its design current is above it; Inspector Mode flags it too.
- **Recalculate keeps each feeder's sizing basis.** A feeder sized for "Panel Max Capacity" no longer turns into a load-based one when recalculated. Feeders sized for "Panel Max Capacity" before this release read as load-based until you size them again.
- A feeder to a transformer keeps the transformer's primary breaker.

---

## 2026-11-21: The Copilot, Circuit Sharing and the multifamily generator size conductors like the EV tools (#280)

- **One conductor rule everywhere a circuit is sized**: the breaker is the next standard size at or above the load, at 125 % for a continuous load such as an EV charger; the conductor comes from the NEC ampacity table at 60 °C for circuits of 100 A or less and 75 °C above, with the smaller 75 °C size noted for terminals listed for it.
  - **Copilot "add a circuit"**: an 80 A EV charger now gets a 100 A breaker and 1 AWG copper (was 4 AWG).
  - **Circuit Sharing**: a 48 A charger needs a 60 A circuit with 4 AWG copper (was 48 A and 8 AWG).
  - **Multifamily generator**: a 100 A circuit gets 1 AWG copper (was 2 AWG); circuits above 100 A use the 75 °C column.
- **The Copilot's conductor checks pass anything the code allows** on the circuit's breaker, including the "next size up" rule (NEC 240.4(B)): 6 AWG on a 60 A breaker is fine; 8 AWG on a 60 A EV circuit is not (minimum 4 AWG). A conductor that is legal only with 75 °C-rated terminals is flagged as such.

---

## 2026-11-21: Dwellings count a small-appliance or laundry circuit at its own VA when it is above 1,500 VA (#282)

- **A whole dwelling's NEC 220 Part III calculation now counts each small-appliance and laundry circuit at the larger of its VA or 1,500 VA** (NEC 220.52(A)/(B): "not less than 1500 volt-amperes for each"). It used a flat 1,500 VA per circuit. This covers a new single-family house on the standard calculation, a multifamily dwelling-unit panel and a two-unit building. Example: a 2,400 ft² house with one small-appliance circuit at 2,400 VA and the laundry at 2,000 VA goes from 29.6 to 30.1 kVA.
- Projects made by the Dwelling Load Calculator, the multifamily generator and the templates don't change: their circuits are 1,500 VA. A row written as two circuits ("Small Appliance Circuits - 2 @ 1,500 VA", 3,000 VA) still counts as 3,000 VA.
- Single-family subpanels keep the handling from the previous release. The Optional Methods (existing houses, "10 kVA / 40%", the multifamily NEC 220.84 total) are unchanged while that question is open (#291).

---

## 2026-11-21: Saved short-circuit calculations follow the current calculator (#278)

- **Saved short-circuit results are recalculated whenever they're shown.** The permit packet (Available Fault Current and Short Circuit pages), the Short Circuit page and its PDFs, the Copilot and Pre-Inspection now use the current calculator with each calculation's saved inputs. Calculations saved before this month's short-circuit fixes (#258, #276, #279) used to print their old values. Example: a panel calculation saved as 8,402 A / 14 kA now reads 8,542 A / 10 kA.
- **New calculations save the number of conductor sets in parallel**, so they can always be recalculated exactly.
- **Service calculations saved before this change are marked "Outdated, re-run".** They didn't save the sets in parallel, so they can't be recalculated exactly. They keep their saved values, marked in the app and on the packet, until you run the calculation again and save it. A panel calculation can't use an outdated service calculation as its source.

---

## 2026-11-21: Short circuit asks for the interrupting rating NEC 110.9 requires, with no added margin (#279)

- **The required AIC is now the first standard rating at or above the available fault current.** It used to multiply the fault current by 1.25 first, citing NEC 110.9, which has no such factor. Example: 8,632 A at a 500 kVA / 480 V service now needs 10 kA (was 14 kA). The fault current itself is unchanged.
- The "Safety Factor" row is gone from the Short Circuit tool, the saved calculations, the short-circuit PDF and the permit packet.
- The packet's Available Fault Current page printed the required rating in amps ("14 A"). It now prints kA.
- A point above 200 kA is now flagged for engineering review instead of "compliant at 200 kA".
- Calculations saved before this change keep their old rating until they're recalculated.

---

## 2026-11-20: A single-family subpanel's feeder uses the dwelling calculation, over its own circuits (#217)

- **The feeder load of a subpanel in a single-family house now follows NEC 220 Part III (the dwelling calculation),** as the house's service already does. It counts the subpanel's own circuits:
  - Lighting and general-use receptacles at their VA, through the dwelling demand factors.
  - Only the small-appliance and laundry circuits that are actually on the subpanel; the two-circuit minimum stays with the house.
  - Then the dwelling rules for appliances, cooking, dryers, heating/cooling and the largest motor.

  It used the general per-load-type method and cited a non-dwelling receptacle rule. Example: a pool subpanel with 1,500 VA of lighting, 1,800 VA of receptacles and a 1,800 VA pump is 5,355 VA, was 5,550 VA.
- The subpanel's Panel Summary, the main panel's row for it and its feeder all show the same number. The house's service calculation is unchanged.
- Until the engineer rules on them (#282), a refrigerator circuit on a subpanel counts at its VA instead of being left out, and so does a small-appliance or laundry circuit above 1,500 VA (instead of a flat 1,500).

---

## 2026-11-20: EV circuits up to 100 A size their conductors at 60 °C in both EV tools (#271)

- **The EV Panel Builder now gives the same conductor as the EV Charging calculator.** For EV circuits of 100 A or less, both use the 60 °C column of the NEC ampacity table (NEC 110.14(C)(1)(a)): a 48 A charger on a 60 A breaker gets 4 AWG copper (the builder gave 6 AWG), an 80 A charger on a 100 A breaker gets 1 AWG (was 3 AWG). Larger circuits, such as DC fast chargers, are unchanged (75 °C).
- **Both tools note the 75 °C option.** When the charger and breaker terminals are listed for 75 °C, the smaller conductor is allowed, for example 6 AWG copper on the 60 A circuit. The builder shows the breaker and conductor in "This will create".
- Panels created before this change keep the conductor they were created with.

---

## 2026-11-20: Voltage drop and short circuit use the NEC's Table 9 values for every conductor and conduit (#258, #276)

- **Voltage drop was understated in steel conduit, for small conductors, and for large conductors in PVC.** The conductor reactance values were below the code table's: 12 AWG in PVC was 0.042 ohm/1000 ft against 0.054, and steel conduit used the PVC values. All values now come from the NEC (Chapter 9, Table 9). Large conductors in steel conduit show 12–17% more voltage drop than before, and in PVC 6–7% more. 8 AWG–4/0 in PVC is unchanged.
- **Aluminum conduit works in the Voltage Drop tool.** It returned 0 V with "Cannot find impedance data".
- **Short circuit in steel conduit was 4–12% low.** It took the code table's steel-conduit reactance, which already includes the steel effect, and multiplied it by 1.5, so steel counted twice. Steel-conduit fault currents now rise by 4–12%, to the code value: 500 kcmil copper, 100 ft from a 500 kVA 480 V transformer, 8,275 A → 8,632 A. That is the safe direction for breaker interrupting ratings (NEC 110.9).
- **Short circuit in PVC and aluminum conduit** at the end of a feeder drops by up to about 6%, because the conductors' impedance is now the code value.
- **Saved short-circuit results keep their old values until they are recalculated.** The permit packet prints the saved results (follow-up issue filed).

---

## 2026-11-18: The EV Panel Builder flags a panel that doesn't match the service (#265)

- **A panel whose voltage or phase differs from the service now shows a warning before Create.** The panel can't be fed from the main panel directly:
  - A three-phase panel (such as a 480 V DC fast charger) on a single-phase service needs a new three-phase service, because a transformer can't make three-phase from single-phase.
  - Other mismatches, such as a 240 V single-phase Level 2 panel on a 208 V three-phase service, need a transformer or a separate service.

  It is a heads-up only, and Create still works.

---

## 2026-11-18: The EV Charging calculator sizes conductors from the NEC ampacity table (#269)

- **Large EV circuits are no longer undersized.** The calculator used its own conductor list, which stopped at 500 kcmil: a 350 kW DC fast charger on a 600 A breaker got 500 kcmil copper, rated 380 A. It now uses the app's Table 310.16 data, at 60 °C for circuits up to 100 A and 75 °C above (NEC 110.14(C)). Past a single conductor it gives parallel sets: 600 A → 2 × 350 kcmil. Results up to 100 A are unchanged for copper. Above 100 A some sizes drop to the 75 °C value (150 kW: 250 kcmil, was 300 kcmil), and the EV Panel Builder now gives the same size.

---

## 2026-11-18: DC fast charger presets carry at least their output current (#264)

- **The EV Charging calculator's and the EVEMS tool's DC fast charger presets now carry at least their rated output.** 100, 150, 250 and 350 kW at 480 V three-phase are 120.3, 180.4, 300.7 and 421.0 A. They listed less current than their own output: the 150 kW preset was 160 A, which is 133 kVA. Loads, breakers, conductors and EVEMS counts from these presets were understated. A 150 kW charger now gives 150 kVA and a 250 A breaker, the same as the EV Panel Builder.

---

## 2026-11-18: Receptacle demand cites NEC 220.47 on NEC 2023 projects (#261)

- **The non-dwelling receptacle demand (first 10 kVA at 100%, the rest at 50%) is cited as 220.47 under NEC 2023 and 220.44 under NEC 2020.** It printed 220.44 on every project. This covers the panel demand table, E-101 and the panel pages, the Commercial Load Calculator and its PDF/CSV exports, multifamily common-area receptacles and the 220.87 narrative. No number changes.

---

## 2026-11-18: The Commercial Load Calculator's lighting demand no longer understates warehouses (#260)

- **Warehouse, hospital and hotel lighting is taken at 100%.** The calculator applied its own demand factors (first 20 kVA at 50%, the rest at 40%) to these occupancies, which put warehouses below the code table: 30 kVA of warehouse lighting gave 14.0 kVA. It now uses the same lighting table as the panel schedule and the permit packet, where every non-dwelling occupancy is at 100% until the reduced rows are added from the code book. Other occupancies are unchanged.

---

## 2026-11-18: The EV Panel Builder sizes a 150 kW DC fast charger at 125% of its load (#249)

- **A 150 kW DC fast charger circuit gets a 250 A breaker on 250 kcmil copper.** It was 225 A on 3/0, and 3/0 is rated 200 A. The charger is 150,000 VA in every calculation: 180.4 A at 480 V three-phase, and 125% of that is 225.5 A, which needs the next standard breaker size (NEC 625.41, 240.6(A)). The "2× DC Fast Chargers" template matches, and so does the panel rating the builder proposes (4 chargers: 1200 A, was 1000 A).

---

## 2026-11-18: Article 220 citations follow the project's NEC edition (#237)

- **NEC 2023 projects cite the 2023 table numbers:** lighting demand factors are Table 220.45 (was 220.42), and the dwelling 3 VA/ft² load is 220.41.
- **NEC 2020 projects cite the 2020 numbers:** the Commercial Load Calculator's unit loads are Table 220.12 (it printed the 2023 "Table 220.42(A)"), and the dwelling 3 VA/ft² load is 220.14(J) (it printed "Table 220.12", which no longer lists dwellings).
- **No load or service number changes.** This covers the Commercial, Dwelling and legacy Load Calculators, the Panel Schedule demand table, E-101 and the panel pages, the multifamily common-area rows, and the 220.87 narrative.

---

## 2026-11-18: Voltage drop follows Table 9's effective-impedance formula (#219)

- **Voltage drop was understated.** It read a stored effective-impedance value that ran 10–20% below NEC Chapter 9 Table 9's own formula for the same conductor, and three-phase runs left out the √3. Effective Z now comes from each conductor's resistance and reactance at the power factor (Table 9, Note 2), and three-phase drops take √3. On the QA multifamily project the unit feeder goes from 0.47% to 0.56%. A 208 V three-phase run of 2/0 copper at 100 A over 100 ft goes from 1.08 V to 1.86 V.
- **Feeders saved before this change are flagged "Outdated"** with their old and new voltage drop ("Voltage drop: 0.47% → 0.57%"). "Recalc" updates them, and the riser then prints the new value.

---

## 2026-11-18: Table 220.42 data keeps only the rows the app reads (#236)

- **The dwelling row now has the table's third tier** (over 120,000 VA at 25%), the same tiers as the dwelling Part III walk. The hotel, warehouse and store rows, which nothing read and which didn't match the table, are removed. No number changes on a project below 120 kVA of dwelling lighting.

---

## 2026-11-18: The multifamily riser shows the MDP (#220)

- **On a multifamily project with a meter stack, the riser (E-201) skipped the MDP.** It drew every unit and house panel straight off the meter stack, so it disagreed with the panel schedules and feeders, and the MDP's feeders had no edges to label. It now draws utility → meter stack → MDP → panels, as the rest of the packet and the app do. The MDP's feeders are labelled on their edges, each panel shows its meter (e.g. "Meter 2"), and the legend now matches what the labels show.
- **Feeder labels on every riser now sit just below the bus line, beside the panel's drop.** Above it, on a scaled-down riser the text sat on the bus line, and the parent's vertical line could cross a label.

---

## 2026-11-18: Add an EVEMS setpoint from the Panel Schedule (#222)

- **A panel with EV chargers and no EVEMS setpoint now has an "Add EVEMS setpoint (NEC 625.42)" control.** Before, the only way to add one was "Add Circuit" with the exact marker description. It takes the controller's setpoint in VA and warns when the value is at or above the chargers' load, where it would limit nothing. The setpoint then shows in the same card as an existing one, with Edit and Remove (#209), and limits the panel's feeder and the service (#210).
- Clicking Add right after Remove no longer gets its editor closed by the finishing delete.

---

## 2026-11-18: A new house shows its service check (#227)

- **New single-family projects now print the NEC 230.42(A)(1) service check**: the Article 220 load plus 25% of the continuous loads (EV charging, signs). It appears in the Dwelling Load Calculator under "Service Current" and on E-101 under the summary cards, e.g. "Service check: 164 A on the 200 A service — sufficient". Existing houses already had it on E-102 and the Service Headroom card. The recommended service size doesn't change; with its 80% margin it always passes this check.

---

## 2026-11-18: Opening the Permit Packet page no longer saves the project (#252)

- **Every visit to the Permit Packet page saved the project twice and showed "Project updated"**, with nothing changed. The page compared its form with the stored copy, and the database returns the stored copy's fields in a different order, so the two never matched. They're now compared with sorted keys. A visit makes no write, not even the first one on a project that has never saved these fields (it used to store the defaults). An edit still saves once, about 750 ms after you stop typing.

---

## 2026-11-18: The EVEMS row of a demand table adds up (#212)

- **On an EVEMS panel, and on any panel above one, the demand table's "EVEMS feeder reduction" row showed the panel's demand before and after the setpoint**, so its rows summed to almost twice the TOTAL row. The row is now the reduction itself, "EV chargers above the EVEMS setpoint": 0 connected, the reduction as a negative demand (−5.76 kVA on the QA project), and a "—" factor. The rows add up to the totals like every other table in the packet. The totals don't change. This applies to the in-app tables and the Aggregated Load card, the panel schedule PDFs and E-101.

---

## 2026-11-18: The EV Panel Builder's NEC references say what each section does (#241)

- **The builder cited "625.41 - Electric Vehicle Coupler" and "625.44 - … Demand Factors".** There is no EVSE demand factor. The list now says what each cited section does in the builder: the EVSE load at nameplate (NEC 2020, 220.14(A)) or the larger of 7,200 VA and nameplate (NEC 2023, 220.57), by the project's edition; 625.41 for the 125% overcurrent protection and conductors; 625.42 for the EVEMS setpoint on the feeder and service; 215.2(A)(1) / 230.42(A)(1) for the 25% of continuous loads; and 408.30 for the panel's rating.
- On a project with no panels yet, the preview shows the new panel's demand and design load instead of "—".

---

## 2026-11-18: A deleted row no longer comes back after a refetch (#234)

- **Removing something right after another change could make it reappear.** Every data list (circuits, panels, projects, attachments, permits and the rest) reloads in full whenever the database reports a change, and shows your own edits before the save finishes. A reload that started *before* a delete could finish *after* it and put the deleted row back. The row then stayed until the next reload, which never came if the live connection had dropped. Lists now ignore a reload that overlaps one of your own changes, and reload once after your changes finish.

---

## 2026-11-18: The Panel Schedule exports print what the packet prints (#238)

- **"Export PDF" now carries the demand breakdown** (Lighting / Receptacles / Other with their NEC rows) that "All Panels" prints for the same panel. It used to show only the load summary.
- **Both exports list a panel's downstream feeds the way the app and the permit packet do (#228).** Before, "Export PDF" left them out, and "All Panels" drew them as invented breakers in slots 1 and 2, and only for a panel with no circuits of its own. Now a sub-panel on feed-thru lugs (and a transformer) is listed under FEED-THRU LUGS, a breaker-fed one sits at its slot, and Total Circuits reads e.g. "18 (+1 feeder)".
- A single-family Main Panel's Load Summary is the same in both exports and the packet (48.6 kVA / 37.4 kVA / 155.7 A on the QA project). The feed isn't counted on top of the sub-panel's own circuits.

---

## 2026-11-18: One toast for a batch of circuits (#242)

- **Creating an EV panel** used to fire a toast per circuit plus "Panel added to diagram" and the summary, about 8 in all, stacked over the panel tabs and blocking clicks while hovered. It now shows one: 'EV panel "…" created under the MDP with 6 circuits'.
- **Applying a generated dwelling schedule** fired 18 "Circuit added" toasts and then a blocking "Successfully created" alert. It now shows one "18 circuits added" toast (which counts only the circuits actually saved), and no alert.
- Not changed: the One-Line Diagram's bulk circuit creator still toasts per circuit (it's a stable module; to do separately).

---

## 2026-11-18: The EV Panel Builder's number fields take typed numbers (#243)

- **"Number of Chargers" and "Max Simultaneous Chargers" clamped every keystroke**, so clearing the field snapped it to 1, and typing 12 gave 11, then 112, then 20. The fields now keep what you type. The preview follows each valid value as you type, an out-of-range value is clamped when you leave the field, and an empty field gets back its last valid value.

---

## 2026-11-18: The EV Panel Builder previews the panel it creates (#230)

- **The preview card showed a breaker sum as "Total Load"**: 280 A for 4 × 48 A chargers, where the created panel's demand is 199.5 A. "Total Power" left out the lighting, and "Panel Utilization" was breakers ÷ rating. The card now reads the panel that Create makes:
  - **Demand Load:** NEC 220, with the EVEMS setpoint when one is set. 199.5 A (47.9 kVA).
  - **Bus Design Load (NEC 408.30):** demand + 25% of the continuous loads, as Inspector Mode checks the bus. 247.5 A.
  - **Utilization:** design load ÷ rating, 83%.
  - **Total Circuits:** the setpoint marker isn't counted, so it reads 6, as the created panel's tab does.
- **The lighting circuit** is created as a 1-pole lighting load (it was a 2-pole circuit coded "Other"). The hidden EVEMS setpoint marker now sits after the real circuits, so no empty-looking slot appears between them.
- **With EVEMS, the simultaneous-charger count is capped at the number of chargers.** It kept its old value (3) when the count dropped to 1, so the builder sized a 225 A bus and stored a 34,560 VA setpoint for one 11,520 VA charger. That case now gets a 100 A bus and an 11,520 VA setpoint.
- Clicking a checkbox's label text toggles it, Create shows a toast naming the new panel and its circuit count, and "1 EV Circuit" is singular.
- The builder's NEC reference titles (625.41 "Coupler", 625.44 "Demand Factors") wait for the PE's wording (#241).

---

## 2026-11-18: Packet panel schedules draw every pole and list feed-thru lugs (#228)

- **Multi-pole circuits now show every pole** on the panel schedule pages (packet and the All Panels export). A 2-pole range at 13 used to leave slot 15 blank, which read as a spare space. Slot 15 now reads "(cont. ckt 13)".
- **A sub-panel on feed-thru lugs is no longer drawn as an invented breaker.** The packet gave every downstream panel a "100A 2P" breaker in the next free slot. That breaker sat on one phase only, and the app showed the same panel as a lug feed. Lug-fed panels are now listed under "FEED-THRU LUGS (not breaker-fed)" below the grid. A panel fed from a breaker is drawn at its own slot, as in the app. Its load still counts in the phase totals and the Load Summary, which don't change.
- **Total Circuits counts branch circuits as the app does**, with the feeders apart: "18 (+1 feeder)", where it read 19.
- **E-601's EV disconnect label** separates the panel from its location: "EV CHARGING — GARAGE SUBPANEL (GARAGE) — DO NOT OPERATE UNDER LOAD".

---

## 2026-11-18: Non-dwelling lighting cites Table 220.42 "All others" (#218)

- **Every commercial lighting row cited "Table 220.42 (Office Buildings)"**, and so did a multifamily building's common-area panel. Table 220.42 has no office row. Occupancies it doesn't list fall under **All others** (100%), and that is what the in-app demand table and the packet's E-101 now print (the panel schedule pages print the section alone, as they do every citation). The 100% factor was already right, so no number changes.
- The legacy Load Calculator mapped industrial projects to the "Warehouses (storage)" row. They now use All others too, so a later correction to the warehouse row can't quietly give a factory a storage discount.
- Filed for the code book: the hotel, warehouse and store rows of the same table (#236), and Article 220's NEC 2020 vs 2023 numbering (#237).

---

## 2026-11-18: The Service Upgrade Wizard names the new load and the service check's sections (#214)

- **The "Proposed Load" card read "245A continuous load"**, though only the EV, sign and show-window part of a new load is continuous. It now reads "245A new load" and gives the basis for the method: under the calculated method, "NEC 220 demand increase + 25% of its continuous loads, NEC 230.42(A)(1)"; under the measured methods, "continuous loads at 125%".
- **NEC References** cited "210.19 - Continuous Load (80% rule)". 210.19 covers branch-circuit conductors, not the service. The box now cites the sections the check runs: 230.42(A)(1) (the load plus 25% of continuous loads), 220.87 for the chosen method (calculated: no additional multiplier; measured: peak × 125%) and 625.41/625.42 (EV charging is continuous; an EVEMS limits it to its setpoint). The numbers are unchanged.
- **Manual Entry** now reads "a manual entry × 125% (defensive default)", not "the measured peak". A load picked by hand reads "(as entered)" instead of the circuits' basis.
- **The Future Utilization card** showed the raw current next to a total built from current × 1.25 (100 A + 245 A = "370 A"). It now shows "Current: 125A", as does Calculation Details ("125A (100A × 1.25)").
- **Under the calculated method,** the Current Usage box shows the computed value, read-only. It used to accept a number the result ignored. The "NEC 220 demand of the existing circuits" banner sentence shows only under that method; under the measured methods the banner asks for the measured peak.

---

## 2026-11-18: A panel with only feeders shows no "direct" load (#213)

- **On a panel with no branch circuits** (an MDP that feeds everything through sub-panels), the Panel Summary showed the feeders' total as "Direct circuits load" and "Direct demand load", and again as "Feeder circuits". The direct cards now read 0.0 kVA. The feeders' total stays on "Feeder circuits" and "Demand with feeders", and Demand Amps is unchanged.
- The demand-factor table on such a panel had only a TOTALS row, with the feeders' demand under "connected". It now says the panel has no branch circuits and points to its feeders.
- The issue specs no longer wait for the dashboard's network to go idle (realtime keeps it busy); each waits for the element it needs. The folder runs in about 1 minute instead of 2, without the timeouts.

---

## 2026-11-18: Inspector Mode's bus check sees the whole load on each panel (#225)

- **The panel bus check (NEC 408.30) compares each panel's design load with its bus rating.** It used to add up only the panel's own circuits, so an MDP that feeds everything through sub-panels always passed with 0 kVA.
  - The design load is the panel's NEC 220 demand plus 25% of its continuous loads, the same number the Feeder Manager sizes its feeder from.
  - The MDP's is the service check.
  - In a project with a 200 A MDP bus and three 48 A chargers on a 200 A EV panel, the MDP now shows "Panel Overloaded Beyond Bus Rating" (245 A) and the EV panel "Panel High Utilization" (94%). Both passed before.
- A passed bus check states its numbers ("58 A of 200 A"). The service check's wording says which number is the 25% adder ("plus 9.0 kVA, 25% of the continuous loads").
- The check uses each panel's own phase (it used the service's), and the Copilot's quick inspection uses the same numbers (it compared connected load with 80% of the bus).

---

## 2026-11-18: The EV Panel Builder's "Create EV Panel" works (#224)

- **"Create EV Panel" now saves the panel with its circuits, under the MDP.** Every circuit insert used to fail (the template's fields were sent with the wrong column names), leaving an empty panel fed straight from the service and no error on screen. Four 48 A chargers now arrive as 4 × 11,520 VA plus the spare and lighting circuits; the panel shows 47.9 kVA, and the MDP's demand includes it.
- **With EVEMS, the panel gets an explicit setpoint:** the "Max Simultaneous Chargers" at full power (2 × 11,520 = 23.0 kVA). It used to get the older marker, which limited the feeder to the panel's main breaker. The setpoint shows on the panel's EVEMS card, where it can be edited (#209).
- The button waits until the project's panels have loaded, and a failed save is reported.

---

## 2026-11-18: A single-family service load includes the house's subpanels (#216)

- **The single-family service calculation now reads every circuit under the MDP.** It read only the MDP's own circuits, so a range, dryer, A/C or EV charger on a subpanel never reached the service load. That's the unsafe direction: the service could pass when it shouldn't. In a 2,400 ft² house with a garage subpanel (EV charger + air compressor), E-101 goes from 29.57 kVA (123 A) to 37.38 kVA (156 A). The four fastened appliances then take NEC 220.53's 75%.
  - Applies to E-101, E-102, the Service Upgrade Wizard, the Dwelling Load Calculator, the Main Panel's Panel Summary and its panel-schedule page (in the packet and the exports).
  - The panel-schedule page used to count the subpanel's feeder row as an appliance, so one packet printed two service loads. It now uses the real circuits.
- **On a single-family Main Panel, "Demand with feeders" is the dwelling's service load.** It printed a per-type total that counted the refrigerator, dishwasher and disposal as ranges (54.8 kVA in the example), next to the dwelling method's number. That separate per-type card is gone; the dwelling table covers it, and the summary cards read "Dwelling Load / Dwelling Demand (all panels)".
- A subpanel's own page and its feeder are unchanged until #217 is ruled.

---

## 2026-11-18: Inspector Mode, the Copilot and the EV tools use the real service check (#193)

- **Every place that says whether the service is big enough now uses the check E-102 and the Service Upgrade Wizard make:** the NEC 220 load plus 25% of the continuous loads (EV charging, signs, show windows; NEC 230.42(A)(1)), against the service rating. Several tools used rough rules of their own.
  - **Inspector Mode** estimated the load as connected × 80%. A project whose check is 245 A on a 200 A service showed only "Service Nearing Capacity (83%)". It now shows "Service Undersized for Load", with the numbers.
  - **The EV Panel Builder** compared the template's breaker sizes with the service and ignored the loads already on it. Its warning is now the service check with the new panel added: 493 A on the 200 A service in the same example, not "280 A".
  - **The Copilot** reads the same check in its project context and its "check service upgrade" tool. A proposed EV charger or sign counts at 125%; the service is sufficient up to its rating, not 80% of it.
  - **The Multi-Family EV Calculator's banner** took its color from a quick estimate while its text came from the full calculation: it could say "Can support all 20 chargers with EVEMS" on an amber banner. The color now follows the text.
- The Multi-Family EV Calculator's "With Service Upgrade" card printed "Upgrade to A service" when no upgrade was needed. It now says why, e.g. "Service upgrade not required if EVEMS is used".
- The Python agents' service tools can't run the app's calculation. Their results now say they are connected-load estimates, not the service check.

---

## 2026-11-18: The EVEMS setpoint can be edited and removed (#209)

- **The EVEMS setpoint card on the Panel Schedule now has Edit and Remove.** The setpoint is stored as a hidden marker circuit, so once one existed, no screen could change or delete it. It kept limiting the panel's demand (NEC 625.42) and its feeder's design load.
  - **Edit** takes the setpoint in VA.
  - **Remove** asks for confirmation; the chargers then count at full load again.
  - Feeders sized under the old setpoint show "Outdated" until recalculated.
- **A panel set up with the older EVEMS marker** (no setpoint value: the feeder is limited to the panel's main breaker) now shows the card too. Edit sets an explicit setpoint.
- **Circuit counts leave the marker out:** the Panel Schedule tabs ("EV Panel(4)", not 5), and TOTAL CIRCUITS on E-101 and the NEC compliance summary, which now agree with the per-panel table.

---

## 2026-11-18: Dwelling unit feeders print the unit's own load; house panels use the non-dwelling rules (#179)

- **The feeder to a dwelling unit panel now carries the unit's NEC 220 Part III load**, the number the unit's own page prints (#155). Before, one feeder printed three different loads. In a generated 3-unit building, Unit 101's page said 29.7 kVA:
  - the Feeder Manager and the voltage-drop page sized its feeder at 36.6 kVA (the commercial rules);
  - the MDP's feed-thru row said 37.1 kVA. The per-type rules there counted both small-appliance circuits and the dishwasher as ranges ("4 ranges → 17 kW").
  - All three now say 29.7 kVA: 123.8 A, 2/0 instead of 3/0. The "exceeds the panel's 125 A rating" warning goes away.
- **Multifamily house (common-area) panels use the non-dwelling Part III rules** (PE ruling 2026-11-17, NEC 220.84(B)): lighting at 100% (not the dwelling 35% tiers), receptacles per 220.44, the largest motor at 125%.
  - This applies on the house panel's page and its feeder, and as the house row in the MDP's 220.84 total, which used to add the house panel's connected load.
  - Generated house panels (no load types) don't change. A typed house panel with an elevator now prints 19.3 kVA everywhere, not 16.6 on its page and 18.3 at the MDP.
- **The Feeder Manager now reads the project's occupancy.** It was never given one and sized every feeder with the commercial rules. The voltage-drop page and the Copilot's feeder check follow it too.
- Existing feeders to unit panels show "Outdated" until recalculated.
- Not changed: EV panels on dwelling projects; single-family subpanels (a ruling is pending, #217).

---

## 2026-11-18: The MDP counts a downstream EV panel at its EVEMS setpoint (#210)

- **An EVEMS setpoint now limits the load at every panel above the EV panel, the MDP included** (NEC 625.42: the setpoint is the maximum load on the feeder and the service). The setpoint used to apply only on the EV panel's own page. In a project with three 48 A chargers under a 28.8 kVA setpoint, the MDP's demand drops from 49.9 kVA to 44.1 kVA, now the same as the sum of its feeders.
  - Affects the MDP's Panel Summary, E-101, the MDP's panel schedule page and the Service Upgrade Wizard's new load (239 A → 215 A in that example). The service check's 25% adder already used the setpoint, so it no longer mixes a clamped adder with an unclamped load.
- **The demand table shows a row for it**, "EVEMS feeder reduction (EV Panel)", with the demand before and after the setpoint, as the EV panel's own page does.
- The connected load is unchanged: chargers stay at nameplate there, and in branch-circuit sizing.

---

## 2026-11-17: Feeders are sized from their real continuous loads (#190)

- **Feeder design load is now the Article 220 demand plus 25% of the continuous loads on that feeder** (NEC 215.2(A)(1), 215.3, 625.41). Continuous loads are EV charging, signs and show windows, the same list as the service check (#192). An EVEMS panel's chargers count at the setpoint. Every feeder used to be sized at 1.20 × demand, whatever was on it.
  - **All-EV feeders** were undersized: three 48 A chargers plus 1.8 kVA of receptacles now design at 45.0 kVA (187.5 A), not 43.6 kVA (181.8 A). In that example the conductor goes from 4/0 to 250 kcmil.
  - **Feeders with no EV, signs or show windows** were 20% oversized: an office panel at 13.5 kVA of demand, plus one 1.5 kVA sign, now designs at 13.9 kVA (57.8 A), not 16.2 kVA (67.5 A).
- **Existing feeders are flagged "Outdated"** when their saved sizing differs from what the rule now gives, so the riser, the one-line and the equipment schedule (which print the saved sizes) can be brought up to date with the existing Recalc button. Adding an EVEMS setpoint now flags its feeder too.
- **The voltage-drop page and the Copilot size each feeder with its own conditions** (ambient temperature, number of current-carrying conductors, parallel sets). They assumed 3 conductors, so the same packet could print 3/0 on the voltage-drop page and 4/0 on the equipment schedule for one feeder.
- **The Feeder Manager's "Continuous Load Percentage" slider is gone.** Nothing used it; its info box claimed 100% of the load was continuous while the calculation used 80%. The info box now names the loads taken at 125%.

---

## 2026-11-17: The Commercial Load Calculator keeps continuous loads at 100% in the load total (#195)

- **Continuous HVAC and special loads no longer carry 125% inside "Demand".** A continuous 42 A / 208 V rooftop unit showed Demand 18.9 kVA at a 125% factor. It now shows 15.1 kVA at 100%, with 18.9 kVA only in the "Service" column, the same way signs and show windows already worked.
- **"Total Demand" is now the Article 220 load.** In that example it drops from 40.9 kVA to 37.1 kVA.
- **The recommended service size does not change.** Calculated Load stays 113.6 A, because the 125% was already counted once in service sizing.
- **Mixed special loads:** the 125% applies to each continuous load on its own. A 10,000 VA continuous load plus a 5,000 VA non-continuous load show Demand 15.0 kVA, Service 17.5 kVA.
- The "Service sizing" note now splits a row that mixes continuous and non-continuous loads. It used to count the whole row as continuous; the total was right, the split was not.
- The PDF and CSV exports print the same corrected numbers.

---

## 2026-11-17: The Panel Schedule's demand table uses the same calculation as the packet (#191)

- **The in-app demand table had its own factors, and three were wrong.** Lighting and water heaters were taken at 125%. Electric heat dropped to 75% on a panel with four or more heating circuits. Commercial lighting above 3,000 VA got the dwelling 35% tier. The table and the Panel Summary cards now read the same Article 220 calculation as the permit packet and the panel schedule PDF.
  - **Example:** a commercial panel with 3 kVA of lighting, 1.8 kVA of receptacles, a 4.5 kVA water heater and four 3 kVA heaters showed a demand of 20.2 kVA and 56.0 A. It now shows 21.3 kVA and 59.1 A.
- **The card no longer shows whichever of two calculations is lower.** There is one calculation.
- **On an EVEMS-managed panel the table total now shows the setpoint too**, with a row for the reduction. Before, the card showed the setpoint and the table showed the full charger load.
- The table lists the NEC section applied to each row, as the PDF does.
- Nothing printed changes: the packet and the PDF export already used the correct calculation. Phase loads and phase imbalance are unchanged.

---

## 2026-11-14: EVEMS "Maximum Chargers" counts chargers at a 12 A minimum (#202)

- **"With EVEMS" is now the number of chargers that each get at least 12 A** under the largest setpoint the service allows. It used to divide the setpoint by each charger's full load, so it always equalled "Without EVEMS". With 32 A / 240 V chargers on a 200 A / 240 V service with 24 kVA existing demand, the card now reads 2 without EVEMS, 6 with (72 A ÷ 12 A), "EVEMS allows 4 additional chargers".
- **With EVEMS on, the notes show the current each charger gets** at the quantity entered: 4 chargers share the 72 A setpoint at 18.0 A each.
- **A warning when chargers would get less than 12 A.** Before, any number of chargers passed with EVEMS on. Seven chargers now warn: 10.3 A each, and the setpoint supports up to 6 at 12 A. The warning is advice only; the result stays compliant.
- "Consider EVEMS for future expansion" no longer shows when EVEMS is already on.

---

## 2026-11-13: The EVEMS load schedule stays under the setpoint (#199)

- **EV charging in each time slot is capped at the EVEMS setpoint.** With four 32 A chargers on a 200 A / 240 V service, off-peak showed 23.8 kVA of charging against a 17.28 kVA setpoint. It now shows 17.3 kVA.
- **Each slot adds 25% of its EV charging** (230.42(A)(1)), shown on a new "+25%" line and included in its utilization.
- **The peak slot no longer puts other loads at 120% of the existing demand entered.** It used 28.8 kVA when 24 kVA was entered; it now uses 24 kVA. Off-peak stays at 60%.
- **"Available" is now the service minus everything in that slot**, so each slot's numbers add up: 4.8 kVA at peak in the example, not 16.8 kVA. No slot can show more load than the result above the schedule.

---

## 2026-11-13: The EV Charging calculator takes EV load at 100% (#198)

- **No demand factor for EV chargers.** The calculator multiplied "simultaneous use %" by 1.1 for 2–3 chargers, 0.95 for 4–10, 0.85 for 11–25 and 0.75 above that, and reported the result as the "Demand Load" under NEC 625.44. The NEC has no EVSE demand factor. The new "NEC Load" line counts every charger at 100%, in the project's edition (220.14(A) under NEC 2020, the 7,200 VA minimum of 220.57(A) under NEC 2023).
  - **Example:** twelve 32 A chargers at 60% now show a 92.16 kVA NEC load, not 47 kVA.
- **"Simultaneous use %" stays, as a labelled design assumption** (PE ruling 2026-11-13). Its "Expected peak" line sits in its own box marked "not an NEC load", at exactly the % entered (55.3 kVA in the example, with no extra multipliers).
- **Citations:** the 125% overcurrent protection now cites 625.41 and continuous duty 625.42; they cited 625.40 and 625.42 for the wrong things.
- A Level 1 charger under NEC 2023 now counts 7.2 kVA, not 1.92 kVA.

---

## 2026-11-11: The EVEMS Load Management tool takes EV load at 100% (#194)

- **No demand factor for EV chargers.** Without EVEMS, the tool took 4 to 10 chargers at 95%, 11 to 25 at 85% and more than 25 at 75%, citing NEC 625.44. The NEC has no demand factor for EV chargers, and 625.44 covers equipment connection. Each charger now counts at 100%:
  - NEC 2020: nameplate, per 220.14(A).
  - NEC 2023: the 7,200 VA minimum of 220.57(A), using the project's edition.
  - **Example:** four 32 A chargers on 240 V count 30.72 kVA, not 29.2 kVA.
- **The service check adds 25% of the EV load** (230.42(A)(1), PE ruling 2026-11-07), shown on its own "Continuous +25%" line.
  - The same four chargers on a 200 A / 240 V service with a 24 kVA existing load total 62.4 kVA. That's 130% of the service, so the tool recommends a 400 A service. It used to show 53.2 kVA (110.8%) and recommend 300 A.
- **With EVEMS,** the setpoint is sized so that 125% of it fits 90% of the available capacity, as on E-402. On the same service that is 17.28 kVA. The total is unchanged at 45.6 kVA (95%).
- **Maximum chargers without EVEMS** used to divide by 0.85, which raised the count. It now counts each charger at 125%: 2 chargers on that service instead of 3.
- **"EVEMS can reduce required capacity by up to …"** was negative for 4 to 10 chargers (−1.5 kVA). It now shows the service-check load an EVEMS sized to fit would save: 16.8 kVA in the example.
- A Level 1 charger under NEC 2023 now counts 7.2 kVA, not 1.4 kVA.

---

## 2026-11-07: The service check takes continuous loads at 125% under every method (#192)

- **The rule (PE ruling 2026-11-07).** Whether a service is sufficient is a question about its conductors and main breaker. Under NEC 230.42(A)(1), service conductors carry the noncontinuous loads plus 125% of the continuous loads. The check is now the Article 220 load plus 25% of the continuous loads, under every 220.87 method:
  - **Continuous loads:** EV chargers, sign outlets and show-window lighting, existing and new alike.
  - **The Article 220 load itself is unchanged.** E-101 and the panel totals still print it at 100%.
- **E-102, Calculated method.** A new line adds "25% of continuous loads (NEC 230.42(A)(1))" to the total before the pass/fail check. One 48 A charger on a 208 V 3-phase service now counts 40 A, not 32 A, the same as under a utility bill. Signs and show windows added on the measured path also go in at 125%.
- **Multi-Family EV (E-402).** EV load, or the EVEMS setpoint, is taken at 125% under the Calculated method too. The EVEMS setpoint is sized as available × 0.90 ÷ 1.25 under every method, so it is lower than before.
- **Dwelling Load Calculator.** "Existing holds" and "Service Headroom" compare the demand plus 25% of the EV charger (and of any sign or show-window load) with the existing service. A 220.84 building counts each unit's charger at its full load. The recommended new-service size is unchanged.
- **Service Upgrade Wizard:**
  - Common-loads presets: only EV chargers go in at 125%. Water heaters, pool pumps and hot tubs go in at nameplate; their 125% is for the branch circuit.
  - "Available capacity" now subtracts the new load: a 200 A service at 154 A total said "106 A remaining" and now says 46 A.
  - The current-utilization gauge applies the 1.25× to a measured existing load.
  - The current and new loads it fills in from the panel schedule (Calculated method) include the 25% of continuous loads, so the wizard's total is E-102's. A 48 A charger on a 208 V 3-phase service fills in 40 A, the same as under a utility bill. QA single-family house: 94 + 31 = 125 A; QA café: 240 A (was 238 A, from its sign circuit).

---

## 2026-11-07: The Service Upgrade Wizard pre-fills the new load from the proposed circuits (#188)

- **Projects with proposed circuits.** The wizard took its new load only from the "common loads" dropdown or a typed value, so until one was entered it checked the service against 0 A of new load and could show "Current Service is Adequate" for a job whose E-102 fails. With "Use project data" on, it now pre-fills the new load from the proposed circuits, using the same number E-102 uses for the selected 220.87 method:
  - **Calculated:** the demand increase (total demand minus the existing demand), per PE ruling 2026-11-04. On the QA 12-unit building that is 165 A, E-101's 39.60 kVA proposed demand ÷ 240 V. The service now shows "Service Upgrade REQUIRED" at 863 A on 800 A, where it used to pass at 698 A.
  - **Utility billing, load study or manual:** EV chargers at 125% (clamped to the EVEMS setpoint where one is set), other loads at nameplate: 204 A on the same building, the packet's 49.05 kVA suggestion.
- **A value you type or pick is kept** when the method changes. A note under the field shows the proposed-circuit value, and "Use … A" puts it back.
- **Common-loads dropdown on 3-phase services.** It divided by 240 V regardless of the service. It now uses the project's service voltage and √3 on 3-phase: a 48 A EV charger on a 208 V 3-phase service enters 40 A, not 60 A.
- **Single-family houses under a measured method.** Under utility billing, load study or manual entry, the wizard ignored the measured peak you entered and took the calculated dwelling load, then applied the 1.25× to it. It now uses the value entered, × 1.25, as for other projects. The current-usage field also starts at the calculated dwelling load, as it does for other projects.

---

## 2026-11-03: The Service Upgrade Wizard reads the existing load from the panel schedule (#185)

- **Commercial, industrial and multifamily projects.** With "Use project data" on, the wizard said its current load came from the panel schedule, but it queried the circuits with the wrong ID and never got any, so the current load stayed at the manual default (140 A). It now uses the same existing demand as the packet: the NEC 220 calculation run on the existing circuits only, converted to amps for the service (√3 on 3-phase). On the QA café build-out that is 238 A, as on E-102; on the QA 12-unit building, 698 A, the existing calculated demand on E-101. Multifamily projects used to take the Dwelling Load Calculator's unit templates without the house panel; they now read the building's circuits through 220.84.
- **The 220.87 method.** The panel-schedule number is used under "Calculated from Panel Schedule" only, with no 1.25× multiplier. Under utility billing, load study or manual entry, the wizard uses the amps entered and applies the 1.25×.
- Single-family houses are unchanged (#184).

---

## 2026-10-28: The Dwelling Load Calculator reads the panel's circuits (#184)

- **Single-family houses with a panel schedule.** The Dwelling Load Calculator computed from its appliance selections, while the permit packet computed from the service panel's circuits. A project made from a template has circuits but no selections, so the calculator showed only the general loads: 10.2 kVA against 30.9 kVA on the packet for the same house. Once the service panel has circuits, the calculator now computes from them with the packet's own function, under all three methods (Part III, 220.82, 220.83). A note on the result card says where the number comes from.
- **Proposed loads** added in the calculator count as proposed circuits until "Generate Schedule" applies them, so the result moves as soon as one is added and nothing counts twice afterwards.
- **Appliance selections** still build the schedule on "Generate". The service size written to the panel on Apply comes from them, since it describes the schedule being applied.
- **Service Upgrade Wizard:** for a single-family house with circuits, the existing load comes from the existing circuits, the same number as E-102's existing demand.

---

## 2026-10-27: A new house prints the method chosen on the Dwelling Calculator (#178)

- **Heads-up: new single-family projects change method on their next packet.** The packet printed NEC 220.82 for every new house, while the Dwelling Load Calculator defaulted to NEC 220 Part III (PE ruling 2026-10-27). Now the method chosen on the calculator prints everywhere (E-101, E-102, Panel Summary, panel-schedule exports, 220.87 narrative): 220.82 when "10 kVA / 40%" is selected, Part III otherwise. A new-house project that never touched that setting moves from 220.82 to Part III, which usually comes out higher. On the QA house, 220.82 is 24.1 kVA and Part III is 30.9 kVA. Select "10 kVA / 40%" to keep 220.82. Existing houses are unchanged (220.83).
- **Circuits without a load type.** Project templates store circuits with no load type ('O'). Dwelling calculations now read the type from the description for those circuits: receptacles, lighting and the refrigerator fall under the 3 VA/sq ft and 220.52 allowances, the range takes Table 220.55, the dryer 220.54, and the A/C or heat its HVAC row at 100%. Before, a templated house's A/C went into the 220.82 40% bucket. A circuit with a load type keeps it.
- The Project Setup status hint names the method that will be used, including for multifamily projects.

---

## 2026-10-27: A unit's own EV charger is in the 220.84 base (#180)

- **PE ruling 2026-10-27.** On a building with 3 or more units, a unit panel with its own EV charger was classified as the building's EV panel. The whole unit (range, dryer, HVAC and charger) left the 220.84 base and was added at the generic cascade's demand. The unit now stays a unit, and its charger's edition load (nameplate under NEC 2020, 7,200 VA minimum under 2023) is in the 220.84 base at the Table 220.84 factor, as the Dwelling Load Calculator already did. The building's shared EV panel still adds after the factor.

---

## 2026-10-27: Two-unit dwellings use NEC 220 Part III and 220.85 (#127)

- **A two-unit building's service is one NEC 220 Part III walk (PE ruling 2026-10-27).** The packet's MDP load (E-101, the MDP schedule, feeders, the 220.87 narrative) ran the commercial cascade for 2 units. That cascade put small-appliance and laundry circuits under 220.44 and counted every kitchen circuit (dishwasher, disposal) as a range. The Dwelling Load Calculator and the Multi-Family EV Calculator printed "NEC 220.84 @ 100%" with a warning that 220.84 needs 3 units. All of them now run the same walk over both units: 220.42 tiers once on the combined lighting, small-appliance and laundry circuits; Table 220.55 Column C by the number of ranges; 220.54 dryers; 220.53 counted across both units; the larger of heat or A/C; and 25% of the largest motor.
- **NEC 220.85.** When the two units are identical (same calculator template, or two unit panels with the same circuits), the lesser of Part III and 220.84 for three identical units is used and cited. On the QA duplex, Part III gives 47.3 kVA and 220.85 gives 42.2 kVA.
- **A unit with its own EV charger stays a dwelling unit** on a two-unit building: the charger enters the Part III walk at its edition load. Before, the unit panel was treated as the building's EV panel.
- **Labels.** The Panel Summary named any reduced MDP demand "NEC 625.42 EVEMS". It now names the method that ran (EVEMS, 220.85, 220.84 or Part III).

---

## 2026-10-26: Dwelling unit panels use NEC 220 Part III (#155)

- **Multifamily unit panels print NEC 220 Part III (PE ruling 2026-10-26).** The unit panel schedules (packet E-304 …, the in-app Panel Summary and both panel-schedule exports) printed a 10 kVA / 40% bucket labelled "NEC 220.83 — Existing Dwelling". They now print the Part III standard method with its breakdown. NEC 220.83 is used only when the permit adds load to that unit (proposed circuits on its panel in an existing building). On the QA 12-unit building, Unit 101 goes from 21.5 kVA / 89.6 A to 28.7 kVA / 119.8 A (125 A panel).
- **Part III follows the code text.** Ranges take Table 220.55 Column C (a 12 kW range is 8 kW, not 9.6 kW; Notes 1–2 over 12 kW). Four or more fastened-in-place appliances take 75% (220.53; not cooking, dryers, heat, A/C or EVSE). 25% of the largest motor circuit is added (220.50, 430.24; not the A/C). The Dwelling Load Calculator's "Per-Category" mode runs the same function and is now labelled Part III instead of "220.82 Optional Method".
- **New multifamily projects size unit panels by Part III**, without the ×1.25 the generator applied to the demand.
- **Single-family panel-schedule export.** Exporting the service panel of an existing house printed a 10 kVA tier under a 220.83 label; it now runs the same calculation as the packet (8 kVA tier, 220.83(A)/(B)).

---

## 2026-10-24: Saved calculator results follow the current rules (#158)

- **The packet recomputes the Multi-Family EV analysis.** The Multi-Family EV Calculator now saves every input with its result, and the packet recomputes the analysis from them under the current rules and the project's NEC edition. A change to the calculation reaches the packet without reopening the calculator.
- **The NEC 220.84 building load is recomputed wherever it's read** (Multi-Family EV Calculator, packet, Copilot) from the Dwelling Load Calculator's saved unit templates and appliances, instead of the copy saved the last time that calculator was open.
- **Analyses saved before this change** print as saved, and the permit packet form says so: open the Multi-Family EV Calculator once to bring them up to date.
- **Proposed New Load (NEC 220.87).** When the saved value differs from the one computed from the proposed circuits, the form shows "Your entry differs. Use X kVA". Your value is kept until you click it.
- Settings: `residential.mfEvCalculation.inputs` (JSONB, no migration).

---

## 2026-10-24: AHJ pages print only what applies (#149, #150, #151, #152)

- **Sheets print in sheet-number order (#152).** Panel schedules (E-301 …) printed after the E-4xx/5xx/6xx sheets; they now print between the diagrams and the multifamily / compliance sheets.
- **No placeholder on bound packets (#149).** General Notes printed an "AHJ-specific notes will appear here when this packet is bound to an AHJ" box even when the notes above it were the AHJ's. It now prints only when no AHJ manifest applies.
- **Compliance Summary (#150).** The Inspector Mode promo is gone from the AHJ sheet. A row with nothing to check (0 feeders, no circuits) prints N/A instead of "Compliant". Grounding & Bonding reads "Compliant" when the packet includes the grounding plan page.
- **Packet form help text (#151).** In calculated mode, the Max Demand help text now cites the NEC method the calculation ran (Part III demand factors, or the 220.82/220.83/220.84 Optional Method) and the Load Calculation sheet with the packet's sheet prefix, instead of an internal function name and a fixed "220.84/220.42 … E-101".

---

## 2026-10-24: Jurisdiction checklist and notes match the packet and the job (#140, #147, #148)

- **E-502 no longer marks missing pages as satisfied (#140).** The checklist read the section toggles, so a toggled-on page that wasn't built (voltage drop without feeders, fault current without a short-circuit calc, EVEMS or EVSE labeling without an EV panel) still printed [X]. It now reads the pages actually in the packet.
- **"Partial" instead of a false [X].** The equipment specs sheet cites UL listings but isn't a manufacturer cut sheet: cut-sheet items now print `[~] PARTIAL` until one is uploaded. One-line items that call for AIC labels print `[~] PARTIAL` when a panel has no AIC rating.
- **EV, EVEMS and transformer items only on jobs that have them (#148).** EVSE listings, anchoring, wet-location, labeling and Knox-box items, EVEMS narratives, NEC 450.3, the matching general notes and the HVHZ anchoring upload slot drop out when the project has no EV charger, EVEMS or transformer. The panel-schedule footer cites NEC 625.40 only on panels with EV chargers.
- **Service-scope notes follow the project (#147).** Orlando's and the City of Miami's fault-current notes print only on new-service jobs; the checklist now takes existing vs new service from the project setting, as the packet page does.
- The EVSE labeling page (NEC 625.43) now prints for any panel feeding a charger, not only panels named "EV…".
- **No charger wording on non-EV jobs.** The AHJ checklists come from each city's EV charging permit checklist, so plan items every packet needs were worded around the charger ("Site plan showing EVSE + panel locations", "Load calculations for the EVSE"). On a job without EV chargers these 16 items keep their place and print neutral wording ("Site plan showing panel locations and feeder routing", "Load calculations (NEC Article 220)"); EV jobs keep the AHJ's wording.
- **Miami-Dade fault current on new service only.** The available-fault-current item and its general note now apply on the new-service path, like Orlando, City of Miami, Orange County and Jacksonville; an unchanged existing service no longer shows it as missing.

---

## 2026-10-23: Right AHJ for City of Miami and City of Tampa; symbols print correctly (#135, #153)

- **City of Miami projects get the City of Miami manifest (#135).** A project bound to the City of Miami printed the Miami-Dade County (Unincorporated — RER) manifest: County notes, "EL-" sheet numbers and a County header on the jurisdiction checklist. Projects bound to the City of Tampa matched no manifest. Jurisdictions now match on their city and building department, so a county building department gets the county manifest and a city its own; a city SparkPlan doesn't model yet gets the generic defaults rather than its county's.
- **Symbols print correctly in every PDF (#153).** The PDF font has no "→", "≤", "≥", "√" or "Ω", so they printed as wrong characters: every subpanel row on a panel schedule read "’ PANEL Unit 101", and checklist items read "d3% feeder". They now print as "->", "<=", ">=", "sqrt" and "ohm", and warning icons are dropped, on the permit packet and every standalone PDF export.

---

## 2026-10-21: NEC edition picker — Automatic follows Florida's code cycle (#141)

- **One edition control.** The project page's NEC Edition picker now offers **Automatic** (default for every project, new and existing) plus explicit 2020 / 2023. Automatic follows Florida's adoption: NEC 2020 (FBC 8th Edition) through Dec 30, 2026, NEC 2023 (FBC 9th Edition) from Dec 31, 2026, Miami-Dade single-family included. A non-Florida jurisdiction uses its own adopted edition.
- **Everything follows it.** Load calculations, the permit packet (cover, applicable codes, general notes, design review checklist), the commercial load PDF/CSV, the load report, Dashboard and Compliance Report badges, the AHJ panel, the Copilot, and the photo analyzer all use the same edition. Under NEC 2023, AHJ notes and code references switch to "2023 NEC" and "Florida Building Code, 9th edition (2026)"; Miami-Dade's NEC 2014/2020 split becomes a single NEC 2023 cite.
- **E-502 prints the design edition (#141).** The Jurisdiction Requirements page printed "NEC 2023 Adopted" from the jurisdiction record next to an NEC 2020 checklist; it now prints the packet's edition.
- **NEC 2023 EV charger floor everywhere (PE ruling 2026-10-21).** Under NEC 2023, each charger counts at least 7,200 VA (220.57(A)) in panel and feeder demand, the multifamily MDP (220.84), the voltage-drop report, and the 220.87(2) new-load prefill — before, only the Multi-Family EV calculator and the single-family dwelling calc applied it. With EVEMS the load is the setpoint, capped at 7,200 VA per charger. Projects on NEC 2020 (Automatic until Dec 31, 2026) are unchanged. Chargers rated below 7,200 VA now show their real charging power in the EVEMS notes and "power per charger" (e.g. 3.8 kW for a 16 A charger, not a 5.5 kW share); the load still counts 7,200 VA each.
- The one-line diagram export footer no longer prints "NEC <current year> Edition" (it printed a nonexistent "NEC 2026").

---

## 2026-10-21: Conductor ampacity table corrections (NEC Table 310.16)

- **Four ampacities were stored above the code value**, so conductor sizing could pick a wire one size too small: 14 AWG copper at 60 °C (20 A → 15 A), 12 AWG aluminum at 60 °C (20 A → 15 A), 6 AWG aluminum at 90 °C (60 A → 55 A, affects derating) and 600 kcmil copper at 60 °C (355 A → 350 A). On 60 °C terminations, a 16–20 A load now sizes 12 AWG copper instead of 14 AWG.
- **Six aluminum ampacities were stored below the code value** (checked against the NEC 2023 code book): 8 AWG at 60 °C (30 → 35 A), 300 kcmil (190/255 → 195/260 A at 60/90 °C) and 750 kcmil (315/375/425 → 320/385/435 A, which were the 700 kcmil values). Aluminum sizing could pick a conductor one size larger than needed; every row in the table now matches the code book.
- **Dwelling Calculator circuits: wire sized from the code table, breakers at standard sizes.** "Generate panel schedule" picked wire from a short built-in list that gave 6 AWG on a 60 A breaker and 3 AWG on 100 A (55 A and 85 A at 60 °C) and 1 AWG for anything above 100 A. It now uses the app's conductor sizer at 60 °C copper with ampacity at least the breaker rating (60 A → 4 AWG, 100 A → 1 AWG, 150 A → 3/0). Breakers round up to NEC 240.6(A) standard sizes instead of the next 5 A, so there are no more 55 / 65 / 75 A breakers. Circuits already on a panel are unchanged until it is regenerated.

---

## 2026-10-18: Multi-Family EV page agrees with itself and with the panels (#138, #157, #163)

- **One EVEMS choice (#138).** The "Design uses EVEMS" checkbox and the scenario picker were separate settings, so E-402 could print "Upgrade Required: 1600A" and "800A service is adequate" for the same design. They are now one choice: picking the EVEMS scenario turns EVEMS on, and turning EVEMS off moves the scenario to Direct. When the existing service only works with load management, the Upgrade scenario now says "not required if EVEMS is used" instead of "adequate".
- **EVEMS below the 12 A minimum (#163).** When the setpoint can't give every requested charger 12 A, the EVEMS scenario reports how many it supports, with a warning, instead of printing "~6 A each" next to "max 9 at 12 A". Add EV Infrastructure builds that supported count, as the Direct scenario already does.
- **Analysis vs installed chargers (#157).** The calculator and E-402 show a note when the EV analysis' charger count or rating differs from the charger circuits on the project's panels (e.g. 20 analysed vs 8 installed). Advisory only.

---

## 2026-10-18: EV feeders, EVEMS marker and charger sizing (#139, #144, #156, #164)

- **Feeder Manager sizes EV feeders like the packet (#144).** Recalculate counted the EVEMS setpoint marker as a load and lost the NEC 625.42 clamp, sizing an EVEMS feeder at 686 A / 500 kcmil where the packet's E-103 showed 189 A. It now uses the destination panel's EVEMS-clamped demand with the same continuous split as E-103, saves the number of parallel sets, and warns when a feeder's design load exceeds the destination panel's rating.
- **EVEMS clamp keeps the panel's other loads (#144).** The setpoint limits the chargers only; lighting and receptacles on the EV panel now add on top of it instead of disappearing (e.g. +1.8 kVA on the QA project).
- **The EVEMS marker no longer counts as load (#156)** on E-101's "Connected Load by Panel", the Copilot's project summary, Inspector Mode's panel-load check, and the feeder stale check.
- **Generated EV chargers match the calculator (#139).** A 40 A charger now generates a 40 A / 50 A-breaker / 8 AWG / 9.6 kVA circuit instead of the 48 A / 60 A / 11.52 kVA preset.
- **Fewer false EV matches (#164).** A circuit is an EV charger when it says "charger", "EVSE" or "electric vehicle", or a bare "EV" not naming another load ("EV Area Lighting" is no longer a charger). Multifamily EV panels are recognized by "EV" as a word or by their charger circuits, so "Elevator" and "Riverview" panels no longer count as EV.

---

## 2026-10-18: Saved jurisdiction no longer reverts; Copilot sees new projects (#134, #145, #146)

- **Jurisdiction and packet settings stay saved (#134).** Each screen kept its own copy of the project, and nothing re-synced them. Saving a jurisdiction in the AHJ panel was then overwritten by the Permit Packet's next autosave, and the packet came out generic; the reverse could revert packet settings. The app now holds one shared project list, and delayed autosaves apply their change to the latest saved project.
- **Copilot works on new and empty projects (#145).** It no longer says "No project selected" on a project created in the same session, or on a project with no panels yet.
- **Copilot-added circuits are marked new (#146).** On existing-building projects, circuits the Copilot adds are now proposed (NEW, "*" on the packet), like circuits added in Panel Schedules; it records a circuit as existing only when asked to.

---

## 2026-10-18: Dwelling calculator and packet follow-ups (#142, #143, #159, #160, #161, #162)

- **Heat kW is now calculated as shown (#142, unsafe direction).** The Dwelling Load Calculator displayed 10 kW of heat but calculated 0 until the field was edited, so an electric heat strip could drop out of the load. Every appliance input now shows the value the calculation uses, and switching HVAC to Heat Pump / Electric Furnace sets 10 kW of heat in the calculation.
- **Multifamily neutral (#143).** The neutral skipped the NEC 220.84 demand factor and printed values above the phase demand (1,145 A neutral on a 672 A service). It is now the 220.84-factored load of neutral-using loads plus house loads, with the 220.61(B) reduction, and never above the phase demand.
- **Heat-pump connected load (#159)** shows the larger of heat or cool, matching the demand and E-101.
- **E-101 multifamily table adds up (#160).** The HVAC non-coincident row now shows the omitted smaller load at 0%, so the columns sum to the printed totals.
- **Panel Schedule references (#161).** A single-family service panel sized by NEC 220.82/220.83 lists that method's references instead of the Standard Method sections.
- **E-102 observation window (#162)** prints only for measured demand, and an empty window prints "NOT PROVIDED" instead of an invented 12-month range.

---

## 2026-10-18: PE rulings on EVEMS setpoint, 220.83(A)/(B), and 220.84 electric heat (#131, #132, #133, #137)

**Load calculation changes (user-facing; some verdicts change)**, per PE rulings of 2026-10-17/18:
- **EVEMS setpoint at 125% in the NEC 220.87 check (#131).** On measured-demand projects (utility bill / load study), the EVEMS setpoint now counts at 125% like any continuous EV load. The Multi-Family EV Calculator sizes the setpoint to fit (90% of available capacity ÷ 1.25), so a configured EVEMS still passes; chargers share less power at peak (QA example: 157.5 A → 126 A). Calculated-method projects are unchanged.
- **E-102 "Proposed New Load" prefill on EVEMS projects (#137).** The prefill no longer counts the EVEMS setpoint marker as a load and clamps the EV chargers to the setpoint. A 12-unit EVEMS design that showed 154.8 kVA (FAIL) now prefills 39.6 kVA (pass) once the project is regenerated with the new setpoint.
- **Single-family existing dwellings: NEC 220.83(A) when no HVAC is added (#132).** If the permit adds no heating or A/C, existing HVAC (the larger of heat or cool) goes into the 8 kVA / 40% bucket instead of counting at 100%. Adding or replacing HVAC keeps 220.83(B). QA example (EV-only permit): 33.2 kVA / 138 A → 27.2 kVA / 113 A. Applies to the Dwelling Load Calculator, the Panel Schedule summary, and packet E-101/E-102. The legacy Load Calculator can't tell new from existing loads, so it stays on 220.83(B) and says so.
- **Single-family panel schedule page (E-301) matches E-101/E-102.** The service panel's Load Summary used a separate shortcut (10 kVA first tier, no 3 VA/ft² baseline, HVAC always at 100%) and could print a different demand than the Load Calculation Summary on the same packet (QA example: 35.9 kVA / 150 A vs 27.2 kVA / 113 A). It now runs the same NEC 220.82/220.83 calculation.
- **Multifamily NEC 220.84: electric heat at nameplate (#133).** The larger of A/C or electric heat now counts at nameplate per 220.84(C)(5). The 65% heat factor belongs to the single-dwelling 220.82(C) and was applied by mistake, understating demand (a 12-unit building with 10 kW heat strips: +17.2 kVA, about 72 A at 240 V).

---

## 2026-10-14: Add EV Infrastructure no longer deletes the MDP or other panels (#130)

**Data-loss fix (user-facing)**: re-running **Add EV Infrastructure** in the Multi-Family EV Calculator replaced every panel whose name contained "ev". The MDP is named after the building, so a building like "Seven Oaks" or "… + EV" lost its MDP, its circuits and its feeder; panels like "Elevator" were deleted too. It now replaces only the EV panel it generated (matched by its generated name or the EV meter's panel link), and never the main panel.

---

## 2026-10-14: Commercial packets — kitchen equipment label, existing/new split, complete citations (#127)

**Permit packet fixes (user-facing, no pass/fail changes)**, for projects calculated with the standard NEC 220 Part III method (commercial / industrial):
- **Existing vs new split** on the Load Calculation Summary (E-101) and the calculated-method existing-service page (E-102). "Existing" is now the same calculation run on the existing circuits only, and "new" is the increase. Before, the overall demand factor was spread across both, so a new EV charger at 100% demand printed below its nameplate (8.08 instead of 9.60 kVA). Totals and verdicts are unchanged.
- **Kitchen circuits** on non-dwelling projects print as "Kitchen Equipment, NEC 220.14 @100%" instead of "Ranges/Ovens, NEC 220.55 (Non-dwelling)". 220.55 covers dwelling units, and a dishwasher isn't a range. Demand is unchanged (100% before and after).
- **Citations:** the calculation's list of applied NEC sections now includes every breakdown row (e.g. 220.51 water heater, 220.14 other loads). Before, some appeared only on the rows.

Dwelling projects outside the 220.82/220.83/220.84 paths (e.g. 2-unit) are unchanged pending a PE ruling (#127 item 4). Visual proof: `example_reports/Permit_Packet_Commercial_127_LabelsSplit_2026-10-14.pdf`.

---

## 2026-10-14: NEC 220.87 existing-service check takes new EV load at 125%

**Calculation fix (user-facing, PE ruling 2026-10-14)**: EV charging is a continuous load (NEC 625.42), and feeder/service sizing takes continuous loads at 125% (625.41). In the NEC 220.87(2) check ("maximum demand at 125 percent plus the new load" ≤ service), the new EV load now enters at 125% everywhere 220.87 is used:
- **Multi-Family EV Calculator, measured existing demand (utility bill / load study):** direct-connected EV load and the "max chargers without upgrade" count now use 125%. That can lower the charger count. Example: a 32 A / 208 V charger counts as 23.1 A of service capacity instead of 18.5 A. Calculated-method (NEC 220.84) projects and EVEMS setpoints are unchanged.
- **Permit packet, measured/manual existing-service page:** "Proposed New Load" is now prefilled from the project's proposed circuits (EV chargers at 125%, other loads at nameplate). It's still editable, with help text, and the page's math line states that continuous loads are included at 125%.
- **Service Upgrade Wizard:** already used 125%; its citation changes from "NEC 210.19" to NEC 625.42 / 625.41.
- **Multi-Family EV packet page (E-401):** measured-data projects now label building demand "NEC 220.87, MEASURED" instead of "NEC 220.84". The phase symbol in the charger note prints as "3Ø" instead of a broken glyph.

This 125% applies only to the 220.87 comparison. Inside NEC 220 load totals (E-101, Dwelling Calculator, 220.82/220.83/220.84), EV chargers stay at 100% (see the entry below).

---

## 2026-10-14: Single-family EV chargers counted at 100% in the load calculation, by NEC edition

**Load calc fix (user-facing, PE ruling 2026-10-14)**: The single-family calculations (Dwelling Load Calculator, Panel Summary, and the permit packet's E-101 / E-102 pages) counted EV chargers and any load marked "continuous" at 125% of nameplate, citing "NEC 220.18(B)". The 125% of NEC 625.41 / 210.20(A) sizes the breaker and conductors; it is not part of the Article 220 load. EV chargers now enter the 220.82 / 220.83 Optional Method at their per-edition load: nameplate under NEC 2020 (Florida), max(7,200 VA, nameplate) under NEC 2023 §220.57(A). This matches the multifamily calculator (PR #123). The "continuous" checkbox on custom appliances still sizes the branch circuit at 125%. Numbers go down slightly. Example: a 9.6 kVA charger on an existing 2,000 sq ft home goes from 32.88 to 31.92 kVA (137 A → 133 A). Multifamily per-unit loads in the Dwelling Calculator follow the same rule. Visual proof: `example_reports/Permit_Packet_SF_Existing_EVSE100pct_2026-10-14.pdf`.

---

## 2026-10-13: Single-family existing-service page uses NEC 220.83, matching the load calculation (#121)

**Permit packet fix (user-facing)**: On single-family projects, the existing-service capacity page (E-102, calculated method) ran the NEC 220 Part III cascade and ignored the project's existing/new dwelling choice. The Load Calculation Summary (E-101) correctly used NEC 220.83 (existing) / 220.82 (new). Totals could differ enough to flip the verdict. Example: a 2,000 sq ft existing dwelling on 200 A adding a 40 A EV charger showed 137 A on E-101 and 203 A "SERVICE UPGRADE REQUIRED" on E-102. E-102 now runs the same Optional Method on the same circuits. Existing = the method on existing circuits; proposed = the increase from the new circuits; existing + proposed = the E-101 total. The page now cites "NEC 220 Part IV Optional Method (NEC 220.83)". Multifamily and commercial packets are unchanged. Visual proof: `example_reports/Permit_Packet_SF_Existing_Issue121{,_Fixed}_2026-10-13.pdf`.

---

## 2026-09-27: EVSE load follows the adopted NEC edition — no more NEC 220.57 on Florida packets

**NEC citation + calc fix (user-facing)**: Florida enforces NEC 2020 (FBC 8th Ed.), which has no §220.57 — Article 220 Part III ends at 220.56. SparkPlan was printing "NEC 220.84 + 220.57 + 625.42" on every Multi-Family EV packet and applying the 2023-only 7,200 VA per-EVSE floor. The per-EVSE rule now follows the project's NEC edition, resolved from the AHJ manifest first, then the project's `nec_edition` setting (all 10 Florida manifests → NEC 2020): **NEC 2020** = nameplate per 220.14(A) (cited with 625.41); **NEC 2023** = max(7,200 VA, nameplate) per 220.57(A). Both at 100% in the load calc — 625.41's 125% stays on breaker/conductor sizing (PE-confirmed). Numeric impact on NEC 2020 projects: only chargers below 7,200 VA nameplate change — under 30 A at 240 V, under ~34.6 A at 208 V (so a 32 A charger on a 208 V 3φ building drops 7,200 → 6,656 VA). Saved calculator results from before this change keep their 2023 citation (it matches their math) and the packet prints an advisory "recompute" note on E-403 when the result's edition differs from the packet's. New projects now default to NEC 2020. The chatbot/load-calc Gemini prompts state the edition split. New `data/nec/evse-load.ts` + `resolveNecEdition()`; +16 tests (1051 passing).

---

## 2026-09-27: NEC 220.87 help text no longer states the multiplier rule backwards (PR #120)

**Copy fix (user-facing)**: In the Permit Packet Generator, the Existing-Load Method help text said measured demand skips the 125% factor and calculated load gets it. That is the reverse of the corrected rule from PR #118. It now reads: `utility_bill` / `load_study` × 1.25 per NEC 220.87(2); `calculated` direct (demand factors already applied); `manual` × 1.25 as a defensive default. The `calculated` option label changes from "(NEC 220.82/220.84)", which was wrong for commercial/industrial and omitted 220.83, to "(NEC Article 220 demand factors)". The math was already correct; only the form text changed. Nothing changes in the packet PDF.

---

## 2026-09-27: Calculated-method narrative cites the NEC 220 Part that actually ran

**Permit packet citation fix (PE ruling 2026-09-27)**: The calculated-method existing-service page (E-102) cited NEC sections from a fixed per-occupancy map and labeled them all "NEC 220 Part III". For dwellings that was wrong twice over: the Optional Methods (220.82 / 220.83 / 220.84) are NEC 220 **Part IV**, and single-family pages cited 220.83 / 220.82 even though the page's calculated source (`calculateAggregatedLoad`) never runs them — it runs the standard Part III cascade. The page now cites the sections the calculation actually applied (its `necReferences` plus every demand-breakdown row's reference), and says **Part IV Optional Method (NEC 220.84)** only when the 220.84 path ran; otherwise Part III with the runtime section list (e.g. `220.14 / 220.40 / 220.42 / 220.51 / 220.55`). The E-101 single-family Optional Method note now reads "per NEC 220 Part IV". Direct API callers without runtime references fall back to occupancy (multifamily → 220.84 Part IV; single-family → Part III 220.40 / 220.42; commercial / industrial unchanged). No numbers change. Visual proofs at `example_reports/NEC22087_Narrative_{MF_220-84_PartIV,SF_Existing_Standard_PartIII}_2026-09-27.pdf`. Follow-up: single-family E-101 vs E-102 method mismatch filed separately.

---

## 2026-07-07 → 2026-07-09: NEC 220.87(2) measured-demand fix + agent operating manual (PR #118)

**NEC 220.87(2) compliance fix (user-facing, safety-critical)**: Measured maximum demand (`utility_bill` / `load_study`) is now taken **at 125%** when determining existing-service capacity for added loads, per NEC 220.87(2) ("the maximum demand at 125 percent plus the new load" ≤ service rating). Previously all three implementation sites used measured values directly, understating existing load — the unsafe direction: a scenario like measured 120 kVA + 48 kVA new on a 192 kVA service was reported compliant (168 ≤ 192) but is actually 150 + 48 = 198 kVA → 103.1% utilization, upgrade required. Found by Augusto (FL PE) during PR #118 review. Fixed together in `services/calculations/serviceUpgrade.ts` (both `quickServiceCheck` and `analyzeServiceUpgrade`), `services/pdfExport/PermitPacketDocuments.tsx::NEC22087NarrativePage` (the packet page previously printed the correct condition-2 header above math that omitted the factor), and `services/calculations/multiFamilyEV.ts` (PATH A). `ServiceUpgradeWizard` copy unified (it carried labels from two different stale eras). The 2026-05-27 ruling stands: `calculated` (NEC 220 Part III) values flow through with no additional multiplier; `manual` keeps ×1.25 as a defensive default. 4 test assertions updated; 1035 tests passing; visual proofs at `example_reports/NEC22087_Narrative_*_PR118_2026-07-09.pdf`.

**Agent operating manual (internal)**: CLAUDE.md rewritten as an explicit operating manual — Mistake Ledger (11 past mistakes paired with prevention rules), When-Uncertain Escalation Rules, hardened Verification Protocol (`tsc --noEmit` + visual PDF pass), skills index. Three new skills under `.claude/skills/` (`nec-calc-service`, `permit-packet`, `packet-verification`) encode subsystem judgment. New `docs/solutions/` captures one note per solved hard problem; the `extract-approach` skill (activated 2026-07-09 post-merge) writes them automatically per the CLAUDE.md Learning Law.

---

## 2026-05-23 / 2026-05-24: Post-Sprint-2C panel-PDF demand surfacing + type-baseline + CI gate (PRs #94, #95, #96, #97, #98, #99)

Six PRs over two days close out three independent threads that had been deferred during Sprint 2C: (1) the TypeScript baseline had drifted to 447 errors because Vite's transpile-only build never gated on tsc; (2) panel-schedule PDF pages showed only raw connected-load sums on the Load Summary card, so AHJ reviewers had no NEC-demand reference on the very page they're reviewing for bus rating compliance; (3) the in-app Aggregated Load breakdown (per-load-type NEC 220 factor application) lived nowhere in the printed packet.

**PR #94 `fix/types-baseline` — eliminate 447 tsc baseline errors**: Brings the baseline from 447 → 0 with no behavioral changes. Mostly mechanical (missing type annotations, optional-chain narrowing, `useState` initializers, supabase RPC result-type unwrapping). Surfaced one real bug — `MultiFamilyEVInput.evChargersPerUnit` was a stale field that Vite's transpile-only build had silently shipped past the broken type checker. With 0 errors as the floor, the next PR can gate the build on tsc.

**PR #95 `ci/add-tsc-gate` — CI workflow with tsc + build + tests**: First GitHub Actions workflow in the repo. Runs `npx tsc --noEmit` → `npm run build` → `npm test` on every push / PR to main. The tsc gate is the load-bearing addition — Vite skips type validation, so without this gate the 0-error baseline drifts back up unchecked. Placeholder Supabase env vars at job scope satisfy `lib/supabase.ts`'s module-load throw without committing real secrets (VITE_* vars are public by design; tests use mocks).

**PR #96 `chore/regen-database-types` — regenerate database.types.ts from Supabase MCP**: Replaces PR #94's hand-patched dedup with a fresh `mcp__plugin_supabase_supabase__generate_typescript_types` regen. 31-line diff vs hand-patched proves the dedup was structurally correct (no missing tables / fields). Surfaced a type-safety regression: Postgres CHECK constraints aren't introspected by gen-types, so `cover_mode` widened from a 3-literal union to `string` — fixed inline with explicit `as CoverMode` casts at the two call sites where the CHECK guarantees runtime safety. The deeper lesson for future schema work: enums > CHECK constraints when narrow-typed columns matter.

**PR #97 `fix/panel-pdf-demand-display` — first-pass demand surface (aggregator + EVEMS + dwelling consolidation)**: Threads the same `calculateAggregatedLoad` result the in-app Panel Summary uses into the PDF renderer. Three Load Summary modes by panel type: (1) dwelling unit panels (NEC 220.82/.83) — 5-column unified card merges the former "Dwelling Demand Breakdown" card INTO the Load Summary as `Total | Demand | Demand Amps | General@Tiered | Climate@100%` so 42-circuit dwelling panels stop overflowing to a second page; (2) aggregator/EVEMS-clamped panels (NEC 220.84 or 625.42) — 4-column card surfaces `Total | Connected | Demand kVA | Demand Amps` with the dominant NEC article annotated in the title (e.g. a 1000A MDP bus that summed to 1380A nameplate now shows 999A demand explicitly); (3) default (panel-local, no factor reduction) — unchanged. Separate EVEMS Aggregate Setpoint card suppressed when its values now appear inline. Per-panel `calculateAggregatedLoad` wired through `permitPacketGenerator.tsx` with `multiFamilyContext` passed ONLY on the MDP (the 220.84 factor applies at the aggregate, not chained through hierarchy).

**PR #98 `fix/panel-pdf-commercial-demand` — demand on every panel + NEC 220 audit breakdown + layout tightening**: Two layered changes. **First**: loosens PR #97's trigger from `hasMeaningfulAggregated` (only fired when demand < connected) to `hasAggregatedDemand` (fires on any positive aggregator result). All non-dwelling panels — including commercial sub-panels with no downstream feeders and no EVEMS clamp — now show Demand kVA + Demand Amps inline. For panels where demand == connected (all loads at 100% factor), both columns show the same value and the inspector sees the NEC reference that was applied. **Second**: adds a compact 5-column breakdown table below the Load Summary card sourced from `aggregatedLoad.demandBreakdown[]` — `Load Type | Connected | Demand | Factor | NEC`. Lets AHJ reviewers verify how the aggregate demand was derived (Receptacles @ 220.44, Motors @ 220.50, HVAC @ 220.60, etc.) without flipping to the separate Load Calculation Summary page. **Third (folded in during review)**: tightened panel-schedule layout by ~80pt total to fit the new breakdown table on 42-circuit panels — `tableRow.paddingVertical 4→2.5` is the load-bearing change (31.5pt saved across 21 rows), with header/info-grid spacing also recovered. The per-row multiplier is the key insight: fixed-cost header savings alone wouldn't have been enough.

**PR #99 `fix/panel-pdf-dwelling-breakdown` — NEC 220.82/.83 audit table on dwelling panels with construction-type routing**: Brings the audit-trail treatment from PR #98 to residential dwelling panels (single-family MDPs AND multi-family unit panels) with the correct NEC method routed by construction context. Title resolves dynamically: `Load Summary (NEC 220.83 — Existing Dwelling)` when `showExistingNewMarkers` is true vs `Load Summary (NEC 220.82 — Optional Method)` when false. The breakdown table renders the tier-split explicitly — `General loads (first 10 kVA @ 100%)` + `General loads (remainder @ 40%)` for panels above the tier threshold, collapsed to a single `(under tier threshold)` row otherwise, plus a `Climate (largest of HVAC, non-coincident)` row at `220.60` when at least one of heating/cooling is present. Reuses the existing `showExistingNewMarkers` prop as the 220.82/.83 router — no new prop with overlapping semantics. Multi-family building MDPs (NEC 220.84) continue through the aggregator path unchanged — that already had its own per-unit + house + EV breakdown from PR #98.

**Inspector ergonomics shift worth flagging**: Before this arc, an AHJ reviewer looking at a panel page had to flip to the Load Calculation Summary, match the panel to a row, verify the demand factor application, and flip back to confirm bus rating compatibility. After this arc, those steps collapse to a single glance at the bottom of the panel page. The time-to-permit-approval savings aren't visible in any single screenshot but accumulate across the AHJ's review queue. **DB schema additions**: none — pure rendering + orchestration changes. **Test count**: 995/995 passing throughout. **Visual proofs**: `example_reports/PanelSchedule_Dwelling_Existing_22083.pdf` + `PanelSchedule_Dwelling_New_22082.pdf` regeneratable via `E2E_DUMP_PDFS=1 npm test`; full multifamily packet at `Permit_Packet_MF_EV_Existing_2026-05-17.pdf` shows the aggregator card + breakdown table on the MDP + sub-panel pages.

---

## 2026-05-17: Sprint 2C M3 — Existing/New construction end-to-end + permit-packet polish (PRs #79, #80, #81 stacked)

Three stacked PRs close the **Existing vs New construction differentiation gap** the user surfaced as a multi-scenario blocker: contractors couldn't express "existing MF building + new EV infrastructure", "existing commercial + new sub-panel via NEC 220.87 Method 2", or "existing commercial + new loads with utility-bill 220.87 Method 1" in a way the rendered permit packet reflected end-to-end. PR #78 (the predecessor — superseded) had removed the broken inline MF-EV form from the Permit Packet Generator without restoring the proper Tools Hub → packet wiring. PR #79 fixes that the right way; PR #80 extends the same pattern up one equipment level to panels; PR #81 polishes the result based on user review feedback.

**PR #79 `feat/existing-new-construction-flow` — Tools-Hub-as-source-of-truth MF-EV wiring + Existing/New foundation**: Replaces the broken inline duplicate form (passing a stale `evChargersPerUnit` shape that triggered TS2353 — Vite transpile-only build silently shipped junk data when the toggle was used) with a clean source-of-truth model. `MultiFamilyEVCalculator` now persists its full `result` to `project.settings.residential.mfEvCalculation` (debounced 750ms); `PermitPacketGenerator` reads it directly. Section toggle auto-disables when `dwellingType !== 'multi_family'` OR no result is persisted, with a CTA pointing at the Tools Hub. Adds `service_modification_type: 'service-upgrade'` as a top-level Project Status option (was buried in the exemption-screening sub-panel only). `nec22087Narrative` inputs now persist on `ProjectSettings` and survive reload. Building-type-aware help text on the Project Status toggle (Commercial sees "Method 1 utility data or Method 2 calculated from panel schedule" instead of dwelling-only 220.82/220.83 copy). `PanelSchedule` "Add Circuit" auto-defaults to `is_proposed: true` in existing-construction mode (closes the real EXIST/NEW gap — previously every manually-added circuit silently buried as existing). `ServiceUpgradeWizard` "Save to Packet 220.87 Narrative" button persists Quick Check inputs into the packet's narrative section with amps→kVA conversion. 5 new vitest tests in `multiFamilyEVPersistenceWiring.test.ts` pin the Tools Hub → packet data-shape contract.

**PR #79 follow-on (commit `98f0cbb`) — 4 renderer bugs from Method 1 PDF review**: User caught (1) "MIN REQUIRED AIC: 22100kA" — `fmtAmps` was missing on the AIC card so raw amps rendered with a "kA" hardcoded suffix; (2) MDP panel schedule showing the H1 feeder twice — `synthesizeFeederCircuits` wasn't deduping against explicit feeder circuits at the parent's matching slot; (3) no EXIST/NEW differentiation visible because the test fixture had zero `is_proposed: true` circuits; (4) 220.87 narrative cards showed kVA only on 3 of 4 cards — added a `kVAToAmps` inverse helper and the demand cards now show amps in the subscript ("245.0 kVA / 295 A • measured (no 125% mult.)").

**PR #80 `feat/panel-level-is-proposed` — equipment-level is_proposed, new-panel UX end-to-end**: PR #79's circuit-level pattern lifted one equipment level. New migration `20260517_panel_is_proposed.sql` adds `panels.is_proposed boolean NOT NULL DEFAULT false`. `OneLineDiagram` Add Panel modal exposes a "This is a new (proposed) panel" checkbox (visible only on existing-construction projects for non-MDP panels; auto-defaults to TRUE — most common case for sub-panels added to an existing service). Renderer: dashed amber border + corner "NEW" badge on proposed panel nodes in both the riser PDF (`PermitPacketDocuments.tsx::RiserDiagram`) AND the in-app one-line (`OneLineDiagram.tsx::renderPanelGlyph` — pixel-consistent treatment). Panel-schedule cover shows a "PROPOSED — NEW INSTALLATION" amber banner at the top of any proposed panel's cover sheet, both render paths. Commercial test fixture restructured to demonstrate the full story end-to-end: existing MDP + existing H1, NEW EVSE-1 sub-panel fed from H1 with the 4 EVSE circuits inside, + a NEW "Feed to EVSE-1" feeder circuit on H1.

**PR #81 `feat/voltage-persistence-legend-polish` — voltage selector fix + form-field persistence + legend polish**: Three user-flagged bugs after testing PR #80: (1) panels created via Add Panel modal showed "480V / 120V" — both branches of the L-N display ternary hardcoded `'120V'` (correct value for 480V 3Ø wye is 277V). Plus the modal exposed standalone voltages (120/208/240/277/480) and a separate phase selector, letting users pick electrically-invalid combos like 480V single-phase. Replaced both with a single system-type selector matching `ProjectSetup.tsx`'s 3-option pattern (240/120 1Ø, 208/120 3Ø, 480/277 3Ø). New shared `lib/electricalDisplay.ts` with `lineToNeutralVoltage(v, p)`, `formatPanelVoltageDisplay`, `SYSTEM_TYPE_OPTIONS`, `systemTypeFromVP` / `vpFromSystemType`. (2) Permit Packet form fields (preparedBy, contractor license, scope of work, service type, meter location, conductor routing) now persist to `project.settings.permitPacketDefaults` (debounced 750ms hydrate-then-persist pattern mirroring nec22087Narrative). (3) Panel schedule legend: "* = Proposed new circuit (added under this permit)" → "* = Proposed new circuit"; proposed-circuit descriptions now render in **Helvetica-Bold** so new circuits visually pop on a dense 30-42-row schedule.

**End-to-end proof PDFs** generated via the existing `generatePermitPacket` pipeline and copied to `/home/augusto/Obsidian Notes/Projects/Sparkplan Test Packets/`:
- `Permit_Packet_MF_EV_Existing_2026-05-17.pdf` (100.5 KB) — Scenario 1: Existing MF + EV
- `Permit_Packet_Commercial_Method2_Calculated_2026-05-17.pdf` (112 KB) — Scenario 2: Commercial Existing + calculated × 1.25
- `Permit_Packet_Commercial_Method1_UtilityBill_2026-05-17.pdf` (112 KB) — Scenario 3: Commercial Existing + 12-month utility bill (no 1.25× per NEC 220.87(A))

**DB schema additions**: One real migration (`20260517_panel_is_proposed.sql`) — `panels.is_proposed boolean NOT NULL DEFAULT false`. JSONB extensions to `projects.settings` (no migration): `permitPacketDefaults`, `nec22087Narrative`, `residential.mfEvCalculation`. **Migration must be run manually in the Supabase SQL Editor** per CLAUDE.md convention; the auto-defaults to false mean existing projects render unchanged.

**Test count**: 995/995 passing across 52 files (up from 988 baseline). Build green; PermitPacketGenerator chunk: 680.75kB → 677.44kB (smaller because the broken inline MF-EV form was deleted).

---

## 2026-05-16: Sprint 2C M2 — AHJ coverage expansion + manifest reuse flexibility (PRs #70–#75 in-flight)

Six parallel PRs land Sprint 2C M2 — 4 new AHJ manifests (Tier 1 from the coverage audit) plus 3 UX flexibility gaps so contractors in unmodeled FL cities can reuse an existing manifest without misrepresenting their AHJ. AHJ count: **5 → 9 registered**, FL metro population served: **~2.3M → ~3.5M directly**, and every other FL city unblocked via the new manifest-template dropdown.

**PR #70 `feat/orlando-manifest-requirements` — Orlando manifest populate**: Backports Sprint 2C M1's requirements[] schema onto the Orlando manifest, which PR #56 missed (PR #51 had shipped it as a scaffold with `requirements: []` and the comment "Sprint 2C M1 populates this"; PR #56 populated the other 4 AHJs but skipped Orlando). 17 entries sourced line-by-line from `docs/AHJ_COMPLIANCE_AUDIT_2026-05-04.md`'s Orlando matrix: 1 application (NOC > $5k), 6 plans (one-line/AIC, load calc, revised panel, AFC for new-service path, grounding for new-service path, site plan), 3 uploads (EVSE cut sheets UL-2202/2594, fire stopping, HVHZ anchoring), 5 narratives (code basis, VD note, contractor license, NEC 220.87 narrative for existing-service path, PE seal for pe_required lane), 2 inspections (electrical rough, electrical final). Path-dependent requirements reuse the same `scope` / `lane` predicates the manifest's `sectionPredicates` already encoded. PE seal uses `detect: () => false` until Sprint 3 (C5) lands PAdES infrastructure. 28 new tests in `tests/orlandoManifest.test.ts`; updated 2 pre-existing scaffold tests (`orlandoManifestE2E.test.ts:85`, `checklistEngine.test.ts:116`) that locked in `requirements: []`.

**PR #71 `feat/manifest-flexibility-gaps` — 3 UX flexibility gaps**: A contractor in Sanford / Winter Park / Lake Mary / Cape Coral can now reuse Orlando's manifest as a template without their cover sheet saying "City of Orlando". Three gaps closed: **(Gap 1)** `projects.settings.manifest_template_id` separation from `jurisdiction_id` — a new dropdown in the UI populated from `ALL_MANIFESTS` overrides the jurisdiction-derived lookup; AHJ name still comes from the actual jurisdiction field. **(Gap 2)** Artifact-slot toggle UI mirrors the existing section-toggle grid in `PermitPacketGenerator.tsx:927-967`; writes through to `section_overrides.artifactTypes.{key}` which `applyUserOverrides` already consumed. Closes a TODO from PR #51. **(Gap 3)** Per-project string overrides for `general_notes_override` / `code_references_override` / `sheet_id_prefix_override` in `projects.settings` (jsonb extension, no migration). Resolution chain mirrors existing `necEdition` pattern: `data.X ?? data.XOverride ?? data.manifest?.X`. UI adds a collapsible "Override AHJ details" panel. 19 new tests. Backward compat preserved — projects without any override fields behave IDENTICALLY to today.

**PR #72 `feat/ahj-city-of-miami` — City of Miami manifest**: Biggest single-AHJ gap in FL (~440k pop). Independent of Miami-Dade County RER (already covered) — the County only handles unincorporated areas. **HVHZ ON** (all of Miami-Dade is HVHZ per FBC 8th ed Ch. 16, 175 mph 3-sec gust). NEC 2020 uniform across building types (no MD-RER-style H34 per-buildingType PRG fork). Sheet prefix `E-` (no `EL-` mandate at City level). **17 requirements / 44 tests / MEDIUM confidence** — City of Miami publishes no dedicated EV-charging checklist (verified by direct fetch attempts to miami.gov), so manifest composed from page metadata + permit-aggregator corroboration + FL statute baselines. Registry includes a regression-guard test that "Miami-Dade County" jurisdiction strings do NOT route to `city-of-miami` (substring collision risk on "miami").

**PR #73 `feat/ahj-orange-county` — Orange County (unincorporated) manifest**: Closes Orlando-metro gap. Covers Pine Hills, Doctor Phillips, Orlovista, Winter Garden suburbs (~330k of OC's 1.5M). Distinct from City of Orlando (independent AHJ, already covered). Subjurisdiction `'unincorporated'` mirrors miami-dade.ts pattern. **Notable divergence: NOC threshold = $2,500** (lower than FL Statute 713.13's $5k statewide default; verbatim from OC Electrical Permit page). NOC predicate defaults ON for ALL building types (vs Orlando/MD where it's non-SFR only). NOT in HVHZ (Central FL inland). `hvhz_anchoring` predicate-gated to commercial/multi-family outdoor installs only. 15 reqs / 33 tests / MEDIUM confidence (HIGH on code basis + form 23-30 verbatim via pdftotext; MEDIUM on EV-specific scope — no dedicated OC EV checklist).

**PR #74 `feat/ahj-st-petersburg` — City of St. Petersburg manifest**: Closes Tampa Bay metro gap. ~265k pop, second-largest Tampa Bay AHJ. Pinellas does NOT roll up to the hillsborough-tampa joint manifest. **HVHZ verdict: OUT** (only MD + Broward + Monroe are HVHZ proper) **but Pinellas IS in Wind-Borne Debris Region at 140 mph ultimate design wind speed** — anchoring uses FL Product Approval path (NOA optional). `hvhz_anchoring` slot kept ON for non-SFR per Sprint 2C H19 statewide convention. 24 reqs / 51 tests / MEDIUM confidence (St. Pete also publishes no dedicated EV checklist).

**PR #75 `feat/ahj-jacksonville-duval` — Jacksonville/Duval consolidated manifest**: Largest FL city not previously covered (~920k pop). First North-FL AHJ added. **Consolidated city-county since 1968** — one government, one AHJ for both city and county functions (modeled as `jurisdictionType: 'city'`). Four retained "Beaches" munis (Jax Beach / Atlantic Beach / Neptune Beach / Baldwin) flagged as out-of-scope independent AHJs for follow-up. NOT in HVHZ (North FL); `hvhz_anchoring` explicitly NOT in `relevantArtifactTypes` (cleaner than gating with always-false predicate). 25 reqs / 44 tests / MEDIUM-HIGH confidence.

**Total**: 6 PRs / 9 manifest files / 5 test files / 4 docs / ~3000 LOC added. Net test count gain: ~191 across all 6 PRs (28 + 44 + 33 + 51 + 44 + 19 minus pre-existing scaffold updates). Build green and full suite at 960/960 passing in local pre-merge verification. **DB schema additions** (jsonb extensions to `projects.settings`, no migration files needed): `manifest_template_id?: string`, `general_notes_override?: string[]`, `code_references_override?: string[]`, `sheet_id_prefix_override?: 'E-' | 'EL-' | 'ES-'`.

**Sequential-merge gotcha worth carrying forward**: my local sequential merges of the 5 agent branches surfaced 4 mechanical `registry.ts` conflicts. One of them resolved cleanly in the second-to-last merge but left an orphan `<<<<<<< HEAD` marker from the previous resolution — Git accepts commits containing literal `<<<<<<<` text once the file is `git add`-ed (only blocks unmerged paths, not conflict-marker patterns), so the orphan only surfaced at `npm run build` time via esbuild's `Transform failed: Expected identifier but found "<<"`. Fixed forward with a 1-line cleanup commit. A pre-commit hook (`grep -E '^(<<<<<<<|=======|>>>>>>>)' --include='*.{ts,tsx,js,jsx}'`) would have caught it.

---

## 2026-05-15: Docs cleanup + JurisdictionRequirements font hotfix + dwelling-load follow-up (PRs #63, #64, #65 in-flight)

Three small focused PRs landed in the same day, closing doc-debt and a packet-blocking PDF crash.

**PR #63 `aa37d4b` — Docs cleanup**: archived 5 superseded root docs (`GEMINI.md`, `Permit_sync_spec.md`, `CODEBASE_EVALUATION.md`, `ISSUES.md`, `PROJECT_SPEC.md`) to `docs/archive/` via `git mv` (100% rename detection preserves history); deleted the one-line `DEV.md` stub; flipped Sprint 2C status flags ⚪ → ✅ across `docs/sprints/README.md`, `sprint2c-ahj-manifests.md`, and the AHJ audit's status snapshot; bumped "Last Updated" dates on ROADMAP / SESSION_LOG / AHJ audit / sprints index / STRATEGIC_ANALYSIS; replaced STRATEGIC_ANALYSIS "Pricing — Open Decision" section with a code-anchored 5-tier "Current Pricing" table sourced from `hooks/useSubscription.ts`; fixed marketing-copy drift in `business/marketing/` (`support@necpro.com` → `support@sparkplan.app`; CA mandate framing → FL §718.113(8) Right-to-Charge); replaced stale Phase 0-4 list in README.md with a link to ROADMAP.md. 15 files, +25 / -29 LOC.

**PR #64 `405c7b9` — Font crash hotfix on JurisdictionRequirements page**: permit packet generation was aborting on commercial packets with *"Could not resolve font for Helvetica-Bold, fontWeight 400, fontStyle italic"*. Root cause: nested `<Text>` style inheritance in `services/pdfExport/JurisdictionDocuments.tsx`. Fail-severity rows render the outer `<Text>` with `styles.itemTextFail` (`fontFamily: 'Helvetica-Bold'`); inside them, location and "— MISSING" sub-strings render via `<Text style={styles.itemLocation}>` (`fontStyle: 'italic'`, no fontFamily set). React-pdf inherits the parent's fontFamily into the child, composing `Helvetica-Bold + italic` which has no registered variant — font resolution throws and aborts the entire 24-page render. Fix: explicit `fontFamily: 'Helvetica'` on `itemLocation` (4 LOC) so the italic variant resolves against the base Helvetica family (`Helvetica-Oblique` is a registered standard PDF font). The bug stayed dormant on residential because residential fixtures rarely produce fail-severity items with location strings; commercial packets surface them reliably. Build clean; 748/748 tests pass.

**PR #65 (in-flight) — Panel Summary + Playwright + EL-101 follow-up to PR #61**: 3-commit cleanup landing what was originally PR #62 (closed after a content audit found 14 of its 17 commits were already on main via PR #61's squash). Panel Summary derives dwelling-MDP connected/demand from actual circuits, matching the Dwelling Calc 48.0 / 28.1 / 117 A instead of the stale 51.8 / 29.6 / 123.5 (skips refrigerator `load_type='K'` per NEC 210.52(B)(1) Exception 2; continuous heuristic tightened to `load_type === 'O'` so dryer/water heater/pool/disposal don't false-fire). Playwright scaffold + NEC 220.83 smoke spec + 4 new in-process PDF tests bring the count to 769 (was 748). EL-101 Load Calculation Summary PDF page now routes dwelling MDPs through `calculateDwellingPanelDemand` with a synthesized 2-row breakdown reading as "DEMAND FACTOR BREAKDOWN (NEC 220.83 OPTIONAL METHOD)" (previously rendered Standard Method walks contradicting the scope text on the same packet). 13 files, +861 / -23 LOC.

---

## 2026-05-15: NEC 220.83 routing for existing dwellings + Project Status UX (PR #61)

Promotes new-vs-existing from the Permit Scope's three-option dropdown into a single **Project Status** field in General Information. Residential + existing now calculates per NEC 220.83 (8 kVA / 40% general-loads knee + HVAC additive); residential + new construction continues to use NEC 220.82. The `'service-upgrade'` union value collapses into the existing `scope_flags.service_upgrade` checkbox, which is what H17 exemption screening and the packet narrative already keyed off. Squash hash `a9d4c9a`, 4 commits, 19 files, +1996 / -113 LOC.

**User-facing changes:**

- **Project Status field**: New / Existing toggle in General Info that drives the dwelling load-calc method (220.82 vs 220.83) automatically. The Permit Scope dropdown is retained alongside for now (both surfaces share the same `service_modification_type` setting).
- **NEC labels corrected**: 220.82, 220.83, and 220.84 are all *Optional* Methods under NEC Article 220 — the *Standard* Method lives in 220.40-220.61 (per-category demand-factor walk). Dwelling Calc subtitle, residentialLoad necReferences, and multiFamilyEV narrative all relabeled accordingly.
- **True 220.82 Optional Method available as opt-in**: A new `dwelling_calc_mode` setting picks between `'per-category'` (default, preserves all existing project numbers) and `'true-optional'` (canonical 10 kVA / 40% split + HVAC at 100% of larger of heat/cool per NEC 220.60). Demand values shift ~30% when switched. Default is `'per-category'` to preserve backward-compat; new projects can opt in.
- **Proposed New Loads workflow**: Dwelling Calc gains a "Proposed New Loads" section so EEs can model new additions on existing-construction projects from a single screen — pick from common load templates (EV chargers, HVAC, appliances) or define custom, watch the Service Headroom card flip, push them to the panel schedule as `is_proposed=true` circuits with the right NEC continuous-load factor applied.
- **EV 125% preserved through 220.83 bucket**: a separate bug surfaced during regeneration of an existing-construction schedule with a Proposed EV addition — the per-category demand-row math correctly multiplied EV (NEC 625.41 continuous load) by 1.25, but the bucket post-processor then re-aggregated using `row.connectedVA` (nameplate), zeroing the per-category demands and erasing the 125%. Fix: `LoadBreakdown` gains an optional `continuous?: boolean` flag; the bucket post-processor reads it and applies 1.25× when true.

**Technical:**

- Bucket post-processor in `services/calculations/residentialLoad.ts` is parameterized so 220.82 (10 kVA knee) and 220.83 (8 kVA knee) share the same code path; 220.83 wins when both flags are set because it's the NEC-required method for existing dwellings.
- `is_proposed` flag on circuits via `20260514_circuit_is_proposed.sql` — drives permit-packet existing/new circuit marking ("EXIST" / "NEW" badges on rows; legend on the panel-schedule page).
- Multi-pole slot allocator rewritten in `DwellingLoadCalculator.tsx::handleApplyToPanelSchedule`: previously inserted circuits with `circuit_number = i+1`, ignoring pole continuations — a 2P Range at slot 10 (occupying 10 + 12) followed by a 2P Water Heater at slot 12 collided. New occupancy-aware allocator places each circuit at the smallest slot S where every `{S, S+2, ..., S+2(p-1)}` is free, then marks those slots occupied. Panel-full case surfaces a warning listing the skipped circuits.
- 19 files, +1996 / -113 LOC. Test count: 748 (was 742 prior to PR #60).

**Follow-up landing in PR #65** (in-flight): Panel Summary alignment with actual circuits; Playwright smoke spec + 4 in-process PDF E2E tests (769 total); EL-101 PDF routing through `calculateDwellingPanelDemand`.

---

## 2026-05-14: NEC Copilot exposes saved short-circuit calculations (PR #60)

The NEC Copilot was blind to short-circuit data — switching to any tab other than SC Analysis meant the chatbot couldn't answer NEC 110.9 (interrupting rating) or AIC-shopping questions without users copy-pasting numbers manually. PR #60 (`9a8c5ee`) adds a `SHORT CIRCUIT ANALYSIS` block to the first-message project context, sorted with service-entrance calc first then panels alphabetical. Surfaces per location: available fault current (kA), required AIC (kA), upstream source If (chain context), and NEC 110.9 compliance message.

- New `ShortCircuitSummary` interface in `services/ai/projectContextBuilder.ts`; optional `shortCircuitCalculations` param on `buildProjectContext()`; audit-trail field extraction from `results` JSON (safe against malformed JSON — degrades to "data unavailable" sub-bullet rather than throwing).
- Backward compatible: callers that don't pass the param get exactly the previous behavior.
- Wires into `App.tsx` (Copilot), `hooks/useChat.ts`, `components/PreInspection.tsx` via `useShortCircuitCalculations` hook.
- 5 files, +365 / -3 LOC. Test count: 748 (was 742; +6 new pinning shape).

---

## 2026-05-14: Short Circuit consolidation + standalone export parity + in-tab project-aware calculator (PRs #57, #58, #59)

Three coordinated PRs that close the short-circuit UX gaps surfaced during Sprint 2B review:

**PR #57 `b5bc983` — Permit packet consolidation**: short-circuit section now renders one tabular sheet (mirrors the existing Voltage Drop Analysis E-102 layout) instead of one full page per panel. A project with 8 panels drops from 28-page packets to 20-page packets. Single `<Page>`, 9-column table, summary box at the top, NEC references at the bottom. All information (panel, source If, feeder, voltage/phase, total impedance, fault current at point, required AIC, NEC 110.9 compliance) survives in the row — the AHJ still sees every number, just compressed onto one page. Available Fault Current sheet (E-103, IEEE 141 service-main calc) unchanged. Per-panel components (`ShortCircuitCalculationPages`, `ShortCircuitSystemReport`) kept intact so standalone export and existing E2E tests keep working. New `ShortCircuitTablePages` component in `services/pdfExport/ShortCircuitDocuments.tsx`. Reuses `ShortCircuitResult` shape via `buildRow()` so both code paths read the same DB row format. 591/591 tests pass.

**PR #58 `7ec5289` — Standalone export parity**: the "Export All to PDF" button on the Short Circuit Analysis tab still rendered the legacy paged-card-per-panel layout while the packet path used the new tabular layout. Two surfaces, two layouts, same data — exactly the divergence PR #57 was meant to close. PR #58 swaps `services/pdfExport/shortCircuitPDF.tsx::exportSystemReport` to render `ShortCircuitTablePages` wrapped in a `Document`, matching the packet path. Unused `panels` parameter dropped from the function signature and its sole caller in `ShortCircuitResults.tsx` (the tabular component reads everything off the calc rows themselves). 723/723 tests pass.

**PR #59 `a2cb014` — In-tab project-aware calculator**: embeds a project-aware short-circuit calculator directly into the Short Circuit Analysis tab so users no longer bounce to Tools & Calculators, manually re-enter service params, click Save → pick panel from a modal, and repeat the lookup per downstream panel with the additional pain of having to remember the upstream If from the saved Service calc. New flow: 'Add Short Circuit Calculation' button on the Analysis tab. Service mode pre-fills from the project row (`service_amps` / `voltage` / `phase` + `utility_transformer_kva` / `impedance_pct`). Panel mode dropdown is filtered to panels not yet calculated and auto-fills:

- Source If ← saved service calc's `results.faultCurrent` (chained)
- Feeder length / size / material / conduit / sets ← `feeders` row where `destination_panel_id` matches the chosen panel

User can override any field; pure calc engine is unchanged. Tools & Calculators path is left intact for ad-hoc preliminary-design work — two surfaces, two purposes. New `components/ShortCircuitProjectCalculator.tsx` (~450 LOC) with inline expandable card, Service / Downstream Panel mode toggle, live calc preview, inline Save to Project. Pure helpers `derivePanelFormState` + `deriveSourceFaultCurrent` exported for unit testing. 733/733 tests pass (+10 new).

---

## 2026-05-14: Sprint 2C M1 — jurisdiction-checklist engine + 4 AHJ manifests (PRs #54, #56)

Closes Sprint 2C M1. The previously decorative page-12 jurisdiction checklist is now driven by a pure-function engine that walks an AHJ manifest's `requirements[]` against the packet AST and emits per-item `pass` / `warn` / `fail` / `na` severity with sheet-ID locators. 4 new AHJ manifests join Orlando in the registry; each exercises a different architectural axis baked into `AHJContext` at PR-4 time, validating the "no engine changes per new AHJ" extensibility property.

**PR #54 `e6d9133` — Engine + renderer + sheetIdPrefix plumbing:**

- Pure function `evaluatePacket(packet, manifest, ctx)` in `services/jurisdictionChecklist/checklistEngine.ts`. Walks `manifest.requirements[]`, calls each requirement's `required(ctx)` + `detect(packet, attachments)` + optional `locator(packet)` predicates, emits `ChecklistResult` with per-item severity, summary counters, warnings, and necReferences.
- **Calc-service contract**: pure / no DB / no React / never throws. Predicate throws are caught and rolled into `warnings[]`; the item degrades to `severity: 'na'` rather than crashing packet render. Empty `manifest.requirements` (Orlando today) yields empty items + zeroed summary.
- `JurisdictionRequirementsPages` renders engine output: severity glyphs (`[X]` pass green, `[ ]` MISSING fail red, `[+]` warn amber, `—` na dimmed), per-item sheet-ID locator, top-of-page summary banner ("X of Y required satisfied", green on 0 fails, red on ≥1), category grouping (plan / application / narrative / upload / inspection), engine-warnings footnote block.
- **Backward compat**: when no manifest is supplied, the page falls back to the pre-M1 decorative `jurisdiction.required_documents` rendering.
- `manifest.sheetIdPrefix` plumbing: `SheetDiscipline` widened to `'EL' | 'ES'` for Miami-Dade's multi-letter electrical convention (H20).
- 22 new engine tests covering empty-requirements path, full severity matrix, locator wiring, predicate-throw fault paths (required/detect/locator), context-routing forks, defensive degradation.

**PR #56 `a4bf21a` — 4 AHJ manifests populated:**

- **Pompano Beach** (22 requirements): HOA letter + Fire Review (H22 SFR-excluded) + 3-form Broward intake + Zoning Compliance.
- **Miami-Dade County RER unincorporated** (22 requirements): `subjurisdiction` axis (34 munis + unincorporated; RER handles only unincorporated) + NEC-edition-per-`buildingType` (H34: NEC 2014 residential / NEC 2020 multi-family + commercial — splits the code-basis block by building type) + `sheetIdPrefix: 'EL-'` (H20 plumbing now used).
- **Town of Davie** (14 requirements): commercial-only Knox-box (H27) + bollard (H28) + multi-dispenser shutdown shunt (H29) — all gated on `buildingType === 'commercial'`.
- **Hillsborough County + City of Tampa** joint (21 requirements): residential trade-permit lane (H31) — SFR + `contractor_exemption` bypasses full plan review.
- Registered in `data/ahj/registry.ts`. `getManifestById('pompano' | 'miami-dade' | 'davie' | 'hillsborough-tampa')` now resolves; `findManifestForJurisdiction(...)` substring-matches them against project `jurisdiction_name`.
- 4 new manifest files + 4 new test files (`pompanoManifest.test.ts`, `miamiDadeManifest.test.ts`, `davieManifest.test.ts`, `hillsboroughTampaManifest.test.ts`). ~101 new manifest tests, +3135 LOC.

**Open research gaps** (none block manifest correctness): Hillsborough/Tampa Knox-box stance unresolved pending FM phone calls; H36 HillsGovHub intake-category ambiguity; Miami-Dade NEC-edition confirmation optional.

---

## 2026-05-13: F8 closed — RLS enabled on `public.jurisdictions` (PR #53)

Follow-up to PR #51. Supabase advisor flagged `public.jurisdictions` as having RLS disabled while PR #49 was in review. Currently 0 rows so no exposure, but Sprint 2C M1 was about to populate it. PR #53 (`c86581c`) adds `20260513022548_enable_rls_on_jurisdictions.sql` (75 lines) — RLS enabled, SELECT policy for authenticated users, no INSERT/UPDATE/DELETE policies (jurisdictions are seed data, not user-mutable). F8 closed.

---

## 2026-05-13: Service feeder sizing — auto-bump to parallel sets per NEC 310.10(G) (PR #52)

Closes a silent failure mode in feeder sizing: multifamily MDP service feeders silently produced `'N/A'` conductor sizes and 0% VD when design current exceeded the largest single conductor in NEC Table 310.16 (Cu @ 75°C tops out at 1000 kcmil = 545A). 240 kVA on a 120/240V 1Φ service ≈ 1000A, so `calculateFeederSizing`'s downstream `sizeConductor` lookup returned null and bailed to the `invalidConductorSizingResult` sentinel; the UI then rendered the literal "N/A" strings plus a fallback `3"` conduit, with "Unknown → MDP" in the header (the service-entrance branch has NULL source IDs by schema constraint and `FeederCard` had no `is_service_entrance` check).

PR #52 (`40d941e`) wires NEC 310.10(G) end-to-end via the `sets_in_parallel` field that was already on the `Feeder` schema (and `sizeParallelConductors` that already existed in `conductorSizing.ts` — the calc path just never consumed either):

- **Auto-bump 1 → 2…10**: when a single conductor cannot carry the load, the engine bumps `sets_in_parallel` and recomputes. Bundling penalty applies to total CCC count (`num_current_carrying × parallelSets`); VD computed on per-conductor current; effective set count returned in result.
- **Cap added: no single conductor > 500 kcmil**. Anything that would otherwise pick 600 / 750 / 1000 kcmil triggers a parallel-sets bump regardless of user-supplied `sets_in_parallel` value. Per project policy: the 600+ kcmil sizes suffer diminishing-returns past skin-effect onset and aren't how contractors actually build feeders. Caller setting `sets_in_parallel = 1` for a 1200A load gets auto-bumped to 4 sets of 350 kcmil with an informational warning.
- **UI fixes**: `FeederCard` returns 'Utility' for service-entrance rows instead of 'Unknown'; chip grid hidden when `phase_conductor_size === 'N/A'` with an inline remediation message; new "Sets in Parallel" form input.
- 525/525 tests pass; new regression test for 240 kVA / 240V / 1Φ load auto-bumping to 2 sets.

---

## 2026-05-13: Permit packet — Sprint 2B PR-4 Orlando manifest + AHJ-aware visibility (PR #51)

Closes Sprint 2B. Adds the first-ever AHJ manifest (`data/ahj/orlando.ts`) capturing the City of Orlando's "EV Charging Station Permit Checklist" as pure data, plus a two-layer visibility model (manifest defaults + user overrides) that drives which packet sections and upload slots are surfaced for a given project. Reserves 6 new `artifact_type` values for Sprint 2C AHJs (Pompano / Miami-Dade / Davie / Hillsborough) so the M1 engine can wire them up without another migration. Squash hash `18985e5`, 8 commits, ~2,066 LOC.

**User-facing changes:**

- **Per-AHJ packet defaults.** When a project's `jurisdiction_id` points to an AHJ with a registered manifest (Orlando today; Pompano / Miami-Dade / Davie / Hillsborough in Sprint 2C M1), the Permit Packet Generator now defaults section visibility + upload-slot visibility to what that AHJ actually wants on intake — rather than the static Sprint 2A "all-on" baseline. Contractors can still toggle any section/slot on or off per project (the override layer); the manifest just sets smarter starting defaults.
- **Orlando manifest live.** Projects keyed to Orlando now default to the line-by-line validated Orlando checklist: NEC 220.87 narrative on existing-service path / Available Fault Current calc + grounding detail on new-service path, EVSE UL-2202/UL-2594 cut-sheets surfaced, fire-stopping upload slot ON, NOC upload slot ON for non-SFR projects (FL Statute 713 / jobs >$5k threshold), HVHZ wind-anchoring slot ON statewide for outdoor EVSE. HOA letter slot defaults OFF (Pompano-only).
- **AHJ-aware general notes + applicable codes.** Cover sheet's "APPLICABLE CODES" block and the General Notes page now pull from `manifest.codeReferences` + `manifest.generalNotes` when a manifest is active — replacing the Sprint 2A static FL pilot stack with Orlando-specific phrasing (NFPA-70 2020 NEC, FBC 8th ed (2023), Orlando City Code Ch. 14 (Electrical), NFPA-70E (2024)).
- **6 new upload-slot types reserved.** The `artifact_type` enum now accepts 14 values total (was 8). The 6 added — `zoning_application` (H21 Pompano), `fire_review_application` (H22 Pompano + Davie commercial), `notarized_addendum` (H25 Davie), `property_ownership_search` (H26 Davie BCPA.NET), `flood_elevation_certificate` (H30 Hillsborough flood zones), `private_provider_documentation` (H33 Hillsborough FS 553.791) — are declared in the DB CHECK now so Sprint 2C M1 ships per-AHJ manifest visibility without a fresh migration. They're not surfaced in the Orlando UI (Orlando doesn't require them).
- **Backward-compat preserved.** Projects without a `jurisdiction_id`, or with one that doesn't resolve to a registered manifest, render exactly as they did pre-PR-#51 (Sprint 2A all-on baseline + user toggles). Zero regression for non-Orlando users.

**Why this matters:** Sprint 2A closed the systemic AHJ-rejection vectors that come from generated content. Sprint 2B PR #49 closed user-supplied artifact merge. PR #51 wires the two halves together — the manifest declares what Orlando wants by default; the merge engine + upload slots already handle the actual artifacts. This is the architectural prerequisite Sprint 2C M1 needs to extend coverage to 4 more AHJs (Pompano → Miami-Dade → Davie → Hillsborough) without touching the engine — Sprint 2C is now a pure-data exercise: declare 4 more manifests in the same shape, populate their `requirements: []` arrays, register them in `data/ahj/registry.ts`.

**Technical:**

- 8 commits, ~2,066 LOC across 13 files. New module: `data/ahj/` (5 files: `types.ts`, `orlando.ts`, `visibility.ts`, `registry.ts`).
- **Four-axis `AHJContext`** baked into the manifest interface from day one so Sprint 2C M1 doesn't retrofit it across 5 AHJs: `scope` (Sprint 2A PR-5 service_modification_type), `lane` (Sprint 2A H17 contractor_exemption / pe_required), `buildingType` (`single_family_residential` / `multi_family` / `commercial` — Sprint 2C research finding, orthogonal to `lane`), `subjurisdiction` (optional string — Miami-Dade splits 34 munis + unincorporated; Orlando passes `undefined`).
- **Two-layer visibility model.** Layer 1 (manifest defaults): `relevantSections: SectionKey[]` + `relevantArtifactTypes: ArtifactTypeKey[]` + optional `sectionPredicates` / `artifactTypePredicates` map (each predicate is a pure `(ctx: AHJContext) => boolean`). Layer 2 (user overrides): persisted to `projects.settings.section_overrides` (jsonb); contractor can toggle off any default-ON entry or toggle on any default-OFF entry. `computeDefaultVisibility(manifest, ctx)` resolves the intersection.
- **`necEdition: Record<BuildingType, string>`** (Sprint 2C H34 finding) — Miami-Dade Residential PRG cites NEC 2014 / Commercial PRG cites NEC 2020, so the code-basis block renderer reads per building type from the manifest. Orlando uniformly cites NEC 2020 across SFR / multi-family / commercial.
- **`sheetIdPrefix: 'E-' | 'EL-' | 'ES-'`** declared (Sprint 2C H20 reserved for Miami-Dade `EL-`); orchestrator still uses Sprint 2B PR-3 discipline-letter system. Sprint 2C M1 will plumb `EL-` into the band allocator when MD's manifest lands.
- **`AHJRequirement` schema declared NOW**, `requirements: []` empty on Orlando. Sprint 2C M1 populates the list and ships the engine that walks it (`required(ctx)` + `detect(packet, attachments)` predicates).
- Orchestrator additions: `PermitPacketData.manifest?: AHJManifest` + `PermitPacketData.buildingType?: BuildingType` thread through `permitPacketGenerator.tsx`. Resolution chain for `generalNotes` / `codeReferences` / `necEdition`: explicit data field → manifest fallback → Sprint 2A baseline.
- New migration applied to live Supabase: `20260514_attachment_types_pr4.sql` — drops + recreates the `project_attachments.artifact_type` CHECK constraint to add the 6 new values (CHECK constraints don't support `ADD VALUE` like enums).
- **572 tests passing** across 37 test files (+50 new since PR #49: 22 in `tests/visibility.test.ts` covering the two-layer math, 28 in `tests/orlandoManifestE2E.test.ts` covering H5/H6/H7/H8/H16/H19 + scope-fork wiring).
- Squash hash `18985e5`.

---

## 2026-05-12: Permit packet — Sprint 2B merge engine (PR #49)

Closes the merge-engine half of Sprint 2B. User-supplied PDF artifacts (site plans, equipment cut sheets, NOC, HOA letters, fire-stopping schedules, manufacturer data, HVHZ wind-anchoring) now upload through the SparkPlan UI and splice into the generated permit packet behind SparkPlan-themed title sheets, with continuous sheet-ID stamping across the merged document. Squash hash `fce6275`, 17 commits, 5,580 LOC.

**User-facing changes:**

- **Upload PDF artifacts to permit packets.** 8 artifact slots in the Permit Packet Generator: site plan, equipment cut sheet, fire-stopping schedule, NOC, HOA letter, survey, manufacturer data, and **HVHZ wind-anchoring** (FL Product Approval / Miami-Dade NOA tie-down / signed-sealed structural plans — required statewide for any outdoor pedestal or bollard EVSE, cross-validated against Miami-Dade + Pompano Beach AHJs). Each card shows the uploaded file, page count, advisory format hints, and a remove button.
- **Merge engine splices uploaded PDFs into the generated packet.** `mergePacket` runs `pdf-lib` client-side after `react-pdf` produces the SparkPlan portion. Encrypted / corrupted / zero-byte / zero-page uploads surface as warnings on the generator UI — the merged output always includes everything that succeeded. Never throws.
- **Size-aware title sheets.** Each user upload is preceded by a SparkPlan-themed cover that automatically matches the upload's first-page dimensions (Letter portrait, Letter landscape, Tabloid, ARCH C, ARCH D — landscape and portrait). The title block layout matches commercial architectural drawings: perimeter rule, right-margin vertical title-block strip (Project / Address / Prepared For / Permit-Job-No. / FL Reg/Seal / Seal Area / NOT FOR CONSTRUCTION / Revisions), centered drawing title, bottom-right Sheet block, bottom-left "Original sheet size" boilerplate.
- **3-mode cover behavior per upload.** New segmented radio on each upload card:
  - **Separate** (default) — full SparkPlan title sheet precedes the upload as its own page.
  - **Overlay** — only the title-block strip is composited onto the upload's first page (transparent background; ideal for Bluebeam markups or Google Earth screenshots where the upload doesn't already have its own border).
  - **None** — upload is appended as-is (for HOK-style pre-bordered drawings).
- **Custom sheet ID override per upload.** Inline pill editor lets contractors override the auto-assigned sheet ID (e.g., `C-201` for civil site plans). Advisory format validation `^[A-Z][A-Za-z0-9]*-[A-Za-z0-9.-]+$` with cross-project duplicate detection — never blocks generation, just warns.
- **Discipline prefix override per upload.** Dropdown for **A** / **C** / **E** / **M** / **P** / **S** / **X**, mapped to architectural, civil, electrical, mechanical, plumbing, structural, and manufacturer/external. Auto-assigned by `artifact_type` by default; overrideable per upload.
- **Continuous sheet IDs across the merged packet.** `stampSheetIds` lays the assigned ID in the bottom-right of every upload page after merge, so a contractor sees `E-101 → E-102 → C-201 → C-202 → X-203 → X-204` as a continuous read.

**Why this matters:** Sprint 2A closed the systemic AHJ-rejection vectors that come from generated content. Sprint 2B closes the rest — user-supplied artifacts that SparkPlan can't auto-generate (site plans, equipment cut sheets, fire-stopping schedules). Without this merge engine, contractors had to manually concatenate SparkPlan's PDF with their other artifacts in Adobe Acrobat or Bluebeam before submitting, breaking sheet ID continuity and stripping the SparkPlan title-block branding from the uploaded portion. PR #49 is also the architectural foundation Sprint 3's PE seal workflow needs — `pdf-lib` is the same library that handles PAdES digital signatures.

**Technical:**

- 17 commits, 5,580 LOC, iterative v1 → v5 review cycle.
- 3 pure pdf-lib functions in `services/pdfExport/` — `mergePacket.ts`, `stampSheetIds.ts`, `compositeTitleBlock.ts`. All follow CLAUDE.md calc-service contract (no DB / no hooks / no throws / return warnings).
- 2 new react-pdf components — `AttachmentTitleSheet.tsx` (size-aware full cover) + `AttachmentTitleBlock.tsx` (title-block only, used by overlay path).
- Orchestrator in `services/pdfExport/permitPacketGenerator.tsx` branches on `cover_mode` per attachment.
- 5 new migrations applied to live Supabase: `20260513_attachment_hvhz_anchoring.sql` (extends `artifact_type` CHECK to 8 values), `20260514_attachment_include_sparkplan_cover.sql` (boolean, superseded same day), `20260514_attachment_cover_mode.sql` (3-value enum + backfill + drops boolean), `20260514_attachment_custom_sheet_id.sql` (nullable column), `20260514_attachment_discipline_override.sql` (nullable column).
- 522 tests passing across 35 test files (+31 new across 5 new test files: `attachmentTitleSheet`, `attachmentTitleBlock`, `compositeTitleBlock`, `stampSheetIds`, `mergePacket`).
- Surfaced F-tier follow-up: **F8** — Enable RLS on `public.jurisdictions` before Sprint 2C M1 populates it (currently 0 rows; Supabase advisor flagged 2026-05-12).
- Squash hash `fce6275`.

---

## 2026-05-11: Permit packet — Sprint 2B foundation + upload UI (PR #45 + PR #47)

Sprint 2B PR-1 (foundation) and PR-2 (upload UI). Adds `pdf-lib` dependency, `project_attachments` table + `permit-attachments` Storage bucket, sheet ID discipline prefix infrastructure, `useProjectAttachments` hook, and the `AttachmentUploadCard` UI in the Permit Packet Generator. No user-visible merge yet (that lands in PR #49) — these PRs build the foundation.

**Technical:**

- New `services/pdfExport/packetSections.ts` `nextSheetId` allocator with discipline prefix support.
- New table `project_attachments` (migration `20260512_project_attachments.sql`) with 9 columns + private `permit-attachments` Storage bucket. RLS scoped to `auth.uid()`. Path scheme `{user_id}/{project_id}/{artifact_type}/{filename}`.
- New `hooks/useProjectAttachments.ts` following optimistic + realtime subscription pattern.
- New `components/AttachmentUploadCard.tsx` integrated into `PermitPacketGenerator.tsx` (7 slots initially; 8th HVHZ slot added in PR #49).
- Tests jumped from 460 baseline → 491 across 30 test files.

---

## 2026-05-10: Permit packet — Sprint 2A complete (PR #40 diagrams + PR #41 H17)

Closes the final 4 findings in Sprint 2A (M6 + H9 AIC overlay + M3 in PR #40; H17 + settings JSON in PR #41). Sprint 2A now ✅ COMPLETE at 19/19 findings shipped across 5 themed PRs (PR 1, #23, #31, #40, #41).

**User-facing changes (PR #40):**

- **Riser diagram now paginates on multi-meter projects.** Pre-fix, the audit fixture (15 meters / 14 panels) collapsed labels to 6pt and wrapped meter labels mid-character because the renderer was scaling 14×(150+18)=2352pt of nodes into 720pt of horizontal space. The riser now paginates every >6 siblings — each page renders labels at 7-9pt with a "Sheet N of M — Branches a-b of c" subtitle and per-page footer. Small projects still render on a single page.
- **AIC chips overlay every panel glyph** on both the in-app one-line viewer and the permit-packet riser. Required by Orlando's "EV Charging Station Permit Checklist" item #4 new-service path: *"voltage / phase / amperage / AIC labels per node."* Auto-disables when a panel has no `aic_rating` set.
- **Project-specific grounding detail** replaces the generic boilerplate on packet pages 9-10. The new card shows the GEC size from NEC Table 250.66 sized to the actual service-conductor area (audit fixture's 1000 A service → 2/0 AWG Cu), the assumed/known service conductor, the standard NEC 250.52(A) electrode list (water pipe / building steel / Ufer / ground ring / ground rod / plate), and NEC 250.92/94/104 bonding requirements. Required by Orlando new-service item #6.

**User-facing changes (PR #41):**

- **FL contractor-exemption screening.** New "Permit Scope (FL Contractor Exemption)" card in Project Setup capturing 3 inputs: service modification type (existing / service-upgrade / new-service), estimated project value (USD), and scope flags (service upgrade, CT cabinet, meter stack, switchgear, multi-tenant feeder, EVEMS used). The packet generator reads these into the FS 471.003(2)(h) screening engine and stamps the cover sheet with the appropriate language: *"Designed under FS 471.003(2)(h) contractor exemption"* (lane = exempt) or *"PE-sealed plans required per [AHJ]"* (lane = pe-required). Without this engine, contractors couldn't tell which submission lane applied and risked paying for unnecessary PE review.

**Why this matters:** PR #40 closes the last two systemic AHJ-rejection vectors that affect every Orlando submittal (broken riser layout for multi-meter projects + missing AIC labels per node + generic grounding). PR #41 unlocks the dual-path packet workflow (exempt vs PE-required) that gates Sprint 3's PE seal upsell offering. Combined with the prior 3 themed PRs (PR 1, #23, #31), Sprint 2A delivers a permit packet that intake-passes Orlando's checklist on both EV-from-existing and EV-from-new-service paths, with the exemption-screening foundation Sprint 2C and Sprint 3 will build on.

**Technical:**

- 8 commits across 2 PRs (3 commits Agent 1 → PR #40 ; 4 commits Agent 2 → PR #40 ; 3 commits Agent 3 → PR #41 ; 3 reviewer-fix commits H1 / H2+M1 / M3 across the 3 branches).
- Built via 3 worktree-isolated parallel agents + parallel code-reviewer + security-reviewer pass on the combined diff.
- 50 net new tests (363 baseline → 413 on combined branch). PR #40: +31 (4 pagination boundary + 27 GEC/grounding). PR #41: +19 (12 lane scenarios + 7 H2/M1 regression).
- New `data/nec/table-250-66.ts` (NEC 2017/2020/2023 — values unchanged across editions, FL adopts NEC 2020 via FBC 8th ed.).
- New `services/calculations/groundingElectrodeConductor.ts` pure function following `data/nec/table-250-122.ts` pattern.
- New `services/permitMode/exemptionScreening.ts` pure function with fail-safe defaults (NaN / negative inputs → pe-required + WARNING; calc-service contract extended for compliance logic).
- Settings JSON additions to `projects.settings` (no migration — JSON column). Typed in `types.ts` via extended `ProjectSettings` (matches existing PR 1 / #23 pattern; `lib/database.types.ts` left untouched per CLAUDE.md "Stable Modules" rule).
- Latent bug fix piggybacked: `serviceAmperage` fallback in `permitPacketGenerator.tsx` was silently treating 480 V as 480 A; fixed to `main_breaker_amps ?? bus_rating ?? 200`.
- CLAUDE.md "OneLineDiagram.tsx" section corrected to distinguish in-app viewer (`components/OneLineDiagram.tsx`) from permit-packet PDF render path (`services/pdfExport/PermitPacketDocuments.tsx::RiserDiagram` ~L1150). Stale line numbers (2340 / 3290) removed.

---

## 2026-05-10: Permit packet — Sprint 2A engineering content additions (PR #31)

Closes 5 systemic AHJ-rejection vectors documented in `docs/AHJ_COMPLIANCE_AUDIT_2026-05-04.md`. All 5 findings ride into the existing permit-packet generator as new sheets in the band-100 (calculations) and band-600 (specialty) ranges, with section toggles + auto-disable predicates so they don't render with placeholder content for projects that don't need them.

**User-facing changes:**

- **NEC 220.87 Existing-Service Narrative sheet (band 100, opt-in).** Required by Orlando's existing-service path: a structured 3-condition checklist that the AHJ reviewer can scan in seconds — (1) max demand data over 1 year, (2) demand × 125% + new load ≤ ampacity, (3) OCPD per NEC 240.4 + service overload per NEC 230.90. The Permit Packet Generator UI gains a section that captures the existing-load determination method (utility bill / load study / calculated / manual), source citation, observation window dates, max demand kVA, and proposed new load kVA. Measured methods (utility bill / load study) skip the 125% multiplier per NEC 220.87; calculated/manual methods apply it. Auto-disabled until source citation + max demand are filled, so empty/placeholder pages don't ship.
- **Available Fault Current Calculation sheet (band 100).** Required by Orlando's new-service path. Renders when the project has a service-level entry in `short_circuit_calculations` (`calculation_type === 'service'`). Shows source assumptions (utility transformer + service conductor specs), the IEEE 141 derivation table, the calculated available fault current at the service main, and a NEC 110.9 / 110.10 verdict callout — equipment AIC must meet or exceed the available fault current. Distinct from the existing per-panel ShortCircuit pages — this is the service-main summary AHJs cite. The on-diagram AIC overlay portion of H9 is deferred to PR 4 (paired with M6 riser layout).
- **UL-2202 / UL-2594 EVSE listings card on Equipment Specs (existing band-200 sheet).** Required by Orlando item #7. Renders an "EV CHARGING SUPPLY EQUIPMENT — APPLICABLE LISTING STANDARDS" card listing both standards by number for each detected EV-bank panel. Detection: panel has an EVEMS marker circuit (NEC 625.42 managed) OR panel name matches `/ev|evse|charger|charging|level\s*2|l2/i`. Card omitted when no EV panels present.
- **EVEMS Operational Narrative sheet (band 600).** Required by every FL AHJ that reviews NEC 625.42 designs. One detail block per EVEMS-managed panel covering the six narrative elements every reviewer asks for: device + UL 916, max aggregate setpoint with derivation, monitoring points, failure mode (default lowest setpoint on signal loss), tamper protection per NEC 750, NEC 625.42 compliance statement re: branch (625.40) vs feeder (625.42) sizing. Setpoint sourced from the explicit "EVEMS Aggregate Setpoint" marker circuit; legacy projects fall back to a `panel.main_breaker_amps × voltage` proxy with a "estimated" source flag in the summary.
- **EVSE Labeling Reference sheet (band 600).** Required by every FL AHJ. Per-panel disconnect label text + 6-item required-content checklist (manufacturer, source breaker, V/A ratings, lockable disconnect, arc-flash warning, available fault current marking) + breaker locking note + commercial-only emergency-shutoff section (Davie + Knox-box scopes — rendered only when projectType is Commercial or Industrial) + contractor attestation callout.

**Why this matters:** Without these five sheets, Orlando rejects multifamily EV permit submittals on intake before the technical review starts. The audit found this path was costing contractors 2–3 day permit-cycle delays per project. PR #31 closes the systemic vectors that affect every FL AHJ; per-AHJ specifics (Miami-Dade, Pompano, Davie, Hillsborough) come in Sprint 2C with the manifest engine.

**Technical:**

- 4 new exported PDF components in `services/pdfExport/PermitPacketDocuments.tsx` (~700 LOC): `NEC22087NarrativePage`, `AvailableFaultCurrentPage`, `EVEMSNarrativePage`, `EVSELabelingPage`. Plus a new `EVChargingListingsCard` private component in `EquipmentSpecsDocuments.tsx`.
- 4 new section toggles in `PacketSections` (now 20 toggles total), each with an auto-disable predicate so the section greys out when underlying data is absent.
- 21 new vitest PDF render tests across 4 new test files. Build clean. No DB migrations.
- Detection regex `/\b(ev|evse|charger|charging|level\s*2|l2)\b/i` is now used in 3 call sites (audit memory tracks this as a DRY follow-up — extract to `isLikelyEVPanel` helper next time `upstreamLoadAggregation.ts` is touched).
- Squash hash `dacaab2`. Replaces the manual narrative work contractors were stitching together in Word for FL pilot AHJs.

---

## 2026-05-09: T&M Billing Beta v1 — Phase 1 implementation (PRs #34 + #35, stacked)

Replaces the `TmBillingStub` page (PR #29 demand-discovery) with the real T&M billing module. Shipped as two stacked PRs splitting Phase 1's ~7,700 LOC scope into a reviewable foundation + invoicing layer.

**User-facing changes (Phase 1a — PR #34):**

- **`/billing` route now functional.** Tabbed `BillingPage` (Overview / Time Entries / Materials / Settings) replaces the demand-discovery stub.
- **Time entry log.** Per-worker daily hours with billable rate snapshotted at entry time. Cost rate optional (small shops not always tracking payroll). Cost code is free-text in Phase 1; lookup table is Phase 2.
- **Material entry log.** Per-line installed materials with supplier cost, markup %, and computed billing price. Receipt URL + supplier/invoice metadata for audit trail. Taxable flag per line.
- **Project billing settings.** Singleton-per-project: default billable + cost rates, default material markup %, tax %, payment terms (days), invoice prefix, customer info snapshot. Drives invoice generation in Phase 1b.

**User-facing changes (Phase 1b — PR #35):**

- **Invoice generation.** New `Invoices` tab. Pick unbilled time + material entries within a date period, preview totals (labor + materials + tax), generate as `draft` or auto-send. Invoice number auto-increments per project's `next_invoice_number` setting.
- **Payments.** Record manual payments (check / ACH / wire / cash / other) against an invoice. Server-side trigger (`sync_invoice_paid_totals`) recomputes `paid_amount` + `balance_due` and auto-flips status `sent → partial_paid → paid` as payments come in.
- **Invoice PDF** via `@react-pdf/renderer`. Customer block, period, time/material line items grouped by category, payment history, totals card with balance due. Reuses `BrandBar` + `BrandFooter` from the permit-packet theme for visual consistency.

**Why this matters**: External market research ranked T&M billing as the **#3 unmet pain point** for $1M-$10M small electrical shops. Existing tools (Knowify, Procore) are wrong-shaped or enterprise-priced; QuickBooks Time + a generic invoicing tool means double-entry. SparkPlan's electrical-specific data model + integrated invoicing closes that gap at $99-$199/mo.

**Technical:**

- Two migrations applied via Supabase MCP (project `ioarszhzltpisxsxrsgl`):
  - `20260509193801_tm_billing_phase1a` — `project_billing_settings`, `time_entries`, `material_entries` with RLS, partial unbilled indexes, `update_billing_updated_at()` trigger.
  - `20260509193850_tm_billing_phase1b` — `invoices`, `payments`; FK retrofit on v1a `invoice_id` columns; `sync_invoice_paid_totals` trigger; `generate_invoice_atomic(...)` SECURITY DEFINER RPC for transactional invoice creation.
- Money precision: NUMERIC(12,2) in DB; plain `number` in TS; explicit half-up `roundCurrency` at output boundaries (epsilon-bumped to defeat the `Math.round(1.005*100)` IEEE-754 trap). Tested: 100 × \$13.33 === \$1333.00.
- `paid_amount <= total + 0.01` CHECK constraint: $0.01 floating-point grace covers any path that bypasses the app's rounding helper.
- New pure services in `services/billing/`: `billingMath.ts`, `invoiceStatusTransitions.ts`, `invoiceGenerator.ts`. All follow CLAUDE.md calc rules.
- New hooks: `useProjectBillingSettings`, `useTimeEntries`, `useMaterialEntries`, `useInvoices`, `useInvoicePayments` (optimistic + Supabase realtime).
- New UI in `components/Billing/`: `BillingPage`, `BillingOverviewTab`, `TimeEntriesTab`, `TimeEntryEditor`, `MaterialEntriesTab`, `MaterialEntryEditor`, `BillingSettingsTab`, `InvoicesTab`, `InvoiceDetailDrawer`, `GenerateInvoiceModal`, `RecordPaymentModal`, `InvoiceStatusPill`, `AmountDisplay`.
- `App.tsx` swaps `TmBillingStub` lazy import for `BillingPage`. Stub deleted.
- `services/pdfExport/InvoicePdfDocument.tsx` — invoice PDF document.
- `lib/database.types.ts` regenerated from live Supabase schema after migrations applied.

**Tests**: 27 new pure-function tests for `billingMath`; 13 for `invoiceStatusTransitions`; 16 for `invoiceGenerator`; 9 for `paymentReconciliation`. Suite at 250 passing post-merge (was 95 baseline).

**Process notes (worth remembering)**:

- Three Phase-1 features (Permits, Estimating, T&M) built in parallel via three git worktrees + three concurrent Sonnet agents. Wall-clock ~25 min vs ~75 min serial.
- Conflicts arose only at merge time: shared "registry" files (`App.tsx` route list, `lib/dataRefreshEvents.ts` event-type union, `lib/validation-schemas.ts` schema sections, `services/ai/projectContextBuilder.ts` param list, doc files). All conflicts were *additive* — "include both sides." Mechanical to resolve, ~15 min total across 3 cascade rounds.
- Lesson: parallelize features that share registries; serialize features that share business logic. Phase 2 work that's purely internal to each feature can also parallelize.

---

## 2026-05-09: Estimating Beta v1 — Phase 1 implementation (branch `feat/estimating-beta-v1`)

Replaces the `EstimatingStub` page (PR #29 demand-discovery) with a real estimating module. Phase 1 of the Estimating feature per `docs/plans/estimating-implementation.md`.

**User-facing changes:**

- **`/estimating` route now functional.** Tabbed page (Overview / Takeoff / Materials / Labor / Bid Output) replaces the demand-discovery stub.
- **Estimate list view + create flow.** Each project supports multiple estimates (initial bid, revisions). Status pills (`draft` / `submitted` / `accepted` / `rejected` / `expired` / `cancelled`).
- **Auto-takeoff from project — the differentiator.** When the user creates an estimate with the "Auto-populate" checkbox, SparkPlan walks panels (MDP first, then sub-panels), transformers, feeders (phase + neutral + EGC + conduit + labor), and branch circuits (grouped per panel + bundled labor) and emits seed line items with starter pricing. The contractor edits anything in the takeoff.
- **Bid PDF generation** via `@react-pdf/renderer`. Cover (customer block, totals card, scope), detailed line items grouped by category with subtotals, terms (exclusions, payment terms, validity), dual signature lines. Reuses BrandBar / Footer from the permit-packet theme.
- **Clone-as-revision** — creates a new estimate with `revision = parent + 1` and copies line items. Prior revisions stay as-is for audit trail.
- **Status transitions** enforced via state machine. Submitting auto-sets `submitted_at` + 30-day `expires_at`; accept/reject sets `decided_at`.

**Why this matters**: External market research ranked estimating + job costing as the **#1 CRITICAL** unmet pain point for $1M-$10M small electrical shops. IntelliBid is $3,000+ perpetual + desktop-only; Accubid is enterprise-priced. Nothing modern and affordable starts from an existing electrical model. SparkPlan's auto-takeoff is unique to its data model.

**Technical:**

- New migration `supabase/migrations/20260511_estimates_and_line_items.sql` (additive; not yet applied — user runs it). Tables: `estimates` (header, denormalized totals, lineage via `parent_estimate_id`), `estimate_line_items` (detail with soft FK `source_id`). Full RLS, indexes, realtime publication.
- New pure-function services in `services/estimating/`: `estimateMath.ts`, `estimateStatusTransitions.ts`, `defaultPricing.ts`, `autoTakeoffFromProject.ts`, `estimatePdfGenerator.tsx`. All follow CLAUDE.md calculation rules — no DB / hooks / side effects, never throw, return result with warnings.
- New hooks `useEstimates` + `useEstimateLineItems`. `useEstimateLineItems.bulkInsert` is a single round-trip insert used by auto-takeoff.
- New UI in `components/Estimating/`: `EstimatingPage`, `EstimatesListView`, `EstimateDetailView` (with `?tab=` URL persistence), `EstimateOverviewTab`, `LineItemsTab`, `EstimateLineItemRow`, `BidOutputTab`, `EstimateStatusPill`.
- `App.tsx` — replaces `EstimatingStub` lazy import with `EstimatingPage`. FeatureGate + Suspense unchanged.
- `services/ai/projectContextBuilder.ts` — `buildProjectContext` accepts an optional `estimates` array; `formatContextForAI` surfaces count + most-recent. Phase 3 will expand this.
- `lib/database.types.ts` — extended manually with new Row/Insert/Update shapes.
- `lib/dataRefreshEvents.ts`, `lib/toast.ts`, `lib/validation-schemas.ts` — extended with estimating event keys, toast messages, and Zod schemas (advisory).
- `components/EstimatingStub.tsx` — deleted.

**Tests**: 34 new in `tests/estimating/`. Suite at 129 passing (was 95). Build clean (5s).

---

## 2026-05-09: Permits Beta v1 — Phase 1 implementation (in PR, branch `feat/permits-beta-v1`)

Replaces the PR #29 `PermitsStub` with the real Permits feature. The new tabbed page lives at `/project/:id/permits` and provides the full submission → inspection lifecycle entrypoint for contractors.

**User-Facing Changes:**

- **Tabbed Permits page** with four tabs, persisted in URL via `?tab=`:
  1. **Overview** — at-a-glance card per permit (status pill, expiration chip, AHJ, inspection count, next scheduled inspection) plus a recent-activity timeline.
  2. **Permits** — full table with click-to-edit detail drawer + inline "New permit" modal. Drafts savable with `TBD` AHJ (advisory hint, not a hard gate).
  3. **Inspections** — flat table across all permits in the project. Click row to open the inspection detail drawer. New-inspection modal requires picking a parent permit.
  4. **Issues** — wraps the existing `IssuesLog` component unchanged. Phase 2 will wire issue rows to the new `issues.permit_inspection_id` FK.
- **`/issues` legacy route** now redirects to `/permits?tab=issues` so old bookmarks land on the same UI inside the new page (no 404s, no double-maintenance of two routes pointing at the same component).
- **Status state machine** (forward-only, terminal at `closed` / `cancelled`). The detail drawer's status dropdown shows only valid next states. Backwards transitions (e.g. `approved → in_review`) are intentionally blocked from the dropdown to keep the audit trail honest. Phase 2 may add an explicit Reopen action.
- **Expiration warnings** — amber chip ("Expires in 18 days") at ≤30 days remaining, red chip ("Expired 3 days ago") past expiration. Visible on Overview cards + Permits list.
- **Status pills** — color-coded by lifecycle stage: DRAFT gray, SUBMITTED amber, IN REVIEW blue, RETURNED orange, APPROVED green, EXPIRED red, CLOSED slate, CANCELLED zinc.

**Schema (migration `20260510_permits_and_inspections.sql`):**

- New `permits` table — full permit record including AHJ contact (per-permit, not per-AHJ — plan reviewers and inspectors at the same AHJ are different people), submitted/approved/expires/closed timestamps, fees, plan review ID, conditions JSONB, packet URL linkage, status with `CHECK` constraint enforcing the 8 valid lifecycle states.
- New `permit_inspections` table — 1:N per permit. Type enum covers rough-in / underground / service / final / temporary / reinspection / other. Status enum: scheduled / passed / failed / conditional_pass / cancelled / no_show. `parent_inspection_id` self-FK links a reinspection back to the original failed inspection.
- `issues.permit_inspection_id` FK (nullable, `ON DELETE SET NULL`) — column shipped now so a failed inspection's corrections can be tracked as `issues` rows; UI wiring deferred to Phase 2.
- Both tables enable RLS with `auth.uid() = user_id` policies (same pattern as panels/circuits/issues).

**Validation:** Per the project's "validation is advisory, not blocking" preference, Zod schemas in `lib/validation-schemas.ts` describe AHJ-acceptable shape but callers run `safeParse` and surface friendly warnings. Drafts with TBD fields remain saveable.

**Technical:**

- New hooks `usePermits` + `usePermitInspections` follow the optimistic-update + Supabase realtime pattern from `usePanels`. Inspections hook accepts an optional `permitId` filter so the same hook backs both the project-wide Inspections tab and the per-permit detail drawer roll-up.
- Pure services in `services/permits/` for the status-transition state machine and the expiration helper. 35 unit tests added (statusTransitions + expirationWarning) — 130 tests passing total now (up from 95).
- AI context (`services/ai/projectContextBuilder.ts`) gains optional `permits` + `inspections` params; when supplied, the summary surfaces `Permits: N (M active)` and `Inspections: N (M scheduled)` so the chatbot can answer "do I have any open permits" without a tool call. Full per-permit detail + chatbot tools (`update_permit_status`, `schedule_inspection`) are Phase 3.

**Out of scope (deferred):**

- AHJ portal scraping / status auto-sync (Phase 4 — per-AHJ work).
- Email notifications on status change (Phase 3).
- Chatbot tools for permit/inspection updates (Phase 3).
- Two-way packet ↔ permit linkage (Phase 3).
- Status-change audit log table (Phase 2 if AHJs require it).

**Migration application required:** the user must run `supabase/migrations/20260510_permits_and_inspections.sql` in the Supabase SQL Editor before this PR can ship. `lib/database.types.ts` was patched manually to match.

---

## 2026-05-09: Permits Beta v1 — Phase 1 implementation plan (PR #30, planning doc only)

Self-contained planning artifact for the next implementation cycle. **No code, no schema, no behavior change** — just a 623-line markdown plan in `docs/plans/permits-implementation.md` written for handoff to a fresh Claude context after `/clear`.

The plan covers Phase 1 of the Permits feature (the highest-leverage of the three contractor-pivot betas from PR #29's demand-discovery): tabbed page (Overview / Permits / Inspections / Issues), `permits` + `permit_inspections` tables with RLS, status-transition state machine, expiration warnings, redirect of `/issues` → `/permits?tab=issues`, integration of existing `IssuesLog` UI as the Issues tab.

Phases 2-4 (AHJ contact integration, scheduling, AI tools, portal scraping) are referenced for context but explicitly deferred. See ROADMAP Phase 3.6.

---

## 2026-05-09: Sidebar contractor pivot + 3 beta stubs (PR #29, MERGED)

Reorganizes the project-management sidebar to fit the contractor persona (the actual buyer per CLAUDE.md) instead of the engineer persona that had crept into the labels. Validated against external market research the user pulled showing the top 3 unmet pain points for $1M-$10M small electrical shops: estimating + job costing (CRITICAL), permit + inspection lifecycle (HIGH), T&M billing (HIGH).

**User-Facing Changes:**

- **Three new sidebar entries, all (beta)**: `Estimating`, `Permits`, `T&M Billing`. Each renders a stub page with feature description, "Coming this quarter" status, and a "Tell us what you'd want from this" feedback CTA. One-line notes get inserted into a new `feature_interest` table — clicks-per-feature serve as a demand signal to prioritize which beta to build first.
- **Permits absorbs the inspection/issues lifecycle conceptually** (permit submission → AHJ review → approval → inspection → corrections → reinspect → closed). The stub's forward-link points to the existing `Inspection & Issues` page until Phase 1 (next session) merges that UI in as a `?tab=issues` tab.
- **Removed from sidebar (routes preserved server-side for direct-link compatibility)**: `Inspection & Issues`, `RFI Tracking`, `Site Visits`. Engineer-flavored, not contractor-flavored — contractors don't author inspection findings (inspectors do; contractors close them), don't log "site visits" as discrete events (they're on site every day), and route RFIs through Procore/email rather than a standalone tracker. The chatbot's `draft_rfi` tool covers the AI-drafted-RFI value prop without a dedicated page. No 404s on bookmarks: the routes still resolve.
- **`(beta)` chip rendering** added to `SidebarItem` — small amber pill rendered to the right of the label. Generic; any future sidebar entry passing `beta: true` gets the chip for free.

**Why this matters**: SparkPlan started as a calc/design tool (engineer territory). As "project management" features were added, engineer-vocabulary leaked into the contractor-facing sidebar — sidebar making a positioning claim the rest of the product wasn't honoring. The pivot validates demand cheaply (3 stub pages, ~150 LOC + 1 migration) before committing sprint time to any of the three pain-point builds. Whichever beta gets the most clicks gets prioritized.

**Technical:**

- New `components/BetaFeatureStub.tsx` — shared stub component. Takes icon, title, `featureKey`, description, optional `comingWhen`, optional `forwardLink` to an existing page being absorbed. Renders the feedback textarea (max 2000 chars, count display, disabled-while-empty submit), submits to `feature_interest` table, shows confirmation state. RLS scopes inserts to `auth.uid() = user_id`.
- New thin wrappers: `EstimatingStub.tsx`, `PermitsStub.tsx`, `TmBillingStub.tsx`. Each is ~10 lines, just supplying icon/title/description/featureKey to `BetaFeatureStub`. Lazy-loaded via `React.lazy()` per the codebase convention.
- `components/Layout.tsx` — `SidebarItemProps` extended with `beta?: boolean`. New beta chip rendering between label and chevron. `PROJECT MANAGEMENT` items array rewritten: drop 3, add 3 new with `beta: true`. Render call threads `beta={(item as any).beta}` through.
- `App.tsx` — three new project-scoped routes (`/estimating`, `/permits`, `/billing`) wrapped in `FeatureErrorBoundary` + `Suspense`. No `FeatureGate` because betas are open to all tiers during the demand-discovery phase.
- New migration `supabase/migrations/20260509_feature_interest.sql` — `feature_interest` table with `id` UUID PK, `user_id` FK to `auth.users`, `feature_name` TEXT (CHECK constrained to known beta keys), `note` TEXT (max 2000), optional `project_id`, `created_at`. Two indexes (per-user, per-feature). RLS: SELECT/INSERT scoped to row owner. No app-level admin policy — roadmap queries run via Supabase Studio under service-role.

---

## 2026-05-09: Chatbot VD+ awareness + confirmation gate fix (PRs #26 + #28, MERGED)

Two follow-ups spawned by verifying the merged PR #25 (riser SE label + cumulative VD).

**PR #26 — Chatbot VD+ awareness:**

- **AI now sees cumulative voltage drop (VD+)** for every feeder in the passive context summary, with `[SERVICE ENTRANCE]` tag, asterisk-flagged transformer-crossing chains, and parallel-set count when > 1.
- **New `calculate_cumulative_voltage_drop` tool** (panel-keyed) — answers "what's the total VD at panel L1?" with the full chain breakdown (per-segment list, voltage segment source, NEC compliance vs the 5% combined limit).
- **Augmented `calculate_feeder_voltage_drop` tool** — result now includes `cumulativeVoltageDropPercent`, `crossesTransformer`, `setsInParallel`, `isServiceEntrance`, `cumulativeNote`.
- **Three system-instruction builders updated** (basic, memory-aware, agentic) — VD+ resets at transformer secondaries, NEC 215.2(A)(1) IN No. 2 (≤3% feeder), NEC 210.19(A)(1) IN No. 4 (≤5% combined feeder + branch), `[SERVICE ENTRANCE]` feeder convention.

**PR #28 — Confirmation card UI restoration (broken since #13):**

- **Fixes regression introduced in PR #13 (2026-04-24).** That security/correctness audit added a server-side `requiresConfirmation` gate in `executeTool` but never shipped the UI half. Five write tools (`add_circuit`, `add_panel`, `fill_panel_with_test_loads`, `empty_panel`, `fill_with_spares`) have been completely unreachable for ~2 weeks — the chatbot was stuck in an infinite "I cannot directly modify..." loop even after the user typed "yes."
- **`executeTool` gains `bypassConfirmation` option.** Gate fires only when bypass is false (default). UI calls back with `bypassConfirmation: true` after user clicks Apply.
- **`askNecAssistantWithTools` short-circuits on confirmation results** — returns structured `pendingAction: { toolName, params }` to the UI without round-tripping Gemini. (The round-trip was the bug amplifier: Gemini paraphrased the gate's "not executed" message into a flat refusal, hiding that an Apply button was intended.)
- **New `applyConfirmedAction` export** runs the tool with bypass=true and synthesizes a brief result message locally, skipping Gemini entirely on the second leg for fast click→feedback.
- **`App.tsx` Apply / Cancel buttons** render inline beneath any AI message with a `pendingAction`. Apply calls `applyConfirmedAction`, appends a "Done — ..." follow-up, disables the buttons. Cancel marks resolved with an "Action cancelled." italic note. Existing `notifyDataRefresh` calls inside each write tool's `execute()` already refresh the UI post-apply.
- **Generic, not per-tool**: any future write tool with `requiresConfirmation: true` automatically gets the Apply card for free.

---

## 2026-05-09: Project Management — AI Inspector accuracy + panel slot visibility (PR #27, MERGED)

Fixes three issues in the project-management surface (panel schedule + AI Inspector) flagged by the platform owner during PE review.

**User-Facing Changes:**

- **Panel slot count is now visible in the PanelSchedule header.** The metadata strip (Main Breaker / Voltage / Bus Rating / Phase·Wire) now includes a 5th "Slots" stat showing `<used> / <capacity>` (e.g., `28 / 30`). The "used" number counts **poles**, not circuit rows — so a 2-pole breaker counts as 2, matching what the inspector audits. Tone is gray when fine, amber >90%, red >100%. The slot cap was already settable per panel at creation (12/20/24/30/42/54/66/84 spaces, persisted in `panels.num_spaces`); previously the only way the user learned the cap was by hitting an overflow alert.

- **AI Inspector caps poles using each panel's listed slot count, not a hard-coded 42.** `checkPanelMaxPoles` was hard-coded to 42 (the long-deleted NEC 408.36 rule). It now reads `panel.num_spaces` per panel (same `panel.is_main ? 30 : 42` fallback used elsewhere) and cites NEC 110.3(B) — *use equipment per its listing*. Critical when over capacity, warning at >90%.

- **AI Inspector no longer flags individual branch-circuit conductor sizing.** SparkPlan does not size individual branch-circuit conductors (only feeders), so the previous NEC 240.4(D) audit on `circuit.conductor_size` was reading defaulted "12 AWG" placeholder data and producing noise — every 30A circuit was being flagged as "12 AWG on 30A — violation." Removed `checkConductorProtection` and the `CONDUCTOR_PROTECTION_LIMITS` table from the inspector. NEC 240.4(D) is still enforced (correctly) inside the *feeder* sizing tools at `services/calculations/conductorSizing.ts` and `breakerSizing.ts` where real user data drives the check.

- **AI Inspector audits breaker-vs-load on every circuit (not just receptacles) at the correct voltage.** Replaced `checkReceptacleLoading` (which fired only on `load_type === 'R'` and assumed 120V) with `checkCircuitLoading`. Runs on every circuit; capacity is derived from line-to-neutral for 1-pole, line-to-line for 2-pole, and 3-phase (× √3) for 3-pole. Critical at >100%, warning at >80% (NEC 210.20(A) continuous-load rule). Concrete impact: a 6 kVA water heater on a 30A 2-pole breaker is now correctly rated at 30A × 240V = 7.2 kVA capacity (83% utilized — passes), not 30A × 120V = 3.6 kVA (which would have been a false critical at 167%).

- **Bulk Circuit Creator refuses circuit numbers beyond the panel's listed slot count.** `OneLineDiagram.tsx:handleBulkCreateCircuits` previously only validated multi-pole conflicts; a Circuit 50 entry into a 30-space panel was silently created as an orphan row. The cap now uses the same multi-pole formula (`lastSlot = circuit_number + (pole - 1) * 2`) as the manual-add and import paths.

**Technical:**

- `services/inspection/inspectorMode.ts`: `checkPanelMaxPoles` now reads `panel.num_spaces`. `checkConductorProtection` + `CONDUCTOR_PROTECTION_LIMITS` deleted. `checkReceptacleLoading` replaced by `checkCircuitLoading(circuit, panel)` which receives the full panel for voltage derivation. NEC articles referenced updated: 408.36 → 110.3(B); 210.21(B) → 210.20(A); 240.4(D) removed from this surface (still cited correctly in feeder calc).
- `components/PanelSchedule.tsx`: header grid widened from `md:grid-cols-4` to `md:grid-cols-5`. New "Slots" cell counts poles via `panelCircuits.reduce((sum, c) => sum + (c.pole || 1), 0)`.
- `components/OneLineDiagram.tsx:handleBulkCreateCircuits`: pre-create cap rejecting any entry where `circuit_number + (pole - 1) * 2 > targetPanel.num_spaces`.

**Tests:** 208/208 passing (no test changes — rule signature change only). `npm run build` exits 0 in 4.8s.

**No DB migration required.** All changes use the existing `panels.num_spaces` column.

---

## 2026-05-09: AHJ Compliance Audit Sprint 2A — Document Structure (PR #23, open)

Closes audit findings **H1, H2, H3** (TOC + revision log + sheet IDs) plus a sheet-ID styling and panel-schedule overflow fix found during user visual review. Open against `main`, mergeable CLEAN.

**User-Facing Changes:**

- **Section toggle panel before generating a packet.** New "Configure Sections" card on the Permit Packet Generator screen lets contractors choose which sections to include before hitting Generate. 16 toggleable sections grouped by category (Document Meta, Engineering, Diagrams & Equipment, Multi-Family, Compliance & AHJ, Panels). Cover sheet is always-on and shown as a non-toggleable indicator. Off-warning amber banners appear when the contractor toggles off sections most AHJs require (Compliance Summary, Panel Schedules — "Most AHJs reject without this"). Auto-disable predicates grey out toggles when the underlying data isn't present (e.g., "Voltage Drop" disabled with tooltip when no feeders are defined). Preferences persist per-project to `projects.settings.section_preferences` and survive page reloads.

- **Sheet IDs on every electrical sheet.** Every sheet of the packet now displays a stable plan-set sheet ID (e.g., `E-001` cover, `E-002` TOC, `E-101` load calc, `E-301` MDP panel schedule) in two places: a high-visibility yellow pill in the brand bar at the top, and a bordered cream badge in the footer paired with the page number. AHJ comment letters cite sheet IDs, not page numbers — a sheet ID stays stable across submittal rounds even when sections shift around it.

- **Sheet IDs use category-banded numbering.** 001-099 = front matter (cover, TOC, revision log, general notes), 100-199 = engineering calculations, 200-299 = diagrams & equipment, 300-399 = panel schedules (one per panel), 400-499 = multi-family scope, 500-599 = compliance & AHJ, 600-699 = specialty (reserved for upcoming EVEMS narrative + EVSE labeling pages). An AHJ reviewer sees "fix item on E-302" and immediately knows it's a panel schedule, not a calculation page. Same effect as letter prefixes (E-300s / M-200s) without prefix complexity.

- **Toggling a section off compresses sheet ID numbering within its band — no gaps.** If you toggle off the Table of Contents for a slimmer packet, the Revision Log moves from `E-003` to `E-002` and General Notes from `E-004` to `E-003`. The TOC entries (when included) auto-update to match.

- **New Table of Contents page (sheet `E-002`).** Auto-populated from the rendered section list. Lists every other sheet in the packet by sheet ID + title. Stable across revisions even if page numbers shift.

- **New Revision Log page (sheet `E-003`).** Tabular revision history. First submittals auto-populate "Rev 0 / [today's date] / Initial submittal / [Contractor name]" — the page never ships blank. Subsequent revisions append new rows. Required by every Florida pilot AHJ as the audit trail of plan changes.

- **42-circuit panel schedules no longer overflow to a second page.** A regression introduced by the per-sheet contractor signature block (Sprint 2A commit 2 added 34pt of bottom padding) was tipping 42-circuit panels into auto-overflow. Three-layer fix: page bottom padding tightened from 78pt to 64pt (the original 78 was over-provisioned for the contractor block + footer); panel summary card layout tightened (margins + padding + font sizes); `wrap={false}` added to the Load Summary and Dwelling Unit Demand cards so react-pdf moves the entire card to the next page rather than splitting it mid-content. Net: 42-circuit panel + Load Summary + Dwelling Unit Demand all fit on one sheet.

**Why this matters for the FL pilot:** Sheet IDs + TOC + Revision Log are intake-critical for every Florida AHJ — without them the packet gets rejected at the front desk before reaching technical review. The section toggle panel addresses real contractor workflow: they sometimes need a slimmer packet for pre-application AHJ walk-ins (no schedules, no jurisdiction page) and previously had to generate the full packet and tell reviewers to ignore certain pages.

**Technical:**

- **New `services/pdfExport/packetSections.ts`**: `PacketSections` type + `DEFAULT_SECTIONS` (all-on default), `resolveSections` partial-override helper, `SheetBand` constants for the 7 numeric category bands, `newBandCounters` + `nextSheetId` per-band sequential allocator, `formatSheetId` for tests. Sheet ID prefix is `E-` (electrical discipline).
- **Generator restructure (`services/pdfExport/permitPacketGenerator.tsx`)**: Replaced the imperative `pages.push({...})` chain with a declarative `builders: PageBuilder[]` list. Each builder declares `kind`, `band`, `pageCount`, `tocTitles`, and a `render(sheetIds, tocEntries)` function. Build pipeline: push every potential builder gated by both data presence (existing) and `sections` config (new); walk allocating sheet IDs per band; walk again collecting TOC entries; render each builder with its allocated IDs and the populated `tocEntries`. Cover is hard-required (no gate). ComplianceSummary + PanelSchedules toggleable but UI warns when off.
- **Multi-page component split (Option A)**: `MultiFamilyEVPages` accepts `sheetIds: [string, string, string]` (3 internal pages); `MeterStackScheduleDocument` accepts `sheetIds: string[]` aligned to `meterStacks`. Generator declares `pageCount: 3` for MFEV and `pageCount: stacks.length` for meter stack so each physical page in the merged PDF gets its own unique sheet ID.
- **Sheet ID prop threaded through all 9 page components**: CoverPage, GeneralNotesPage, EquipmentSchedule, RiserDiagram, LoadCalculationSummary, ComplianceSummary, EquipmentSpecsPages, VoltageDropPages, JurisdictionRequirementsPages, ShortCircuitCalculationPages, ArcFlashPages, GroundingPlanPages, PanelSchedulePages. Each forwards to BrandBar + BrandFooter.
- **Theme additions (`services/pdfExport/permitPacketTheme.tsx`)**: `BrandBar` accepts optional `sheetId` — renders yellow `BRAND_YELLOW` pill with `BRAND_DARK` bold text on the right side of the dark brand bar. `BrandFooter` accepts optional `sheetId` — renders cream `#fef3c7` badge with thin border paired with the page number. `themeStyles.page.paddingBottom` reduced 78pt → 64pt.
- **New PDF components (`services/pdfExport/PermitPacketDocuments.tsx`)**: `TableOfContentsPage` renders the entries grid + a note that sheet IDs are stable across revisions. `RevisionLogPage` auto-populates a default Rev 0 row when `revisions` is omitted.
- **UI (`components/PermitPacketGenerator.tsx`)**: New "Configure Sections" panel between Project Summary and Jurisdiction Requirements cards. 16 toggleable sections grouped into 6 categories. Cover shown as non-toggleable. Off-warning banners for ComplianceSummary + PanelSchedules. Auto-disable predicates with tooltips for missing-data sections. "Reset to defaults" link clears the override.
- **Persistence**: `ProjectSettings.sectionPreferences?: Record<string, boolean>` (typed loosely to avoid circular import from PDF service into `types.ts`; packet generator narrows at the boundary). Stored in existing `projects.settings` JSONB column — **no DB migration**. Each toggle change calls `updateProject(...)` with the merged settings.
- **Layout fix for 42-circuit panel overflow (`services/pdfExport/PanelScheduleDocuments.tsx`)**: `summarySection` margins/padding tightened (marginTop 15→8pt, padding 10→6pt), `summaryTitle` fontSize 11→9.5pt + marginBottom 8→4pt, `summaryValue` fontSize 12→10.5pt, `summaryLabel` fontSize 8→7pt. `wrap={false}` added to both summary card Views so react-pdf relocates the whole card on overflow rather than splitting mid-content.

**Tests:** 198/198 passing (was 187 + 11 new across `tests/packetSections.test.ts` and `tests/tocRevisionLogPdf.test.ts`). Build clean.

**No DB migration required.** All changes round-trip through the existing `projects.settings` JSON column.

**Audit doc:** [`docs/AHJ_COMPLIANCE_AUDIT_2026-05-04.md`](AHJ_COMPLIANCE_AUDIT_2026-05-04.md). H1, H2, H3 marked ✅ RESOLVED in PR #23. Open Sprint 2A: H14, H9+H15, H10, H11, M3, M6, H17, schema additions (3 themed PRs remaining).

**PRs**: #23 (open against `main`, mergeable CLEAN). Originally created with the wrong base (`fix/c2-evse-feeder-aggregation`); manually retargeted to `main` via REST API after `gh pr edit` failed on a Projects-classic deprecation warning.

---

## 2026-05-08: AHJ Compliance Audit Sprint 2A — Per-Sheet Polish + Content Gaps (PR 1, merged `92126eb`)

Closes audit findings **C7, H4, C8, M8, H12, H13** plus the LOW edition-stamp polish item. Three sub-commits squashed onto main.

**User-Facing Changes:**

- **NEC edition is now a packet-level setting (default 2020 for FL pilot AHJs).** Cover sheet subtitle and Compliance Summary now read "NEC 2020 Compliant Design Package" by default — was hardcoded "NEC 2023" everywhere. The Florida Building Code 8th Edition (2023) adopts NFPA-70 2020, so the FL pilot AHJs (Orlando, Miami-Dade, Pompano Beach, Davie, Hillsborough) all reference NEC 2020. Override via `data.necEdition = '2023'` for jurisdictions on the newer cycle. NEC 220.84 demand-factor table values are unchanged between 2020 and 2023, so calc engine outputs remain valid for either selector.

- **New "Applicable Codes" section on the cover sheet.** Lists the codes the design conforms to: NFPA-70 (NEC) 2020 + Florida Building Code 8th Edition (2023) by default. Driven from a `codeReferences` string array — Sprint 2C will inject per-AHJ overrides from the manifest.

- **Per-sheet contractor signature block on every electrical sheet.** Required by every Florida pilot AHJ — without it, intake reviewers reject the packet before reaching technical review. Renders fixed above the brand footer on every sheet showing Contractor name + License # on the left and a Signature / Date line on the right. The signature line draws even when contractor metadata is missing so the AHJ has a place to wet-sign.

- **Meter Stack Schedule page now matches the rest of the packet visually.** Was previously using a private style sheet with a different header/footer — read as a visual outlier. Now wraps each meter stack page with the shared brand bar + brand footer, including the new contractor signature block automatically.

- **New "General Notes" page (sheet 2 of the packet).** Eight numbered notes covering NEC 2020 + FBC 8th ed compliance, voltage-drop convention 3% branch / 3% feeder / 5% combined per NEC 210.19(A) IN 4 + 215.2(A)(1) IN 2, conductor sizing references, grounding & bonding (NEC 250.66 / 250.122 / 250.92), NRTL listing requirement (NEC 110.3(B)), EVSE / EVEMS references (NEC 625.42, 625.43), working space (NEC 110.26 / 110.27), and available fault current verification (NEC 110.10). Configurable via `generalNotes` array — Sprint 2C replaces with per-AHJ manifest content.

**Why this matters for the FL pilot:** These three commits close the most systemic intake-rejection vectors that affect every Florida AHJ — wrong NEC edition stamped on the cover, missing contractor signature block on every sheet, missing general notes page. Combined with PR #23 (sheet IDs, TOC, revision log), the form-factor side of Sprint 2A is largely complete.

**Technical:**

- **C7 + H4** (`services/pdfExport/PermitPacketDocuments.tsx` + `services/pdfExport/permitPacketGenerator.tsx`): `PermitPacketData` extended with `necEdition?: '2020' | '2023'` (default `'2020'`) and `codeReferences?: string[]` (default `['NFPA-70 (NEC) 2020', 'Florida Building Code 8th Edition (2023)']`). CoverPage and ComplianceSummary components accept the props and replace hardcoded "NEC 2023" strings. Both `generatePermitPacket` and `generateLightweightPermitPacket` pipe the props through.
- **C8 + M8** (`services/pdfExport/permitPacketTheme.tsx` + 9 page-component files): Shared `Footer` (BrandFooter) extended with optional `contractorName` + `contractorLicense` props. When provided, renders a fixed `<ContractorBlock>` above the brand footer with Contractor / License # cell on the left and a Signature / Date line on the right. `themeStyles.page.paddingBottom` raised 44pt → 78pt to make room (later tightened to 64pt in PR #23 after the 42-circuit overflow regression). All 9 PDF page modules accept the props and forward to BrandFooter. Generator threads a single `contractor = { contractorName: data.contractorName ?? data.preparedBy, contractorLicense: data.contractorLicense }` props bag into every page invocation. M8 fix bundled here: `MeterStackSchedulePDF.tsx` previously used a private style sheet — now wraps each Page with shared `themeStyles.page` + `BrandBar` (with `pageLabel="METER STACK SCHEDULE"`) + shared `BrandFooter` (which carries the C8 contractor block automatically). Local styles kept for table/specs detail rendering only.
- **H12 + H13** (`services/pdfExport/PermitPacketDocuments.tsx`): New `GeneralNotesPage` component renders a numbered notes list. Default `DEFAULT_GENERAL_NOTES` 8-item FL pilot stack defined at the top of the component. `PermitPacketData` extended with `generalNotes?: string[]`. Generator inserts the page right after CoverPage, before EquipmentSchedule.
- **5 new tests** in `tests/coverPagePdf.test.ts`, `tests/contractorBlockPdf.test.ts`, `tests/generalNotesPdf.test.ts` covering: NEC edition prop renders correctly with both default ('2020') and override ('2023') + custom code-reference arrays; BrandFooter renders ContractorBlock when contractor info is provided AND when omitted (signature line still drawn); MeterStackSchedule renders under shared theme; GeneralNotesPage renders default FL pilot notes AND custom AHJ override notes. Total suite: 187/187 pass (was 181 pre-Sprint-2A).
- **No data-model changes.** All Sprint 2A PR-1 fixes are PDF-layer additions to existing components.

**Audit doc:** [`docs/AHJ_COMPLIANCE_AUDIT_2026-05-04.md`](AHJ_COMPLIANCE_AUDIT_2026-05-04.md). C7, H4, C8, M8, H12, H13 marked ✅ RESOLVED. Sprint 2A continues with PR #23 (H1, H2, H3 — sections + sheet IDs + TOC + revision log).

**PRs**: PR 1 (merged to `main` as squash commit `92126eb` on 2026-05-08).

---

## 2026-05-07: AHJ Compliance Audit Sprint 1 — COMPLETE (C4 omnibus PR #19)

Closes the engine-correctness sweep of the permit-packet PDF against five Florida AHJ checklists. Six critical findings (C1, C2, C3, B-1, C6, C4) plus four bonus findings discovered during C4 user-review cycles (M4 promoted forward, F5 EV-meter dedup, in-app C6 twin, unit-panel sizing + display) all resolved. **Every page of the audit packet that does arithmetic now produces the right number.**

**User-Facing Changes (Sprint 1 omnibus, post-PR-#19):**

- **Per-EVSE branch circuits show full NEC 220.57(A) nameplate.** Page 14 of the audit packet was showing 3,996 VA per Level-2 charger branch (the EVEMS-shared per-charger value mistakenly persisted at autogeneration time). Each branch row now shows 11,520 VA (or the NEC 220.57(A) 7,200 VA minimum, whichever is larger), per NEC 625.40 + 210.19 conductor sizing rules.
- **NEC 625.42 EVEMS reduction applied at the feeder/service level only.** Branch conductors stay at full nameplate; the calculator's exact setpoint flows to the MDP demand calc via a metadata-only "EVEMS Aggregate Setpoint (NEC 625.42)" marker circuit. The MDP demand drops from ~1,199 A (over the 1,000 A breaker, an oversize misread) to ~999 A (sized correctly). The EV Sub-Panel main breaker now sizes to NEC 215.2(A)(1) (setpoint × 1.25 → 300 A on the audit fixture, was 400 A from the legacy heuristic).
- **EVEMS aggregate setpoint visible to AHJ reviewers.** The metadata row that previously read "EVEMS Load Management System  500 VA" (a placeholder the audit itself flagged as misleadingly low) is now hidden from the panel-schedule circuit table and replaced by a dedicated "EVEMS Aggregate Setpoint (NEC 625.42)" callout below the Load Summary on both the in-app panel summary and the PDF panel-schedule page. AHJ reviewers can verify the setpoint at a glance.
- **MDP panel-schedule PDF page now shows the 14 feeder breakers** (was empty "No circuits defined"). Synthesized virtual feeder rows at PDF generation time, each labeled `→ PANEL <name>` with the feeder breaker rating + post-NEC-220 demand load. Per NEC 408 panel schedules must show every protective device on the panel including feeders.
- **Unit panels right-sized to NEC 220.82 Optional Method.** Was 200 A bus rating (Standard Method via misnamed `calculateSingleFamilyLoad`); now 125 A bus rating (Optional Method: first 10 kVA general @ 100%, rest @ 40%, plus larger of A/C-vs-heat at 100%). MDP feeder breakers to each unit panel correspondingly drop from 200 A to 125 A.
- **Unit panel summary shows NEC 220.82 demand** instead of raw connected sum. Was reporting 150 A "demand" on a 125 A panel (misleading display, not a sizing error); now shows ~95 A with `(NEC 220.82)` annotation. New "Dwelling Unit Demand (NEC 220.82 Optional Method)" callout on the PDF panel-schedule page walks AHJ reviewers through the tiered general + non-coincident climate breakdown.
- **In-app panel-schedule phase imbalance display fixed for split-phase 1Φ panels.** Was showing 99.6% imbalance (an impossible value) on Unit panels because 2-pole 240 V loads were rotating to a phantom Phase C bucket that's never displayed. Now correctly splits 50/50 across A and B per NEC physics — same fix as C6 (PDF) but in the in-app `calculatePanelDemand` (the user found this twin during C4 review).
- **Meter stack no longer accumulates orphaned EV meters.** Was showing 4 "EV Meter" rows (1 linked + 3 orphans from prior testing) on a 15-position meter stack reporting `17 used / 15 total`. The `addEVInfrastructure` orchestrator now also deletes by `meter_type='ev'` (not just by `panel_id` link) so orphan meters left behind by external panel deletions get cleaned up on the next regen.

**Why this matters for the FL pilot:** Sprint 1 cleared every calculation-correctness bug in the audit packet. Combined with the C3 advisory permit metadata (placeholder warnings) and B-1 AI live-derive (Spark Copilot no longer gives stale-cache answers on feeder voltage drop), the packet is no longer producing demonstrably wrong arithmetic on any of its calculation-bearing pages. The packet can now be reviewed by an electrical engineer or AHJ without flagging arithmetic errors. Remaining work is presentation (Sprint 2 — Permit Mode v1) and policy (Sprint 3 — PE seal workflow).

**PR #19 commit chain (7 commits):**

| # | Commit | What |
|---|---|---|
| 1 | `aa1d3bb` | Branch nameplate per NEC 220.57(A); EVEMS clamp via panel-breaker proxy (over-generous) |
| 2 | `c85b088` | Replace proxy with explicit "EVEMS Aggregate Setpoint" marker circuit; in-app demand-amps clamp display |
| 3 | `38f1d25` | Hide marker from in-app PanelSchedule + right-size EV panel breaker per NEC 215.2(A)(1) |
| 4 | `ea67d7d` | MDP feeder synthesis on PDF (M4); unit panel sizing via misnamed Standard Method; EV meter orphan cleanup (F5); marker filter on PanelSchedulePages PDF render path |
| 5 | `aa72bdb` | Phase imbalance fix for 2-pole loads on 1Φ split-phase panels (in-app twin of C6) |
| 6 | `0b6ce69` | True NEC 220.82 Optional Method inline for unit panel sizing (200 A → 125 A) |
| 7 | `a6f2050` | Display NEC 220.82 demand on dwelling unit panel summaries (in-app + PDF) |

**Test count:** 123 (pre-audit) → 181 (post-Sprint-1, +58 regression tests). All 181 pass. `npm run build` exits 0.

**No DB migrations.** All Sprint 1 fixes are calc/display/autogen-layer changes. Future follow-up F4 + F6 will add `panels.is_evems_managed` + `panels.evems_setpoint_va` columns and rename the misnamed `calculateSingleFamilyLoad` when the schema is next touched.

**Audit doc:** [`docs/AHJ_COMPLIANCE_AUDIT_2026-05-04.md`](AHJ_COMPLIANCE_AUDIT_2026-05-04.md). Sprint 1 marked ✅ COMPLETE. Next session brief at the bottom of the audit doc points at Sprint 2 (FL Permit Mode v1: H1 TOC + H2 revision log + H3 sheet IDs + H4 FBC reference + M1 jurisdiction-checklist engine) or Sprint 3 (C5 PE seal workflow).

---

## 2026-05-05 / 2026-05-06: AHJ Compliance Audit — Permit Submittal Advisory + AI Live-Derive + PDF Phase Fix (C3 + B-1 + Panel-Phase)

**User-Facing Changes:**
- **Permit packet generator now warns about AHJ-rejection-class metadata without blocking generation.** When project address, contractor license, or permit number look like placeholders ("TBD", "test") or don't match the format Florida AHJs expect (FL DBPR `EC#######` / `ER#######` for license; ≥ 4 chars for permit number), a blue heads-up alert appears above the Generate button explaining the AHJ-rejection risk — but the packet still generates. Contractors keep the right to print drafts with "TBD" in unfinalized fields for pre-application AHJ walk-ins. Hard gating is reserved only for cases that would break PDF generation outright: no panels, no contractor-license input at all, no scope of work.
- **Spark Copilot ("is this feeder voltage drop compliant?") no longer gives false-confident answers from stale cached data.** The C2 staleness pattern that was fixed in the PDF was still present in the AI assistant: ask "is the MDP→EV Sub-Panel feeder compliant?" on a project where the feeder was auto-created before its destination panel had circuits, and Spark Copilot would answer "Compliant — 0.00%" because it was reading the same stale `feeder.voltageDropPercent` cache the PDF used to. The chat tool now live-derives feeder voltage drop from the destination panel's current NEC 220 demand, returning real values that match what the (post-C2) PDF reports.
- **Panel schedule pages on the permit-packet PDF now show correct phase letters and a real Phase A / Phase B balance.** Spotted on 2026-05-06 reviewing the audit packet's Unit 108 Panel page: every circuit on a 240 V single-phase (split-phase 1Φ-3W) panel displayed as "Phase A", and the bottom-of-page Load Summary reported phaseA = total / phaseB = 0 / phaseC = 0 — making the panel look maximally imbalanced when it was actually fine. Phase column now alternates A/B per slot pair (rows 1+2 → A, 3+4 → B, …) the same way the in-app view always did, and 240 V 2-pole loads (range, dryer, A/C, water heater) split 50/50 across both legs in the balance summary, since they physically span both bus stabs to get 240 V.

**Why this matters for the FL pilot:** C3 surfaces AHJ-rejection risk explicitly so contractors can make an informed call ("yes I know it's TBD, this is just a draft for the meeting") rather than being silently surprised on intake. B-1 closes the staleness loop — users who ask the AI for compliance answers now get the same numbers the PDF prints, so the "trust but verify" workflow doesn't produce contradictory results.

**Direction shift on 2026-05-06:** The first C3 implementation hard-blocked packet generation when metadata didn't match the AHJ-acceptable shape. User pushed back — contractors should retain the choice to print placeholder data, and the role of the tool is to inform rather than gate. C3 was reworked into an advisory-only pattern. B-1 was unaffected.

**Technical:**
- **C3 — `lib/validation-schemas.ts`, `components/PermitPacketGenerator.tsx`:** Three new exported advisory-only Zod schemas (`projectAddressSchema`, `flContractorLicenseSchema`, `permitNumberSchema`) with a shared `PLACEHOLDER_VALUES` rejection list (`tbd`, `test`, `n/a`, `na`, `tba`, `todo`, `xxx`, `unknown`, case-insensitive). `projectSchema.address` left at the original permissive `.min(1).max(200)` so other forms that consume it stay placeholder-tolerant. `PermitPacketGenerator.tsx` calls `safeParse` on all three; non-success results drive a blue informational alert ("Heads up — these may cause AHJ intake friction") that explicitly notes "Packet will still generate — these are informational only." The Generate button stays enabled.
- **B-1 — `services/ai/chatTools.ts`, `services/geminiService.ts`, `App.tsx`:** Plumbed raw DB rows alongside the lossy `ProjectContext` summary so chat tools can compute live values. `ToolContext` gained optional `rawPanels`, `rawCircuits`, `rawFeeders`, `rawTransformers` arrays. `askNecAssistantWithTools` accepts an optional `AgenticRawData` arg that threads into ToolContext. The single caller in `App.tsx:511` passes `{ panels, circuits, feeders, transformers }` from existing hook scope when project context is available. The `calculate_feeder_voltage_drop` tool now calls `computeFeederLoadVA` + `calculateFeederSizing` live (mirroring `services/pdfExport/VoltageDropDocuments.tsx:268-308`) and returns `{ voltageDropPercent, compliant, conductorSize, designCurrentAmps, liveLoadVA, calculationSource: 'live' | 'cached', warnings? }`. Falls back to the cached summary value with `calculationSource: 'cached'` when raw rows aren't wired (legacy callers, transformer-destination feeders).
- **Panel-Phase — `services/pdfExport/PanelScheduleDocuments.tsx`:** Same C1/C2 pattern — correct helper exists (`getCircuitPhase` in `services/calculations/demandFactor.ts`, fully tested), but the PDF reinvented its own broken inline phase logic (`panel.phase === 1 ? 'A' : ['A','B','C'][(row-1) % 3]`). Replaced the inline expression at both render paths (full + lightweight) with a `getCircuitPhase(leftNum, panel.phase)` call. Rewrote `calculatePhaseBalancing` for `panelPhase === 1` to distribute 1-pole loads to A or B by slot position and split 2-pole 240 V loads 50/50 across both legs (mirrors how 3-phase code already handles 2-pole breakers spanning two phases — and matches NEC physics: a 240 V load by definition draws across both opposite-polarity legs). In-app `components/PanelSchedule.tsx` was already correct; bug was PDF-only.
- **26 new regression tests** in `tests/calculations-extended.test.ts` covering: 21 schema acceptance/rejection cases for C3 (FL license format, permit-number length & placeholders, address placeholders & missing-digit detection); 3 AI tool tests for B-1 (live-derive happy path proving the cached `voltageDropPercent` is ignored, cached fallback when raw rows aren't provided, regression test that the pre-B-1 stale-cache behavior is reproducible); 4 panel-phase tests using the exact Unit 108 Panel circuit mix from the audit packet (regression that both legs carry load, 1-pole loads land on the correct leg per slot, 2-pole loads split 50/50, total imbalance ≤ 25%). Total suite: 164/164 pass (was 138 pre-bundle). `npm run build` exits 0.
- **No data-model changes.** No DB migration. The cached `feeder.voltageDropPercent` and `feeder.total_load_va` columns are preserved unchanged for the future PE seal snapshot workflow.

**Audit doc:** [`docs/AHJ_COMPLIANCE_AUDIT_2026-05-04.md`](AHJ_COMPLIANCE_AUDIT_2026-05-04.md). C3 and B-1 marked ✅ RESOLVED. Open: C4 (per-EVSE / EVEMS branch math), C5 (PE seal workflow), all H-tier and M-tier findings.

**PRs:** Branch `fix/c3-b1-bundle` (visual verification on Vercel preview before merge).

---

## 2026-05-05: AHJ Compliance Audit — Permit Packet Wiring Fixes (C1 + C2)

**User-Facing Bug Fixes:**
- **Multifamily permit packet load calc page now applies NEC 220.84 (Optional Method).** Generating a permit packet for a 12-unit multi-family + EVEMS-managed EV project used to dump every load into a single "Other / 100% / NEC 220.14" row at 498 kVA / 2,077 A — telling the AHJ the service was undersized when it actually wasn't. The packet now produces three correctly-attributed demand rows: Multi-Family Dwelling at the 220.84 unit-count factor (41% for 12 units), House Panel / Common Areas at 100%, and EV Charging (EVEMS-managed) at 100% per NEC 625.42. Totals match the in-app MDP "Aggregated Load" tile exactly (≈242 kVA / ≈1,008 A for the audit fixture).
- **Voltage drop report no longer shows 14 AWG / 0 A / "Compliant" for auto-generated EVSE feeders.** When a feeder was created by the Multi-Family EV calculator before the destination panel's circuits existed, the cached `total_load_va` stayed at 0 forever — the PDF then chose the smallest conductor in the table and reported a vacuously-true 0 % voltage drop. Voltage drop now live-derives feeder loads from the destination panel's current NEC 220 demand, so a 50 kVA EVSE sub-panel feeder sizes correctly without requiring a manual Recalculate click.
- **"Export Voltage Drop Report" button no longer disabled on projects that have valid feeder data.** The gating logic was checking the same stale cached column the PDF was reading; both now consult the live-derived demand.

**Why this matters for the FL pilot:** Both fixes are prerequisites for showing the packet to a Florida AHJ reviewer (Pompano Beach, Davie, Orlando, Miami-Dade, Hillsborough). The pre-fix output would have failed first-pass review on intake — the load calc table claimed the service was undersized, and the voltage-drop table contained an obvious-to-an-electrician violation (14 AWG to a 400 A panel).

**Technical:**
- **C1 — `components/PermitPacketGenerator.tsx`, `services/pdfExport/permitPacketGenerator.tsx`, `services/pdfExport/PermitPacketDocuments.tsx`, `services/calculations/upstreamLoadAggregation.ts`, `components/PanelSchedule.tsx`:** the calculation engine's NEC 220.84 branch was already correct (and the in-app MDP tile was hitting it correctly), but the PDF call site at `PermitPacketDocuments.tsx:980` was calling `calculateAggregatedLoad` without the optional `multiFamilyContext` argument — so the PDF fell through to the standard NEC 220 cascade where every `load_type='O'` circuit hit the `220.14` Other-Loads catch-all at 100%. Extracted the gate logic into a new pure helper `buildMultiFamilyContext(panel, panels, circuits, transformers, settings)` in `upstreamLoadAggregation.ts`. Single source of truth for the 4-condition gate (MDP, dwelling occupancy, multi_family type, ≥3 units). Both `PanelSchedule.tsx` and the permit-packet PDF now call the same helper.
- **C2 — `services/feeder/feederLoadSync.ts`, `services/pdfExport/VoltageDropDocuments.tsx`, `services/pdfExport/voltageDropPDF.tsx`, `components/FeederManager.tsx`:** the `feeders` table caches `total_load_va` at create time, but auto-population (Multi-Family EV calculator, templates) creates feeders before destination panel circuits exist. New `computeFeederLoadVA(feeder, panels, circuits, transformers)` helper live-derives `totalDemandVA` (post-NEC 220 cascade per NEC 215.2(A)(1)) from the destination panel. PDF generators, gating helpers, and the FeederManager UI button-disable logic now consult the helper. Cached column intentionally preserved for the future PE seal snapshot workflow. NEC 240.4(D) small-conductor enforcement was already correct — the 14 AWG result was the right answer for the wrong input.
- **NEC 220.84 table verification:** All 23 rows of `MULTI_FAMILY_DEMAND_TABLE` in `services/calculations/multiFamilyEV.ts:33-57` confirmed against NEC 2023 Table 220.84(B) — exact match, no data changes needed.
- **15 new regression tests** in `tests/calculations-extended.test.ts` covering the gate-condition matrix, multi-family branch correctness, the pre-C1 broken behavior, the pre-C2 broken behavior (vacuous-truth voltage drop on 0 A input), commercial-occupancy isolation, transformer-feeder fallback, and end-to-end EVSE-feeder sizing. Total suite: 138/138 pass (was 123 pre-audit). `npm run build` exits 0.
- **No data-model changes.** Both fixes are call-site wiring; the cached `feeders.total_load_va` column stays in place.

**Audit doc:** [`docs/AHJ_COMPLIANCE_AUDIT_2026-05-04.md`](AHJ_COMPLIANCE_AUDIT_2026-05-04.md). C1 and C2 marked ✅ RESOLVED. Open: C3 (project metadata validation), C4 (per-EVSE / EVEMS branch math), C5 (PE seal workflow).

**PRs:** #15 (C1, merged `9c8941d`), C2 PR pending on branch `fix/c2-evse-feeder-aggregation` (visual verification on Vercel preview before merge).

---

## 2026-04-21: Panel Photo Upload — OCR Refresh + `num_spaces` Overflow Fixes

**User-Facing Bug Fixes:**
- **Panel photo upload works again.** The "Edge Function returned a non-2xx status code" error users hit when uploading panel schedule photos is fixed — the underlying Gemini model (`gemini-2.0-flash-exp`) was sunset by Google. Replaced with `gemini-2.5-flash` (current GA). Error messages from the edge function now surface the real Gemini error body instead of the opaque wrapper.
- **PNG and WEBP panel photos now upload.** The edge function was hardcoding `"image/jpeg"` for all uploads; now honors the file's actual MIME type so non-JPEG captures (iPhone HEIC→PNG conversion, screenshots, etc.) analyze correctly.
- **Panel number-of-spaces is now editable.** New "Number of Spaces" dropdown in the panel create + edit forms on the One-Line Diagram: 12 / 20 / 24 / 30 / 42 / 54 / 66 / 84. Previously the app inferred size from `is_main` (MDP → 30, branch → 42), which silently dropped circuits whenever your real panel didn't match the inference (e.g., a 42-space MDP or a 24-space sub-panel).
- **Photo import no longer silently loses circuits.** When the AI extracted more circuits than the panel has spaces (e.g., 42 circuits imported into a 30-space MDP), the extra rows used to be written to the database as invisible orphans. Now the importer reports how many were skipped in a dialog: *"Imported 30 of 42 circuits. Skipped 12 circuit(s) past slot 30 (#31, #33...). Increase the panel's number of spaces to import them."*
- **Manual Add Circuit now bounds-checks against the panel's real size.** Previously, adding a 2-pole breaker at slot 41 of a 42-space panel would succeed even though slot 43 doesn't exist — producing orphan rows. Now rejected with a clear alert. The "+" button on a full panel alerts instead of silently doing nothing.
- **AI chat `add_circuit` now bounds-checks and scans for gaps.** Previously, asking the AI to add a circuit to a nearly-full panel wrote the next sequential number regardless of whether it fit (so slot 31 on a 30-space panel, or colliding with an existing circuit). Now uses the same bounded gap-scan as `fill_panel_with_test_loads`, and returns an actionable error when the panel is full.

**Technical:**
- New migration `supabase/migrations/20260421_panels_num_spaces.sql` adds `panels.num_spaces INTEGER NOT NULL DEFAULT 42 CHECK (num_spaces > 0 AND num_spaces <= 84)`. Backfilled from `is_main` at apply time (MDP → 30, branch → 42) so existing panels preserve their inferred size. Applied to the production Supabase project prior to the PR merging.
- `services/panelOcrService.ts` reads `FunctionsHttpError.context.json()` to surface the real Gemini error body (`{ error: "..."}`) through the wrapper, and forwards the image MIME type to the edge function.
- `supabase/functions/gemini-proxy/index.ts` v34 accepts `imageMimeType` on the request and falls back to `"image/jpeg"` when absent.
- Eliminated the `is_main ? 30 : 42` inference across **6 call sites in 4 files**: `OneLineDiagram` (available-slot finder), `PanelSchedule` (totalSlots computation, manual-add guard, photo-import guard), `PanelScheduleDocuments` (PDF export, 2 sites), `chatTools` (AI tools, 2 sites), and `projectContextBuilder` (AI context extraction). All sites now read `num_spaces` from the panel row with the legacy inference only as a defensive fallback for any row that somehow bypassed the migration backfill.
- `isCircuitSlotAvailable` and `getNextAvailableCircuitNumber` in `PanelSchedule.tsx` now respect `totalSlots`. The latter returns `null` when no slot fits; callers handle the null with user-facing alerts instead of writing phantom slot numbers like 101/102 (previous sentinel behavior).
- `chatTools.add_circuit` ported the `canFitCircuit` / bounded-scan pattern from `fill_panel_with_test_loads`. Builds an occupancy set that expands multi-pole breakers (2-pole at slot 1 blocks 1 *and* 3), scans 1..totalSlots for the first pole-sized gap, returns an actionable error when the panel is full.

**PR:** #12, merged `ccbb55b`.

---

## 2026-04-20: Spark Copilot Chatbot — Rebrand, Theme Re-skin, and UX Pass

**User-Facing:**
- **Renamed "NEC Copilot" → "Spark Copilot"** across the chatbot UI, docs, and in-app pointers. Stale "Check the AI Copilot sidebar" strings (the sidebar was removed last sprint) in Calculators, SiteVisitManager, RFIManager, TestAgentButton, and InspectorMode now correctly point users at Spark Copilot (bottom-right).
- **Chatbot now matches the rest of the app.** Dark-gray + electric-yellow skin replaced with the Harvey-inspired theme: forest-green header (`--color-primary`), serif title, gold `Sparkles` brand mark, primary-green user bubbles, `rounded-xl` corners, cream-paper message area, primary-ring input focus. FAB is green with a gold icon and an accent-gold unread badge.
- **Conversation persists across refreshes.** History is saved to `localStorage` keyed by the current `projectId` (or globally when you're outside a project). Navigating between projects swaps conversations automatically.
- **Clear-conversation button** (🗑 in the header) with a confirm gate. Disabled when history is empty.
- **Stop / retry.** Mid-response the Send button becomes a red Stop button — clicking discards the in-flight reply. Errors now surface as a red-bordered card inside the panel (instead of an "I encountered an error" bubble polluting history) with a **Retry** button that re-sends the last question.
- **Cmd/Ctrl+K** toggles the chatbot from anywhere in the app. Hint is printed below the input.
- **Multi-line input.** Replaced the single-line `<input>` with an auto-growing textarea. Enter sends; Shift+Enter adds a newline.
- **Clickable NEC references.** Anywhere the AI says "NEC 220.42" or "Article 250" in a response, it's now a link to the NFPA code landing page. (This codepath was previously dead code.)
- **Expandable tool-use disclosure.** The purple pill showing which tool the agent called is now clickable — it reveals a JSON view of the tool result underneath the message.
- **Upsell FAB** for users without the AI Copilot feature. Previously the FAB was silently hidden; now it shows a locked icon and navigates to `/pricing` on click.
- **A11y:** `role="dialog"`, `aria-live="polite"` on messages, Esc-to-close, auto-focus on open.

**Technical:**
- New helpers at top of `App.tsx`: `loadCopilotHistory` / `saveCopilotHistory` with `localStorage` key `sparkplan.copilot.history.<projectId|'global'>`. Date objects are serialized via ISO string and rehydrated on load. Failures (storage full, cookies-disabled) are swallowed silently — the feature degrades to session-only history.
- Stop/abort uses a **generation-id pattern** (`generationIdRef` + `nanoid()`) rather than a real `AbortSignal`. Each ask assigns a fresh id; Stop nulls it; when the Gemini reply returns, the handler checks whether the id still matches and discards otherwise. `services/geminiService.ts` `askNecAssistantWithTools` doesn't accept an `AbortSignal` today — threading one through to the Supabase edge function + Gemini SDK is bigger than this PR's scope and is left as a follow-up.
- Removed the duplicate copy button that was rendered both as an absolute overlay inside the AI bubble AND as an inline button below the timestamp. Kept the overlay; deleted the inline.
- Removed the `Bot` lucide icon in favor of `Sparkles` as a single consistent brand mark across FAB, AI avatar, loading state, and empty state.
- `processNecReferences` was declared-but-never-called with a dead `articleNum` variable. Renamed to `linkNecReferences`, removed the unused var, and wired it to run against `msg.text` before `ReactMarkdown` renders.
- `AICopilotSidebar.tsx` remains in the tree but is not rendered (it was disconnected from `Layout.tsx` in a previous sprint). Deferred deletion to a separate cleanup PR.

**Not shipped in this PR (candidates for follow-ups):**
- Streaming responses (requires changes to `services/geminiService.ts` and the edge function).
- Real `AbortSignal` plumbing through the service layer.
- Delete the orphaned `AICopilotSidebar.tsx` component.

**Branch**: `fix/chatbot-design-refresh` — build clean, 124/124 tests pass. Live browser verification deferred to user (see SESSION_LOG for checklist).

---

## 2026-04-19: `/circuits` Bug Sweep — Inputs, Cross-Component Refresh, Cascade-Delete, Hierarchy-Delete Safety

**User-Facing Bug Fixes:**
- **Numeric input fields no longer prefix a stubborn `0`.** Previously, clearing a number field and retyping produced values like `036` or `0120` because the controlled input re-rendered with `value="0"` mid-edit. All affected sites across the Dwelling Load Calculator and the standalone Calculators (voltage-drop, conduit-fill, short-circuit, EV charging, solar PV, arc flash) now use the buffered `NumberInput` component — typing behaves as expected.
- **Newly created panels now appear immediately in the Feeder Sizing dropdown.** On `/circuits`, creating, renaming, or deleting a panel in the diagram now reflects in FeederManager's Destination Panel dropdown without refreshing the page.
- **Panels with connected feeders can now be deleted.** Previously this failed with a confusing "Failed to update panel" error and the panel stayed. Deletion now succeeds and the confirmation dialog warns "This will also delete N feeder(s) connected to this panel." before proceeding. Error toasts for delete failures now read "Failed to delete panel" instead of "Failed to update panel".
- **Deleting a mid-tree panel or transformer is now blocked with a clear message.** Previously, deleting a panel that fed a downstream subpanel would silently leave the subpanel orphaned — still visible in the list but missing from the one-line diagram. Delete now aborts with an alert listing the dependent equipment and instructs the user to delete downstream branches first. Same guard applies to transformers that feed panels.
- **Transformers with connected feeders can now be deleted.** Same class of error as the panel-delete bug: `feeders` FK cascade + CHECK constraint would roll back the delete with a 400. Now resolves cleanly; confirmation warns "This will also delete N feeder(s) connected to this transformer." Error toast reads "Failed to delete transformer" (previously "Failed to update transformer").

**Technical:**
- `usePanels` now emits `dataRefreshEvents.emit('panels')` on every successful CRUD operation. This works around Supabase realtime's behavior when multiple components on the same page subscribe to a shared channel name (`panels_${projectId}`) — every peer hook instance refetches regardless.
- `usePanels.deletePanel` performs an app-level cascade: it deletes feeders referencing the panel (`source_panel_id = id OR destination_panel_id = id`) before the panel itself. This is required because the `feeders` table has an FK at `ON DELETE SET NULL` combined with a CHECK constraint that requires exactly one of `{panel_id, transformer_id}` per side — the two would otherwise conflict and roll back the delete.
- After cascading, `deletePanel` dispatches the `feeder-data-updated` window event so `useFeeders` instances also refetch.
- New pure helper `services/equipmentDependencies.ts` exposes `getPanelDownstream` / `getTransformerDownstream` / `getMeterStackDownstream` + `formatDependencyMessage`. Used by `OneLineDiagram.removePanel` and `removeTransformer` to block mid-tree deletes before any DB mutation.
- `useTransformers.deleteTransformer` now mirrors `deletePanel`: pre-cascade feeders on `source_transformer_id` / `destination_transformer_id`, then dispatch `feeder-data-updated`. `toast.transformer.deleteError` added for verb-specific error copy.

**PRs:** #8, #9, #10

---

## 2026-04-18 (PM): Stripe Webhook Signature Verification — Re-aligned to Env-Var Source of Truth

**Operational:**
- **`stripe-webhook` deployed function now matches git source.** Previously, the deployed v35 had the `whsec_...` signing secret hardcoded as a workaround for an env var that was silently set to the wrong value. Overwrote the Supabase secret with the correct value; redeployed git source (env-var based) as v38 with `verify_jwt: false`.
- **Signature verification confirmed via direct HMAC probes** (independent of Stripe infrastructure): valid HMAC → `200 {"received":true}`, forged HMAC → `400 "No signatures found matching..."`. Gateway accepts both, confirming `verify_jwt: false`.
- **Duplicate webhook endpoint neutralized.** Stripe account had a second live endpoint (`adventurous-splendor`) at 35/35 failure rate — its signing secret was never propagated. Disabled (not deleted) so it can be re-enabled if needed. The only event it caught that endpoint A doesn't (`customer.subscription.paused`) is redundant — already handled via `customer.subscription.updated`.
- **Memory updated** with rotation playbook and the duplicate-endpoint gotcha (`memory/stripe_webhook_signature.md`). Added `.rollback/` to `.gitignore` to prevent local v35 snapshot from leaking.

**Recommended follow-up**: rotate the webhook signing secret when convenient — the `whsec_P0LA...` value has effectively been exposed through conversation history and the local rollback snapshot.

**PR:** #6

---

## 2026-04-18: Support Inbound Pipeline — Live Deployment + Debug Playbook

**Operational:**
- **End-to-end email-reply pipeline is live in production.** Admin replies from `support@sparkplan.app` and customer replies to notification emails now thread back into the originating ticket, get persisted to `support_replies`, and trigger a cross-echo email to the other party. Widget + Admin Panel update in realtime without refresh.
- Resolved migration history drift across 29 local migration files (timestamp prefixes normalized to unique 14-digit `YYYYMMDDHHMMSS` format so `supabase db push` can track them).

**Bugs Fixed During Live Validation:**
- **Gateway-level 401**: Supabase's default JWT verification rejected pg_cron's custom shared-secret header. Redeployed `support-inbound` with `--no-verify-jwt` (application-layer `verifySecret()` still enforces auth).
- **Vault placeholder never replaced**: `support_inbound_secret` Vault row held a literal template string instead of the 64-hex random value. Generated `openssl rand -hex 32` and synced both the Vault entry (via `vault.update_secret()`) and the edge function secret.
- **Admin identity too narrow**: Inbound function only recognized the admin's login email (augustovalbuena@gmail.com), so replies from the shared `support@sparkplan.app` mailbox were rejected as `ignored-unauthorized`. Widened `isSenderAdmin` to accept either `ADMIN_EMAIL` or `GMAIL_MAILBOX`.
- **Internal service-role call rejected**: `support-inbound` → `support-notify` invocations returned 401 because Supabase's new API key format (`sb_secret_...`) isn't a JWT. Redeployed `support-notify` with `--no-verify-jwt`; the function's own `isInternalCall` check continues to validate the service-role bearer.

**Known Limitation (Documented, Not Yet Fixed):**
- **`is:unread` strands opened messages**: If you preview a reply in Gmail before cron polls, it gets marked read and excluded from `to:support+ticket- is:unread newer_than:1d`. Workaround is to mark unread; future fix is to migrate to Gmail History API using the already-provisioned `support_gmail_sync_state.last_history_id` column.

**Documentation:**
- Expanded `docs/SUPPORT_INBOUND_SETUP.md` with a 7-stage diagnostic playbook (cron fired? response body fingerprint? Vault/secret parity? sender authorized? Gmail query returning? echo emitted? token valid?). Each stage lists the exact SQL query and the specific fix.
- Added a response-body fingerprint table mapping HTTP body → root cause → fix, so future debugging sessions start from a string match rather than first-principles.

**Files Modified:**
- `supabase/functions/support-inbound/index.ts` — accept shared mailbox as admin identity
- `docs/SUPPORT_INBOUND_SETUP.md` — comprehensive troubleshooting playbook
- 29 migration files renamed to unique 14-digit timestamps

---

## 2026-04-17: Support System — Inbound Email Replies (Gmail polling) + AI-Investigation Scaffolding

**New Features:**
- **Email replies thread back into tickets**: Both admin and customer email replies are now automatically attached to the originating ticket as `support_replies` rows. No dashboard visit required for quick back-and-forth. Realtime subscriptions mean the reply appears live in both SupportWidget and AdminSupportPanel without refresh.
- **Per-ticket plus-addressed `Reply-To`**: All outbound mail types (`new_ticket`, `admin_reply`, `status_changed`, and new `user_reply`) set `Reply-To: support+ticket-<uuid>@sparkplan.app`. Gmail delivers plus-addressed mail to the same inbox, so the ticket ID rides every thread for free — no extra MX records, no new domain.
- **`support-inbound` edge function (Gmail API polling)**: pg_cron fires the function every minute with a shared secret. It lists unread messages matching `to:support+ticket- is:unread newer_than:1d`, extracts the ticket UUID from the recipient, authenticates the sender (admin email or ticket owner), strips quoted reply history, inserts into `support_replies` via service_role, emits a `support_ticket_events` row, then echoes via `support-notify` to keep the *other* party informed. Admin email replies auto-bump `open → in_progress` matching dashboard behavior.
- **`support-investigate` edge function (stub)**: Architectural seam for a future Claude Code runner that picks up bug tickets, investigates, and reports findings to Slack + the admin dashboard. Currently returns 202 Accepted and writes `status='skipped'` investigation rows so the UI can show "deferred" without further migrations. The schema (`support_ticket_investigations`) already carries everything the runner will eventually write: `findings`, `artifacts` (JSONB), `notified_via`, `completed_at`, `error_message`.

**Architecture:**
- **Gmail API over Resend Inbound**: The existing Google Workspace mailbox handles receiving for free; Resend Pro ($20/mo) was avoided. Code structure is provider-agnostic — swapping to a webhook-based provider later would only touch `support-inbound`'s entry point.
- **Append-only event log**: New `support_ticket_events` table captures every lifecycle event (`ticket_created`, `user_reply`, `admin_reply`, `status_changed`, `priority_changed`, `investigation_requested`, `investigation_completed`) with a `source` discriminator (`widget` / `dashboard` / `email` / `system`). This is the integration point for the future AI-investigation handler and any other event-driven downstream (Slack, analytics, audit).
- **Investigation scaffolding is forward-compatible**: `investigator` column is a CHECK-constrained enum that already includes `'claude-code'`, `'human'`, `'automated-check'`. Status column covers the full lifecycle (`pending` → `running` → `completed` / `failed` / `skipped`). Adding the real runner is a code-only change.
- **Shared helpers**: `supabase/functions/_shared/gmail.ts` (OAuth refresh-token flow, message listing, base64url decoding, MIME tree walk) and `supabase/functions/_shared/supportEvents.ts` (event emit, ticket-ID extraction, quoted-reply stripping) keep edge functions thin.
- **Internal-trust bypass in support-notify**: `support-inbound` calls `support-notify` with the service_role bearer token to trigger user_reply echoes. support-notify now detects service_role callers and treats them as trusted system-level without requiring a user session.

**New Tables:**
- `support_ticket_events` — append-only event log (admin-read-only RLS, service_role writes)
- `support_ticket_investigations` — AI/human investigation records (realtime enabled for live dashboard updates)
- `support_gmail_sync_state` — singleton polling watermark for operational visibility

**Configuration Required Before Live Use:**
- Google Cloud Console: enable Gmail API on a project, create OAuth 2.0 Desktop-app credentials, grant `https://www.googleapis.com/auth/gmail.modify` scope
- Run `deno run --allow-net scripts/gmail-oauth.ts` once to obtain the offline refresh token
- Supabase Edge Function secrets: `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, `GMAIL_REFRESH_TOKEN`, `GMAIL_MAILBOX=support@sparkplan.app`, `SUPPORT_INBOUND_SECRET` (strong random), `SUPPORT_ADMIN_AUTH_USER_ID` (admin's `auth.users.id`)
- Supabase Vault: `support_inbound_secret` (same value as the env var) and `supabase_functions_base_url` (so the pg_cron migration can read them)
- Apply migrations: `20260417_support_events_and_investigations.sql`, `20260417_support_inbound_cron.sql`
- Deploy edge functions: `support-notify` (updated), `support-inbound` (new), `support-investigate` (new stub)

**Files Created:**
- `supabase/migrations/20260417_support_events_and_investigations.sql` — event log + investigations + Gmail sync state
- `supabase/migrations/20260417_support_inbound_cron.sql` — pg_cron schedule + pg_net call
- `supabase/functions/_shared/gmail.ts` — Gmail API REST helpers
- `supabase/functions/_shared/supportEvents.ts` — shared event emit + email parsing
- `supabase/functions/support-inbound/index.ts` — Gmail polling handler
- `supabase/functions/support-investigate/index.ts` — AI-investigation stub
- `scripts/gmail-oauth.ts` — one-shot OAuth bootstrap

**Files Modified:**
- `supabase/functions/support-notify/index.ts` — plus-addressed `Reply-To`, service_role internal-trust path, new `user_reply` payload type
- `lib/database.types.ts` — added 3 new table types

---

## 2026-04-16: In-App Support System (Phase 3.2)

**New Features:**
- **In-app support ticket system**: Users open tickets from a floating support bubble (bottom-left). Tickets capture category, subject, message, optional image attachments (up to 5), current page URL, plan tier, and browser info. Admin replies from the Admin Panel "Support" tab; threaded replies appear in the widget. No more mailto: hand-off — the entire conversation stays in-app.
- **Email notifications via Resend**: New ticket → `support@sparkplan.app` (with reply-to set to the user for quick email replies); admin reply → user's registered email with "continue in SparkPlan" CTA; status changes (open / in_progress / resolved / closed) → user email with a branded status badge.
- **Unread-reply badges**: Red badges appear on the floating bubble, the "My tickets" tab, and each ticket row when the admin has replied since the user last opened the ticket. Opening a ticket (or receiving a reply while the ticket is already open) clears it. Implementation uses a per-ticket `user_last_seen_at` high-water mark rather than per-reply read receipts.
- **Realtime sync**: Supabase postgres_changes subscriptions on both `support_tickets` and `support_replies` — new admin replies show up instantly with the badge incremented without refresh.
- **Admin Support Panel**: List / filter / search tickets by status or email; set priority (low / normal / high / urgent); set status; compose replies inline; view full user thread with image attachments rendered via signed URLs.

**Bug Fixes:**
- **"permission denied for table users" on ticket insert**: Root cause was admin RLS policies subquerying `auth.users`, but the `authenticated` role has no SELECT grant on that table. Because policies are OR-combined, every user (not just admins) hit the error. Fixed by switching admin checks to `(auth.jwt() ->> 'email') = 'augustovalbuena@gmail.com'`, which reads the email claim from the JWT instead of joining against auth.users. Applied to support_tickets, support_replies, and storage.objects.
- **Support bubble overlap**: Floating bubble position changed from `md:left-6` to `md:left-[17rem]` so it sits past the 16rem sidebar instead of covering "Sign Out" / "Account Settings".
- **Widget title readability**: Forced `text-white` on the heading (was reading as dark green on the dark-green gradient).

**Files Created:**
- `components/SupportWidget.tsx` — Floating bubble + form + history + threaded reply view
- `components/AdminSupportPanel.tsx` — Admin ticket dashboard
- `hooks/useSupportTickets.ts` — Supabase CRUD + realtime + unread computation
- `supabase/functions/support-notify/index.ts` — Resend edge function (new_ticket / admin_reply / status_changed)
- `supabase/migrations/20260416_support_tickets.sql` — Tables + RLS + storage bucket
- `supabase/migrations/20260416_fix_support_rls_use_jwt.sql` — JWT-claim admin policy fix
- `supabase/migrations/20260416_support_tickets_last_seen.sql` — Unread watermark column + restricted UPDATE grant

**Files Modified:**
- `App.tsx` — Mount SupportWidget + lazy-load AdminSupportPanel behind AdminPanel tab
- `components/AdminPanel.tsx` — New "Support" tab wiring
- `lib/database.types.ts` — support_tickets / support_replies / user_last_seen_at
- `lib/validation-schemas.ts` — Ticket form schemas
- `lib/toast.ts` — Support-flow toast messages
- `lib/dataRefreshEvents.ts` — Support entity refresh events

**Edge Functions Deployed:**
- `support-notify` v3 (via MCP `deploy_edge_function`)

---

## 2026-04-15: Commercial Load Calculator UX + Export

**New Features:**
- **PDF export from Commercial Load Calculator**: Submittal-quality report with project info, service sizing summary (main breaker / bus / utilization), itemized load breakdown with NEC refs, service sizing math, input parameters (HVAC/Motors/Kitchen/Special), warnings, NEC calculation notes, and a signature block. Single-page layout that flows naturally — small projects render on 1 sheet, dense projects expand to 2–3.
- **CSV export from Commercial Load Calculator**: Structured multi-section CSV (project info, service sizing, breakdown, inputs per category, warnings, notes). RFC 4180-compliant with UTF-8 BOM so Excel correctly renders Φ and ⚠️ symbols. Includes testable pure `buildCommercialLoadCSV()` helper.
- **Manual override of main breaker + bus rating** in the Recommended Service Sizing card: dropdown picks filtered to valid sizes (OCPD ≥ calculated amps, bus ≥ effective main breaker), utilization and color recalc live, "↺ Auto" resets to NEC-computed default. Overrides are tagged in both PDF and CSV exports with the NEC-auto value for audit trail.
- **Motor FLA auto-populate** from NEC 2023 Tables 430.248 (single-phase) and 430.250 (three-phase) when HP/voltage/phase changes. Manual edits are preserved until any driver input changes again. NEC reference value shown as a hint below each FLA field with a "Reset to NEC" button when overridden.

**Bug Fixes:**
- **Number input UX**: Fixed two long-standing bugs affecting all 15 number inputs in the Commercial Load Calculator: users couldn't clear the field to empty (Number('') coerced to 0 and snapped back) and typing produced leading zeros (e.g., "10" rendered as "010"). New reusable `<NumberInput>` component buffers typing as a local string, allowing empty/partial states mid-typing and normalizing on blur.
- **Riser / one-line diagram voltage label**: The UTIL symbol and "…V …Φ Service" badge in the top-left corner of the diagram were hardcoded to read `project.serviceVoltage` / `project.servicePhase`. Creating an MDP at a different voltage (e.g. 480V) left the labels stuck at the project default (e.g. 208V). Now derives from the MDP (`is_main: true`) when present, falling back to the project-level value.

**Files Created:**
- `data/nec/table-430-248-250.ts` — NEC 2023 motor full-load current tables + `getMotorFLA()` lookup with voltage-column mapping (120→115, 240→230, 480→460, 600→575)
- `components/common/NumberInput.tsx` — Reusable controlled numeric input
- `services/pdfExport/CommercialLoadDocument.tsx` — React-PDF Document component
- `services/pdfExport/commercialLoadExport.ts` — `exportCommercialLoadPDF()`, `exportCommercialLoadCSV()`, `buildCommercialLoadCSV()`

**Files Modified:**
- `components/CommercialLoadCalculator.tsx` — Manual overrides, motor FLA auto-populate, all inputs migrated to NumberInput, export buttons
- `components/OneLineDiagram.tsx` — Effective service voltage/phase derived from MDP at 4 display sites + export path
- `services/calculations/commercialLoad.ts` — Exported `STANDARD_OCPD_SIZES` and `STANDARD_SERVICE_BUS_RATINGS` for UI dropdowns
- `App.tsx` — Pass full `project` object (not just id) to CommercialLoadCalculator so exports can access metadata

---

## 2026-04-12: Stripe Live Mode & Admin Panel (Phase 3.0)

**New Features:**
- **Stripe live mode**: Migrated from test to live API keys, created live products/prices, deployed new webhook endpoint
- **Admin refund & cancel**: One-click refund of latest payment + subscription cancellation from admin panel
- **Trial expiration UI fixes**: FeatureGate now uses `effectivePlan` (not `plan`) so expired trials show "Free" correctly; fixed invisible "View Plans" button CSS
- **Branded email template**: SparkPlan-branded confirmation email with trial info and feature list
- **SMTP setup guide**: Step-by-step Resend + Vercel DNS configuration

**Files Created:**
- `supabase/functions/stripe-refund/index.ts` — Admin-only refund edge function
- `supabase/email-templates/confirmation.html` — Branded signup email
- `supabase/email-templates/SETUP.md` — Resend SMTP setup guide

**Files Modified:**
- `components/AdminPanel.tsx` — Refund button, confirmation dialog
- `components/FeatureGate.tsx` — `effectivePlan` fix for expired trials
- `components/TrialBanner.tsx` — Button visibility CSS fix

**Edge Functions Deployed:**
- `stripe-checkout` v16, `stripe-portal` v15, `stripe-webhook` v22, `stripe-refund` v2

---

## 2026-03-08: Subscriptions & Feature Gating (Phase 2.9)

**New Features:**
- **5-tier subscription system**: Free, Starter ($29), Pro ($49), Business ($149), Enterprise (custom)
- **Stripe Checkout**: Edge function creates checkout sessions with promo code support
- **Stripe Webhooks**: Handles checkout.session.completed, subscription CRUD, invoice.paid/failed
- **Stripe Billing Portal**: Self-service subscription management
- **Feature gating**: 40+ features mapped to plan tiers via `FeatureGate` component (blocking, subtle, inline modes)
- **14-day Business trial**: Auto-created on signup, countdown banner with urgency states
- **Pricing page**: Plan cards, feature comparison table, FAQ section
- **Admin panel**: User search, plan override, create/delete users, email confirmation
- **Real-time sync**: Subscription changes propagate instantly via Supabase channels

**Files Created:**
- `hooks/useSubscription.ts` — Subscription state, feature checks, Stripe integration
- `components/PricingPage.tsx` — Pricing page with comparison table
- `components/FeatureGate.tsx` — Feature access control component
- `components/TrialBanner.tsx` — Trial countdown + promo code input
- `components/AdminPanel.tsx` — Admin dashboard
- `supabase/functions/stripe-checkout/index.ts` — Checkout session creation
- `supabase/functions/stripe-webhook/index.ts` — Webhook event handler
- `supabase/functions/stripe-portal/index.ts` — Billing portal session
- `supabase/migrations/20260105_subscriptions.sql` — Subscriptions table
- `supabase/migrations/20260212_trial_and_admin.sql` — Admin RPC functions
- `supabase/migrations/20260212_admin_user_management.sql` — User management RPCs
- `supabase/migrations/20260217_admin_confirm_user.sql` — Email confirmation RPC

---

## 2026-02-22: User Profiles & Settings (Phase 2.8)

**New Features:**
- **Profile auto-creation**: Trigger creates profile row on user signup
- **Backfill migration**: Existing auth.users get profiles automatically
- **Account Settings page** (`/settings`): Name, company, license number, contact info
- **Permit Packet auto-fill**: "Prepared By" and license fields populate from profile
- **Sidebar display name**: Shows user's name from profile in navigation

**Files Created/Modified:**
- `hooks/useProfile.ts` — Single-row profile fetch/update hook
- `components/UserProfile.tsx` — Settings page
- `supabase/migrations/20260217_profile_creation_trigger.sql` — Trigger + backfill

---

## 2026-02-08: Multi-Family Project Population (Phase 2.7)

**New Features:**
- **Auto-Generation Service**: "Apply to Project" button creates full electrical hierarchy from MF EV calculator results — MDP, meter stack, house panel, EV sub-panel, unit panels, feeders, EVEMS circuits
- **Meter Stack & Meters**: New DB schema + hooks with realtime sync
- **CT Cabinet in One-Line Diagram**: Current transformer metering visualization (both interactive and print views)
- **Meter Stack Schedule PDF**: Permit-ready meter schedule in permit packet
- **Building/Unit Relationships**: Hooks + realtime subscription for multi-family hierarchy

**Files Created/Modified:**
- `services/autogeneration/multiFamilyProjectGenerator.ts` — 3 generation modes
- `services/autogeneration/projectPopulationOrchestrator.ts` — DB insertion in FK order
- `services/pdfExport/MeterStackSchedulePDF.tsx` — Permit-ready meter schedule
- `supabase/migrations/20260208_meter_stacks.sql` — meter_stacks + meters tables

---

## 2026-02-04: NEC 220.87 Measurement Path & Smart Defaults

**New Features:**
- **NEC 220.87 Dual-Path Support**: Can now determine building load via calculation (220.87(B)) OR measurement (220.87(A))
  - 12-month utility billing input (kW demand from utility records)
  - 30-day load study input (continuous metering data)
  - Measurement path often shows 30-50% MORE available capacity
- **Building Type Presets**: Smart defaults for common building types
  - Studio apartments, 1BR, 2BR, condos, townhomes, senior living
  - Auto-fills typical sq ft, common area loads, service size
  - "Don't know the details? Select building type" workflow
- **Documentation Updates**:
  - `STRATEGIC_ANALYSIS.md` refocused on Multi-Family EV only
  - `VALIDATION_ANALYSIS.md` updated with NEC 220.87 findings
  - Data collection guide for contractors added

**Files Modified:**
- `services/calculations/multiFamilyEV.ts` - NEC 220.87 measurement path logic
- `components/MultiFamilyEVCalculator.tsx` - Building presets UI, load method selector
- `services/pdfExport/MultiFamilyEVDocuments.tsx` - Shows load determination method

---

## 2026-01-31: Multi-Family EV Bug Fixes & Merge

**Branch**: `feature/multi-family-ev` → Merged to `main`

**Critical EVEMS Bug Fixes:**
- Bug #1: EVEMS showed fewer max chargers than direct connection (backwards!)
  - Added `directAlreadySufficient` check
  - Fixed missing variable references (`canAccommodateAllWithEVEMS`, `maxChargersWithEVEMS`)
- Bug #2: kW per charger exceeded physical charger limits (showed 11.4 kW for 32A @ 240V = 7.68 kW max)
  - Added cap at charger's physical maximum: `Math.min(perEVSEMaxKW, theoreticalKWPerCharger)`

**UI Cleanup:**
- Removed Cost Comparison card from calculator

**Commits:** `97ef322`, `5ed2640`, `4578565`, `68da43a`

---

## 2026-01-21: Multi-Family EV Calculator (Phase 2.5)

**New Features:**
- Multi-Family EV Readiness Calculator implementing NEC 220.84 + 220.57 + 625.42
- Building profile inputs (dwelling units, sq ft, common areas)
- EV charger configuration (Level 1/2, amps, chargers per unit)
- Itemized common area loads with NEC demand factors (220.42, 220.44, 620.14, 430.24)
- Building demand analysis with tiered demand factors
- EV capacity scenarios (with/without EVEMS load management)
- Service upgrade recommendation (none/panel-only/full-service)
- 3-page professional PDF export for city permits
- Integrated into Permit Packet Generator

**Files Created:**
- `services/calculations/multiFamilyEV.ts` (1400+ lines)
- `components/MultiFamilyEVCalculator.tsx` (~1100 lines)
- `services/pdfExport/MultiFamilyEVDocuments.tsx` (692 lines)
- `services/pdfExport/multiFamilyEVPDF.tsx` (84 lines)

---

## 2026-01-15: Feeder Sizing Bugs & UI Improvements

**Commit**: `8f80285`

**Bug Fixes:**
- Fixed transformer source → panel destination dropdown
- Added `getValidPanelDestinationsFromTransformer()` for connectivity validation
- Moved continuous load % slider to load-based sizing only (NEC 215.2(A)(1))
- Fixed transformer destination load aggregation

**UI Improvements:**
- Compact feeder and short circuit cards (50% height reduction)
- Cross-component feeder refresh via custom events

---

## 2026-01-12: AI Chatbot Enhancement & Tools

**New Action Tools:**
- `add_circuit`, `add_panel`, `fill_panel_with_test_loads`, `empty_panel`, `fill_with_spares`

**Read/Check Tools:**
- `get_project_summary`, `check_panel_capacity`, `calculate_feeder_voltage_drop`
- `check_conductor_sizing`, `check_service_upgrade`, `run_quick_inspection`

---

## 2025-12-30: UI/UX Improvements - Issues #24-27

**Issue #24: One-Line Diagram Separation**
- Added `diagramOnly` prop to OneLineDiagram component

**Issue #25: Inline Circuit Addition**
- Inline "+ Add Circuit" row in panel schedule table
- Comprehensive slot validation with multi-pole support

**Issue #26: Circuit Design Layout**
- 2-column layout (320px sidebar + 1fr diagram)
- Sticky diagram stays visible while scrolling

**Issue #27: Site Visit Status + Calendar Integration**
- Status dropdown: Scheduled ↔ In Progress ↔ Completed ↔ Cancelled
- Auto-sync with calendar events

---

## 2025-12-26: Python AI Backend Deployed

**URL**: https://neccompliance-production.up.railway.app

- Python FastAPI backend deployed to Railway
- 4 Pydantic AI agents operational
- Supabase integration configured
- Gemini AI 2.0 connected
- Real-time WebSocket subscriptions enabled

---

## 2025-12-20: Agentic PM System - Phase 0

- RFI Tracking with AI PDF extraction (Gemini Vision)
- Site Visit Logging with drag-and-drop photo upload
- Open Items Dashboard (cross-project aggregation)
- Calendar/Timeline with events, deadlines, meetings

---

## 2025-12-17: Service Upgrade Wizard

**Critical Compliance Fix:** Added 125% multiplier for calculated/manual loads per NEC 220.87
- Four determination methods: Utility Bill, Load Study, Calculated, Manual
- Only actual measurements skip 125% multiplier

---

## 2025-12-16: Short Circuit Calculator

- Service conductor parameters (real-world distance modeling)
- Critical bug fix: 3-phase impedance multiplier (was 40% underestimated)
- Calculation tracking system with results viewer
- PDF export (single calculation or full system report)
- Engineering accuracy per IEEE 141 (Red Book)
