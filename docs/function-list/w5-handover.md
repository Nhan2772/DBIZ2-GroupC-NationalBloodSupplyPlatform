# W5 Baseline and handover: National Blood Supply Chain Platform (NBSP)

Lesson 5 (block W5). The baseline every later lesson and DBIZ3 refer to.

## 1. Three scenarios

| Scenario | Person-hours | Cost (VND) | Role in the cash-flow analysis (W6) |
|---|---|---|---|
| Pessimistic: Must only | 170.2 | 47.460.000 | Lowest investment; delivers only the committed operating spine |
| Base: Must + Should | 229.0 | 63.300.000 | The client figure; base cash flow (Session 8 / NPV baseline) |
| Optimistic: full scope | 287.2 | 79.460.000 | If the Could pool is never consumed as contingency |

The MoSCoW tiers are the three scenarios. No invented ±20% scenario is added.

The Pessimistic scenario is a cost floor, not a release that can run on its own: without FR-01-09 (Should) the Dept cannot close a Pending request for a reason other than No eligible stock (Cancelled by hospital, Request data incorrect, Other), and the outage procedure of ADR-009 needs FR-01-09 and FR-02-07 (Should). FR-01-09 is therefore the first Should item built in DBIZ3, right after the Must items. Its priority is not raised: as Must it would take the Must share to 61.1%, above the 60% limit (W2). Figures are the W2 v3 roll-up (04/12/2026); the v2 figures were 162.2 h / 45.160.000, 217.6 h / 60.080.000 and 275.8 h / 76.240.000 VND, and the v1 figures 156.8 h / 43.740.000, 210.2 h / 58.160.000 and 270.4 h / 74.820.000 VND.

## 2. Assumptions

| Assumption | Value | Source |
|---|---|---|
| Junior / Senior / Expert rate | 200.000 / 300.000 / 400.000 VND per hour | Class Parameters §3 (class-fixed labour rate) |
| AI leverage FE / BE / INT | 0.35 / 0.7 / 1.0 | Class Parameters §2 |
| Verification factor precise / vague | 0.15 / 0.4 | Class Parameters §4 |
| Hours per function point (cross-check only) | 3 | Class Parameters §5 |
| Team capacity | 300 person-hours | Class Parameters §6 (hard project capacity) |
| Money contingency | 0% (none added; the Could scope already acts as contingency) | Class Parameters §8 |

## 3. tasks.md seed (effective priority Must)

Risk order: 1 = INT (integration / external dependency), 2 = BE (backend / state logic), 3 = FE (frontend). DBIZ3 starts with the riskiest rows, so unknowns are touched early rather than left to the end. All 33 Must L3 items are listed (170.2 person-hours).

| L3 ID | Layer | Person-hours | Risk order |
|---|---|---|---|
| FR-01-03-INT | INT | 9.2 | 1 |
| FR-02-05-INT | INT | 9.2 | 1 |
| FR-03-05-INT | INT | 9.2 | 1 |
| FR-03-06-INT | INT | 4.6 | 1 |
| FR-01-01-BE | BE | 6.8 | 2 |
| FR-01-02-BE | BE | 6.8 | 2 |
| FR-01-03-BE | BE | 13.6 | 2 |
| FR-01-04-BE | BE | 3.4 | 2 |
| FR-01-05-BE | BE | 6.8 | 2 |
| FR-01-06-BE | BE | 3.4 | 2 |
| FR-01-07-BE | BE | 3.4 | 2 |
| FR-01-08-BE | BE | 3.4 | 2 |
| FR-02-01-BE | BE | 6.8 | 2 |
| FR-02-05-BE | BE | 3.4 | 2 |
| FR-03-05-BE | BE | 6.8 | 2 |
| FR-03-06-BE | BE | 6.8 | 2 |
| FR-03-07-BE | BE | 6.8 | 2 |
| FR-03-08-BE | BE | 3.4 | 2 |
| FR-04-01-BE | BE | 6.8 | 2 |
| FR-04-02-BE | BE | 6.8 | 2 |
| FR-04-03-BE | BE | 6.8 | 2 |
| FR-01-01-FE | FE | 4.0 | 3 |
| FR-01-02-FE | FE | 2.0 | 3 |
| FR-01-03-FE | FE | 4.0 | 3 |
| FR-01-04-FE | FE | 4.0 | 3 |
| FR-01-05-FE | FE | 2.0 | 3 |
| FR-01-06-FE | FE | 2.0 | 3 |
| FR-01-08-FE | FE | 2.0 | 3 |
| FR-02-01-FE | FE | 4.0 | 3 |
| FR-03-06-FE | FE | 4.0 | 3 |
| FR-03-07-FE | FE | 4.0 | 3 |
| FR-04-01-FE | FE | 2.0 | 3 |
| FR-04-02-FE | FE | 2.0 | 3 |

