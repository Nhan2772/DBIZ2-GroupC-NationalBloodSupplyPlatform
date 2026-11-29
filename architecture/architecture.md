# Architecture: NBSP – National Blood Supply Chain Platform

> DBIZ 2 – Group C. Architecture of the NBSP project, derived from the CVCA, the Context Diagram
> and the Use Case Diagram, and checked against W0 and W1.

The steps follow the design process of the lecture: stakeholder requirements, system requirements,
functional design, physical design, three layers. Decisions are recorded as ADRs in [`adr/`](adr/).

| Field | Value |
|---|---|
| Version | v3 (2026-11-29) |
| Inputs | [CVCA](../context/cvca.md) (stakeholder requirements), [Context Diagram v4.1](../context/context-diagram.md), [Use Case Diagram](../use-case/use-case-diagram.md) |
| Checked against | [W0 Scope](../function-list/w0-scope.md), [W1 Function List](../function-list/w1-function-list.md), [Screen List](../external-design/screen-list.md), [UI Conventions](../external-design/ui-conventions.md), sequence diagrams `SD-UC-01` to `SD-UC-17` |
| Scope | NBC (National Blood Center) and its 180+ receiving hospitals. Provincial blood units and lower-tier hospitals are future scope (Module 3). |
| Status of v3 | Items marked **Proposed** (new ADRs, ADR amendments, NFR targets) are recommendations from the v3 review. They become binding only when the team accepts them (section 6, point 15). |

**Numbering.** Functions in section 3 use `SF-nn` (system function). `F-01` to `F-04` always mean
the four business features of W0 Table 2, and `FR-xx-yy` the L2 functions of W1.

## 1. Stakeholder requirements

Derived from the value flows of the CVCA and the data flows of the Context Diagram.

| ID | Stakeholder requirement | Stakeholder | Source |
|---|---|---|---|
| StR-01 | Hospitals need to order blood from NBC and know when and what they will receive. | 180+ Hospitals | CVCA: blood NBC → Hospital; Context: blood requests, request status, shipment details |
| StR-02 | Hospitals need to see how much blood NBC has in stock before they order. | 180+ Hospitals | Context: inventory dashboard (Hospital Staff) |
| StR-03 | NBC needs usage, wastage and planned demand data from hospitals to plan its supply. | NBC | CVCA: data Hospital → NBC; Context: usage records, surgery and transfusion plans |
| StR-04 | NBC needs a demand forecast that its own analysts have checked before it is used. | NBC | CVCA: data Hospital → NBC; Context: validation and forecast review decisions, approved forecast |
| StR-05 | NBC staff need a network-wide view of inventory and alerts when stock is low or near expiry. | NBC Dept and NBC Operations | Context: inventory dashboard, near-expiry units, below-threshold alerts |
| StR-06 | NBC needs the platform to work with its existing Blood Management Software, without entering stock twice. | NBC | CVCA: API sync with BMS; Context: scheduled API sync, reserve selected units |
| StR-07 | Only authorised staff of a hospital or NBC may see or change data, and only within their role. | NBC, Hospitals, MoH | Health data handled by a public service under MoH/NIHBT direction |
| StR-09 | Personal and health-related data in NBSP must be protected as the law requires, and every decision that changes forecast input or output must be traceable to a person. | NBC, Hospitals, MoH | Law on Personal Data Protection No. 91/2025/QH15 and Decree 356/2025/ND-CP (in force from 2026-01-01; Decree 356 replaces Decree 13/2023/ND-CP); W1 FR-04-04 |
| StR-10 | A hospital must still get blood for an **Emergency** request when NBSP or the BMS is not available. | 180+ Hospitals, NBC | W0 BR-01 urgency "Emergency"; ADR-003 (dispatch is blocked when the BMS is down) |

StR-08 (performance and utilisation reports to MoH and NIHBT) was withdrawn on 2026-11-29: no
release 1 use case produces it (section 6, point 1). The ID is not reused.

## 2. System requirements

### 2.1 Functional system requirements

