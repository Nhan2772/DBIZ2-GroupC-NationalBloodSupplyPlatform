# Activity Diagram: AD-UC-15 Review and Approve Blood Forecast

| Field | Value |
| :---- | :---- |
| AD ID | `AD-UC-15` |
| Use case | `UC-15 Review and Approve Blood Forecast` |
| Feature | `F-03 Clinical Demand & Forecasting` |
| Primary actor | NBC Forecasting Analyst |
| Lanes | NBC Forecasting Analyst · NBSP |
| Inputs (L3-L5) | Context Diagram (Fig. 2) · Use Case Diagram (Fig. 3) · Sequence: `SD-UC-15` v2.2 · `AD-UC-13` v0.10.3 (Finalised period) · ADR-004, ADR-005, ADR-006 · W1 rows FR-03-05, FR-03-06, FR-04-04 · W0 Table 3 |
| Trigger | The demand data of a period is marked Finalised (FR-03-08, AD-UC-13 s8): when no flagged record is left unresolved, or when the cut-off job runs, whichever comes first. NBSP then runs the active model (FR-03-05) |
| Preconditions | An active deployed forecast model exists (ADR-005). To review, the analyst signs in (UC-12) with analyst permissions (FR-04-03) |
| Success end state | Every item of the batch is Approved or Rejected; the Approved items are published as a new `Forecast version` in state `Published`; earlier versions are kept; the decisions of the batch are locked |
| Failure end state(s) | (a) The model fails or no model is active: no draft is created, the failure is logged and the analyst is notified. (b) Every item is Rejected: Publish stays disabled and nothing is published. Both are not drawn (reading notes; SD-UC-15; S-F03-04 Publish rule) |
| FRs covered | `FR-03-05` · `FR-03-06` · `FR-04-04` · `FR-04-03` not drawn (precondition, non-countable) |
| Business rules applied | BR-07 (only approved items are published; each publication is a new version, earlier versions kept) · BR-11 (the draft uses the demand data of the period, FR-03-05) |
| Version / status | v1.4.1 · Draft (04/12/2026, text only: open question 3 resolved, draft retry after a model error) |
| Author | Dao Bich Hang (Project Brief) |

## 1. Diagram

Notation follows the DBIZ2 activity profile. Rendered with `swimlane-beta` (Mermaid 11.16 or later).

```mermaid
swimlane-beta TB
  subgraph ANA["NBC Forecasting Analyst"]
    a1("Open the draft batch")
    a2("Select one or more undecided Needs Review items")
    d2{"Decision?"}
    a3("Approve as is, or adjust the value of one item with a reason and approve")
    a4("Reject with a reason")
    m2{" "}
    a5("Approve the remaining Normal items")
    a6("Publish")
  end
  subgraph SYS["NBSP"]
    start@{ shape: sm-circ }
    s1("Run the active model, create Draft items and notify the analyst (FR-03-05)")
    s2("Show Needs Review and Normal groups, flag reasons and previous accuracy (FR-03-06)")
    d0{"Any Needs<br>Review item?"}
    m1{" "}
    s3("Store the decision of each item with reviewer and time (FR-03-06, FR-04-04)")
    d1{"Any undecided<br>Needs Review item left?"}
    m3{" "}
    s4("Store the Normal approvals with reviewer and time (FR-03-06, FR-04-04)")
    s5("Publish approved items as a new version; keep earlier versions (FR-03-06)")
    o1["Forecast version [Published]"]
    stop@{ shape: fr-circ }
  end
  start --> s1 --> a1 --> s2 --> d0
  d0 -->|"[yes]"| m1 --> a2 --> d2
  d2 -->|"[approve]"| a3 --> m2
  d2 -->|"[reject]"| a4 --> m2
  m2 --> s3 --> d1
  d1 -->|"[yes]"| m1
  d1 -->|"[no]"| m3
  d0 -->|"[no]"| m3
  m3 --> a5 --> s4 --> a6 --> s5 --> o1 --> stop
```

&nbsp;

Reading notes:

