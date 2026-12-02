# Sequence Diagram: SD-UC-08 Approve & Dispatch Blood Order

| Field | Value |
|---|---|
| Use case | UC-08 Approve & Dispatch Blood Order |
| Activity diagram | [AD-UC-08](../activity/AD-UC-08.md) v0.7.1 |
| Version | v4 (02/12/2026: redone to match AD-UC-08 v0.7. The stock is read from the Blood Management Software before the Dept decides; one single approve & dispatch action; a shortage ends in `Not approved` with reason "No eligible stock"; the error cases of FR-01-03 (AD open question 1) are drawn here) |
| FRs | FR-01-03, FR-01-08, FR-01-09 |
| Rules | BR-02, BR-04, BR-09; ADR-003 |
| Screens | S-F01-01 (hospital request), S-F01-03 → S-F01-04 (Dept), S-F01-02 (hospital view of the request) |

```mermaid
sequenceDiagram
  autonumber
  actor H as Hospital Staff
  actor D as NBC Blood Storage and Distribution Department
  participant W as NBSP Web App
  participant BE as NBSP Backend
  participant DB as NBSP Database
  participant BMS as Blood Management Software

  Note over H,DB: Request stored as Pending and shown in the Dept request queue (UC-07)

  D->>W: Open pending request and ask to view available blood (a1)
  W->>BE: Get request details and available units
  BE->>DB: Read request (blood group, quantity, status)
  DB-->>BE: Request details, status Pending
  BE->>BMS: Get available units for the blood group (s1, FR-01-03, timeout 10 s)

  alt BMS does not answer in time or returns an error (FR-01-03)
    Note over BE,BMS: No reply within the time limit counts as an error
    BE-->>W: Stock service unavailable
    W-->>D: Display stock service unavailable, request stays Pending, try again later
  else BMS returns the available units
    BMS-->>BE: Available units with expiry dates (b1)
    BE->>BE: Compare available units with requested quantity (d1, FR-01-08, BR-04)

    alt d1 not enough: available units less than requested quantity
      BE-->>W: Request details and shortage
      W-->>D: Display shortage and the Not approve action
      D->>W: Confirm Not approve, reason No eligible stock preselected (a3, BR-02)
      W->>BE: Submit Not approved with reason No eligible stock
      BE->>DB: Save status Not approved and reason (s3, FR-01-08, FR-01-09)
      DB-->>BE: Status Not approved saved (o2)
      BE-->>W: Not approved confirmation
      W-->>D: Display success state Not approved
      H->>W: Open the request (S-F01-02)
      W-->>H: Status Not approved with reason No eligible stock
      Note over H,DB: End state Not approved (failure end state of AD-UC-08)

    else d1 enough: available units at least the requested quantity
      BE-->>W: Request details and available units
      W-->>D: Display available units
      D->>W: Select units, enter ETA, confirm approve & dispatch (a2)
      Note over D,BE: Web App blocks the submit until the selected units equal the requested quantity (BR-04) and the ETA is in the future (AD open question 3)
      W->>BE: Submit approve & dispatch with selected units, ETA and idempotency key
      Note over W,BE: Same idempotency key returns the first result, no second dispatch
      BE->>BMS: Reserve selected units (ADR-003, timeout 10 s)

      alt BMS does not answer in time or returns an error (FR-01-03)
        BE-->>W: Stock service unavailable, nothing reserved
        W-->>D: Display stock service unavailable, request stays Pending, try again later
      else Unit taken before saving: reservation refused (FR-01-03)
        BMS-->>BE: Selected units no longer available
        BE-->>W: Reservation refused, nothing reserved
        W-->>D: Display units no longer available, request stays Pending, view available blood again
      else Reservation successful
        BMS-->>BE: Units reserved
        BE->>DB: Save shipment details (units, expiry dates, ETA) and status Dispatched (s2, FR-01-03)

        alt Shipment not saved (FR-01-03)
          DB-->>BE: Save error
          BE->>BMS: Cancel reservation (ADR-003)
          BMS-->>BE: Reservation cancelled
          BE-->>W: Dispatch failed, no units held
          W-->>D: Display error, request stays Pending, try again
        else Shipment saved
          DB-->>BE: Shipment saved, status Dispatched (o1)
          BE-->>W: Dispatch confirmation
          W-->>D: Display success state Dispatched
          H->>W: Open the request (S-F01-02)
          W-->>H: Status Dispatched with shipment details (units, expiry dates, ETA)
          H->>W: Confirm blood received (h2, detailed in AD-UC-03)
          Note over H,DB: End state Dispatched (success end state of AD-UC-08), then Received in AD-UC-03
        end
      end
    end
  end
```

Notes:

- The flow follows [AD-UC-08](../activity/AD-UC-08.md) v0.7 node by node (table below). The stock is
  read from the Blood Management Software **before** the Dept staff decides, as in AD s1 → b1 → d1.
- **One approval only.** Approve, unit selection, ETA and dispatch are one action (a2). There is no
  `Approved` state: the request goes from `Pending` to `Dispatched`.
- **Shortage = Not approved.** When the Blood Management Software reports fewer available units than
  requested (d1 not enough), the Dept staff confirms Not approved with reason "No eligible stock"
  (BR-02). This is the only path that ends in `Not approved` (AD open question 2: default applied).
- **No partial dispatch (BR-04):** the selected units must equal the requested quantity.
- **Error cases of FR-01-03** (AD open question 1: stock service unavailable, unit taken before saving,
  shipment not saved with cancellation of the reservation, ADR-003) are drawn only here. In every error
  branch the request stays `Pending` and no unit stays reserved. They add no state and no decision to
  the AD flow.
- The reservation (step "Reserve selected units") is the technical part of AD node s2: it is how NBSP
  tells the Blood Management Software that the units are taken before the shipment is saved.

