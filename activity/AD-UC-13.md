# Activity Diagram: AD-UC-13 Validate Clinical Demand Data

| Field | Value |
| :---- | :---- |
| AD ID | `AD-UC-13` |
| Use case | `UC-13 Validate Clinical Demand Data` |
| Feature | `F-03 Clinical Demand & Forecasting` |
| Primary actor | NBC Forecasting Analyst |
| Lanes | NBC Forecasting Analyst · NBSP · Hospital Staff |
| Inputs (L3-L5) | Context Diagram (Fig. 2) · Use Case Diagram (Fig. 3) · Sequence: `SD-UC-13` (Fig. 16) · `AD-UC-14` v1.1 · Initial anomaly detection rules (UC list assumption) · W1 rows FR-03-02, FR-03-03, FR-03-08, FR-04-04 (cross-reference: FR-03-04, FR-04-03) |
| Trigger | The analyst selects a hospital, a date range and a blood group. A second, time-based trigger is the forecast cut-off |
| Preconditions | The analyst is signed in (UC-12) with analyst permissions (FR-04-03). Demand data (usage, transfusion-patient counts, scheduled demand) exists for the selected range, already aggregated by hospital, day and blood group |
| Success end state | Every flagged record has a final status (Accepted or Excluded) and the demand period is Finalised, so only reviewed data goes on to forecasting. Model-specific preprocessing is not part of this use case (it belongs to the forecast generation, FR-03-05) |
| Failure end state(s) | (a) No record is flagged: the period is Finalised with nothing to decide. (b) A record is still unresolved at the forecast cut-off: it is excluded from forecasting and flagged, then the period is Finalised |
| FRs covered | `FR-03-02` · `FR-03-03` · `FR-03-08` · `FR-04-04` · cross-reference `FR-03-04` (UC-14) · `FR-04-03` not drawn (precondition, non-countable) |
| Business rules applied | Initial anomaly detection rules from the UC list: Missing Data, Invalid Value, Spike, Inconsistency, Duplicate, Late Entry (no BR IDs yet; final rules are open question 2). One verification request per record (proposed, open question 12) |
| Version / status | v0.10 · Draft (29/11/2026: v0.9 changes after lecturer review: one end node, loop check merged into d1, Overdue branch removed, analyst no longer waits for the hospital. v0.10: reading note on why the analyst decides after a hospital response; FR-03-03 EARS v4 written in W1, open question 13) |
| Author | Owner of F-03 in W0 (name to confirm) |

## 1. Diagram

```mermaid
swimlane-beta TB
  subgraph ANA["NBC Forecasting Analyst"]
    start@{ shape: sm-circ }
    a1("Select hospital, date range and blood group")
    a2("Review flagged record, reason and hospital response if any")
    d2{"Analyst decision?"}
  end
  subgraph SYS["NBSP"]
    s1("Display demand data and flag records that violate configured rules, with reason (FR-03-02)")
    m1{" "}
    d1{"Record status?"}
    s3("Store Accepted status with note and append audit record (FR-03-03, FR-04-04)")
    s4("Store Excluded status and append audit record (FR-03-03, FR-04-04)")
    s5("Store verification request, notify hospital, mark record Pending Verification and append audit record (FR-03-03, FR-04-04)")
    w1>"Verification result received"]
    t2@{ shape: hourglass }
    s7("Exclude unresolved records from forecasting, flag them and append audit record (FR-03-08, FR-04-04)")
    m5{" "}
    s8("Mark demand period Finalised (FR-03-08)")
    stop@{ shape: fr-circ }
  end
  subgraph HOS["Hospital Staff"]
    h1("Handle verification request (AD-UC-14)")
  end
  start --> a1 --> s1 --> m1 --> d1
  d1 -->|"[record awaiting decision]"| a2 --> d2
  d1 -->|"[only Pending Verification records left]"| w1
  d1 -->|"[no unresolved record]"| m5
  d2 -->|"[accept]"| s3 --> m1
  d2 -->|"[exclude]"| s4 --> m1
  d2 -->|"[request verification, not requested before]"| s5 --> m1
  w1 --> m1
  s5 -.->|"signal: verification request"| h1
  h1 -.->|"signal: verification result"| w1
  t2 -->|"forecast cut-off"| s7 --> m5
  m5 --> s8 --> stop
```

&nbsp;

Reading notes:

- **One end node.** Every path ends at the single activity final `stop`, after s8 marks the period Finalised. The analyst path reaches it through d1 `[no unresolved record]`; the cut-off path reaches it through s7. Both go through merge m5.
- **Cut-off (t2).** The time event has no incoming flow, so it is enabled as soon as the activity starts. If it fires first, s7 excludes every record still without a final status (not yet reviewed or still Pending Verification), the period is Finalised and the activity final ends the analyst's review. If the analyst finishes first, the activity final ends the activity and t2 no longer matters.
- **d1 is both the entry check and the loop exit.** On the first pass it answers "is any record flagged?"; after each decision it answers "is any record still unresolved?". A record is "awaiting decision" when it is flagged and has no final status and is not Pending Verification, or when its verification result has come back.
- **The analyst does not wait for the hospital.** After s5 the flow goes back to m1 and the analyst carries on with the next record. When the result comes back, the record appears again in the review list with the hospital response (UC-14 notifies the analyst). The analyst decides on it at the same a2/d2 step.
- **Waiting (w1)** happens only when every other record is decided and only Pending Verification records are left.
- **Why the analyst still decides after the hospital responds** (lecturer question: "the result is recorded, why validate again?"). It is not a second validation: the anomaly rules are not run again (open question 11) and verification cannot be requested again (guard of d2). It is one short decision on a record the analyst already reviewed, now with the hospital's answer next to it. The hospital only gives information (confirms, corrects or adds a note) and does not set the record status (AD-UC-14); the analyst is accountable for the data that goes into the forecast, and a corrected value can still be unusual (for example 40 corrected to 4 when the recent level is about 12).
- **No separate Overdue branch.** For the analyst, the result is either "hospital responded" or "no response". The deadline and the Overdue state of the request belong to AD-UC-14. With no response the analyst accepts with a note (for example "no hospital response") or excludes.
- **No repeated requests.** The `[request verification]` guard is offered only if the record has not been sent for verification before, so a record cannot loop between the analyst and the hospital (open question 12).
- **Dashed arrows are signals, not control flow.** s5 sends the request that starts AD-UC-14; AD-UC-14 sends back the result that w1 (or the review list) receives. The hospital lane has no flow final because its activity is drawn and ended in AD-UC-14.
- "Record" means one row of demand data per hospital, day and blood group.

## 2. Node trace

| Node | Kind | Text | Traces to |
| :---- | :---- | :---- | :---- |
| s1 | Action | Display demand data and flag records that violate configured rules, with reason | FR-03-02 |
| m1 | Merge | Return to the record check after each step | (structure) |
| d1 | Decision | Record status? (record awaiting decision, only Pending Verification left, no unresolved record) | FR-03-02, FR-03-03 (one decision per flagged record), FR-03-08 (no unresolved record) |
| a2 | Action (analyst) | Review flagged record, reason and hospital response if any | FR-03-03 |
| d2 | Decision | Analyst decision? (accept, exclude, request verification if not requested before) | FR-03-03 |
| s3 | Action | Store Accepted status with note and append audit record | FR-03-03, FR-04-04 |
| s4 | Action | Store Excluded status and append audit record | FR-03-03, FR-04-04 |
| s5 | Action | Store verification request, notify hospital, mark record Pending Verification, append audit record | FR-03-03, FR-04-04 |
| h1 | Action (hospital lane) | Handle verification request | AD-UC-14 (call by signal) |
| w1 | Accept event | Verification result received | FR-03-04 (cross-reference, UC-14) |
| t2 | Time event | Forecast cut-off | FR-03-08 |
| s7 | Action | Exclude unresolved records from forecasting, flag them and append audit record | FR-03-08, FR-04-04 |
| m5 | Merge | Join the analyst path and the cut-off path | (structure) |
| s8 | Action | Mark demand period Finalised | FR-03-08 |

## 3. Branches and acceptance tests

