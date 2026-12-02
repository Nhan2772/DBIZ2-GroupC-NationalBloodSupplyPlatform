# Sequence Diagram: SD-UC-03 Confirm blood received

Lesson 4, analysis level: how the parts of NBSP talk to each other when Hospital Staff confirm that a delivered shipment has arrived. The lifelines are the elements of the
[physical design](../architecture/architecture.md). The user's own actions (what they choose or
type) are shown in the activity diagram [AD-UC-03](../activity/AD-UC-03.md), not here.

| Field | Value |
|---|---|
| Use case | UC-03 Confirm blood received |
| Version | v1.1 (02/12/2026: business rules, screen and BR-06 note added; flow unchanged) |
| FRs | FR-01-05, FR-01-07; related FR-04-03 |
| Business rules | BR-03, BR-06 |
| Screen | S-F01-02 |

```mermaid
sequenceDiagram
  actor H as Hospital Staff
  participant P as NBSP Web App
  participant B as NBSP Backend
  participant D as NBSP Database
  H->>P: click "Confirm Received" for delivered shipment
  P->>B: submit confirmation request (Shipment ID)
  B->>B: verify shipment status
  alt shipment is Dispatched
    B->>D: update request status to "Received" and add units to hospital inventory
    D-->>B: update success
    B-->>P: confirm inventory update
    P-->>H: show success message, update Hospital Dashboard inventory
  else shipment is not Dispatched
    B-->>P: reject confirmation with reason
    P-->>H: show the reason, nothing is changed
  end
```

The `alt` fragment is an outcome decided inside the system, so it belongs in a sequence diagram.
FR-01-05 covers the valid branch; FR-01-07 covers the error branch (nothing is changed).

Notes:

- The hospital is not sent by the web app: the Backend takes it from the signed-in user's session, and a user can confirm only a shipment of their own hospital (BR-06, FR-04-03).
- "Dispatched" is the only status that can be confirmed, and only once (BR-03): a second confirmation finds the status Received and goes to the `else` branch.
