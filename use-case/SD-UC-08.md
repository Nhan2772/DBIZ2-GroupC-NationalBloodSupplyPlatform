# Sequence Diagram: SD-UC-08 Review and process blood request
 
| Field | Value |
|---|---|
| Use case | UC-08 Review and process blood request |
| Version | v4 (29/11/2026: aligned with AD-UC-08 v0.8: stock read from the snapshot, shortage checked when the request is opened, no unit revalidation and no confirmation dialog on submit; reservation, refusal, BMS failure and save failure kept) |
| FRs | FR-01-03, FR-01-08, FR-01-09 |
| Rules | BR-02, BR-04, BR-09; ADR-003, ADR-009 (Proposed) |
| Screen | S-F01-04 |
 
```mermaid
sequenceDiagram
  autonumber
  actor D as NBC Blood Storage and Distribution Department
  participant W as NBSP Web App
  participant BE as NBSP Backend
  participant DB as NBSP Database
  participant BMS as Blood Management Software
 
  D->>W: Open the pending request list and select a request
  activate W
  W->>BE: Get request details and available units
  activate BE
  BE->>DB: Query request and NBC inventory snapshot (ADR-003)
  activate DB
  DB-->>BE: Request details, available units with expiry dates, last sync time
  deactivate DB
  BE->>BE: Compare available units with the requested quantity, pre-select by FEFO (BR-09)
  BE-->>W: Request details, available units, pre-selection, shortage flag
  deactivate BE
 
  alt Not enough available units (FR-01-08)
    W-->>D: Display the shortage, dispatch blocked, request stays Pending
    opt Dept sets the request Not approved (FR-01-09)
      D->>W: Choose Not approve request, reason "No eligible stock"
      W->>BE: Submit Not approved decision and reason
      activate BE
      BE->>DB: Save status Not approved and reason
      activate DB
      DB-->>BE: Decision saved
      deactivate DB
      BE-->>W: Not approved confirmation
      deactivate BE
      W-->>D: Display request as Not approved
      Note over W,DB: Final state Not approved. Hospital sees the status and the reason on S-F01-02.
    end
  else Enough available units
    W-->>D: Display request with the pre-selected units and the last sync time
    D->>W: Keep or change units, enter ETA, click "Phê duyệt và điều phối" (no confirmation dialog)
    W->>BE: Submit dispatch with selected units, ETA and idempotency key (request ID)
    activate BE
    Note over W,BE: Same idempotency key returns the first result, no second dispatch
    BE->>DB: Check the request is still Pending
    activate DB
    DB-->>BE: Request status
    deactivate DB
    alt Request no longer Pending (FR-01-03)
      BE-->>W: Reject dispatch, request no longer valid
      W-->>D: Display request no longer valid message
    else Request Pending
      BE->>BMS: Reserve selected units (one attempt, timeout 10 s, ADR-003)
      alt BMS does not answer in time or returns an error (FR-01-03)
        Note over BE,BMS: No reply within the time limit counts as an error, an unknown result is reconciled later (ADR-009)
        BE-->>W: Block dispatch, stock service unavailable, nothing reserved
        W-->>D: Display that the stock service is unavailable, request stays Pending, try again later
      else Reservation refused, a unit is no longer available (FR-01-03)
        BMS-->>BE: Units unavailable for reservation
        BE-->>W: Reject dispatch and name the unit that was taken
        W-->>D: Display the taken unit, request stays Pending, reselect units
      else Reservation successful
        BMS-->>BE: Reserved units and expiry dates
        BE->>DB: Save shipment, ETA and status Dispatched
        activate DB
        alt Save failed (FR-01-03)
          DB-->>BE: Save error
          BE->>BMS: Release reserved units
          BMS-->>BE: Reservation released
          BE-->>W: Dispatch failed, no units held
          W-->>D: Display error, request stays Pending, ask to retry
        else Save successful
          DB-->>BE: Shipment and status saved
          BE-->>W: Dispatch confirmation
          W-->>D: Display dispatch confirmation
        end
        deactivate DB
      end
    end
    deactivate BE
  end
  deactivate W
```
 
Notes:
 
- The branches match [AD-UC-08](../activity/AD-UC-08.md) v0.8: "Not enough available units" = d1 [not enough] with s6; the `opt` = d2 [yes]; "Request no longer Pending", "BMS does not answer" and "Reservation refused" = d3 [not reserved] (one branch in the AD, one message each here and on S-F01-04); "Reservation successful" and "Save successful" = d3 [reserved]; "Save failed" is drawn here only (AD-UC-08 open question 1).
- The stock is checked once, when the request is opened, against the snapshot. On submit the backend checks only that the request is still Pending; whether the units are still free is answered by the reservation itself, so there is no separate unit revalidation.
- In every error branch the request stays Pending and no unit stays reserved. The only branch that changes the request to a final state without dispatch is Not approved (FR-01-09).
- The screen states are described in S-F01-04 v2.3 (section 4): one error state for each failure branch.