## 4. Open questions for the client

Carry each question back into its owning feature specification.

| # | Question | Blocking? | Owning feature | Default applied |
|---|---|---|---|---|
| 1 | Exactly how many days before expiry qualifies a unit as "near-expiry"? | No | F-02 | Keep the expiry window configurable; do not hard-code a day count until NBC confirms it. |
| 2 | What response deadline should a hospital receive for a data-verification request? | No | F-03 | Use a configurable deadline, at the latest the forecast cut-off of the period (BR-11); overdue logic is implemented without fixing the duration in code. |
| 3 | What exact schedule/time defines the forecast cut-off for unresolved demand records? | Yes | F-03 | Configurable per blood product (BR-11). Example used until NBC answers (red blood cells): weekly period; plan deadline Wednesday 17:00, cut-off Friday 17:00, review deadline Saturday 12:00 of the week before. Unresolved records are excluded at the cut-off (FR-03-08). |
| 4 | Which anomaly rules and thresholds are approved for clinical-demand validation? | Yes | F-03 | Implement the rule engine as configurable; business thresholds remain pending analyst/NBC confirmation. |
| 5 | Which blood products can a hospital request (for example whole blood, red cells, platelets, plasma)? | No | F-01 | CLOSED 04/12/2026: release 1 enables red blood cells in every bag volume (BR-01); other products follow (W0 Table 3). See question 13. |
| 6 | What stock threshold applies to each blood type for the below-threshold alert? | No | F-02 | Load NBC's current reorder levels at deployment. There is no NBSP screen to edit thresholds (decided 06/11/2026); the NBSP administrator changes them with the administrator script (W0 Table 3, FR-04-02). |
| 7 | Who supplies each hospital's opening balance, and in what format? | No | F-02 | The project team imports it at go-live (stock count of NBC units) through the FR-02-07 service (costed in FR-02-07-BE); afterwards Hospital Staff correct stock with a stock count (FR-02-07). The onboarding effort itself (collecting the counts from 180+ hospitals, creating accounts, training) is not in W2; W6 "Other one-time cost". |
| 8 | May the Dept override the FEFO unit proposal when dispatching? | No | F-01 | CLOSED 04/12/2026 (BR-09): NBSP proposes units in FEFO order and the Dept can change the selection; the chosen units are recorded. |
| 9 | How far ahead do hospitals fix their elective surgery lists, and how many days does NBC need to act on a forecast? (sets the cut-off of question 3 and the date window of BR-11) | Yes (with question 3, which it sets) | F-03 | Configurable cut-off; plans accepted for the open and the next forecast period (BR-11). |
| 10 | Does the Blood Management Software API return data per unit (unit ID, blood type, product, bag volume, expiry date, storage location, status), how often may NBSP call it, and is it available 24/7? | Yes (before DBIZ3 starts) | F-01, F-02 | Assumed per unit, as in AD-UC-08 and SD-UC-10. If it returns totals only, the Dept scans or types the unit IDs when dispatching (same AD step) and FR-02-03 (Could) is dropped. Risk order 1 (FR-01-03-INT, FR-02-05-INT). |
| 11 | Does the Dept accept issuing the dispatched units in the Blood Management Software after approving them in NBSP (NBSP never writes to the BMS)? | No | F-01 | Yes: the confirmation shows the unit IDs to scan or check in the BMS (W0 Table 3, ADR-003). |
| 12 | Will the Dept phone the hospital when an Emergency or Urgent request is Not approved? | No | F-01 | Yes; Periodic requests are read on S-F01-02 (W0 Table 3). |
| 13 | Over the last 12 months, how many red-cell bags of each volume (250, 350, 450 ml) and how many platelet units did NBC issue? (from the BMS) | No | F-01, F-03 | Release 1: red blood cells in every volume; platelets in a later release with their own forecast period (BR-11, W0 Table 3). |

## 5. Before DBIZ3 starts

- NBC has answered the blocking questions 3, 4, 9 and 10 above, and the answers are carried into their owning documents.
- W6 is recalculated: benefits for red blood cells only (questions 5 and 13) and the one-time onboarding cost (question 7). Until then NPV, IRR and payback are provisional.
- The Screen Specs follow W0 BR-04, BR-11 and FR-02-07 of 04/12/2026 (usage flow, UI conventions, screen list and screen transitions were aligned on 04/12/2026): S-F02-01 element 74 lets Hospital Staff correct the stock with a stock count instead of asking the NBSP administrator; S-F02-02 no longer links to the withdrawn S-F03-01; S-F03-02 shows the demand data of a period as BR-11 defines it. S-F01-04 already draws the "unit taken by another request" error of BR-04.
