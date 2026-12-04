# Architecture: NBSP – National Blood Supply Chain Platform

> DBIZ 2 – Group C. Architecture of the NBSP project, derived from the CVCA, the Context Diagram
> and the Use Case Diagram, and checked against W0 and W1.

The steps follow the design process of the lecture: stakeholder requirements, system requirements,
functional design, physical design, three layers. Decisions are recorded as ADRs in [`adr/`](adr/).

| Field | Value |
|---|---|
| Version | v4 (2026-12-04) |
| Inputs | [CVCA](../context/cvca.md) (stakeholder requirements), [Context Diagram v4.2](../context/context-diagram.md), [Use Case Diagram](../use-case/use-case-diagram.md) |
| Checked against | [W0 Scope](../function-list/w0-scope.md), [W1 Function List](../function-list/w1-function-list.md), [Screen List](../external-design/screen-list.md), [UI Conventions](../external-design/ui-conventions.md), sequence diagrams `SD-UC-01` to `SD-UC-17` |
| Scope | NBC (National Blood Center) and its 180+ receiving hospitals. Provincial blood units and lower-tier hospitals are future scope (Module 3). |
| Status of v4 | v4 aligns the architecture with the frozen use cases, sequence diagrams and activity diagrams (review of 2026-12-04): NBSP only reads the Blood Management Software. Items still marked **Proposed** (ADR amendments, NFR targets) become binding only when the team accepts them (section 6, point 15). |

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
| StR-06 | NBC needs the platform to work with its existing Blood Management Software, without entering stock twice. The BMS stays the source of record: NBSP reads it and never writes to it. | NBC | CVCA: API sync with BMS; Context: scheduled API sync, available units read at dispatch; Use Case Diagram note on UC-08 |
| StR-07 | Only authorised staff of a hospital or NBC may see or change data, and only within their role. | NBC, Hospitals, MoH | Health data handled by a public service under MoH/NIHBT direction |
| StR-09 | (1) Personal data in NBSP, which is limited to user accounts because NBSP stores no patient data (BR-11), must be protected as the law requires. (2) NBC wants every decision that changes forecast input or output to be traceable to a person; this is an NBC requirement, not a legal duty. | NBC, Hospitals, MoH | (1) Law on Personal Data Protection No. 91/2025/QH15 and Decree 356/2025/ND-CP (in force from 2026-01-01; Decree 356 replaces Decree 13/2023/ND-CP). (2) W1 FR-03-03, FR-03-04, FR-03-06 (who and when), FR-04-04 (full history, Could) |
| StR-10 | A hospital must still get blood for an **Emergency** request when NBSP or the BMS is not available. | 180+ Hospitals, NBC | W0 BR-01 urgency "Emergency"; ADR-003 (dispatch is blocked when the BMS is down) |


## 2. System requirements

### 2.1 Functional system requirements