| ID | System requirement | From | Use case / FR |
|---|---|---|---|
| SyR-01 | The system shall let Hospital Staff submit a blood provision request with blood type, blood product, quantity, needed-by date and time, urgency and contact person. | StR-01 | UC-01 · FR-01-01, FR-01-06 |
| SyR-02 | The system shall show Hospital Staff the status and shipment details of each of their requests, including the reason when a request is Not approved. | StR-01 | UC-02 · FR-01-04 |
| SyR-03 | The system shall let Hospital Staff confirm that a Dispatched shipment was received, once, and add the units to the hospital inventory. | StR-01 | UC-03 · FR-01-05, FR-01-07 |
| SyR-04 | The system shall let the NBC Blood Storage and Distribution Dept. view the queue of Pending requests, and approve and dispatch an order while reserving the units in the Blood Management Software, or record it as Not approved with a reason. | StR-01, StR-06 | UC-07, UC-08 · FR-01-02, FR-01-03, FR-01-08, FR-01-09 |
| SyR-05 | The system shall let Hospital Staff record an opening balance and then blood usage, including units transfused, discarded and expired. | StR-03 | UC-04 · FR-02-01, FR-02-06, FR-02-07 |
| SyR-06 | The system shall let Hospital Staff log planned blood demand as daily totals (BR-11). | StR-03 | UC-05 · FR-03-01 |
| SyR-07 | The system shall let the NBC Forecasting Analyst validate clinical demand data and, when needed, send a verification request that Hospital Staff can answer. | StR-03, StR-04 | UC-13, UC-14 · FR-03-02, FR-03-03, FR-03-04 |
| SyR-08 | The system shall produce a draft blood forecast by itself once demand data is finalised, and let the Forecasting Analyst approve, adjust or reject each item with a reason. | StR-04 | UC-15 · FR-03-05, FR-03-06 |
| SyR-09 | The system shall show the approved forecast to NBC Operations, read-only. | StR-04 | UC-16 · FR-03-07 |
| SyR-10 | The system shall show inventory by blood type and product to NBC staff and Hospital Staff, each within their scope, with the time of the last synchronisation. | StR-02, StR-05 | UC-09 · FR-02-02 |
| SyR-11 | The system shall list blood units that are close to their expiry date. | StR-05 | UC-10 · FR-02-03 |
| SyR-12 | The system shall alert the NBC Blood Storage and Distribution Dept. and NBC Operations when the stock of a blood type falls below its threshold. | StR-05 | UC-11 · FR-02-04 |
| SyR-13 | The system shall synchronise NBC inventory from the Blood Management Software at a regular interval, read-only. | StR-06 | UC-17 · FR-02-05 |
| SyR-14 | The system shall sign users in with a hospital or NBC account and limit each user to the functions and data of their role and organisation. | StR-07 | UC-06, UC-12 · FR-04-01, FR-04-02, FR-04-03 |
| SyR-15 | The system shall keep an append-only audit record of every validation, verification and forecast decision (actor, time, prior value, final value, note). | StR-04, StR-09 | UC-13, UC-14, UC-15 · FR-04-04 |
| SyR-16 | The system shall apply timed rules without a user action: mark verification requests Overdue at their deadline and close the validation period at the forecast cut-off. | StR-04 | UC-13, UC-14 · FR-03-04, FR-03-08 |
| SyR-17 | The system shall let an NBSP administrator create accounts, assign organisation and role, reset passwords and set configuration values (thresholds, anomaly rules, windows, deadlines, intervals, timeouts). | StR-07 | No use case (W0 Table 3, ADR-002). **No W1 FR yet** (section 6, point 8) |
| SyR-18 | The system shall let the Dept record, after the event, a dispatch that was made outside NBSP during an outage, so that the request history and hospital inventory stay complete. | StR-10 | UC-08 · ADR-009 (Proposed). **No W1 FR yet** (section 6, point 8) |

### 2.2 Non-functional requirements

Values marked **Proposed** are starting targets for the team to confirm with NBC; they are not
supplier quotes and are not yet in W1.