- **Three parts, top to bottom.** (1) The system prepares the draft (s1, s2). (2) The analyst decides the Needs Review items in a loop (m1 to d1). (3) The analyst approves the remaining Normal items and publishes (a5 to o1).
- **Two checks on the Needs Review items.** `d0` at the start: with no Needs Review item the analyst goes straight to the Normal group. `d1` at the end of each pass: the loop repeats until no Needs Review item is undecided. `m1` and `m3` are merges, so no action has two incoming flows.
- **Two choices.** `[approve]` covers approve as is (one or more selected items) and adjust and approve (one item, new value and reason required). `[reject]` needs a reason; several selected items can be rejected with one reason. Each item gets its own decision and audit record (s3).
- **Each click is the save.** s3 stores the decision as soon as the analyst chooses it; there is no separate Save step. Until Publish, the analyst can select a decided item again and change the decision; the earlier decision stays in the audit. This re-entry is not drawn.
- **Normal items.** The analyst may also select a Normal item and adjust or reject it in the same way; a5 then approves only the Normal items still undecided, and s4 stores each approval with reviewer and time.
- **One end node.** After a6 and s5 the batch has no Draft item left; the approved items form a new `Forecast version` in state `Published`, earlier versions are kept and the decisions are locked.
- **Not drawn (to keep the diagram readable):**
  - *Model error* (failure end state (a)): if the model fails or no model is active, no draft is created, the failure is logged and the analyst is notified (SD-UC-15, alt "Model error"). It belongs to the background job of FR-03-05.
  - *Every item Rejected* (failure end state (b)): Publish is enabled only when at least one item is Approved (S-F03-04 Publish rule), so nothing is published.
  - *Review deadline*: a Scheduler job (ADR-004) reminds the analyst before the configured deadline and notifies the analyst and NBC Operations if the batch is still not published. NBSP never publishes on its own (BR-07). Until a version exists, UC-16 shows the last approved value of an earlier period with a "previous period" label.
- The trigger (s1) has no actor: FR-03-05 runs once the period is Finalised (FR-03-08), either when the analyst has resolved every flagged record or at the cut-off job, whichever comes first (AD-UC-13 s8). The analyst may open the batch from the draft-ready email (S-F04-01 opens S-F03-04).
- A rejected item is not regenerated in release 1; its reason goes to the NBSP Data/ML Team outside NBSP (W0 Table 3).

## 2. Node trace

| Node | Kind | Text | Traces to |
| :---- | :---- | :---- | :---- |
| s1 | Action | Run the active model, create Draft items and notify the analyst | FR-03-05, ADR-006 |
| a1 | Action (analyst) | Open the draft batch | FR-03-06 |
| s2 | Action | Show Needs Review and Normal groups, flag reasons and previous accuracy | FR-03-06 |
| d0 | Decision | Any Needs Review item? | FR-03-06 |
| m1 | Merge | Start of each pass of the review loop | (structure) |
| a2 | Action (analyst) | Select one or more undecided Needs Review items | FR-03-06 |
| d2 | Decision | Decision? (approve, reject) | FR-03-06 |
| a3 | Action (analyst) | Approve as is, or adjust the value of one item with a reason and approve | FR-03-06 |
| a4 | Action (analyst) | Reject with a reason | FR-03-06 |
| m2 | Merge | Join the two choices | (structure) |
| s3 | Action | Store the decision of each item with reviewer and time | FR-03-06, FR-04-04 |
| d1 | Decision | Any undecided Needs Review item left? | FR-03-06 |
| m3 | Merge | Join "no Needs Review item" and "loop finished" | (structure) |
| a5 | Action (analyst) | Approve the remaining Normal items | FR-03-06 |
| s4 | Action | Store the Normal approvals with reviewer and time | FR-03-06, FR-04-04 |
| a6 | Action (analyst) | Publish | FR-03-06 |
| s5 | Action | Publish approved items as a new version; keep earlier versions | FR-03-06, BR-07 |
| o1 | Object node | Forecast version [Published] | FR-03-06 (state value) |

## 3. Branches and acceptance tests

