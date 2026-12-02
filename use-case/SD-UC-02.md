# Sequence Diagram: SD-UC-02 View shipment details

Lesson 4, analysis level: how the parts of NBSP talk to each other when Hospital Staff look up the shipment of a dispatched blood request. The exchange is read-only. The lifelines are the elements of the
[physical design](../architecture/architecture.md). UC-02 has no activity diagram ("not needed" in
[activity-index](../activity/activity-index.md): read-only display, no decision, one lane).

| Field | Value |
|---|---|
| Use case | UC-02 View shipment details |
| Version | v1.1 (02/12/2026: link to a non-existent AD-UC-02 removed; Order ID renamed Request ID as in S-F01-02; BR-06 note) |
| FRs | FR-01-04; related FR-04-03 |
| Business rules | BR-06 |
| Screen | S-F01-02 |

```mermaid
sequenceDiagram
  actor H as Hospital Staff
  participant P as NBSP Web App
  participant B as NBSP Backend
  participant D as NBSP Database
  H->>P: open My Requests (list with status) and select a dispatched request
  P->>B: fetch shipment details (Request ID)
  B->>D: query request status, assigned units, expiry dates, ETA and shipment status
  D-->>B: shipment record details
  B-->>P: response shipment details payload
  P-->>H: display shipment details (expiry date, ETA, status)
```

There is no `alt` fragment: the exchange only reads data and changes nothing (FR-01-04).

Notes:

- The hospital is not sent by the web app: the Backend takes it from the signed-in user's session and returns only requests of that hospital (BR-06, FR-04-03).
