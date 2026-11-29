# Activity Diagram: AD-UC-08 Approve & Dispatch Blood Order

| Field | Value |
|---|---|
| AD ID | AD-UC-08 |
| Use case | UC-08 Approve & Dispatch Blood Order |
| Feature | F-01 Blood Ordering & Fulfillment (W0 Table 2) |
| Primary actor | NBC Blood Storage and Distribution Department |
| Lanes | Hospital Staff · NBC Blood Storage and Distribution Department · NBSP · Blood Management Software (external system, Context Diagram) |
| Inputs (L3-L5) | Context Diagram (Fig. 2, API sync with the Blood Management Software) · Use Case Diagram (Fig. 3) · Sequence: SD-UC-08 v4 · Architecture: ADR-003 (stock read from the snapshot, reservation by direct call), ADR-009 (reservation failures, Proposed) · W1 rows FR-01-03, FR-01-08, FR-01-09 |
| Trigger | The hospital staff submits a blood request; the request becomes Pending. The Dept staff then opens the pending request list (UC-07) and selects the request. |
| Preconditions | The hospital staff is signed in with a hospital account (UC-06); the Dept staff is signed in with an NBC account (UC-12). |
| Success end state | The selected units are reserved in the Blood Management Software, the shipment details (units, expiry dates, ETA) exist for the hospital and the request is `Dispatched`. |
| Failure end state(s) | (a) Fewer available units than requested: dispatch is blocked; the Dept either sets the request `Not approved` with reason "No eligible stock" or leaves it `Pending` until stock arrives. (b) The reservation fails (request no longer Pending, a unit taken meanwhile, Blood Management Software refusing, in error or not answering): nothing is reserved, the request stays `Pending` and the reason is shown. |
| FRs covered | FR-01-03, FR-01-08, FR-01-09 |
| Business rules applied | BR-02 (Not approved with a reason), BR-04 (no partial dispatch), BR-09 (FEFO pre-selection) |
| Version / status | v0.8 · Draft (29/11/2026: reservation step back, in line with ADR-003 and FR-01-03; stock read from the snapshot; no confirmation dialog; shortage handled as in FR-01-08; one end node) |
| Author | (team member) |

## 1. Diagram

```mermaid
swimlane-beta TB
  subgraph HOS["Hospital Staff"]
    start@{ shape: sm-circ }
    h1("Submit the blood request (AD-UC-01)")
    h2("Confirm the blood was received (AD-UC-03)")
  end
  subgraph DEP["NBC Blood Storage and Distribution Department"]
    a1("Open the pending request list and select a request")
    a2("Approve & dispatch: keep or change the proposed units and enter the ETA")
    d2{"Not approve now?"}
    a3("Not approve: confirm with reason No eligible stock")
  end
  subgraph SYS["NBSP"]
    s1("Show the request and the available units from the inventory snapshot, earliest expiry pre-selected (FR-01-03, BR-09)")
    d1{"Enough available units for the requested quantity?"}
    s6("Show the shortage and block dispatch; request stays Pending (FR-01-08)")
    s4("Check the request is still Pending and ask the Blood Management Software to reserve the selected units (FR-01-03)")
    d3{"Units reserved?"}
    s5("Show the reason; nothing reserved, request stays Pending (FR-01-03)")
    s2("Save the shipment details and set the request to Dispatched (FR-01-03)")
    o1["Blood request [Dispatched]"]
    s3("Set the request to Not approved and store the reason (FR-01-09)")
    o2["Blood request [Not approved]"]
    m9{" "}
    stop@{ shape: fr-circ }
  end
  subgraph BMS["Blood Management Software"]
    b1("Reserve the units or refuse (FR-01-03)")
  end
  start --> h1 --> a1 --> s1 --> d1
  d1 -->|"[enough]"| a2 --> s4 --> b1 --> d3
  d3 -->|"[reserved]"| s2 --> o1 --> h2 --> m9
  d3 -->|"[not reserved]"| s5 --> m9
  d1 -->|"[not enough]"| s6 --> d2
  d2 -->|"[yes]"| a3 --> s3 --> o2 --> m9
  d2 -->|"[no, wait for stock]"| m9
  m9 --> stop
```

Reading notes:

- The flow starts with the **Hospital Staff**, who submits the blood request (h1, a call to AD-UC-01). The request is stored as `Pending` and appears in the Dept request list. h2 is a call to AD-UC-03.
- **Stock first, from the snapshot (s1, ADR-003).** When the Dept opens the request, NBSP shows the available units from the NBSP inventory snapshot, with the time of the last sync, and pre-selects the units with the earliest expiry up to the requested quantity (BR-09). The Dept decides only after it sees whether the stock is enough (d1). Reading the snapshot does not load the Blood Management Software and still works when it is down.
- **No revalidation step for the user.** The Dept does not check the stock a second time. In normal use it only enters the ETA, because the units are already pre-selected; it may change a unit, for example to send units from another storage room (BR-09).
- **One approval, no confirmation dialog.** Approve, unit selection, ETA and dispatch are one action (a2), started by one click on "Phê duyệt và điều phối". There is no separate "Approved" state: the request goes from `Pending` to `Dispatched`.
- **Why the reservation (s4, b1) is needed.** The snapshot shows the stock at the last sync, so two Dept users can see the same units. The reservation holds the units in the Blood Management Software at the moment of the click, so the same unit cannot be dispatched twice (ADR-003). It runs in the background of the same click and asks the user nothing more. It also checks that the request is still `Pending` (FR-01-03).
- **Reservation not obtained (d3 [not reserved], s5).** One branch covers: request no longer Pending, a unit taken meanwhile or refused by the Blood Management Software, the Blood Management Software in error or not answering within 10 s (ADR-003). In every case nothing is reserved and the request stays `Pending`; the Dept reselects or tries again later. Each case has its own message on S-F01-04 and its own branch in SD-UC-08. An unknown result after a timeout is handled by the reconciliation job of ADR-009 (Proposed).
- **Shipment not saved after the reservation.** If NBSP cannot save the shipment after the units were reserved, it releases the reservation and the request stays `Pending` (FR-01-03, ADR-003). This technical failure is drawn in SD-UC-08, not here (open question 1).
- **Shortage (d1 [not enough], s6, d2).** As FR-01-08 says, dispatch is blocked and the request is left unchanged. The Dept then chooses: set it `Not approved` with reason "No eligible stock" (BR-02, FR-01-09), or leave it `Pending` and open it again after the next stock sync.
- No partial dispatch (BR-04): the selected units must equal the requested quantity.
- **One end node.** Every path ends at the single activity final `stop` through merge m9.

## 2. Node trace

Every action in the NBSP and Blood Management Software lanes cites a requirement. Every decision cites the rule or requirement that decides it.

| Node | Kind | Text | Traces to |
|---|---|---|---|
| h1 | Action (Hospital lane, call) | Submit the blood request | UC-01, FR-01-01 (AD-UC-01) |
| a1 | Action (Dept) | Open the pending request list and select a request | UC-07, FR-01-02 |
| s1 | Action | Show the request and the available units from the inventory snapshot, earliest expiry pre-selected | FR-01-03, BR-09, ADR-003 |
| d1 | Decision | Enough available units for the requested quantity? | FR-01-08, BR-04 |
| s6 | Action | Show the shortage and block dispatch; request stays Pending | FR-01-08 |
| d2 | Decision (Dept) | Not approve now? | FR-01-09, BR-02 |
| a3 | Action (Dept) | Not approve: confirm with reason No eligible stock | FR-01-09 |
| s3 | Action | Set the request to Not approved and store the reason | FR-01-09, BR-02 |
| o2 | Object node | Blood request [Not approved] | FR-01-09 (state value) |
| a2 | Action (Dept) | Approve & dispatch: keep or change the proposed units and enter the ETA | FR-01-03 |
| s4 | Action | Check the request is still Pending and ask the Blood Management Software to reserve the selected units | FR-01-03 (L3 FR-01-03-BE, FR-01-03-INT), ADR-003 |
| b1 | Action (external lane) | Reserve the units or refuse | FR-01-03 |
| d3 | Decision | Units reserved? | FR-01-03 (IF clauses: no longer Pending, unit no longer available, BMS unavailable or in error) |
| s5 | Action | Show the reason; nothing reserved, request stays Pending | FR-01-03 |
| s2 | Action | Save the shipment details and set the request to Dispatched | FR-01-03 (L3 FR-01-03-BE) |
| o1 | Object node | Blood request [Dispatched] | FR-01-03 (state value) |
| h2 | Action (Hospital lane, call) | Confirm the blood was received | UC-03 (AD-UC-03) |

## 3. Branches and acceptance tests

One row per outgoing branch of every decision. Values are examples.

| Branch | Given | When | Then |
|---|---|---|---|
| d1 [enough] | Request O- x 4, Pending; the snapshot shows 10 available O- units | the Dept opens the request | the 4 units with the earliest expiry are pre-selected and the Dept can enter the ETA |
| d3 [reserved] | Same request; the Dept keeps the 4 proposed units and enters ETA 08/12/2026 15:00 | the Dept clicks "Phê duyệt và điều phối" | the Blood Management Software reserves the 4 units, shipment details (4 units, expiry dates, ETA) exist and the request is Dispatched; no confirmation dialog is shown |
| d3 [not reserved] (unit taken) | Same request; another Dept user dispatched one of the 4 units a minute ago | the Dept clicks "Phê duyệt và điều phối" | nothing is reserved, the request stays Pending, the taken unit is marked and the Dept reselects |
| d3 [not reserved] (no answer) | Same request; the Blood Management Software does not answer within 10 s | the Dept clicks "Phê duyệt và điều phối" | nothing is reserved, the request stays Pending and the Dept sees that the stock service is unavailable |
| d1 [not enough] | Request O- x 4, Pending; the snapshot shows 3 available O- units | the Dept opens the request | the shortage is shown, dispatch is blocked and the request stays Pending |
| d2 [yes] | Same shortage | the Dept chooses Not approved | the request is Not approved with reason "No eligible stock", shown to the hospital on S-F01-02 |
| d2 [no, wait for stock] | Same shortage; the Dept expects more O- units at the next sync | the Dept goes back to the request list | the request stays Pending and can be opened again later |