| ID | System requirement | From | Use case / FR |
|---|---|---|---|
| SyR-01 | The system shall let Hospital Staff submit a blood provision request with blood type, blood product, bag volume, quantity, needed-by date and time, urgency and contact person. | StR-01 | UC-01 · FR-01-01, FR-01-06 |
| SyR-02 | The system shall show Hospital Staff the status and shipment details of each of their requests, including the reason when a request is Not approved. | StR-01 | UC-02 · FR-01-04 |
| SyR-03 | The system shall let Hospital Staff confirm that a Dispatched shipment was received, once, and add the units to the hospital inventory. | StR-01 | UC-03 · FR-01-05, FR-01-07 |
| SyR-04 | The system shall let the NBC Blood Storage and Distribution Dept. view the queue of Pending requests, and approve and dispatch an order with units read from the Blood Management Software (read only, read again at submit), or record it as Not approved with a reason (No eligible stock, with the number of eligible units, when stock is short). | StR-01, StR-06 | UC-07, UC-08 · FR-01-02, FR-01-03, FR-01-08, FR-01-09 |
| SyR-05 | The system shall let Hospital Staff record an opening balance and then blood usage of units supplied by NBC, including units transfused, discarded and expired, and correct hospital stock with a stock count. | StR-03 | UC-04 · FR-02-01, FR-02-06, FR-02-07 |
| SyR-06 | The system shall let Hospital Staff log planned blood demand as daily totals (BR-11). | StR-03 | UC-05 · FR-03-01 |
| SyR-07 | The system shall let the NBC Forecasting Analyst validate clinical demand data and, when needed, send a verification request that Hospital Staff can answer. | StR-03, StR-04 | UC-13, UC-14 · FR-03-02, FR-03-03, FR-03-04 |
| SyR-08 | The system shall produce a draft blood forecast by itself once demand data is finalised, and let the Forecasting Analyst approve each item as is, adjust it with a reason or reject it with a reason, and publish the approved items as a new version. | StR-04 | UC-15 · FR-03-05, FR-03-06 |
| SyR-09 | The system shall show the approved forecast to NBC Operations, read-only. | StR-04 | UC-16 · FR-03-07 |
| SyR-10 | The system shall show inventory by blood type and product to NBC staff and Hospital Staff, each within their scope, with the time of the last synchronisation. | StR-02, StR-05 | UC-09 · FR-02-02 |
| SyR-11 | The system shall list blood units that are close to their expiry date. | StR-05 | UC-10 · FR-02-03 |
| SyR-12 | The system shall alert the NBC Blood Storage and Distribution Dept. and NBC Operations when the stock of a blood type falls below its threshold. | StR-05 | UC-11 · FR-02-04 |
| SyR-13 | The system shall synchronise NBC inventory from the Blood Management Software at a regular interval, read-only. | StR-06 | UC-17 · FR-02-05 |
| SyR-14 | The system shall sign users in with a hospital or NBC account and limit each user to the functions and data of their role and organisation. | StR-07 | UC-06, UC-12 · FR-04-01, FR-04-02, FR-04-03 |
| SyR-15 | The system shall keep an append-only audit record of every validation, verification and forecast decision (actor, time, prior value, final value, note). | StR-04, StR-09 | UC-13, UC-14, UC-15 · FR-04-04 |
| SyR-16 | The system shall apply timed rules without a user action: flag the demand data of a period at its plan deadline, mark verification requests Overdue at their deadline, close the validation period at the forecast cut-off, retry a failed draft forecast, and remind the Analyst before the forecast review deadline. | StR-04 | UC-13, UC-14, UC-15 · FR-03-02, FR-03-04, FR-03-08, FR-03-05, FR-03-06 |
| SyR-17 | The system shall let an NBSP administrator create accounts, assign organisation and role, reset passwords and set configuration values (thresholds, anomaly rules, windows, deadlines, intervals, timeouts). | StR-07 | No use case and no NBSP screen in release 1: administrator script costed in W1 FR-04-02-BE (W0 Table 3, ADR-002) |

### 2.2 Non-functional requirements

Values marked **Proposed** are starting targets for the team to confirm with NBC; they are not
supplier quotes and are not yet in W1.

| ID | Quality | Requirement | From | Status |
|---|---|---|---|---|
| NFR-01 | Availability | NBSP is available 24 hours a day, 7 days a week; target 99.5 % per month, excluding announced maintenance. | StR-01, StR-10 | Proposed |
| NFR-02 | Performance | 95 % of screen loads and form submissions answer within 3 s with 200 concurrent users. | StR-01, StR-05 | Proposed |
| NFR-03 | Integration | The BMS read at dispatch has a timeout of 10 s (configurable); the inventory snapshot always shows its source time. | StR-06 | Agreed (W0 Table 3, ADR-003) |
| NFR-04 | Recoverability | Recovery point objective 15 min, recovery time objective 4 h; daily backups kept 30 days and restored in a test at least once a quarter. | StR-01, StR-09 | Proposed |
| NFR-05 | Security | TLS for all traffic; data encrypted at rest; passwords stored with an adaptive salted hash; account lock after repeated failed sign-ins; session timeout after inactivity. | StR-07, StR-09 | Proposed (ADR-002, ADR-008) |
| NFR-06 | Data protection | Data stored and processed in Viet Nam; access to personal data logged; no patient-identifying data in NBSP (BR-11) or in emails. | StR-09 | Proposed (ADR-006, ADR-008) |
| NFR-07 | Auditability | Audit records cannot be changed or deleted by users; retention period set with NBC (proposed at least 5 years). | StR-09 | Proposed |
| NFR-08 | Maintainability | Each release passes unit, integration and smoke tests before promotion: automated by FR-04-05 (Could), run by hand while FR-04-05 is not built (W4). | StR-06, StR-07 | Agreed (W1 FR-04-05, W4) |
| NFR-09 | Usability | Desktop browser, frame 1440 px; application UI in Vietnamese; dates in Vietnam time (UTC+07:00). | StR-01 | Agreed (ADR-001, UI Conventions) |