| ID | Quality | Requirement | From | Status |
|---|---|---|---|---|
| NFR-01 | Availability | NBSP is available 24 hours a day, 7 days a week; target 99.5 % per month, excluding announced maintenance. | StR-01, StR-10 | Proposed |
| NFR-02 | Performance | 95 % of screen loads and form submissions answer within 3 s with 200 concurrent users. | StR-01, StR-05 | Proposed |
| NFR-03 | Integration | The BMS reservation call has a timeout of 10 s (configurable); the inventory snapshot always shows its source time. | StR-06 | Agreed (W0 Table 3, ADR-003) |
| NFR-04 | Recoverability | Recovery point objective 15 min, recovery time objective 4 h; daily backups kept 30 days and restored in a test at least once a quarter. | StR-01, StR-09 | Proposed |
| NFR-05 | Security | TLS for all traffic; data encrypted at rest; passwords stored with an adaptive salted hash; account lock after repeated failed sign-ins; session timeout after inactivity. | StR-07, StR-09 | Proposed (ADR-002, ADR-008) |
| NFR-06 | Data protection | Data stored and processed in Viet Nam; access to personal data logged; no patient-identifying data in NBSP (BR-11) or in emails. | StR-09 | Proposed (ADR-006, ADR-008) |
| NFR-07 | Auditability | Audit records cannot be changed or deleted by users; retention period set with NBC (proposed at least 5 years). | StR-09 | Proposed |
| NFR-08 | Maintainability | Each release passes automated unit, integration and smoke tests before promotion. | StR-06, StR-07 | Agreed (W1 FR-04-05) |
| NFR-09 | Usability | Desktop browser, frame 1440 px; application UI in Vietnamese; dates in Vietnam time (UTC+07:00). | StR-01 | Agreed (ADR-001, UI Conventions) |

## 3. Functional design

The system requirements divided into subordinate functions.

| ID | Function | Serves | W1 FR |
|---|---|---|---|
| SF-01 | Authenticate the user and open a session with organisation and role | SyR-14 | FR-04-01, FR-04-02 |
| SF-02 | Check role and data scope on every function and query | SyR-14 | FR-04-03 |
| SF-03 | Create, list and track blood requests through their states (Pending, Dispatched, Received, Not approved) | SyR-01, SyR-02, SyR-04 | FR-01-01, FR-01-02, FR-01-04, FR-01-06, FR-01-09 |
| SF-04 | Reserve units in the Blood Management Software when an order is dispatched, and release them on failure | SyR-04 | FR-01-03, FR-01-08 |
| SF-05 | Record receipt of a shipment | SyR-03 | FR-01-05, FR-01-07 |
| SF-06 | Keep hospital inventory: opening balance, units added on receipt, units deducted on usage (FEFO lots) | SyR-03, SyR-05, SyR-10 | FR-01-05, FR-02-01, FR-02-07 |
| SF-07 | Record blood usage, discard and expiry at the hospital | SyR-05 | FR-02-01, FR-02-06 |
| SF-08 | Record planned demand as daily totals | SyR-06 | FR-03-01 |
| SF-09 | Validate demand data, send verification requests and record the answers | SyR-07 | FR-03-02, FR-03-03, FR-03-04 |
| SF-10 | Apply timed rules: mark verification requests Overdue, close the validation period at cut-off | SyR-16 | FR-03-04 (IF clause), FR-03-08 |
| SF-11 | Generate a draft forecast with the active model package | SyR-08 | FR-03-05 |
| SF-12 | Approve, adjust or reject forecast items, keep reasons, publish immutable versions, show the approved forecast | SyR-08, SyR-09 | FR-03-06, FR-03-07 |
| SF-13 | Synchronise NBC inventory from the Blood Management Software | SyR-13 | FR-02-05 |
| SF-14 | Compute inventory views and the near-expiry list | SyR-10, SyR-11 | FR-02-02, FR-02-03 |
| SF-15 | Compare NBC stock with thresholds, open and resolve alerts | SyR-12 | FR-02-04 |
| SF-16 | Send notifications (email, with in-app entry points) | SyR-07, SyR-08, SyR-12 | FR-02-04, FR-03-03, FR-03-04, FR-03-05 |
| SF-17 | Keep the append-only audit trail | SyR-15 | FR-04-04 |
| SF-18 | Administer accounts and configuration values | SyR-17 | none yet |
| SF-19 | Record a dispatch made outside NBSP during an outage | SyR-18 | none yet |

FR-04-05 (deployment and regression-test gate) is not a runtime function; it serves NFR-08 and is
part of the delivery pipeline (ADR-007).

