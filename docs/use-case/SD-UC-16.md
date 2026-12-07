# Sequence Diagram: SD-UC-16 View Validated Blood Forecast

| Field | Value |
|---|---|
| Use case | UC-16 View Validated Blood Forecast |
| Version | v2 (02/12/2026: previous-period fallback, stale-inventory label, activation fixed) |
| FRs | FR-03-07; data source: FR-02-05 (periodic sync) |

```mermaid
sequenceDiagram
    autonumber
    actor OPS as NBC Operations
    participant Portal as NBSP Web App
    participant FS as NBSP Backend
    participant DB as NBSP Database

    OPS->>+Portal: Select scope (NBC-wide or one hospital), blood group, time horizon
    Portal->>+FS: Get approved forecast for the selection
    FS->>+DB: Get latest approved forecast (or the last one of an earlier period), approval time, recent accuracy, and current inventory (read-only)
    DB-->>-FS: Forecast data and inventory (with last sync time)
    FS-->>Portal: Result

    alt Approved forecast available
        Portal-->>OPS: Show approved forecast with approval time and recent accuracy, next to current inventory and last sync time
    else No approved forecast for this period, one exists for an earlier period
        Portal-->>OPS: Show the last approved value with the label "previous period" and its period, next to current inventory and last sync time
    else No approved forecast at all
        Portal-->>OPS: Show "No approved forecast is available for the selected period" and current inventory with last sync time
    end
    deactivate FS
    deactivate Portal

    Note over OPS: Allocation planning is carried out outside the system
    Note over DB: NBC inventory is synced periodically from Blood Management Software. If the last sync is older than the stale limit, the screen labels the inventory "Dữ liệu chưa cập nhật"
```
