# Activity Diagram: AD-UC-08 Approve & Dispatch Blood Order

| Field | Value |
|---|---|
| AD ID | AD-UC-08 |
| Use case | UC-08 Approve & Dispatch Blood Order |
| Feature | F-01 Blood Ordering & Fulfillment (W0 Table 2) |
| Primary actor | NBC Blood Storage and Distribution Department |
| Lanes | Hospital Staff · NBC Blood Storage and Distribution Department · NBSP · Blood Management Software (external system, Context Diagram) |
| Inputs (L3-L5) | Context Diagram (Fig. 2, API sync with the Blood Management Software) · Use Case Diagram (Fig. 3) · Sequence: SD-UC-08 v4.2 · Architecture/ADR: not used · Assumption "BMS API" · W1 rows FR-01-03, FR-01-08, FR-01-09 · W0 BR-02, BR-04, BR-09 |
| Trigger | The hospital staff submits a blood request list; the request becomes Pending. The Dept staff then opens the pending request from the request queue (UC-07) and asks to view the available blood. |
| Preconditions | The hospital staff is signed in (UC-06) and the Dept staff is signed in (UC-12). |
| Success end state | The request is `Dispatched` and the shipment details (units, expiry dates, ETA) exist for the hospital. |
| Failure end state | The Blood Management Software reports fewer available units than requested: the request is `Not approved` with reason "No eligible stock" and the number of eligible units (FR-01-08). |
| FRs covered | FR-01-03, FR-01-08, FR-01-09 |
| Business rules applied | BR-02 (Not approved with a reason), BR-04 (no partial dispatch), BR-09 |
| Version / status | v0.7.2 · Reviewed (04/12/2026, text only, no node or flow changed: open question 4 resolved, h1 = UC-01 / FR-01-01 / S-F01-01) |
| Author | Dao Bich Hang |

## 1. Diagram

```mermaid
swimlane-beta TB
  subgraph HOS["Hospital Staff"]
    start@{ shape: sm-circ }
    h1("Submit the blood request list (AD-UC-01)")
    h2("Confirm the blood was received (AD-UC-03)")
    stop1@{ shape: fr-circ }
  end
  subgraph DEP["NBC Blood Storage and Distribution Department"]
    a1("Open a pending blood request and ask to view available blood")
    a2("Approve & dispatch: select the units and enter the ETA")
    a3("Not approve: confirm with reason No eligible stock")
  end
  subgraph SYS["NBSP"]
    s1("Ask the Blood Management Software for the available units (FR-01-03)")
    d1{"Enough blood for the requested quantity?"}
    s2("Save the shipment details and set the request to Dispatched (FR-01-03)")
    o1["Blood request [Dispatched]"]
    s3("Set the request to Not approved and store the reason (FR-01-08, FR-01-09)")
    o2["Blood request [Not approved]"]
    stop2@{ shape: fr-circ }
  end
  subgraph BMS["Blood Management Software"]
    b1("Return the available units (FR-01-03)")
  end
  start --> h1 --> a1 --> s1 --> b1 --> d1
  d1 -->|"[enough]"| a2 --> s2 --> o1 --> h2 --> stop1
  d1 -->|"[not enough]"| a3 --> s3 --> o2 --> stop2
```

Reading notes:

- The flow starts with the **Hospital Staff**, who submits the blood request list (h1). The request
  is stored as `Pending` and appears in the Dept request queue. The submission itself is
  detailed in the hospital's own use case; here it is only the starting point.
- The stock is checked first: NBSP asks the Blood Management Software directly (s1, b1). The Dept
  staff decides only after the result is known.
- **One approval only.** Approve, unit selection, ETA and dispatch are one action (a2), as in
  FR-01-03. There is no separate "Approved" state: the request goes from `Pending` to `Dispatched`.
- If the blood is not enough, the Dept staff confirms Not approved with reason "No eligible stock"
  (a3, BR-02). NBSP stores the number of eligible units with the reason (FR-01-08), and the
  hospital sees both on S-F01-02.
- **Not approved for another reason** (Request data incorrect, Cancelled by hospital, Other with a
  note) is a separate action on S-F01-04 for any Pending request, also when the blood is enough
  (FR-01-09, BR-02, open question 2). It is not drawn here: this diagram covers the dispatch decision.
- **Read only.** When the Dept submits a2, NBSP reads the Blood Management Software again and
  refuses a unit that is no longer available (IF clause of FR-01-03, open question 1). NBSP never
  writes to the Blood Management Software; the Dept issues the dispatched units there (ADR-003).
- No partial dispatch (BR-04): the selected units must equal the requested quantity.
- This is the short flow. The error cases of FR-01-03 (stock service unavailable, shipment not saved) are not drawn; see open question 1.

## 2. Node trace

Every action in the NBSP and Blood Management Software lanes cites a requirement. Every decision
cites the rule or requirement that decides it.

