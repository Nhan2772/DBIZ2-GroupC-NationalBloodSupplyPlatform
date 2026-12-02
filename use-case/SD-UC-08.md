# Sequence Diagram: SD-UC-08 Approve & Dispatch Blood Order

| Field | Value |
|---|---|
| Use case | UC-08 Approve & Dispatch Blood Order |
| Version | v4 (02/12/2026: redone from the Use Case Diagram (Fig. 3), the Context Diagram (Fig. 2) and the function list (F-09); matches AD-UC-08 v0.7, short flow) |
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
    W-->>H: Shipment confirmation: units, expiry dates, ETA (UC-02)
    H->>W: Confirm the blood was received (UC-03)
  else Not enough blood
    BE-->>W: Blood not enough
    W-->>D: Show that the blood is not enough (FR - 01 - 08)
    D->>W: Not approve: confirm with reason No eligible stock (BR-02)
    W->>BE: Submit Not approved with reason No eligible stock
    BE->>DB: Set the request to Not approved and store the reason (FR-01-09)
    DB-->>BE: Saved
    BE-->>W: Request Not approved
    W-->>H: Request Not approved with reason No eligible stock (S-F01-02)
  end

```

Notes:

- The participants are the four lanes of [AD-UC-08](../activity/AD-UC-08.md): Hospital Staff, NBC Blood
  Storage and Distribution Department, NBSP and the Blood Management Software (external system,
  Context Diagram: real-time inventory sync through the API).
- The messages follow the AD nodes in order: h1 (1), a1 (3), s1 (4), b1 (5), d1 (6), then
  a2 (8), s2 (9), o1 (10), h2 (11) for "Enough blood", or a3 (13), s3 (14), o2 (15) for "Not enough blood".
- The stock is checked through the Blood Management Software before the Dept staff decides.
- One approval only: approve, unit selection, ETA and dispatch are one action. There is no `Approved`
  state: the request goes from `Pending` to `Dispatched`, or to `Not approved`.
- No partial dispatch (BR-04): the selected units must equal the requested quantity.
- This is the short flow, the same as the AD. The error cases of FR-01-03 are not drawn (AD-UC-08,
  open question 1).
