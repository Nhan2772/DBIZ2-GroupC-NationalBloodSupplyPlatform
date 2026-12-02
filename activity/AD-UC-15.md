# Activity Diagram: AD-UC-15 Review and Approve Blood Forecast

| Field | Value |
| :---- | :---- |
| AD ID | `AD-UC-15` |
| Use case | `UC-15 Review and Approve Blood Forecast` |
| Feature | `F-03 Clinical Demand & Forecasting` |
| Primary actor | NBC Forecasting Analyst |
| Lanes | NBC Forecasting Analyst · NBSP |
| Inputs (L3-L5) | Context Diagram (Fig. 2) · Use Case Diagram (Fig. 3) · Sequence: `SD-UC-15` v2 · `AD-UC-13` v0.9 (Finalised period) · ADR-004, ADR-005, ADR-006 · W1 rows FR-03-05, FR-03-06, FR-04-04 · W0 Table 3 |
| Trigger | The demand data of a period is marked Finalised by the cut-off job (FR-03-08). NBSP then runs the active model (FR-03-05) |
| Preconditions | An active deployed forecast model exists (ADR-005). To review, the analyst signs in (UC-12) with analyst permissions (FR-04-03) |
| Success end state | Every item of the batch is Approved or Rejected; the Approved items are published as a new `Forecast version` in state `Published`; earlier versions are kept; the decisions of the batch are locked |
| Failure end state(s) | (a) The model fails or no model is active: no draft is created, the failure is logged and the analyst is notified. (b) Every item is Rejected: nothing is published and Publish stays disabled |
| FRs covered | `FR-03-05` · `FR-03-06` · `FR-04-04` · `FR-04-03` not drawn (precondition, non-countable) |
| Business rules applied | BR-07 (only approved items are published; each publication is a new version, earlier versions kept) |
| Version / status | v1.2 · Draft (02/12/2026: template format; review steps go straight to the system store actions, as in AD-UC-13; model-error and all-rejected branches drawn; multi-select; Publish only when nothing is Draft) |
| Author | Đào Bích Hằng (Project Brief) |

## 1. Diagram

Notation follows the DBIZ2 activity profile. Rendered with `swimlane-beta` (Mermaid 11.16 or later).

```mermaid
swimlane-beta TB
  subgraph ANA["NBC Forecasting Analyst"]
    a1("Open the draft batch")
    a2("Select one or more undecided Needs Review items")
    d2{"Analyst decision?"}
    a6("Approve the remaining Normal items in one action")
    a7("Publish")
  end
  subgraph SYS["NBSP"]
    start@{ shape: sm-circ }
    s0("Run the active model on accepted demand data and NBC allocation history (FR-03-05)")
    d0{"Draft created?"}
    s1("Store the Draft items NBC-wide and per hospital, list skipped hospitals and notify the analyst (FR-03-05)")
    s9("Log the failure and notify the analyst that no draft was created (FR-03-05)")
    s2("Show Needs Review and Normal groups, flag reasons and previous accuracy (FR-03-06)")
    m1{" "}
    d1{"Any undecided<br>Needs Review item?"}
    s3("Store Approved with the system value, reviewer and time for each selected item; append audit record (FR-03-06, FR-04-04)")
    s4("Store Approved with the adjusted value, reason, reviewer and time; append audit record (FR-03-06, FR-04-04)")
    s5("Store Rejected with the reason, reviewer and time for each selected item; append audit record (FR-03-06, FR-04-04)")
    s6("Store each remaining Normal item as Approved with reviewer and time; append audit records (FR-03-06, FR-04-04)")
    d3{"Any item Approved?"}
    s7("Publish all approved items of the period as a new version, keep earlier versions, lock decisions (FR-03-06)")
    o1["Forecast version [Published]"]
    s8("Keep the batch unpublished; Publish stays disabled (FR-03-06)")
    stop@{ shape: fr-circ }
  end
  start --> s0 --> d0
  d0 -->|"[no: model error or no active model]"| s9 --> stop
  d0 -->|"[yes]"| s1 --> a1 --> s2 --> m1 --> d1
  d1 -->|"[yes]"| a2 --> d2
  d2 -->|"[approve as is]"| s3 --> m1
  d2 -->|"[adjust and approve, one item]"| s4 --> m1
  d2 -->|"[reject with a reason]"| s5 --> m1
  d1 -->|"[no]"| a6 --> s6 --> d3
  d3 -->|"[yes]"| a7 --> s7 --> o1 --> stop
  d3 -->|"[no: every item Rejected]"| s8 --> stop
```