## 4. Physical design

Each function allocated to an element of the system.

```mermaid
flowchart TB
  subgraph P["1 Presentation layer"]
    WEB["NBSP web app (ADR-001)<br>Hospital workspace and NBC workspace"]
  end
  subgraph B["2 Business layer: one deployable (ADR-007)"]
    ACC["Access and Audit module<br>(ADR-002, ADR-010)"]
    ORD["Order service"]
    CLN["Clinical data service"]
    FC["Forecast service"]
    INV["Inventory service<br>NBC snapshot and hospital inventory<br>(ADR-010)"]
    SCH["Scheduler (ADR-004)"]
    BMSA["BMS adapter<br>(ADR-003, ADR-009)"]
    NOT["Notification adapter<br>(ADR-006)"]
  end
  subgraph D["3 Data access layer"]
    DB[("NBSP database<br>(ADR-007, ADR-010)")]
  end
  BMS["Blood Management Software<br>(external, NBC)"]
  MAIL["Email service<br>(external, ADR-006)"]
  MODEL["Forecast model runtime<br>(package from NBSP Data/ML Team,<br>ADR-005)"]

  WEB -->|"every request"| ACC
  ACC --> ORD & CLN & FC & INV
  ORD -->|"add received units"| INV
  CLN -->|"deduct used units"| INV
  FC -->|"read demand data"| CLN
  FC -.->|"write audit record"| ACC
  SCH -->|"sync"| BMSA
  SCH -->|"threshold check"| INV
  SCH -->|"draft forecast,<br>Overdue, cut-off"| FC
  ORD -->|"reserve, release"| BMSA
  FC --> NOT
  INV --> NOT
  B --> D
  BMSA ==> BMS
  NOT ==> MAIL
  FC ==>|"run batch job"| MODEL
```

Solid arrows are calls inside NBSP, the dotted arrow is the audit write, and thick arrows go to
external systems. Every request from the web app passes the Access and Audit module before it
reaches a domain module. The Scheduler starts
the inventory sync, the threshold check after each valid sync, the draft forecast, the Overdue
check and the cut-off. Only the Forecast service (verification requests, draft ready, Overdue) and
the Inventory service (below-threshold alerts) send notifications: hospitals get no message on
dispatch (ADR-006). The Forecast model runtime sits outside the deployable (ADR-005).

| Function | Element | Layer | ADR |
|---|---|---|---|
| SF-01 Authenticate the user | Access and Audit module | Business, Data access | ADR-002, ADR-010 |
| SF-02 Check role and data scope | Access and Audit module, called for every request | Business | ADR-007, ADR-010 |
| SF-03 Create, list and track blood requests | Order service | Business | — |
| SF-04 Reserve and release units in the BMS | Order service calls BMS adapter, direct call | Business, external | ADR-003, ADR-009 |
| SF-05 Record receipt of a shipment | Order service, with Inventory service in one transaction | Business | ADR-010 |
| SF-06 Keep hospital inventory | Inventory service (owner of hospital inventory lots) | Business | ADR-010 |
| SF-07 Record usage, discard and expiry | Clinical data service, with Inventory service in one transaction | Business | ADR-010 |
| SF-08 Record planned demand | Clinical data service | Business | — |
| SF-09 Validate demand data and handle verification requests | Forecast service (validation status, verification requests), reading Clinical data service | Business | ADR-010 |
| SF-10 Apply timed rules (Overdue, cut-off) | Scheduler starts Forecast service | Business | ADR-004 |
| SF-11 Generate a draft forecast | Scheduler starts Forecast service, which runs the model package as a batch job | Business, external runtime | ADR-004, ADR-005 |
| SF-12 Review, publish and show forecasts | Forecast service | Business | ADR-005 |
| SF-13 Synchronise NBC inventory | Scheduler starts BMS adapter; Inventory service stores the snapshot | Business, external | ADR-003, ADR-004 |
| SF-14 Compute inventory views and near-expiry list | Inventory service | Business | — |
| SF-15 Compare stock with thresholds, raise alerts | Scheduler starts Inventory service after each valid sync | Business | ADR-004 |
| SF-16 Send notifications | Notification adapter with Email service | Business, external | ADR-006 |
| SF-17 Keep the audit trail | Access and Audit module (append-only audit table) | Business, Data access | ADR-010 |
| SF-18 Administer accounts and configuration | Access and Audit module; release 1 through an administrator tool, no NBSP screen | Business | ADR-002 |
| SF-19 Record a dispatch made outside NBSP | Order service (manual dispatch record) | Business | ADR-009 |
| Keep organisations, users, roles, requests, shipments, hospital inventory lots, usage records, demand plans, verification requests, forecasts and versions, NBC inventory snapshots, thresholds, alerts, audit records, configuration | NBSP database, one schema per module | Data access | ADR-007, ADR-010 |