| Branch | Given | When | Then |
| :---- | :---- | :---- | :---- |
| d0 [yes] | The batch has 3 Needs Review items and 18 Normal items | The analyst opens the batch | The two groups are shown with flag reasons and previous accuracy; the analyst selects a Needs Review item |
| d0 [no] | The batch has 0 Needs Review items and 21 Normal items | The analyst opens the batch | The flow goes straight to approving the Normal items |
| d2 [approve] (as is, several items) | Needs Review items: Hospital A, O+, December, 120 units and Hospital B, O+, December, 80 units | The analyst selects both and approves as is | Both items are Approved with their system values; one audit record per item |
| d2 [approve] (adjust, one item) | Hospital A, O+, December, 120 units | The analyst sets 100 with the reason "planned surgery cancelled" and approves | The item is Approved with system value 120 and adjusted value 100; audit record appended |
| d2 [reject] | Hospital A, O+, December, 120 units | The analyst rejects it with the reason "model ignored holiday" | The item is Rejected with the reason; audit record appended; it will not be published |
| d1 [yes] | 1 of 3 Needs Review items decided | The decision is stored | The analyst goes on with the next undecided Needs Review item |
| d1 [no] | 2 of 3 Needs Review items decided | The decision on the third item is stored | The flow goes on to approving the Normal items |
| a5 → a6 → s5 (publish) | 3 Needs Review items decided (2 Approved, 1 Rejected), 18 Normal items | The analyst approves the Normal items and publishes | 18 Normal approvals stored with reviewer and time; a new version with 20 approved items is Published; earlier versions kept; decisions locked; UC-16 shows the new version |
| Not drawn: model error | The demand period December 2026 is Finalised; the model call fails | The model run ends with an error | No draft is stored, the failure is logged and the analyst receives a "no draft created" notice (SD-UC-15) |
| Not drawn: every item Rejected | A batch of 2 items, both Rejected; no Normal item | The analyst finishes the review | Publish stays disabled and nothing is published; UC-16 keeps showing the previous-period value |

## 4. Object states used

| Object | States in this diagram | Full state list (all diagrams) |
| :---- | :---- | :---- |
| Forecast item | Draft (s1), Approved (s3, s4), Rejected (s3) | Draft, Approved, Rejected (activity-index) |
| Forecast version | Published (o1) | Published (activity-index) |
| Demand period | Finalised (trigger, from AD-UC-13 s8) | Finalised (activity-index) |

## 5. Screens touched

| Actor action | Screen ID |
| :---- | :---- |
| Open the draft batch (from the menu or the draft-ready email) | S-F03-04 Forecast review and approval (S-F04-01 first if signed out) |
| Select Needs Review items; approve (as is or adjusted) or reject | S-F03-04 v4.0 (elements 13 to 30; checkbox 13 selects several items) |
| Approve the remaining Normal items | S-F03-04 v4.0 (element 18) |
| Publish | S-F03-04 v4.0 (element 19, confirmation 32, then the Success state, elements 38 and 39) |
| Model run, draft-ready and no-draft notices (s1; model error not drawn) | No screen: notification by email (ADR-006) |

## 6. Open questions

| # | Question | Blocking? | Default applied |
| :---- | :---- | :---- | :---- |
| 1 | [NEEDS CLARIFICATION: can two analysts review the same batch at the same time?] To: client | No | Last saved decision per item wins; each decision is audited |
| 2 | [NEEDS CLARIFICATION: what is the review deadline and when is the reminder sent?] To: client | No | Configurable (W0 Table 3); reminder before the deadline, notice to the analyst and NBC Operations at the deadline; never an automatic publication |
| 3 | RESOLVED 04/12/2026 (W1 FR-03-05, ADR-004): the NBSP Data/ML Team fixes or activates the model outside NBSP; the Scheduler retries the draft run at a configured interval until the forecast review deadline, and the NBSP administrator can start it again with the administrator script | No | Scheduler retry; administrator re-run |
| 4 | [NEEDS CLARIFICATION: can a published version be corrected?] To: client | No | No: decisions are locked after Publish; a correction comes with the next period's forecast |

## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Renders on mermaid.live | Pass (rendered with mermaid-cli 11.16.0; confirm on mermaid.live) | | |
| Every decision has guards on all outgoing flows | Pass (d0, d1, d2) | | |
| Every fork has a matching join | Pass (no fork) | | |
| Every system action cites an FR | Pass | | |
| Every FR of UC-15 appears in the diagram | Pass (3 of 3: FR-03-05, FR-03-06, FR-04-04) | | |
| Lane names match the Context Diagram | Pass | | |
| AI critic prompt run, findings resolved or logged | Pass, 7 findings: missing Publish step, Normal approvals not stored, empty Needs Review group → fixed in the diagram (a6, s4, d0); crossing flows → loop check moved to the end of the pass (d1) and two choices at d2; model error, all items Rejected, review deadline → reading notes, failure end states and open question 2 | | |

## 8. Change log

Earlier versions, moved from the header on 06/12/2026 (wording unchanged):

- v1.4, 02/12/2026: redrawn to the agreed logic in the lecturer template: check of Needs Review items at the start and at the end of the loop, two choices (approve, reject), one store action, Normal approvals stored, explicit Publish; model error and all-rejected kept in the reading notes
