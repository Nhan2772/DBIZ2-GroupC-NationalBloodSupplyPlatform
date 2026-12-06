# Activity Diagram: AD-UC-13 Validate Clinical Demand Data

| Field | Value |
| :---- | :---- |
| AD ID | `AD-UC-13` |
| Use case | `UC-13 Validate Clinical Demand Data` |
| Feature | `F-03 Clinical Demand & Forecasting` |
| Primary actor | NBC Forecasting Analyst |
| Lanes | NBC Forecasting Analyst · NBSP · Hospital Staff |
| Inputs (L3-L5) | Context Diagram (Fig. 2) · Use Case Diagram (Fig. 3) · Sequence: `SD-UC-13` v2.1 · `AD-UC-14` v1.1.1 · Initial anomaly detection rules (UC list assumption) · W1 rows FR-03-02, FR-03-03, FR-03-08, FR-04-04 (cross-reference: FR-03-04) |
| Trigger | The analyst selects a hospital, a date range and a blood group of a forecast period whose plan deadline has passed (BR-11). A second, time-based trigger is the forecast cut-off |
| Preconditions | The analyst is signed in (UC-12) with analyst permissions (FR-04-03). Demand data (usage, transfusion-patient counts, scheduled demand) exists for the selected range, already aggregated by hospital, day and blood group within the period (W0 BR-11). At the plan deadline NBSP applied the anomaly rules to every record of the period, for all hospitals, and stored the flags (FR-03-02, Scheduler job, ADR-004) |
| Success end state | Every flagged record has a final status (Accepted or Excluded) and the demand period is Finalised, so only reviewed data goes on to forecasting. Model-specific preprocessing is not part of this use case (it belongs to the forecast generation, FR-03-05) |
| Failure end state(s) | (a) No record of the period (all hospitals) is flagged: the period is Finalised at the plan deadline with nothing to decide. (b) A record is still unresolved at the forecast cut-off: it is excluded from forecasting and flagged, then the period is Finalised |
| FRs covered | `FR-03-02` · `FR-03-03` · `FR-03-08` · `FR-04-04` · cross-reference `FR-03-04` (UC-14) · `FR-04-03` not drawn (precondition, non-countable) |
| Business rules applied | BR-08 (a flagged record still unresolved at the forecast cut-off is excluded and flagged) · BR-11 (demand data of a period, plan deadline, forecast cut-off). Initial anomaly detection rules from the UC list: Missing Data, Invalid Value, Spike, Inconsistency, Duplicate, Late Entry (no BR IDs yet for these rules; final rules are open question 2). One verification request per record (proposed, open question 12) |
| Version / status | v0.10.3 · Draft (04/12/2026, text only, no node or flow changed: open question 15 resolved, verification deadline at the latest the cut-off (W0 BR-11)) |
| Author | Phung Duc Minh (Project Brief) |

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
    w1>"Verification result received (FR-03-04)"]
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
- **d1 is both the entry check and the loop exit.** On the first pass it answers "is any record flagged?"; after each decision it answers "is any record still unresolved?". A record is "awaiting decision" when it is flagged and has no final status and is not Pending Verification, or when its verification result has come back. "Unresolved" counts every flagged record of the forecast period, for all hospitals and blood groups, not only the selection on screen: the period is Finalised only when the last of them is decided (FR-03-08). The flags were computed for the whole period at its plan deadline (FR-03-02), so NBSP knows them also for hospitals the analyst has not opened.
- **The analyst does not wait for the hospital.** After s5 the flow goes back to m1 and the analyst carries on with the next record. When the result comes back, the record appears again in the review list with the hospital response (UC-14 notifies the analyst). The analyst decides on it at the same a2/d2 step.
- **Waiting (w1)** happens only when every other record is decided and only Pending Verification records are left.
- **No separate Overdue branch.** For the analyst, the result is either "hospital responded" or "no response". The deadline and the Overdue state of the request belong to AD-UC-14. With no response the analyst accepts with a note (for example "no hospital response") or excludes.
- **No repeated requests.** The `[request verification]` guard is offered only if the record has not been sent for verification before, so a record cannot loop between the analyst and the hospital (open question 12).
- **Dashed arrows are signals, not control flow.** s5 sends the request that starts AD-UC-14; AD-UC-14 sends back the result that w1 (or the review list) receives. The hospital lane has no flow final because its activity is drawn and ended in AD-UC-14.
- "Record" means one row of demand data per hospital, day and blood group within one forecast period. Usage records belong to a period by the time they are saved, not by their usage date (W0 BR-11): a usage record saved late for a day already decided forms a new row in a later period and never changes a decided row. The date range offered to the analyst therefore starts at the earliest usage date of the period being reviewed.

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
| w1 | Accept event | Verification result received (FR-03-04) | FR-03-04 (cross-reference, UC-14) |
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
| d1 [no unresolved record] (first pass) | Period 01-07 Oct 2026; at its plan deadline no record of any hospital or blood group was flagged | The plan deadline passes (the analyst may still open Hospital A, O+, and sees no flag) | No record is flagged; the period is marked Finalised at the plan deadline and the activity ends |
| d1 [no unresolved record] (after the last decision) | 3 flagged records in the whole period (all hospitals), 2 already decided | The decision on the third record is stored | The period is marked Finalised and the activity ends |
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
| Review flagged record, reason and hospital response; Analyst decision (accept, exclude, request verification) | S-F03-02 v4.0 (element 29 hospital response and prior value; element 28 "waiting for hospital" notice; element 26 hidden once used; SR-003, SR-005) |
| Handle verification request (Hospital Staff, call by signal) | S-F03-03 Verification response (opened from the verification email; detailed in AD-UC-14) |
| Forecast cut-off (t2, s7, s8) | No screen: "Close validation period (FR-03-08)" in the screen list |