Actors and their workspace in the web app:

| Actor (Use Case Diagram) | Workspace | Use cases |
|---|---|---|
| Hospital Staff | Hospital | UC-01 to UC-06, UC-09, UC-14 |
| NBC Blood Storage and Distribution Dept. | NBC | UC-07 to UC-12 |
| NBC Forecasting Analyst | NBC | UC-12, UC-13, UC-15 |
| NBC Operations (read-only) | NBC | UC-09, UC-11, UC-12, UC-16 |
| NBSP administrator (not a use case actor) | none in release 1: administrator tool | SyR-17 |
| Blood Management Software (external system) | none, reached through the BMS adapter | UC-08, UC-17 |

**Sequence diagrams.** The current SDs draw the whole business layer as one lifeline,
"NBSP Backend". That is acceptable at analysis level, but it does not show the module calls above.
The SDs where several modules work together (SD-UC-08, SD-UC-11, SD-UC-15, SD-UC-17) should split
that lifeline into the elements of this section (section 6, point 12).

## 5. Decisions

| ADR | Decision | Status |
|---|---|---|
| [ADR-001](adr/ADR-001-one-web-app.md) | One responsive web app with a Hospital workspace and an NBC workspace, no native app | Accepted |
| [ADR-002](adr/ADR-002-identity-provider.md) | Release 1: NBSP signs users in itself; accounts created by an NBSP administrator; external identity provider later | Accepted (amended); r3 amendment Proposed |
| [ADR-003](adr/ADR-003-bms-integration.md) | One BMS adapter: periodic sync for reading stock, direct call for reserving units | Accepted |
| [ADR-004](adr/ADR-004-scheduler.md) | A Scheduler for timed jobs: sync, threshold check, draft forecast, Overdue check, cut-off | Accepted; r2 amendment Proposed |
| [ADR-005](adr/ADR-005-forecast-model-outside.md) | Model built and retrained outside NBSP; NBSP runs a versioned package as a batch job in its own runtime | Accepted; r2 amendment Proposed |
| [ADR-006](adr/ADR-006-notifications.md) | Notifications by email through an external email service, with in-app entry points; no notification centre | Accepted; r2 clarification Proposed |
| [ADR-007](adr/ADR-007-modular-monolith.md) | Business layer as one deployable with separate modules and one database | Accepted |
| [ADR-008](adr/ADR-008-hosting-data-protection.md) | Host NBSP in a data centre in Viet Nam with encryption, backups and access logging | Proposed |
| [ADR-009](adr/ADR-009-bms-failure-emergency-fallback.md) | Reservation failure handling (idempotent call, reconciliation) and a manual fallback for Emergency requests | Proposed |
| [ADR-010](adr/ADR-010-module-ownership.md) | Access and Audit module; Inventory service owns hospital inventory; one transaction for cross-module writes | Proposed |

Every ADR now lists the alternatives that were considered and keeps a revision history.

## 6. Open points

Differences found when the inputs were compared. "Closed" points stay listed so the history is
visible.