&nbsp;

Reading notes:

- **One end node.** Every path ends at the single activity final `stop`: after a publication (s7), when every item is Rejected (s8), or when no draft is created (s9). Several flows may enter an activity final; it is not an action.
- **The trigger is not an actor.** FR-03-05 runs without an actor after the cut-off job (FR-03-08); it is drawn because it starts UC-15. The analyst may open the batch from the draft-ready email (S-F04-01 opens S-F03-04).
- **d1 is both the entry check and the loop exit.** On the first pass it answers "is any item flagged Needs Review?"; after each decision it answers "is any Needs Review item still undecided?". With no Needs Review item, the flow goes straight to a6.
- **Each click is the save.** s3, s4 and s5 store the decision as soon as the analyst chooses it; there is no separate Save step. Approve as is and Reject can target several selected items (one reason for all); adjust targets one item. Each item gets its own audit record.
- **Changing a decision.** Until Publish, the analyst can select a decided item again and choose another action; the earlier decision stays in the audit. This re-entry is not drawn.
- **Normal items.** The analyst may also select a Normal item and adjust or reject it at a2; a6 then approves only the Normal items still undecided. If none is left, a6 stores nothing.
- **Publish guard.** After a6 and s6 no item is Draft, so d3 only checks that at least one item is Approved.
- **Not drawn: review deadline.** A Scheduler job (ADR-004) reminds the analyst before the configured deadline and notifies the analyst and NBC Operations if the batch is still not published. NBSP never publishes on its own (BR-07). Until a version exists, UC-16 shows the last approved value of an earlier period with a "previous period" label.
- A rejected item is not regenerated in release 1; its reason goes to the NBSP Data/ML Team outside NBSP (W0 Table 3).

## 2. Node trace

| Node | Kind | Text | Traces to |
| :---- | :---- | :---- | :---- |
| s0 | Action | Run the active model on accepted demand data and NBC allocation history | FR-03-05 |
| d0 | Decision | Draft created? | FR-03-05 |
| s1 | Action | Store the Draft items, list skipped hospitals, notify the analyst | FR-03-05, ADR-006 |
| s9 | Action | Log the failure, notify the analyst that no draft was created | FR-03-05, ADR-006 |
| a1 | Action (analyst) | Open the draft batch | FR-03-06 |
| s2 | Action | Show Needs Review and Normal groups, flag reasons and previous accuracy | FR-03-06 |
| m1 | Merge | Return to the item check after each decision | (structure) |
| d1 | Decision | Any undecided Needs Review item? | FR-03-06 |
| a2 | Action (analyst) | Select one or more undecided Needs Review items | FR-03-06 |
| d2 | Decision | Analyst decision? (approve as is, adjust and approve, reject) | FR-03-06 |
| s3 | Action | Store Approved with the system value; audit | FR-03-06, FR-04-04 |
| s4 | Action | Store Approved with the adjusted value and reason; audit | FR-03-06, FR-04-04 |
| s5 | Action | Store Rejected with the reason; audit | FR-03-06, FR-04-04 |
| a6 | Action (analyst) | Approve the remaining Normal items in one action | FR-03-06 |
| s6 | Action | Store each remaining Normal item as Approved; audit | FR-03-06, FR-04-04 |
| d3 | Decision | Any item Approved? | FR-03-06, BR-07 |
| a7 | Action (analyst) | Publish | FR-03-06 |
| s7 | Action | Publish all approved items as a new version, keep earlier versions, lock decisions | FR-03-06, BR-07 |
| o1 | Object node | Forecast version [Published] | FR-03-06 (state value) |
| s8 | Action | Keep the batch unpublished; Publish stays disabled | FR-03-06, BR-07 |

## 3. Branches and acceptance tests