## 3. Functional design

The system requirements divided into subordinate functions.

| ID | Function | Serves | W1 FR |
|---|---|---|---|
| SF-01 | Authenticate the user and open a session with organisation and role | SyR-14 | FR-04-01, FR-04-02 |
| SF-02 | Check role and data scope on every function and query | SyR-14 | FR-04-03 |
| SF-03 | Create, list and track blood requests through their states (Pending, Dispatched, Received, Not approved) | SyR-01, SyR-02, SyR-04 | FR-01-01, FR-01-02, FR-01-04, FR-01-06, FR-01-08, FR-01-09 |
| SF-04 | Read the available units from the Blood Management Software when an order is reviewed, and again when it is dispatched (read only) | SyR-04 | FR-01-03, FR-01-08 |
| SF-05 | Record receipt of a shipment | SyR-03 | FR-01-05, FR-01-07 |
| SF-06 | Keep hospital inventory: opening balance, units added on receipt, units deducted on usage (FEFO lots; Discarded-Expired from expired lots, every other record from lots not expired, BR-09), stock-count adjustments | SyR-03, SyR-05, SyR-10 | FR-01-05, FR-02-01, FR-02-07 |
| SF-07 | Record blood usage, discard and expiry at the hospital | SyR-05 | FR-02-01, FR-02-06 |
| SF-08 | Record planned demand as daily totals | SyR-06 | FR-03-01 |
| SF-09 | Validate demand data, send verification requests and record the answers | SyR-07 | FR-03-02, FR-03-03, FR-03-04 |
| SF-10 | Apply timed rules: flag the period at its plan deadline, mark verification requests Overdue, close the validation period at cut-off, retry a failed draft, remind before the review deadline | SyR-16 | FR-03-02, FR-03-04 (IF clause), FR-03-08, FR-03-05 (IF clause), FR-03-06 |
| SF-11 | Generate a draft forecast with the active model package | SyR-08 | FR-03-05 |
| SF-12 | Approve, adjust or reject forecast items, keep reasons, publish immutable versions, show the approved forecast | SyR-08, SyR-09 | FR-03-06, FR-03-07 |
| SF-13 | Synchronise NBC inventory from the Blood Management Software | SyR-13 | FR-02-05 |
| SF-14 | Compute inventory views and the near-expiry list | SyR-10, SyR-11 | FR-02-02, FR-02-03 |
| SF-15 | Compare NBC stock with thresholds, open and resolve alerts | SyR-12 | FR-02-04 |
| SF-16 | Send notifications (email, with in-app entry points) | SyR-07, SyR-08, SyR-12 | FR-02-04, FR-03-03, FR-03-04, FR-03-05, FR-03-06 |
| SF-17 | Keep the append-only audit trail | SyR-15 | FR-04-04 |
| SF-18 | Administer accounts and configuration values | SyR-17 | FR-04-02 (administrator script in FR-04-02-BE; no screen, W0 Table 3) |

FR-04-05 (deployment and regression-test gate) is not a runtime function; it serves NFR-08 and is
part of the delivery pipeline (ADR-007).

## 4. Physical design

Each function allocated to an element of the system.

```mermaid
flowchart TB
 subgraph P["1 Presentation layer"]
   WEB["NBSP web app (ADR-001)<br>Hospital workspace and NBC workspace"]
 end
 subgraph B["2 Business layer (one deployable, ADR-007)"]
   direction LR
   ACC["Access and Audit module<br>(ADR-002, ADR-010)"]
   ORD["Order service"]
   CLN["Clinical data service"]
   FC["Forecast service"]
   INV["Inventory service<br>(NBC and hospital stock, ADR-010)"]
   SCH["Scheduler (ADR-004)"]
   BMSA["BMS adapter (ADR-003, ADR-009)"]
   NOT["Notification adapter (ADR-006)"]
 end
 subgraph D["3 Data access layer"]
   DB[("NBSP database")]
 end
 BMS["Blood Management Software<br>(external, NBC)"]
 MAIL["Email service<br>(external)"]
 MODEL["Forecast model package<br>(from NBSP Data/ML Team, ADR-005)"]
 P --> B
 B --> D
 BMSA -.-> BMS
 NOT -.-> MAIL
 MODEL -.-> FC
 SCH --> BMSA
 SCH --> FC
 SCH --> INV
 ORD --> BMSA
```