| # | Input | Finding | Handling | Status |
|---|---|---|---|---|
| 1 | CVCA | NBC reports performance results to NIHBT, but no use case produces reports. | StR-08 withdrawn on 2026-11-29. Record "Reports to MoH/NIHBT" as Won't-have in W0 Table 3; the data stays in the NBSP database for a later release. | Open (W0 row) |
| 2 | CVCA | Donors, NIHBT, Viettel and VNPT exchange donor, campaign and HIS/LIS data with NBC, but no use case uses it. | Out of scope for release 1: the BMS stays the source for donation (W0 Table 3, row 1); forecasting uses accepted demand data and NBC allocation history (FR-03-05). No second adapter. | Closed |
| 3 | Context Diagram | Thresholds need a configuration path. | Set by the NBSP administrator at deployment (W0 Table 3, UI Conventions OQ-07); Context v4.1 has no "configure threshold" flow. | Closed |
| 4 | Context Diagram | Which alerts hospitals receive. | Hospitals get verification requests only; no dispatch message, no low-stock alerts (ADR-006, W0 Table 3). | Closed |
| 5 | Context / Use Case Diagram | "Real-time" versus "periodically synced" inventory. | ADR-003; Context v4.1 already says "scheduled API sync". | Closed |
| 6 | Use Case Diagram | Stray "Hospital" actor and loose line to UC-09 in the old drawing. | The Mermaid diagram links Hospital Staff to UC-09 and has no stray actor. Fix any exported drawing the same way. | Closed |
| 7 | Use Case Diagram | Draft forecast comes from a background job that is not a use case. | Scheduler (ADR-004). | Closed |
| 8 | W1 | Account administration, password reset, configuration values (SyR-17) and manual dispatch record (SyR-18) have no FR or estimate. | Add FR-04-06 (administer accounts and configuration) and FR-01-10 (record manual dispatch) to W1, or record them as Won't-have; re-run W2/W5. | Open |
| 9 | Context Diagram | ADR-006 names an external Email service, but Context v4.1 shows only the BMS. | Add "Email service" as an external system with the flow "notification emails" (NBSP → Email service). | Open |
| 10 | W1, W6 | ADR-006 promises email INT work and a running cost; W1 has no email INT row and W6 has only the general 12 % running cost. | Add an INT row (email service integration, templates, bounce handling) to W1, and the email subscription to W6 or note that it sits inside the 12 %. | Open |
| 11 | W0 | ADR-001 asks for "Native mobile app" as Won't-have; W0 Table 3 has no such row, and the row "Regenerating a rejected forecast item" appears twice. | Add the native-app row; delete the duplicate. | Open |
| 12 | Use Case Diagram, SDs | `use-case-diagram.md` says SD lifelines are the elements of the physical design, but every SD uses one "NBSP Backend" lifeline. | Either change that sentence to "analysis-level lifelines", or split the backend lifeline in SD-UC-08, SD-UC-11, SD-UC-15 and SD-UC-17 into the modules of section 4. | Open |
| 13 | README | README says the `adr/` directory does not exist, and its numbering caution refers to the old `F-xx` functions. | Update README: `adr/` exists (ADR-001 to ADR-010); architecture functions are now `SF-xx`. | Open |
| 14 | Section 2.2 | NFR targets are proposed, not agreed with NBC. | Confirm or change each Proposed value; add the agreed ones to W1 as NC rows where they need work. | Open |
| 15 | Section 5 | ADR-008, ADR-009, ADR-010 and the r2/r3 amendments are Proposed. | Team review; set each to Accepted or Rejected and record it in the ADR's revision history. | Open |

## Change log

| Version | When | Change | Why |
|---|---|---|---|
| v1 | 2026-11-19 | Web app, Order service, Clinical data service, Forecast service, Inventory service, Scheduler, BMS adapter, Notification adapter, NBSP database; ADR-001 to ADR-007 | First version from CVCA, Context Diagram and Use Case Diagram |
| v2 | 2026-11-22 to 2026-11-29 | ADR files added under `adr/`; ADR-002 amended (NBSP signs users in itself); decision-log references (D-xx) replaced by ADR and W0 references; StR-08 removed | ADRs moved to their own files; decision log retired |
| v3 | 2026-11-29 | Functions renamed `SF-xx` and traced to W1 FRs; StR-09, StR-10, SyR-15 to SyR-18 and NFR table added; Access and Audit module added; hospital inventory assigned to the Inventory service; Scheduler also runs Overdue and cut-off; Open points brought in line with Context v4.1 and given a status; ADR-008, ADR-009, ADR-010 added (Proposed); every ADR given alternatives and a revision history | Architecture review of 2026-11-29 |
