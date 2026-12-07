# Activity Diagram: AD-UC-05 Log Surgical Schedules with Blood Demand

| Field | Value |
|---|---|
| AD ID | `AD-UC-05` |
| Use case | `UC-05 Log Surgical Schedules with Blood Demand` |
| Feature | `F-03 Clinical Demand & Forecasting` (W0 Table 2) |
| Primary actor | Hospital Staff |
| Lanes | Hospital Staff · NBSP |
| Inputs (L3-L5) | Context Diagram · Use Case Diagram · Sequence: `SD-UC-05` (v3.1) · W1 row FR-03-01 · W0 BR-11, Table 3 |
| Trigger | Hospital Staff has the planned blood demand of a coming day (scheduled surgeries) or a periodic transfusion plan, and logs it before the plan deadline of the forecast period that contains that day (BR-11); the plan deadline comes before the forecast cut-off |
| Preconditions | Hospital Staff is logged in with a hospital account (UC-06) |
| Success end state | The daily total (or the periodic transfusion plan) is saved as an input for the blood forecast, and Hospital Staff has seen a confirmation |
| Failure end state(s) | None in the current flow: invalid data loops back to re-entry until the data is valid (see Open question 2) |
| FRs covered | `FR-03-01` |
| Business rules applied | `BR-11` (daily total per hospital, date, blood type and blood product, not per surgery; date window; entry before the plan deadline) |
| Version / status | v0.3.2 · Reviewed (04/12/2026, text only, no node or flow changed: screen is S-F02-01, S-F03-01 withdrawn) |
| Author | Nguyen Minh Anh |

## 1. Diagram

```mermaid
swimlane-beta TB
  subgraph STF["Hospital Staff"]
    start@{ shape: sm-circ }
    a1("Select plan type")
    a2("Enter the planned date, blood type, blood product and total units for that day (periodic: also number of patients and cycle)")
    a3("Correct plan details")
    a4("See confirmation")
    stop1@{ shape: fr-circ }
  end
  subgraph SYS["NBSP"]
    m1{" "}
    s1("Validate the plan against BR-11 (FR-03-01)")
    q1@{shape: text, label: "Plan valid and its forecast period still open?"}
    d1{" "}
    s2("Show the reason and request re-entry (FR-03-01)")
    s3("Save the daily total as forecasting input (FR-03-01)")
    o1["Plan [Saved]"]
    s4("Show confirmation (FR-03-01)")
  end
  start --> a1 --> a2 --> m1 --> s1 --> d1
  q1 ~~~ d1
  d1 -->|"[no]"| s2 --> a3 --> m1
  d1 -->|"[yes]"| s3 --> o1 --> s4 --> a4 --> stop1
```

Reading notes:

- The decision question is a separate text node (`q1`) placed next to the empty diamond `d1`, as in the course worked example. If `q1` is drawn far from the diamond, move the `q1 ~~~ d1` line or put the question text on the flow into `d1`.
- **One line per day, not per surgery (BR-11).** If three surgeries on 08/12/2026 each need 2 units of O+ red blood cells, Hospital Staff enter one line: 08/12/2026, O+, red blood cells, 6 units. NBSP stores no data about single surgeries or patients. This is the same level as the demand records the analyst reviews in UC-13 (one record per hospital, day and blood group).
- **When to enter (BR-11).** The planned date must be after today and inside the forecast period that is open or the next one. The plan of a period must be entered, or changed, before the plan deadline of that period; a second entry for the same date, blood type and product replaces the first. The plan deadline is fixed, known in advance and earlier than the forecast cut-off, so the analyst reviews the demand data after all plans are in (UC-13). The schedule is configurable per blood product (W0 Table 3; W5 question 3). "Period still open" in d1 means: its plan deadline has not passed.
- Plan type is either **scheduled surgery** (date, blood type, blood product, total units of the day) or **periodic transfusion** (the same fields plus number of patients and cycle in days). Both follow the same flow, so they are one action "Enter plan details" and not two branches.
- Emergency surgeries are not planned and are not entered here; actual use, including emergencies, is recorded in UC-04.
- Hospital information systems (HIS) are not connected in release 1 (W0 Table 3): the hospital enters the daily total in NBSP.
- The confirmation comes after the save, so Hospital Staff is never told "saved" before it is true. `SD-UC-05` v3 draws it in the same order.
- The Hospital Database and the Forecasting Engine are not lanes: the database is inside the system, and the Forecasting Engine has no message in `SD-UC-05`.

## 2. Node trace

| Node | Kind | Text | Traces to |
|---|---|---|---|
| s1 | Action | Validate the plan against BR-11 | FR-03-01, BR-11 |
| d1 | Decision | Plan valid and its forecast period still open? (question drawn outside the diamond as text node q1) | FR-03-01, BR-11 |
| s2 | Action | Show the reason and request re-entry | FR-03-01 |
| s3 | Action | Save the daily total as forecasting input | FR-03-01 |
| s4 | Action | Show confirmation | FR-03-01 |

## 3. Branches and acceptance tests