## 6. Open questions

| # | Question | Blocking? | Default applied |
| :---- | :---- | :---- | :---- |
| 1 | [NEEDS CLARIFICATION: what schedule defines the forecast cut-off for unresolved demand records?] To: client | Yes (W5 open question 3) | Configurable cycle cut-off; unresolved records are excluded as written in FR-03-08 |
| 2 | [NEEDS CLARIFICATION: which anomaly rules and thresholds are approved for clinical-demand validation?] To: client | Yes (W5 open question 4) | Configurable rule engine; thresholds pending analyst and NBC confirmation |
| 3 | [NEEDS CLARIFICATION: what response deadline does a hospital receive for a verification request?] To: client | No (W5 open question 2) | Configurable deadline, handled in AD-UC-14; UC-13 only receives the result |
| 4 | RESOLVED 04/12/2026 (W1 FR-03-03, W4 FR-03-04): FR-03-04 stays Could; NBSP offers "Request verification" only when FR-03-04 is delivered, so no request can be left without a way to answer. Raising FR-03-04 to Should would lower the Could share to 16.5% (W2 v3), below the 20% target. Original question: FR-03-03 (Should in W4) lets the analyst request verification, but the hospital can only respond through FR-03-04 (Could) | No | Diagram keeps the full flow; the [request verification] branch exists only when FR-03-04 is delivered |
| 5 | [NEEDS CLARIFICATION: the rule "zero patients transfused but high usage" needs actual transfusion-patient counts, but FR-02-01 and UC-05 capture patients only for planned periodic transfusion. Where do actual counts come from, or is the rule dropped? (The usage date is now in FR-02-01)] To: integrator and client | No | Assumed available |
| 6 | RESOLVED 2026-11-01: names are those of the UC list (Hospital Staff, NBC Forecasting Analyst); the Context Diagram labels follow them | No | UC list names |
| 7 | RESOLVED 2026-11-01: FR-03-08 (approved) marks the demand data of a period Finalised when no unresolved record remains or the cut-off is reached, and FR-03-05 uses that state as its trigger | No | FR-03-08 |
| 8 | SUPERSEDED 2026-11-29 by question 13: EARS v3 of FR-03-03 (analyst decision, overdue decision) and the Overdue notification in FR-03-04 were approved on 2026-11-01; v0.9 removes the separate overdue decision | No | See question 13 |
| 9 | [NEEDS CLARIFICATION: should the analyst be able to accept or exclude several flagged records at once (for example all records flagged "Late Entry" in the selected range)? If yes, a new FR is needed and each record still gets its own audit record] To: client and integrator | No | One decision per record, as drawn |
| 10 | [NEEDS CLARIFICATION: should NBSP remind the analyst before the forecast cut-off that N flagged records are still unresolved? If yes, how long before the cut-off?] To: client | No | No reminder; unresolved records are excluded at the cut-off (FR-03-08) |
| 11 | [NEEDS CLARIFICATION: when the hospital corrects a value, should NBSP re-run the anomaly rules on the new value and show the result to the analyst? Depends on question 2] To: integrator (check with the owner of UC-14) | No | Corrected value is shown with the prior value kept in audit; no automatic re-check |
| 12 | [NEEDS CLARIFICATION: may a record be sent for verification only once? v0.9 assumes yes to avoid repeated requests. Confirm and add it to FR-03-03] To: client | No | Once per record, as drawn in the guard of d2 |
| 13 | RESOLVED 04/12/2026: W1 FR-03-03 uses EARS v4 (approved by the team): when a verification result is received (hospital response or no response by the deadline), the analyst accepts or excludes the record | No | EARS v4 |
| 14 | [NEEDS CLARIFICATION: when the analyst accepts a record that the hospital corrected, is the corrected value the one used for forecasting?] To: client | No | Yes: the corrected value is used; the prior value stays in the audit record |
| 15 | RESOLVED 04/12/2026 (team decision, W0 BR-11, W1 FR-03-04): the deadline of a verification request is the configured duration or the forecast cut-off, whichever comes first, so no request is still Open after the cut-off. Original question: must the hospital response deadline always end before the forecast cut-off? If the cut-off comes first, the record is excluded while the request is still Open | No | Deadline at the latest the cut-off; s7 still excludes any record left without a final status (BR-08) |

## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Renders on mermaid.live | Pass | | |
| Every decision has guards on all outgoing flows | Pass | | |
| Every fork has a matching join | Pass (no fork) | | |
| Every system action cites an FR | Pass | | |
| Every FR of UC-13 appears in the diagram | Pass (4 of 4: FR-03-02, FR-03-03, FR-03-08, FR-04-04) | | |
| Lane names match the Context Diagram | Pass | | |
| AI critic prompt run, findings resolved or logged | Pass, 4 findings: w1 had no FR → fixed (FR-03-04); one request per record, corrected value used, deadline after the cut-off → open questions 12, 14 and 15 | | |
| Text aligned with W0 BR-08, BR-11 and W1 FR-03-02, FR-03-08 (whole-period flags at the plan deadline) | Pass, no node or flow changed | | 04/12/2026 |

---

## 8. Change log

Earlier versions, moved from the header on 06/12/2026 (wording unchanged):

- v0.10.2, 04/12/2026, text only, no node or flow changed: precondition and the meaning of "record" follow the demand data of a period defined in W0 BR-11
- v0.10.1, 04/12/2026, text only, no node or flow changed: open question 4 resolved as in W1 FR-03-03
- v0.10, 04/12/2026, text only, no node or flow changed: flags of the whole period computed at the plan deadline; d1 "unresolved" counts the whole period; tests and questions 13 aligned with W1
- v0.9, 29/11/2026: one end node, loop check merged into d1, Overdue branch removed, analyst no longer waits for the hospital