| Branch | Given | When | Then |
| :---- | :---- | :---- | :---- |
| d1 [record awaiting decision] (first pass) | Hospital A, 01-07 Oct 2026, blood group O+; the record of 03 Oct shows usage = -2 | The analyst selects the hospital, range and group | The record is flagged with reason "Invalid Value" and the analyst reviews it |
| d1 [record awaiting decision] (result returned) | The record of 04 Oct was sent for verification; the hospital corrected 40 to 14 on 12 Oct | The analyst opens the review list | The record is shown again with the hospital response and the prior value; "request verification" is not offered |
| d1 [only Pending Verification records left] | 3 flagged records: 2 decided, 1 Pending Verification | The second decision is stored | The system waits for the verification result; the analyst sees the record as waiting for the hospital |
| d1 [no unresolved record] (first pass) | Hospital A, 01-07 Oct 2026, O+; all values are valid whole numbers | The analyst selects the hospital, range and group | No record is flagged; the period is marked Finalised and the activity ends |
| d1 [no unresolved record] (after the last decision) | 3 flagged records, 2 already decided | The decision on the third record is stored | The period is marked Finalised and the activity ends |
| d2 [accept] | Record of 04 Oct flagged "Spike": usage 40 against a recent level of about 12 | The analyst accepts the record | Status Accepted is stored; an audit record holds actor, timestamp, prior value, final status and note |
| d2 [accept] (no hospital response) | The verification request for the record of 04 Oct ended without a response | The analyst accepts it with the note "no hospital response" | Status Accepted is stored with the note; audit record appended |
| d2 [exclude] | Record of 05 Oct flagged "Duplicate" | The analyst excludes the record | Status Excluded is stored and the record is left out of forecasting data; an audit record is appended |
| d2 [request verification, not requested before] | Record of 04 Oct flagged "Spike", never sent for verification | The analyst requests verification from the hospital | The request is stored, the hospital is notified, the record is marked Pending Verification, an audit record is appended and the analyst can review the next record at once |
| w1 | Only the record of 04 Oct is left, Pending Verification | The hospital confirms the value on 12 Oct (AD-UC-14) | The analyst is notified and the record returns to the review list (back to merge m1) |
| t2 → s7 → s8 (cut-off) | The record of 04 Oct is still Pending Verification and the record of 06 Oct is not yet reviewed | The forecast cut-off time is reached | Both records are excluded from forecasting, flagged, audit records are appended, the period is marked Finalised and the activity ends |

## 4. Object states used

| Object | States in this diagram | Full state list (all diagrams) |
| :---- | :---- | :---- |
| Demand record | Pending Verification, Accepted, Excluded (in the text of s3, s4, s5, s7) | Pending Verification, Accepted, Excluded (activity-index, spelled identically in UC-13, UC-14 and UC-15) |
| Demand period | Finalised (s8, FR-03-08) | Finalised (used as trigger of FR-03-05 and UC-15) |
| Verification request | Not used here (Open, Responded, Overdue are owned by AD-UC-14) | Open, Responded, Overdue (activity-index) |

## 5. Screens touched

| Actor action | Screen ID |
| :---- | :---- |
| Select hospital, date range and blood group | S-F03-02 Demand data review |
| Review flagged record, reason and hospital response; Analyst decision (accept, exclude, request verification) | S-F03-02 (add to the spec: hospital response and prior value shown on the record; "request verification" hidden once used; "waiting for hospital" label) |
| Handle verification request (Hospital Staff, call by signal) | S-F03-03 Verification response (opened from the verification email; detailed in AD-UC-14) |
| Forecast cut-off (t2, s7, s8) | No screen: "Close validation period (FR-03-08)" in the screen list |

## 6. Open questions

