# Sequence Diagram: SD-UC-08 Approve & Dispatch Blood Order

| Field | Value |
|---|---|
| Use case | UC-08 Approve & Dispatch Blood Order |
| Version | v4.2 (04/12/2026, text only, no message added or moved: number of eligible units with the shortage (FR-01-08); notes on the second read at submit and on Not approved for other reasons) |
| FRs | FR-01-03, FR-01-08, FR-01-09 |
| Rules | BR-02, BR-04, BR-09 |
| Screen | S-F01-01, S-F01-03 → S-F01-04, S-F01-02 |

```mermaid
sequenceDiagram
  autonumber
  actor H as Hospital Staff
  actor D as NBC Blood Storage and Distribution Department
  participant W as NBSP Web App
  participant BE as NBSP Backend
  participant DB as NBSP Database
  participant BMS as Blood Management Software

  W-->>D: Show the request as Pending in the request queue (UC-07)
  D->>W: Open the pending request and ask to view available blood
  W->>BE: Get the request and the available units
  BE->>DB: Read the request (blood group, quantity)
  DB-->>BE: Request details
  BE->>BMS: Ask for the available units (FR-01-03)
  BMS-->>BE: Return the available units (FR-01-03)
  BE->>BE: Check if there is enough blood for the requested quantity (FR-01-08, BR-04)

  alt Enough blood
    BE-->>W: Available units
    W-->>D: Show the available units
    D->>W: Approve & dispatch: select the units and enter the ETA
    W->>BE: Submit approve & dispatch (selected units, ETA)
    BE->>DB: Save the shipment details and set the request to Dispatched (FR-01-03)
    DB-->>BE: Saved
    BE-->>W: Request Dispatched
    Note over H,W: No message is sent to the hospital (ADR-006, W0 Table 3). Hospital Staff see the request Dispatched with units, expiry dates and ETA on S-F01-02 (UC-02)
    H->>W: Confirm the blood was received (UC-03)
  else Not enough blood
    BE-->>W: Blood not enough
    W-->>D: Show that the blood is not enough and the number of eligible units (FR-01-08)
    D->>W: Not approve: confirm with reason No eligible stock (BR-02)
    W->>BE: Submit Not approved with reason No eligible stock
    BE->>DB: Set the request to Not approved, store the reason and the number of eligible units (FR-01-08, BR-02)
    DB-->>BE: Saved
    BE-->>W: Request Not approved
    Note over H,W: No message is sent to the hospital. Hospital Staff see the request Not approved with the reason on S-F01-02
  end

```

Notes:

- The participants are the four lanes of [AD-UC-08](../activity/AD-UC-08.md): Hospital Staff, NBC Blood
  Storage and Distribution Department, NBSP and the Blood Management Software (external system,
  Context Diagram v4.2: the available units are read through the API at dispatch; NBSP never writes
  to the Blood Management Software, and the Dept issues the dispatched units there, ADR-003).
- The messages follow the AD nodes in order: h1 (1), a1 (2), s1 (6), b1 (7), d1 (8), then
  a2 (11), s2 (13), o1 (15), h2 (16) for "Enough blood", or a3 (19), s3 (21), o2 (23) for "Not enough blood".
- The hospital is not notified of the outcome (ADR-006, W0 Table 3): it reads the status, and the reason of a non-approval, on S-F01-02. The two notes in the diagram say so.
- The stock is checked through the Blood Management Software before the Dept staff decides.
- One approval only: approve, unit selection, ETA and dispatch are one action. There is no `Approved`
  state: the request goes from `Pending` to `Dispatched`, or to `Not approved`.
- No partial dispatch (BR-04): the selected units must equal the requested quantity.
- This is the short flow, the same as the AD. The error cases of FR-01-03 are not drawn (AD-UC-08,
  open question 1): when the approve & dispatch is submitted, NBSP reads the Blood Management
  Software again and refuses a unit that is no longer available; a BMS error, an ETA not in the
  future or a failed save keeps the request Pending.
- Not approved for another reason (Request data incorrect, Cancelled by hospital, Other) is a
  separate action on S-F01-04 for any Pending request (FR-01-09, BR-02, AD-UC-08 open question 2);
  it is not drawn here.

## Change log

Earlier versions, moved from the header on 06/12/2026 (wording unchanged):

- v4.1, 02/12/2026: no message to the hospital, shown as notes; message numbers in the notes corrected
- v4: 02/12/2026: redone from the Use Case Diagram (Fig. 3), the Context Diagram (Fig. 2) and the function list (F-09); matches AD-UC-08 v0.7, short flow