Values are examples (W0 BR-11). The forecast period is assumed weekly (Monday to Sunday), with the plan deadline on the Wednesday before at 17:00 and the forecast cut-off on the Friday before at 17:00; the real schedule is configurable.

| Branch | Given | When | Then |
|---|---|---|---|
| d1 [yes] | Today is 01/12/2026. Hospital Staff chose "scheduled surgery" and entered 08/12/2026, O+, red blood cells, 6 units | NBSP validates the plan | The daily total is saved as a forecasting input, the plan is in state Saved, and the confirmation is shown |
| d1 [yes] | Today is 01/12/2026. Hospital Staff chose "periodic transfusion" and entered 07/12/2026, A+, red blood cells, 2 units, 12 patients, cycle 14 days | NBSP validates the plan | The plan is saved as a forecasting input, the plan is in state Saved, and the confirmation is shown |
| d1 [no] | Hospital Staff chose "scheduled surgery", left the date empty and entered 0 units | NBSP validates the plan | Nothing is saved, the reason is shown for each field, and Hospital Staff is asked to re-enter the details |
| d1 [no] | Today is 01/12/2026. Hospital Staff entered 28/11/2026 (a past date) | NBSP validates the plan | Nothing is saved; the reason says that past use is recorded in blood usage (UC-04) |
| d1 [no] | Today is 01/12/2026. Hospital Staff entered 20/01/2027 (beyond the next forecast period) | NBSP validates the plan | Nothing is saved; the reason gives the latest date that can be entered |
| d1 [no] | Today is Thursday 03/12/2026; the plan deadline for the week 07/12 to 13/12 was Wednesday 02/12/2026 17:00. Hospital Staff entered 08/12/2026 | NBSP validates the plan | Nothing is saved; the reason says the plan deadline of that forecast period has passed |

## 4. Object states used

| Object | States in this diagram | Full state list (all diagrams) |
|---|---|---|
| Surgical schedule / transfusion plan | Saved | Saved. Whether a plan of a closed period gets its own state depends on open question 6 |

## 5. Screens touched

| Actor action | Screen ID |
|---|---|
| Select plan type, enter and correct plan details, see confirmation | S-F02-01, tab "Nhu cầu theo kế hoạch" (S-F03-01 withdrawn and merged into S-F02-01, Screen List of 04/12/2026) |

## 6. Open questions

| # | Question | Blocking? | Default applied |
|---|---|---|---|
| 1 | RESOLVED 29/11/2026: FR-03-01, BR-11 and the feature ID are filled in from W0 and W1 | No | Closed |
| 2 | [NEEDS CLARIFICATION: can Hospital Staff cancel instead of re-entering after an error? The sequence diagram has no cancel] | No | No cancel; loop until valid |
| 3 | [NEEDS CLARIFICATION: is "Show updated plan list" part of the use case or a screen detail?] | No | Left out of the diagram |
| 4 | [NEEDS CLARIFICATION: lane name. The sequence diagram uses "NBSP"; confirm it matches the system name on the Context Diagram] | No | Name from `SD-UC-05` |
| 5 | RESOLVED 29/11/2026 (lecturer feedback): validation rules are BR-11 (daily total, whole number of 1 or more; date after today, within the open or the next forecast period; before the plan deadline, revised 04/12/2026) | No | Closed |
| 6 | [NEEDS CLARIFICATION: after the plan deadline, may Hospital Staff still change the plan of a closed period (kept as a new version, not used by the forecast already run), or is it locked?] To: team | No | Locked: a closed period cannot be changed |
| 7 | [NEEDS CLARIFICATION: is a periodic transfusion plan spread into daily totals by NBSP (one total per session date of the cycle), or stored as one plan and read as such by the forecast?] To: team | No | Stored as one plan |
| 8 | [NEEDS CLARIFICATION: cut-off schedule and how far ahead hospitals fix their elective surgery lists] To: client | No | Configurable cut-off (W5 questions 3 and 9) |

## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Renders on mermaid.live | Not yet run | | |
| Every decision has guards on all outgoing flows, no overlap, no gap | Pass | | |
| No action has two incoming flows (merge used instead) |Pass | | |
| Every fork has a matching join | No fork used | | |
| Every system action cites an FR | Pass | | |
| Every FR of this use case appears in the diagram | Pass (1 of 1) | | |
| Lane names match the Context Diagram and the use case actors; no Web App, API or database lanes | Pending Context Diagram check | | |
| Related sequence diagram uses the same names and FR IDs; its alt fragments appear here as decisions | alt [valid] / [invalid] = d1 | | |
| AI critic prompt run, findings resolved or logged as open questions | Open questions 1 and 5 closed; 6, 7 and 8 added | | |

## 8. Change log

Earlier versions, moved from the header on 06/12/2026 (wording unchanged):

- v0.3.1, 04/12/2026, text only, no node or flow changed: entry limit is the plan deadline of BR-11, not the forecast cut-off; test values adjusted
- v0.3, 02/12/2026: a2 lists the periodic-transfusion fields, as in SD-UC-05 v3