Solid arrows run from layer to layer or between business elements; dotted arrows go to external
systems. Inside the business layer, the Scheduler starts the inventory sync (through the BMS
adapter), which calls the threshold check in the Inventory service in the same run after each
valid sync (SD-UC-11, SD-UC-17), and in the Forecast service the flag run at the plan deadline,
the cut-off, the Overdue check, the review reminder and the retry of a failed draft. The draft
forecast itself is a background job of the Forecast service that starts when the period is
Finalised, by the analyst's last decision or by the cut-off job. The Order service calls the BMS adapter directly to read
the available units at dispatch. No element writes to the BMS.

Not drawn, to keep the diagram readable (see the table below and ADR-010):

- Every request from the web app passes the Access and Audit module before it reaches a service;
  the Forecast service writes its audit records there.
- The Order service (receipt) and the Clinical data service (usage, opening balance) change
  hospital stock only through the Inventory service, in one transaction.
- Only the Forecast service and the Inventory service send messages through the Notification
  adapter; hospitals get no message on dispatch (ADR-006).
- The Forecast model package runs as a batch job outside the deployable (ADR-005).

| Function | Element | Layer | ADR |
|---|---|---|---|
| SF-01 Authenticate the user | Access and Audit module | Business, Data access | ADR-002, ADR-010 |
| SF-02 Check role and data scope | Access and Audit module, called for every request | Business | ADR-007, ADR-010 |
| SF-03 Create, list and track blood requests | Order service | Business | — |
| SF-04 Read available units from the BMS at dispatch | Order service calls BMS adapter, direct read | Business, external | ADR-003 |
| SF-05 Record receipt of a shipment | Order service, with Inventory service in one transaction | Business | ADR-010 |
| SF-06 Keep hospital inventory | Inventory service (owner of hospital inventory lots and stock-count adjustments) | Business | ADR-010 |
| SF-07 Record usage, discard and expiry | Clinical data service, with Inventory service in one transaction | Business | ADR-010 |
| SF-08 Record planned demand | Clinical data service | Business | — |
| SF-09 Validate demand data and handle verification requests | Forecast service (validation status, verification requests), reading Clinical data service | Business | ADR-010 |
| SF-10 Apply timed rules (plan-deadline flag run, Overdue, cut-off, draft retry, review reminder) | Scheduler starts Forecast service | Business | ADR-004 |
| SF-11 Generate a draft forecast | Forecast service background job, started when the period is Finalised; it runs the model package as a batch job; the Scheduler retries it after a failure | Business, external runtime | ADR-004, ADR-005 |
| SF-12 Review, publish and show forecasts | Forecast service | Business | ADR-005 |
| SF-13 Synchronise NBC inventory | Scheduler starts BMS adapter; Inventory service stores the snapshot | Business, external | ADR-003, ADR-004 |
| SF-14 Compute inventory views and near-expiry list | Inventory service | Business | — |
| SF-15 Compare stock with thresholds, raise alerts | Inventory service, called by the sync (SF-13) in the same Scheduler run after each valid sync | Business | ADR-004 |
| SF-16 Send notifications | Notification adapter with Email service | Business, external | ADR-006 |
| SF-17 Keep the audit trail | Access and Audit module (append-only audit table) | Business, Data access | ADR-010 |
| SF-18 Administer accounts and configuration | Access and Audit module; release 1 through the administrator script (W1 FR-04-02-BE), no NBSP screen | Business | ADR-002 |
| Keep organisations, users, roles, requests, shipments, hospital inventory lots, usage records, stock-count adjustments, demand plans, verification requests, forecasts and versions, NBC inventory snapshots, thresholds, alerts, audit records, configuration | NBSP database, one schema per module | Data access | ADR-007, ADR-010 |

Actors and their workspace in the web app:

| Actor (Use Case Diagram) | Workspace | Use cases |
|---|---|---|
| Hospital Staff | Hospital | UC-01 to UC-06, UC-09, UC-14 |
| NBC Blood Storage and Distribution Dept. | NBC | UC-07 to UC-12 |
| NBC Forecasting Analyst | NBC | UC-12, UC-13, UC-15 |
| NBC Operations (read-only) | NBC | UC-09, UC-11, UC-12, UC-16 |
| NBSP administrator (not a use case actor) | none in release 1: administrator script | SyR-17 |
| Blood Management Software (external system) | none, reached through the BMS adapter | UC-08, UC-17 |

**Sequence diagrams.** The sequence diagrams are at analysis level and draw the whole business
layer as one lifeline, "NBSP Backend", which stands for the business-layer elements of this
section. The module calls are given by the allocation table above, not by the SDs, which stay as
frozen (section 6, point 12).

## 5. Decisions

| ADR | Decision | Status |
|---|---|---|
| [ADR-001](adr/ADR-001-one-web-app.md) | One responsive web app with a Hospital workspace and an NBC workspace, no native app | Accepted |
| [ADR-002](adr/ADR-002-identity-provider.md) | Release 1: NBSP signs users in itself; accounts created by an NBSP administrator; external identity provider later | Accepted (amended); r3 amendment Proposed |
| [ADR-003](adr/ADR-003-bms-integration.md) | One BMS adapter, read only: periodic sync for stock, direct read of available units at dispatch; NBSP never writes to the BMS | Accepted (r3 2026-12-04) |
| [ADR-004](adr/ADR-004-scheduler.md) | A Scheduler for timed jobs: sync (with the threshold check), cut-off, draft forecast, Overdue check, review reminder | Accepted (r2 accepted 2026-12-04) |
| [ADR-005](adr/ADR-005-forecast-model-outside.md) | Model built and retrained outside NBSP; NBSP runs a versioned package as a batch job in its own runtime | Accepted; r2 amendment Proposed |
| [ADR-006](adr/ADR-006-notifications.md) | Notifications by email through an external email service, with in-app entry points; no notification centre | Accepted; r2 clarification Proposed |
| [ADR-007](adr/ADR-007-modular-monolith.md) | Business layer as one deployable with separate modules and one database | Accepted |
| [ADR-008](adr/ADR-008-hosting-data-protection.md) | Host NBSP in a data centre in Viet Nam with encryption, backups and access logging | Proposed |
| [ADR-009](adr/ADR-009-bms-failure-emergency-fallback.md) | Emergency requests during a BMS or NBSP outage: manual procedure, then recorded with existing functions (no reservation to reconcile) | Proposed (r2 2026-12-04) |
| [ADR-010](adr/ADR-010-module-ownership.md) | Access and Audit module; Inventory service owns hospital inventory; one transaction for cross-module writes | Proposed |

Every ADR now lists the alternatives that were considered and keeps a revision history.

## 6. Open points

Differences found when the inputs were compared. "Closed" points stay listed so the history is
visible.

