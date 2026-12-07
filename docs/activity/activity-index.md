# Activity Diagram Index: National Blood Supply Platform (NBSP)

One row per use case in the Use Case inventory. Every use case appears, even when it needs no
diagram, so a reader can see that the decision was made on purpose.

## Inputs check (Block 1: what Lesson 3 and Lesson 4 gave us)

| # | Finding | Source to fix | Action | Owner | Status |
|---|---|---|---|---|---|
| 1 | UC-17 "Synchronize NBC Inventory" appears in the Use Case Diagram but is missing from the UC list, the Function List and the W5 handover | UC List, Function List | Add UC-17 with a function ID and priority, or remove it from the diagram | Nhan, Nga | Done (W0 Table 1: UC-17 in F-02; W1: FR-02-05, Must) |
| 2 | Four use cases run on a timer or a background job: UC-11 (threshold check after sync), UC-14 (overdue after the response deadline), UC-15 (scheduled draft forecast) and UC-17 (periodic sync). No scheduler appears in the architecture | Architecture | ADR "Add a scheduler for timed jobs" | Hang, Nga, Duc Minh | Done (ADR-004, Accepted 19/11/2026; r2 accepted 04/12/2026). Current list of timed jobs: UC-17 sync, which calls the UC-11 threshold check in the same run; UC-13 flag run at the plan deadline (FR-03-02) and cut-off (FR-03-08); UC-14 Overdue (FR-03-04); UC-15 review reminder (FR-03-06) and retry of a failed draft (FR-03-05). The UC-15 draft itself is not started by time: it is a background job that starts when the period is Finalised |
| 3 | The Function List numbers one function per use case (F-01 to F-16), but the W5 handover uses FR-01 to FR-04 groups and names owning features F-02 and F-03 that mean something else in the Function List (for example F-02 is "Request blood provision", not near-expiry) | Function List, W5 handover | Choose one numbering and update both files | Minh Anh, Nhan | Done (W0 Table 2: 4 features F-01 to F-04; FR IDs FR-xx-yy in W1; Feature column of this index updated 22/11/2026) |
| 4 | UC-08 main flow only describes approval, but the sequence also covers decline (FR-01-09), stock shortage and reservation failure (FR-01-08) | UC List | Add an Alt Flow for decline and the failure cases | Hang | Done (04/12/2026: AD-UC-08 v0.7.1 and SD-UC-08 v4.2 draw the shortage branch (Not approved, No eligible stock, FR-01-08). Not approved for other reasons (FR-01-09) is a separate action on S-F01-04, written in their notes and AD-UC-08 open question 2 but not drawn. A BMS failure is an IF clause of FR-01-03, not drawn, AD-UC-08 open question 1. There is no reservation to fail: NBSP only reads the BMS, ADR-003 r3) |
| 5 | Actor names differ between documents: the Context Diagram says "NBC Analysts" and "Receiving Hospitals", the Use Case Diagram says "NBC Forecasting Analyst" and "Hospital Staff", the UC list says "Hospitals" and "NBC Staff" | Context Diagram, UC List | Use one actor name per role in all documents | Hang, Nhan | Done (checked 21/11/2026 in usage-flow.md: W0, W1, Use Case Diagram and Context Diagram v4 use the split names) |
| 6 | Use case headings are inconsistent in the mid-term report (UC-8, UC14, UC 12), and a leftover note "The UC number must match the group's final version" is still in the UC-12 text | Mid-term report | Rewrite all headings as UC-xx and delete the note | Nhan | Open |

## Use cases

Rule used in this course: draw an activity diagram for every use case with initial priority *Must* (W1) that has at least
one decision, more than one lane, or a time trigger. A use case that is a single display step gets
"not needed" and a one-line reason. A use case has at most one diagram, and one diagram never
covers two use cases.

| Use case | Name | Feature | Initial priority (W1) | Effective priority (W4) | Activity diagram | Status | Reason if not needed |
|---|---|---|---|---|---|---|---|
| UC-01 | Request Blood Provision | F-01 | Must | Must | AD-UC-01.md | v0.5.1 Reviewed |  |
| UC-02 | View Shipment Details | F-01 | Must | Must | not needed |  | Read-only display; no decision, one lane |
| UC-03 | Confirm Blood Received | F-01 | Must | Must | AD-UC-03.md | v0.2 Reviewed |  |
| UC-04 | Record Blood Usage | F-02 | Must | Must | AD-UC-04.md | v0.3.1 Reviewed |  |
| UC-05 | Log Surgical Schedules with Blood Demand | F-03 | Must | Could | AD-UC-05.md | v0.3.2 Reviewed |  |
| UC-06 | Sign in with Hospital account | F-04 | Must | Must | not needed |  | Same sign-in for every flow, no business decision |
| UC-07 | View Request Queue | F-01 | Must | Must | not needed |  | Single display step |
| UC-08 | Approve & Dispatch Blood Order | F-01 | Must | Must | AD-UC-08.md | v0.7.2 Reviewed |  |
| UC-09 | View Inventory Dashboard | F-02 | Must | Should | not needed |  | Single display step |
| UC-10 | View Near-Expiry Blood Units | F-02 | Should | Could | not needed |  | Should priority; one lane; only a list or empty-list display |
| UC-11 | Receive Below-Threshold Alert | F-02 | Must | Could | AD-UC-11.md | v1.1 Reviewed |  |
| UC-12 | Sign in with NBC account | F-04 | Must | Must | not needed |  | Same sign-in for every flow, no business decision |
| UC-13 | Validate Clinical Demand Data | F-03 | Must | Must (FR-03-08; FR-03-02, FR-03-03 Should) | AD-UC-13.md | v0.10.3 Reviewed |  |
| UC-14 | Respond to Data Verification Request | F-03 | Must | Could | AD-UC-14.md | v1.1.1 Reviewed |  |
| UC-15 | Review and Approve Blood Forecast | F-03 | Must | Must | AD-UC-15.md | v1.4.1 Reviewed |  |
| UC-16 | View Validated Blood Forecast | F-03 | Must | Must | not needed |  | Single display step |
| UC-17 | Synchronise NBC Inventory | F-02 | Must | Must | AD-UC-17.md | v0.5.2 Reviewed |  |

UC-17 is time-triggered and its function FR-02-05 is Must (W1), so it has a diagram. UC-05, UC-11 and UC-14 keep their diagrams although their effective priority is Could: the rule uses the initial priority, and the diagrams were drawn before W4. The effective priority of a use case is the highest effective priority of its functions.

Feature IDs follow W0 Table 2 (F-01 Blood Ordering & Fulfillment, F-02 Inventory Monitoring & Usage, F-03 Clinical Demand & Forecasting, F-04 Access & Authorization). Status is the version in each AD file.

Object state lists collected from all diagrams (copy into the data model in DBIZ3). Hospital inventory lots and stock-count adjustments have quantities, not states; NBSP keeps no state for single NBC units because it only reads them from the Blood Management Software (ADR-003):

| Object | States |
|---|---|
| Blood request | Pending, Dispatched, Not approved, Received |
| Usage record | Used, Discarded |
| Demand plan | Saved |
| Demand record | Pending Verification, Accepted, Excluded |
| Verification request | Open, Responded, Overdue |
| Forecast item | Draft, Approved, Rejected |
| Forecast version | Published |
| User account | Active, Locked (Locked: ADR-002 r3, Proposed) |
| Alert | Open, Resolved |
| Demand period | Open, Finalised |