| # | Question | Blocking? | Default applied |
| :---- | :---- | :---- | :---- |
| 1 | [NEEDS CLARIFICATION: what schedule defines the forecast cut-off for unresolved demand records?] To: client | Yes (W5 open question 3) | Configurable cycle cut-off; unresolved records are excluded as written in FR-03-08 |
| 2 | [NEEDS CLARIFICATION: which anomaly rules and thresholds are approved for clinical-demand validation?] To: client | Yes (W5 open question 4) | Configurable rule engine; thresholds pending analyst and NBC confirmation |
| 3 | [NEEDS CLARIFICATION: what response deadline does a hospital receive for a verification request?] To: client | No (W5 open question 2) | Configurable deadline, handled in AD-UC-14; UC-13 only receives the result |
| 4 | [NEEDS CLARIFICATION: FR-03-03 (Should in W4) lets the analyst request verification, but the hospital can only respond through FR-03-04 (Could). Raising FR-03-04 to Should lowers the Could share to about 17.6%, below the 20% threshold, unless another Should moves down. Decide, or accept that a request is resolved only by the cut-off] To: integrator and team | No | Diagram keeps the full flow; scope decision pending |
| 5 | [NEEDS CLARIFICATION: the rule "zero patients transfused but high usage" needs actual transfusion-patient counts, but FR-02-01 and UC-05 capture patients only for planned periodic transfusion. Where do actual counts come from, or is the rule dropped? (The usage date is now in FR-02-01)] To: integrator and client | No | Assumed available |
| 6 | RESOLVED 2026-11-01: names are those of the UC list (Hospital Staff, NBC Forecasting Analyst); the Context Diagram labels follow them | No | UC list names |
| 7 | RESOLVED 2026-11-01: FR-03-08 (approved) marks the demand data of a period Finalised when no unresolved record remains or the cut-off is reached, and FR-03-05 uses that state as its trigger | No | FR-03-08 |
| 8 | SUPERSEDED 2026-11-29 by question 13: EARS v3 of FR-03-03 (analyst decision, overdue decision) and the Overdue notification in FR-03-04 were approved on 2026-11-01; v0.9 removes the separate overdue decision | No | See question 13 |
| 9 | [NEEDS CLARIFICATION: should the analyst be able to accept or exclude several flagged records at once (for example all records flagged "Late Entry" in the selected range)? If yes, a new FR is needed and each record still gets its own audit record] To: client and integrator | No | One decision per record, as drawn |
| 10 | [NEEDS CLARIFICATION: should NBSP remind the analyst before the forecast cut-off that N flagged records are still unresolved? If yes, how long before the cut-off?] To: client | No | No reminder; unresolved records are excluded at the cut-off (FR-03-08) |
| 11 | [NEEDS CLARIFICATION: when the hospital corrects a value, should NBSP re-run the anomaly rules on the new value and show the result to the analyst? Depends on question 2] To: integrator (check with the owner of UC-14) | No | Corrected value is shown with the prior value kept in audit; no automatic re-check |
| 12 | [NEEDS CLARIFICATION: may a record be sent for verification only once? v0.9 assumes yes to avoid repeated requests. Confirm] To: client | No | Once per record, as drawn in the guard of d2; written into W1 FR-03-03 EARS v4 on 29/11/2026 |
| 13 | RESOLVED 29/11/2026: W1 FR-03-03 rewritten as EARS v4 (verification result returned to the review, note required to accept without hospital response, verification once per record), replacing the separate overdue decision of EARS v3. Integrator approves by merging the change | No | EARS v4 |
| 14 | [NEEDS CLARIFICATION: when the analyst accepts a record that the hospital corrected, is the corrected value the one used for forecasting?] To: client | No | Yes: the corrected value is used; the prior value stays in the audit record |
| 15 | [NEEDS CLARIFICATION: must the hospital response deadline always end before the forecast cut-off? If the cut-off comes first, the record is excluded while the request is still Open] To: client and integrator | No | Deadline configured to end before the cut-off; s7 still excludes any record left Pending Verification |

## 7. Verification log

| Check | Result | By | Date |
| :---- | :---- | :---- | :---- |
| Renders on GitHub / mermaid.live | To be confirmed by the author (swimlane-beta syntax, same as the other AD files) |  |  |
| Every decision has guards on all outgoing flows, no overlap, no gap | Pass on reading (d1: three exclusive states; d2: three choices, the third guarded "not requested before") |  |  |
| No action has two incoming flows (merge used instead) | Pass on reading (m1 and m5 are merges; w1 receives a signal, the dashed arrow is not a control flow) |  |  |
| Every fork has a matching join | Pass (no fork; t2 is a time event with no incoming flow) |  |  |
| Only one final node, placed at the end of the flow | Pass (stop, after s8; no flow final) |  |  |
| Every system action cites an FR | Pass on reading (h1 is a call to AD-UC-14; w1 cites FR-03-04 as a cross-reference) |  |  |
| Every FR of this use case appears in the diagram | 4 of 4 (FR-03-02, FR-03-03, FR-03-08, FR-04-04); FR-03-04 is a cross-reference; FR-04-03 is not drawn (precondition) |  |  |
| Lane names match the Context Diagram and the use case actors; no Web App, API or database lanes | Pass (UC list names approved) |  |  |
| Related sequence diagram uses the same names and FR IDs; its alt fragments appear here as decisions | Pass: SD-UC-13 v2 (29/11/2026) has the loop over records, the three decisions, the returned result and the cut-off in `par` |  |  |
| AI critic prompt run, findings resolved or logged as open questions | To be run by the author |  |  |

---