| Node | Kind | Text | Traces to |
|---|---|---|---|
| h1 | Action (Hospital lane) | Submit the blood request list | Hospital request use case (see open question 4) |
| s1 | Action | Ask the Blood Management Software for the available units | FR-01-03 (L3 FR-01-03-INT) |
| b1 | Action (external lane) | Return the available units | FR-01-03 |
| d1 | Decision | Enough blood for the requested quantity? | FR-01-08, BR-04 |
| s2 | Action | Save the shipment details and set the request to Dispatched | FR-01-03 (L3 FR-01-03-BE) |
| o1 | Object node | Blood request [Dispatched] | FR-01-03 (state value) |
| s3 | Action | Set the request to Not approved and store the reason | FR-01-08, FR-01-09, BR-02 |
| o2 | Object node | Blood request [Not approved] | FR-01-09 (state value) |

## 3. Branches and acceptance tests

One row per outgoing branch of every decision. Values are examples.

| Branch | Given | When | Then |
|---|---|---|---|
| d1 [enough] | Request O- x 4, Pending; the Blood Management Software has 10 available O- units | the Dept staff selects 4 units, enters ETA 08/12/2026 15:00 and approves & dispatches | shipment details (4 units, expiry dates, ETA) exist and the request is Dispatched |
| d1 [not enough] | Request O- x 4, Pending; the Blood Management Software has 3 available O- units | the Dept staff confirms Not approved | the request is Not approved with reason "No eligible stock", shown to the hospital on S-F01-02 |

## 4. Object states used

| Object | States that appear in this diagram | Full state list (all diagrams) |
|---|---|---|
| Blood request | Pending, Dispatched, Not approved | Pending, Dispatched, Received, Not approved (activity-index) |

There is no `Approved` state: approval and dispatch are one action. These state names become the
allowed values of the blood request status in the data model. Keep the spelling identical
everywhere.

## 5. Screens touched

| Actor action | Screen ID |
|---|---|
| Submit the blood request list (Hospital Staff) | S-F01-01 (Hospital request screen) |
| Open a pending blood request and ask to view available blood | S-F01-03 → S-F01-04 |
| Approve & dispatch: select the units and enter the ETA | S-F01-04 (confirmation dialog "Confirm approve & dispatch", then the success state) |
| Not approve: confirm with reason No eligible stock | S-F01-04 (modal "Not approve request", reason preselected), then the success state "Not approved" |

## 6. Open questions

| # | Question | Blocking? | Default applied |
|---|---|---|---|
| 1 | RESOLVED 04/12/2026: the short flow is accepted. The IF clauses of W1 FR-01-03 (Blood Management Software unavailable, unit no longer available at the second read, ETA not in the future, shipment not saved) keep the request Pending; they are specified in FR-01-03 and in the error states of S-F01-04 | No | Not drawn |
| 2 | RESOLVED 04/12/2026: yes. The Dept can record Not approved with reason Request data incorrect, Cancelled by hospital or Other (with a note) for any Pending request (W0 BR-02, W1 FR-01-09, W0 Table 3) | No | Not drawn: separate action on S-F01-04 |
| 3 | RESOLVED 04/12/2026: the ETA must be in the future (W1 FR-01-03 IF clause) | No | ETA in the future |
| 4 | RESOLVED 04/12/2026: h1 is UC-01 Request Blood Provision (W0 Table 1), FR-01-01 with FR-01-06 (W1), screen S-F01-01, detailed in AD-UC-01 and SD-UC-01. Original question: which use case and FR cover the hospital's submission of the blood request list (h1), and which screen ID? | No | Drawn as the starting point only; detailed in AD-UC-01 |

## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Renders on GitHub (`swimlane-beta`) | Rendered with Mermaid CLI 11.16 without errors; to be confirmed on GitHub by the author | | |
| Every decision has guards on all outgoing flows | Pass (d1: [enough], [not enough]) | |  |
| Every fork has a matching join | n/a (no forks) | | |
| Every system action cites an FR | Pass | |  |
| Every FR of UC-08 appears in the diagram | Pass (3 of 3: FR-01-03, FR-01-08, FR-01-09); the IF clauses of FR-01-03 are not drawn (open question 1) | | |
| Lane names match the Context Diagram | Pass (Hospital Staff, Dept, NBSP, Blood Management Software) | |  |
| Related sequence diagram uses the same names and FR IDs | Pass: SD-UC-08 v4.1 checks the stock through the Blood Management Software before the approval (checked 04/12/2026) | | 04/12/2026 |
| AI critic prompt run, findings resolved or logged | Findings logged as open questions 1 to 4 | |  |

## 8. Change log

Earlier versions, moved from the header on 06/12/2026 (wording unchanged):

- v0.7.1, 04/12/2026, text only, no node or flow changed: questions 1 to 3 resolved, reading notes on the second BMS read and on Not approved for other reasons
- v0.7, 29/11/2026: short flow; Hospital Staff lane added; the stock is checked through the Blood Management Software before one single approval