| Branch | Given | When | Then |
| :---- | :---- | :---- | :---- |
| d0 [yes] | The demand period December 2026 is Finalised; an active model exists | The model run completes | 21 Draft items are stored (2 hospitals listed as skipped for insufficient data) and the analyst receives the draft-ready email |
| d0 [no: model error or no active model] | The demand period December 2026 is Finalised; the model call fails | The model run ends with an error | No draft is stored, the failure is logged, the analyst receives a "no draft created" notice and the activity ends |
| d1 [yes] (first pass) | The batch has 3 Needs Review items and 18 Normal items | The analyst opens the batch | The two groups are shown with flag reasons and previous accuracy; the analyst selects a Needs Review item |
| d1 [no] (first pass) | The batch has 0 Needs Review items and 21 Normal items | The analyst opens the batch | The flow goes straight to approving the Normal group |
| d1 [no] (after the last decision) | 2 of 3 Needs Review items decided | The decision on the third item is stored | The flow goes on to approving the Normal group |
| d2 [approve as is] | Needs Review items: Hospital A, O+, December, 120 units and Hospital B, O+, December, 80 units | The analyst selects both and approves as is | Both items are Approved with their system values; one audit record per item |
| d2 [adjust and approve, one item] | Hospital A, O+, December, 120 units | The analyst sets 100 with the reason "planned surgery cancelled" | The item is Approved with system value 120 and adjusted value 100; audit record appended |
| d2 [reject with a reason] | Hospital A, O+, December, 120 units | The analyst rejects it with the reason "model ignored holiday" | The item is Rejected with the reason; audit record appended; it will not be published |
| d3 [yes] | 3 Needs Review items decided (2 Approved, 1 Rejected), 18 Normal items | The analyst approves the Normal group and publishes | 18 Normal approvals stored with reviewer and time; a new version with 20 approved items is Published; earlier versions kept; decisions locked; UC-16 shows the new version |
| d3 [no: every item Rejected] | A batch of 2 items, both Rejected; no Normal item | The analyst finishes the review | Publish stays disabled, nothing is published and the activity ends; UC-16 keeps showing the previous-period value |

## 4. Object states used

| Object | States in this diagram | Full state list (all diagrams) |
| :---- | :---- | :---- |
| Forecast item | Draft (s1), Approved (s3, s4, s6), Rejected (s5) | Draft, Approved, Rejected (activity-index) |
| Forecast version | Published (o1) | Published (activity-index) |
| Demand period | Finalised (trigger, from AD-UC-13 s8) | Finalised (activity-index) |

## 5. Screens touched

| Actor action | Screen ID |
| :---- | :---- |
| Open the draft batch (from the menu or the draft-ready email) | S-F03-04 Forecast review and approval (S-F04-01 first if signed out) |
| Select Needs Review items; Analyst decision (approve as is, adjust and approve, reject) | S-F03-04 (elements 14 to 25; multi-select checkbox to be added to the screen spec) |
| Approve the remaining Normal items | S-F03-04 (element 26) |
| Publish | S-F03-04 (element 27, then the Success state, elements 32 and 33) |
| Model run, draft-ready and no-draft notices (s0, s1, s9) | No screen: notification by email (ADR-006) |

## 6. Open questions

| # | Question | Blocking? | Default applied |
| :---- | :---- | :---- | :---- |
| 1 | [NEEDS CLARIFICATION: can two analysts review the same batch at the same time?] To: client | No | Last saved decision per item wins; each decision is audited |
| 2 | [NEEDS CLARIFICATION: what is the review deadline and when is the reminder sent?] To: client | No | Configurable (W0 Table 3); reminder before the deadline, notice to the analyst and NBC Operations at the deadline; never an automatic publication |
| 3 | [NEEDS CLARIFICATION: after a model error, who starts the model again, and how?] To: client and NBSP Data/ML Team | No | The NBSP Data/ML Team fixes the model outside NBSP; the next run is started by the Scheduler job again (ADR-004) |
| 4 | [NEEDS CLARIFICATION: can a published version be corrected?] To: client | No | No: decisions are locked after Publish; a correction comes with the next period's forecast |

## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Renders on mermaid.live | Pass (rendered with mermaid-cli 11.16.0; confirm on mermaid.live) | | |
| Every decision has guards on all outgoing flows | Pass (d0, d1, d2, d3) | | |
| Every fork has a matching join | Pass (no fork) | | |
| Every system action cites an FR | Pass | | |
| Every FR of UC-15 appears in the diagram | Pass (3 of 3: FR-03-05, FR-03-06, FR-04-04) | | |
| Lane names match the Context Diagram | Pass | | |
| AI critic prompt run, findings resolved or logged | Pass, 6 findings: missing Publish step, Normal approvals not stored, empty Needs Review group, all items Rejected, model error → fixed in the diagram; review deadline → reading note and open question 2 | | |