| # | Input | Finding | Handling | Status |
|---|---|---|---|---|
| 1 | CVCA | NBC reports performance results to NIHBT, but no use case produces reports. | StR-08 withdrawn on 2026-11-29. "Reports to MoH/NIHBT" recorded as Won't-have in W0 Table 3 (2026-12-04); the data stays in the NBSP database for a later release. | Closed |
| 2 | CVCA | Donors, NIHBT, Viettel and VNPT exchange donor, campaign and HIS/LIS data with NBC, but no use case uses it. | Out of scope for release 1: the BMS stays the source for donation (W0 Table 3, row 1); forecasting uses accepted demand data and NBC allocation history (FR-03-05). No second adapter. | Closed |
| 3 | Context Diagram | Thresholds need a configuration path. | Set by the NBSP administrator at deployment (W0 Table 3, UI Conventions OQ-07); Context v4.1 has no "configure threshold" flow. | Closed |
| 4 | Context Diagram | Which alerts hospitals receive. | Hospitals get verification requests only; no dispatch message, no low-stock alerts (ADR-006, W0 Table 3). | Closed |
| 5 | Context / Use Case Diagram | "Real-time" versus "periodically synced" inventory. | ADR-003; Context v4.1 already says "scheduled API sync". | Closed |
| 6 | Use Case Diagram | Stray "Hospital" actor and loose line to UC-09 in the old drawing. | The Mermaid diagram links Hospital Staff to UC-09 and has no stray actor. Fix any exported drawing the same way. | Closed |
| 7 | Use Case Diagram | Draft forecast comes from a background job that is not a use case. | Scheduler (ADR-004). | Closed |
| 8 | W1 | Account administration, password reset, configuration values (SyR-17) and manual dispatch record (SyR-18) have no FR or estimate. | Recorded as Won't-have in W0 Table 3 (2026-12-04): accounts and configuration through an administrator script with no NBSP screen, costed in W1 FR-04-02-BE (M, 8 h); a dispatch made during an outage is recorded with existing functions (Not approved "Other" and a hospital stock count, ADR-009 r2). SyR-18 and SF-19 withdrawn. W2 to W6 recalculated (W2 v3). | Closed |
| 9 | Context Diagram | ADR-006 names an external Email service, but Context v4.1 shows only the BMS. | Added in Context Diagram v4.2 (2026-12-04). | Closed |
| 10 | W1, W6 | ADR-006 promises email INT work and a running cost; W1 has no email INT row and W6 has only the general 12 % running cost. | W1 row FR-03-06-INT (Must, S, 4 h) carries the email integration used by every notice; the subscription sits inside the 12 % running cost of W6 (2026-12-04). | Closed |
| 11 | W0 | ADR-001 asks for "Native mobile app" as Won't-have; W0 Table 3 has no such row, and the row "Regenerating a rejected forecast item" appears twice. | W0 Table 3 has the native-app row and no duplicate. | Closed |
| 12 | Use Case Diagram, SDs | `use-case-diagram.md` says SD lifelines are the elements of the physical design, but every SD uses one "NBSP Backend" lifeline. | The SDs are frozen. Section 4 states that the "NBSP Backend" lifeline stands for the business-layer elements and that the allocation table gives the module calls (2026-12-04). | Closed |
| 13 | README | README says the `adr/` directory does not exist, and its numbering caution refers to the old `F-xx` functions. | README updated (2026-12-04). | Closed |
| 14 | Section 2.2 | NFR targets are proposed, not agreed with NBC. | Confirm or change each Proposed value; add the agreed ones to W1 as NC rows where they need work. | Open |
| 15 | Section 5 | ADR-008, ADR-009, ADR-010 and the r2/r3 amendments are Proposed. | ADR-003 r3 and ADR-004 r2 accepted on 2026-12-04. ADR-002 r3, ADR-005 r2, ADR-006 r2, ADR-008, ADR-009 r2 and ADR-010 still need a team decision. | Open |

## Change log

| Version | When | Change | Why |
|---|---|---|---|
| v1 | 2026-11-19 | Web app, Order service, Clinical data service, Forecast service, Inventory service, Scheduler, BMS adapter, Notification adapter, NBSP database; ADR-001 to ADR-007 | First version from CVCA, Context Diagram and Use Case Diagram |
| v2 | 2026-11-22 to 2026-11-29 | ADR files added under `adr/`; ADR-002 amended (NBSP signs users in itself); decision-log references (D-xx) replaced by ADR and W0 references; StR-08 removed | ADRs moved to their own files; decision log retired |
| v3 | 2026-11-29 | Functions renamed `SF-xx` and traced to W1 FRs; StR-09, StR-10, SyR-15 to SyR-18 and NFR table added; Access and Audit module added; hospital inventory assigned to the Inventory service; Scheduler also runs Overdue and cut-off; Open points brought in line with Context v4.1 and given a status; ADR-008, ADR-009, ADR-010 added (Proposed); every ADR given alternatives and a revision history | Architecture review of 2026-11-29 |
| v4 | 2026-12-04 | NBSP only reads the BMS (StR-06, SyR-04, NFR-03, SF-04; ADR-003 r3, ADR-009 r2); stock count added to SyR-05 and SF-06; StR-09 split into a legal part and an NBC traceability part; SyR-08 and SyR-16 completed; SyR-18 and SF-19 withdrawn; threshold check called by the sync (SF-15); ADR-004 r2 accepted; open points 1 and 8 to 13 closed | Review of all documents against the frozen use cases, SDs and ADs |
| v4.1 | 2026-12-04 | Plan-deadline flag run and draft retry added to SyR-16, SF-10 and the Scheduler; SF-11 started by the Finalised period; NFR-08 by hand while FR-04-05 (Could) is not built; SyR-01 bag volume; administrator script in SF-18 | Logic review of the same day (W1 FR-03-02, FR-03-05, FR-03-08) |
