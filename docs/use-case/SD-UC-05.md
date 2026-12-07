# Sequence Diagram: SD-UC-05 Log surgical schedules with blood demand

| Field | Value |
|---|---|
| Use case | UC-05 Log surgical schedules with blood demand |
| Version | v3.1 (04/12/2026, text only: plan deadline of BR-11) |
| FRs | FR-03-01 |
| Rules | BR-11 |

```mermaid
sequenceDiagram
  autonumber
  actor S as Hospital Staff
  participant P as NBSP Web App
  participant B as NBSP Backend
  participant D as NBSP Database
  S->>P: select plan type (scheduled surgery or periodic transfusion)
  S->>P: enter planned date, blood type, product and total units for that day (periodic: also number of patients, cycle)
  P->>B: submit plan
  B->>B: validate fields, date window and forecast period still open (BR-11)
  alt valid data (FR-03-01)
    B->>D: save daily total as forecasting input
    D-->>B: saved
    B-->>P: success
    P-->>S: show confirmation
  else invalid data, date outside the window or period closed (FR-03-01, IF clause)
    B-->>P: reason, nothing saved
    P-->>S: show the reason and request re-entry
  end
```

Notes:

- One line per hospital, day, blood type and product, not per surgery (BR-11). No patient or single-surgery data is sent or stored.
- The forecast period, its plan deadline (the entry limit for plans) and its forecast cut-off come from configuration (W0 BR-11, Table 3).

## Change log

Earlier versions, moved from the header on 06/12/2026 (wording unchanged):

- v3, 29/11/2026: daily total and date window of BR-11
