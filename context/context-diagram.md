# Context Diagram: NBSP (National Blood Supply Chain Platform)

| Field | Value |
|---|---|
| System in scope | NBSP, National Blood Supply Chain Platform |
| Version | v4.2 (04/12/2026: NBSP only reads the Blood Management Software, as in the Use Case Diagram, AD-UC-08 v0.7 and SD-UC-08 v4.1; Email service and forecast model package added; opening balance, stock count and review-deadline notice added. v4.1, 21/11/2026: Not approved decision and request status) |
| Human / organisational actors | NBC Blood Storage and Distribution Department · NBC Forecasting Analyst · NBC Operations · Hospital Staff (180+ Receiving Hospitals) |
| External systems | Blood Management Software · Email service · Forecast model package (NBSP Data/ML Team) |

```mermaid
%%{init: {'flowchart': {'curve': 'stepBefore'}}}%%
flowchart LR
    subgraph Actors ["Human / organisational actors"]
        direction TB
        Ops["NBC Operations"]
        Analyst["NBC Forecasting Analyst"]
        Dept["NBC Blood Storage and<br/>Distribution Department"]
        Hospitals["Hospital Staff<br/>(180+ Receiving Hospitals)"]
    end

    NBSP(("<b>NBSP</b><br/>National Blood Supply<br/>Chain Platform"))

    subgraph Systems ["External systems"]
        BMS["Blood Management Software"]
        MAIL["Email service"]
        MODEL["Forecast model package<br/>(NBSP Data/ML Team)"]
    end

    Ops <-->|"<b>In:</b> Forecast query (scope, blood group, time horizon)<br/><b>Out:</b> Approved forecast, accuracy, inventory dashboard with sync time, below-threshold alerts, forecast review deadline notices"| NBSP
    Analyst <-->|"<b>In:</b> Validation decisions, forecast review decisions<br/><b>Out:</b> Demand data with anomaly flags, verification responses, draft forecast notices, forecast accuracy"| NBSP
    Dept <-->|"<b>In:</b> Approve-and-dispatch action, selected units, ETA, not-approved decision with reason<br/><b>Out:</b> Hospital blood requests, inventory dashboard, near-expiry units, below-threshold alerts"| NBSP
    Hospitals <-->|"<b>In:</b> Blood requests, receipt confirmations, usage records, opening balance and stock counts, surgery and transfusion plans, verification responses<br/><b>Out:</b> Request status (with not-approved reason), shipment details, inventory dashboard, verification requests"| NBSP
    BMS -->|"Latest NBC inventory per unit with source timestamp (scheduled API sync);<br/>available units read at dispatch (API, read only)"| NBSP
    NBSP -->|"Notification emails"| MAIL
    MODEL -->|"Active forecast model package"| NBSP
    NBSP -->|"Rejected forecast items with reasons"| MODEL

    style NBSP fill:#1b365d,stroke:#1b365d,color:#fff
    style Ops fill:#e8eef5,stroke:#2c4770,color:#1b365d
    style Analyst fill:#e8eef5,stroke:#2c4770,color:#1b365d
    style Dept fill:#e8eef5,stroke:#2c4770,color:#1b365d
    style Hospitals fill:#e8eef5,stroke:#2c4770,color:#1b365d
    style BMS fill:#ffffff,stroke:#2c4770,stroke-width:2px,color:#1b365d
    style MAIL fill:#ffffff,stroke:#2c4770,stroke-width:2px,color:#1b365d
    style MODEL fill:#ffffff,stroke:#2c4770,stroke-width:2px,color:#1b365d
```

Legend: light blue box = human / organisational actor; white box with dark border = external system. "In" / "Out" are from the point of view of NBSP. All human actors also sign in (UC-06 for Hospital Staff, UC-12 for NBC actors); sign-in is not drawn as a flow. NBSP never writes to the Blood Management Software: the Dept issues dispatched units in the BMS outside NBSP (W0 Table 3, ADR-003).

## Data flows and traceability

| # | Actor / system | In (to NBSP) | Out (from NBSP) | Use cases |
|---|---|---|---|---|
| 1 | NBC Operations | Forecast query | Approved forecast, accuracy, inventory dashboard with sync time, below-threshold alerts, forecast review deadline notices | UC-16, UC-09, UC-11; FR-03-06 |
| 2 | NBC Forecasting Analyst | Validation decisions, forecast review decisions | Demand data with anomaly flags, verification responses, draft forecast notices, forecast accuracy | UC-13, UC-15 |
| 3 | NBC Blood Storage and Distribution Department | Approve-and-dispatch action, selected units, ETA, not-approved decision with reason | Hospital blood requests, inventory dashboard, near-expiry units, below-threshold alerts | UC-07, UC-08, UC-09, UC-10, UC-11 |
| 4 | Hospital Staff | Blood requests, receipt confirmations, usage records, opening balance and stock counts, surgery and transfusion plans, verification responses | Request status (with not-approved reason), shipment details, inventory dashboard, verification requests | UC-01 to UC-05, UC-09, UC-14 |
| 5 | Blood Management Software | Latest NBC inventory per unit with source timestamp; available units read at dispatch | None (NBSP never writes to the BMS) | UC-17 (FR-02-05, sync); UC-08 (FR-01-03, direct read) |
| 6 | Email service | None | Notification emails (alerts, verification requests and results, draft and review notices) | UC-11, UC-13, UC-14, UC-15 (ADR-006) |
| 7 | Forecast model package (NBSP Data/ML Team) | Active model package | Rejected forecast items with reasons, for the Data/ML Team outside NBSP | UC-15 (FR-03-05, ADR-005; W0 Table 3) |

## Actor mapping (UC list names)

| Use case | Actor in this diagram |
|---|---|
| UC-01 to UC-05, UC-14 | Hospital Staff |
| UC-06 Sign in with Hospital account | Hospital Staff |
| UC-07, UC-10 | NBC Blood Storage and Distribution Department (was "NBC Staff") |
| UC-11 Receive Below-Threshold Alert | NBC Blood Storage and Distribution Department, NBC Operations (was "NBC Staff") |
| UC-09 View Inventory Dashboard | Hospital Staff, NBC Blood Storage and Distribution Department, NBC Operations (was "NBC Staff"); not the NBC Forecasting Analyst |
| UC-12 Sign in with NBC account | NBC Blood Storage and Distribution Department, NBC Forecasting Analyst, NBC Operations |
| UC-13, UC-15 | NBC Forecasting Analyst |
| UC-16 | NBC Operations |
| UC-08 Approve & Dispatch Blood Order | NBC Blood Storage and Distribution Department; Blood Management Software (available units read) |
| UC-17 Synchronise NBC Inventory | Blood Management Software (started by time) |

