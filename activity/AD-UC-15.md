# Activity Diagram: AD-UC-15 Review and Approve Blood Forecast

| Field | Value |
|---|---|
| AD ID | `AD-UC-15` |
| Use case | `UC-15 Review and Approve Blood Forecast` |
| Feature | `F-03 Clinical Demand & Forecasting` (W0 Table 2) |
| Primary actor | NBC Forecasting Analyst |
| Lanes | NBSP · NBC Forecasting Analyst |
| Inputs | Sequence: `SD-UC-15` · W1 rows FR-03-05, FR-03-06, FR-04-04 · W0 Table 3 |
| Trigger | The demand data of a period is Finalised by the cut-off job (FR-03-08); NBSP generates the draft (FR-03-05) and notifies the Analyst. |
| Preconditions | The Analyst is signed in (UC-12). An active deployed forecast model exists. |
| Success end state | Every item of the batch is Approved or Rejected; the Approved items are published as a new version; rejected items are not published and keep their reason; decisions are locked. |
| Failure end state(s) | The model fails: no draft, the Analyst is notified (reading note). No item Approved: Publish stays disabled, nothing is published. |
| FRs covered | `FR-03-05` · `FR-03-06` · `FR-04-04` |
| Business rules applied | BR-07 (only approved forecasts are published) |
| Version / status | v1.1 · Draft (02/12/2026: decision check moved before the review step, Normal-group approvals stored, multi-select, Publish only when nothing is Draft) |

## 1. Diagram

```mermaid
swimlane-beta TB
  subgraph SYS["NBSP"]
    start@{ shape: sm-circ }
    s0("Run the active model on accepted demand data and NBC allocation history; create Draft items NBC-wide and per hospital; list skipped hospitals (FR-03-05)")
    s1("Notify the Analyst that the draft batch is ready (FR-03-05, ADR-006)")
    s2("Show Needs Review and Normal groups, flag reasons and previous accuracy (FR-03-06)")
    m1{" "}
    s3("Store each decision: approval, adjusted value or rejection with reason, reviewer and time (FR-03-06, FR-04-04)")
    s3b("Store each remaining Normal item as Approved with reviewer and time (FR-03-06, FR-04-04)")
    s4("Publish all approved items of the period as a new version; keep earlier versions; exclude rejected items; lock decisions (FR-03-06)")
    o1["Forecast version [Published]"]
    stop1@{ shape: fr-circ }
  end
  subgraph ANA["NBC Forecasting Analyst"]
    a1("Open the draft batch")
    d2{"Any undecided Needs Review item?"}
    a2("Select one or more undecided Needs Review items")
    d1{"Decision on selected items?"}
    a3("Approve as is")
    a4("Adjust the value with a reason and approve (one item)")
    a5("Reject with one reason")
    m2{" "}
    a6("Approve the remaining Normal items in one action")
    a7("Publish")
  end
  start --> s0 --> s1 --> a1 --> s2 --> m1 --> d2
  d2 -->|"[yes]"| a2 --> d1
  d1 -->|"[approve]"| a3 --> m2
  d1 -->|"[adjust]"| a4 --> m2
  d1 -->|"[reject]"| a5 --> m2
  m2 --> s3 --> m1
  d2 -->|"[no]"| a6 --> s3b --> a7 --> s4 --> o1 --> stop1
```

Reading notes:

- FR-03-05 runs without an actor; it is drawn here because it is the trigger of UC-15. If the model fails or no model is active, no draft is created, the failure is logged and the Analyst is notified (SD-UC-15, alt "Model error"); this branch is not drawn here.
- Each click on an action is the save; there is no separate Save button. Until Publish, the Analyst can select a decided item again and change its decision (every change is audited); this re-entry is not drawn.
- The Analyst can also select a Normal item and adjust or reject it in the same way; `a6` then approves only the Normal items still undecided.
- `a7` is possible only when no item is Draft and at least one is Approved (screen rule SR-15-05). If every item is Rejected, nothing is published.
- A rejected item is not regenerated in release 1; its reason goes to the Data/ML team outside NBSP (W0 Table 3). UC-16 shows the last approved value of an earlier period for it, with a "previous period" label.
- Review deadline (configurable, W0 Table 3): a reminder before the deadline; if the batch is still not published at the deadline, the Analyst and NBC Operations are notified. NBSP never publishes on its own (BR-07).

## 2. Node trace

| Node | Kind | Text | Traces to |
|---|---|---|---|
| s0 | Action | Run the active model, create Draft items | FR-03-05 |
| s1 | Action | Notify the Analyst | FR-03-05, ADR-006 |
| s2 | Action | Show groups, flag reasons, previous accuracy | FR-03-06 |
| d2 | Decision | Any undecided Needs Review item? | FR-03-06 |
| d1 | Decision | Decision on selected items? | FR-03-06 |
| s3 | Action | Store each decision with reviewer and time | FR-03-06, FR-04-04 |
| a6 | Action | Approve the remaining Normal items | FR-03-06 |
| s3b | Action | Store the Normal approvals with reviewer and time | FR-03-06, FR-04-04 |
| s4 | Action | Publish approved items as a new version | FR-03-06, BR-07 |

## 3. Branches and acceptance tests

| Branch | Given | When | Then |
|---|---|---|---|
| d1 [approve] | Needs Review items: Hospital A, O+, December, 120 units and Hospital B, O+, December, 80 units | Analyst selects both and approves | Both items Approved; one decision stored per item |
| d1 [adjust] | Hospital A item | Analyst sets 100 with reason "planned surgery cancelled" | Item Approved with system value 120 and adjusted value 100 stored |
| d1 [reject] | Hospital A item | Analyst rejects with reason "model ignored holiday" | Item Rejected, not published, reason stored |
| d2 [no] | The batch has no Needs Review item | Analyst opens the batch | Flow goes straight to approving the Normal group |
| a6 → s3b → publish | 3 Needs Review items decided, 40 Normal items | Analyst approves the Normal group and publishes | 40 Normal approvals stored with reviewer and time; new version with all approved items; UC-16 shows it; approved and rejected counts shown |
| Publish guard | All items Rejected | Analyst looks for Publish | Publish is disabled; nothing is published |

## 4. Object states used

| Object | States in this diagram | Full state list |
|---|---|---|
| Forecast item | Draft, Approved, Rejected | Draft, Approved, Rejected (activity-index) |
| Forecast version | Published | Published (activity-index) |

## 5. Screens touched

| Actor action | Screen ID |
|---|---|
| Open, select, review, decide, publish | S-F03-04 |

## 6. Open questions

| # | Question | Blocking? | Default applied |
|---|---|---|---|
| 1 | Can two Analysts review the same batch at the same time? | No | Last saved decision per item wins; each decision is audited |
| 2 | What is the review deadline and when is the reminder sent? | No | Configurable (W0 Table 3); reminder before the deadline, notice to the Analyst and NBC Operations at the deadline |
