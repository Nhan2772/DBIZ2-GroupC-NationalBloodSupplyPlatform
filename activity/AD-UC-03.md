# Activity Diagram: AD-UC-03 Confirm Blood Received

| Field | Value |
|---|---|
| AD ID | `AD-UC-03` |
| Use case | `UC-03 Confirm Blood Received` |
| Feature | `F-01 Blood Ordering & Fulfillment` (W0 Table 2) |
| Primary actor | Hospital Staff |
| Lanes | Hospital Staff · NBSP (name matches Context Diagram v4.1) · no external systems |
| Inputs (L3-L5) | Context Diagram v4.1 · Use Case Diagram · Sequence: `SD-UC-03` (v1.1) · Architecture/ADR: not used · W1 rows: FR-01-05, FR-01-07 · W0 BR-03 |
| Trigger | Hospital Staff confirms arrival of a dispatched shipment (FR-01-05). |
| Preconditions | Hospital Staff is signed in (assumed; UC-06 / FR-04-01). The shipment was dispatched (FR-01-03). |
| Success end state | The request is Received and the received units are in the hospital inventory. |
| Failure end state(s) | The shipment is not Dispatched: the confirmation is rejected, nothing changes (FR-01-07). |
| FRs covered | `FR-01-05` · `FR-01-07` |
| Business rules applied | BR-03 (confirm only a Dispatched shipment, only once) |
| Version / status | v0.2 · Draft (02/12/2026: Q1 closed by FR-01-07; header, screens and verification log aligned with SD-UC-03) |
| Author | Vu Thanh Nhan |

## 1. Diagram

```mermaid
swimlane-beta TB
  subgraph HS["Hospital Staff"]
    start@{ shape: sm-circ }
    a1("Confirm arrival of dispatched shipment")
  end
  subgraph SYS["NBSP"]
    d1{"Shipment dispatched?"}
    s1("Mark request Received (FR-01-05)")
    o1["Blood request [Received]"]
    s2("Add received units to hospital inventory (FR-01-05)")
    s3("Reject confirmation and state that the shipment is not Dispatched (FR-01-07)")
    stop1@{ shape: fr-circ }
  end
  start --> a1 --> d1
  d1 -->|"[dispatched]"| s1 --> o1 --> s2 --> stop1
  d1 -->|"[not dispatched]"| s3 --> stop1
```

Reading notes:

- The `[not dispatched]` branch is FR-01-07 (W1): the confirmation is rejected with a reason and neither the request nor the hospital inventory changes.
- Marking Received and adding units are drawn in sequence, not as a fork, because they must succeed or fail together. Whether they run as one atomic operation is a design matter and is not shown here.
- The main reason for the decision is protecting the inventory: a second confirmation must not add the same units twice.

## 2. Node trace

| Node | Kind | Text | Traces to |
|---|---|---|---|
| d1 | Decision | Shipment dispatched? | FR-01-05, FR-01-07; BR-03 |
| s1 | Action | Mark request Received | FR-01-05 |
| o1 | Object node | Blood request [Received] | FR-01-05 |
| s2 | Action | Add received units to hospital inventory | FR-01-05 |
| s3 | Action | Reject confirmation and state that the shipment is not Dispatched | FR-01-07 |

## 3. Branches and acceptance tests

Values in these rows are examples.

| Branch | Given | When | Then |
|---|---|---|---|
| d1 [dispatched] | A request has status Dispatched with 3 assigned units of A+; hospital A+ inventory is 5 | Hospital Staff confirms arrival | Request status is Received; hospital A+ inventory is 8 |
| d1 [not dispatched] | The request is already Received and hospital A+ inventory is 8 | Hospital Staff confirms arrival again | The confirmation is rejected with the reason (FR-01-07); status stays Received; A+ inventory stays 8 |

## 4. Object states used

| Object | States in this diagram | Full state list (all diagrams) |
|---|---|---|
| Blood request | Received | Pending, Dispatched, Not approved, Received (activity-index) |

## 5. Screens touched

| Actor action | Screen ID |
|---|---|
| Confirm arrival of dispatched shipment | S-F01-02 (card "Xác nhận đã nhận máu") |

## 6. Open questions

| # | Question | Blocking? | Default applied |
|---|---|---|---|
| 1 | [NEEDS CLARIFICATION: What happens when the shipment is not in Dispatched status, for example a second confirmation of an already Received request? Reject with a reason, or show the current status without an error?] RESOLVED: approved as FR-01-07 (W1) | No | Closed: reject with a reason, change nothing |


## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Renders on mermaid.live | | | |
| Every decision has guards on all outgoing flows, no overlap, no gap | Pass | | |
| No action has two incoming flows (merge used instead) | Pass | | |
| Every fork has a matching join | n/a (no forks) | | |
| Every system action cites an FR | Pass | | |
| Every FR of this use case appears in the diagram | Pass (2 of 2) | | |
| Lane names match the Context Diagram and the use case actors; no Web App, API or database lanes | Pass on reading (Hospital Staff, NBSP; Context Diagram v4.1) | | |
| Related sequence diagram uses the same names and FR IDs; its alt fragments appear here as decisions | Pass on reading (SD-UC-03 v1.1: alt "shipment is Dispatched" / "not Dispatched" = d1; FR-01-05, FR-01-07) | | |
| AI critic prompt run, findings resolved or logged as open questions | | | |