## 4. Object states used

| Object | States that appear in this diagram | Full state list (all diagrams) |
|---|---|---|
| Blood request | Pending, Dispatched, Not approved | Pending, Dispatched, Received, Not approved (activity-index) |

There is no `Approved` state: approval and dispatch are one action. These state names become the allowed values of the blood request status in the data model. Keep the spelling identical everywhere.

## 5. Screens touched

| Actor action | Screen ID |
|---|---|
| Submit the blood request (Hospital Staff) | S-F01-01 (Hospital request screen) |
| Open the pending request list and select a request | S-F01-03 → S-F01-04 |
| Approve & dispatch: keep or change the proposed units and enter the ETA | S-F01-04 (button "Phê duyệt và điều phối", no confirmation dialog; then the success state, or the error state that matches s5) |
| See the shortage (s6) | S-F01-04 (state "Error: insufficient stock") |
| Not approve: confirm with reason No eligible stock | S-F01-04 (modal "Not approve request"), then the success state "Not approved" |

## 6. Open questions

| # | Question | Blocking? | Default applied |
|---|---|---|---|
| 1 | RESOLVED 29/11/2026: the reservation failures of FR-01-03 are drawn as one branch (d3 [not reserved]); the shipment-save failure with release of the reservation is drawn in SD-UC-08 v4; an unknown result after a timeout follows ADR-009 (Proposed) | No | As drawn |
| 2 | [NEEDS CLARIFICATION: BR-02 also allows Not approved for other reasons (Request data incorrect, Cancelled by hospital, Other). Can the Dept not approve a request when the blood is enough?] To: team | No | Not drawn; the button "Không phê duyệt yêu cầu" stays available on S-F01-04 |
| 3 | [NEEDS CLARIFICATION: ETA rules (not in the past?)] To: client | No | ETA must be in the future |
| 4 | RESOLVED 29/11/2026: the hospital's submission (h1) is UC-01, FR-01-01, screen S-F01-01 | No | As drawn |
| 5 | RESOLVED 29/11/2026 (lecturer feedback "Revalidate, select available unit có cần nữa không?"): the user-facing revalidation is removed; the stock is shown first from the snapshot; units stay selectable but are pre-selected by FEFO (BR-09); the reservation stays as a background step of the single click (ADR-003); the confirmation dialog is removed | No | As drawn |

## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Renders on GitHub (`swimlane-beta`) | To be confirmed by the author | | |
| Every decision has guards on all outgoing flows | Pass on reading (d1: [enough], [not enough]; d2: [yes], [no, wait for stock]; d3: [reserved], [not reserved]) | | |
| No action has two incoming flows (merge used instead) | Pass on reading (m9 is the only join point) | | |
| Only one final node | Pass (stop, after m9) | | |
| Every fork has a matching join | n/a (no forks) | | |
| Every system action cites an FR | Pass | | |
| Every FR of UC-08 appears in the diagram | Pass (3 of 3: FR-01-03, FR-01-08, FR-01-09) | | |
| Lane names match the Context Diagram | Pass (Hospital Staff, Dept, NBSP, Blood Management Software) | | |
| Related sequence diagram uses the same names and FR IDs | SD-UC-08 v4 updated with this version | | |
| Consistent with the architecture | ADR-003 (snapshot read, reservation by direct call), SF-04, SyR-04 | | |

## 8. Changes in v0.8 (29/11/2026)

Lecturer feedback on UC-08: is "revalidate, select available unit" still needed, given that the stock is checked first; keeping both a screen confirmation and an approval means confirming twice.

- Reservation step back (s4, b1, d3, s5): v0.7 had dropped it, while ADR-003, SF-04, SyR-04 and W1 FR-01-03 all require it. It runs inside the single click and does not ask the user anything.
- s1 reads the available units from the NBSP inventory snapshot (ADR-003) instead of calling the Blood Management Software when the request is opened.
- The confirmation dialog is removed: one click on "Phê duyệt và điều phối" approves and dispatches.
- Shortage: dispatch blocked and request left Pending, as FR-01-08 says; Not approved is the Dept's choice (d2), no longer automatic.
- Preconditions: Hospital Staff signs in through UC-06. a1 opens the pending request list. One end node (m9, stop).
- Open questions 1 and 4 resolved, 5 added.
