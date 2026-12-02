# SD-UC-11 — Receive Below-Threshold Alert

| Field | Value |
|---|---|
| Product | National Blood Supply Chain Platform (NBSP) |
| Use case | UC-11 |
| Feature | F-02 |
| Recipients | NBC Blood Storage and Distribution Department; NBC Operations |
| Trigger | The Scheduler starts the threshold check after each valid inventory synchronisation (UC-17; architecture SF-15, ADR-004) |
| Function trace | FR-02-04; dependency FR-02-05 |
| Screen | No dedicated screen; UC-09 / S-F02-02 is a separate follow-up action |
| Version | v2.1 (02/12/2026: trigger lifeline is the NBSP Scheduler, as in SD-UC-17; earlier v2: loop over blood types, compare before resolve, thresholds loaded at deployment, aligned with AD-UC-11 v1.1) |
| Status | Draft; review before implementation |

## Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    participant SCH as NBSP Scheduler
    participant NBSP as NBSP Backend
    participant DB as NBSP Database
    actor Dept as NBC Blood Storage and Distribution Department
    actor Ops as NBC Operations

    SCH->>NBSP: Start threshold check after a valid synchronisation (UC-17)
    NBSP->>DB: Retrieve latest NBC stock snapshot
    DB-->>NBSP: Return current stock by blood type
    loop Each blood type
        NBSP->>NBSP: Compare stock with the threshold loaded at deployment
        alt Below threshold and no Open alert
            NBSP->>DB: Record Open below-threshold alert
            DB-->>NBSP: Confirm alert saved
            NBSP-->>Dept: Send below-threshold notification (in-app badge and email)
            NBSP-->>Ops: Send below-threshold notification (in-app badge and email)
        else Back at or above threshold with an Open alert
            NBSP->>DB: Set the alert Resolved
        else Otherwise (still below with an Open alert, or no alert needed)
            NBSP->>NBSP: No change
        end
    end
```

## Description

The UC-11 Sequence Diagram illustrates the automated process for detecting and notifying below-threshold blood inventory conditions. After successful inventory synchronisation in UC-17, the NBSP System compares the current stock of each blood type with its threshold, which is loaded at deployment. If the stock is below the threshold and no alert is Open for that blood type, the system records an Open alert and notifies the NBC Blood Storage and Distribution Department and NBC Operations. When the stock of a blood type with an Open alert is back at or above the threshold, the alert is set Resolved. Otherwise nothing changes (one alert per episode). The main objective is to ensure that the responsible NBC users are informed when a blood type falls below its required inventory level.

## Requirement trace

| Requirement | Sequence responsibility |
|---|---|
| FR-02-04 | Compare stock against the threshold, open one alert per blood type and episode, notify both recipients, and resolve the alert when stock recovers. |
| FR-02-05 | Supply the successfully synchronised inventory snapshot through UC-17; not implemented as a second synchronisation in UC-11. |

## Source and review notes

- Matches AD-UC-11 v1.1 and W1 FR-02-04: UC-17 is the upstream trigger; both the Department and NBC Operations receive the alert; thresholds are loaded at deployment; UC-11 has no screen of its own.
- Channel: in-app badge and banner on S-F02-02 plus email (ADR-006). One alert per episode (FR-02-04). No acknowledgement or alert-centre screen.
- The NBSP Scheduler starts the threshold check after each valid synchronisation (architecture SF-15, ADR-004), the same lifeline as in SD-UC-17. UC-17 itself is not a lifeline: it is the use case that ends just before this one.
- Email is not drawn as a separate lifeline: the notification arrows go straight to the recipients and the channel (in-app badge and email) is written on them (ADR-006), as in SD-UC-13 and SD-UC-14. The Email service is not yet on the Context Diagram v4.1 (architecture open point 9).
- NBSP Backend is one analysis-level lifeline, as in every other SD; splitting it into the modules of the physical design (Inventory service, Notification adapter) is architecture open point 12.
