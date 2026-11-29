# W0 Scope: NBSP

Lesson 5 (Function List workshop, block W0). Inputs: [CVCA](../context/cvca.md), [Context Diagram](../context/context-diagram.md), [Use Case Diagram](../use-case/use-case-diagram.md).

## Table 1. Use case inventory

| Use case ID | Use case name | Primary actor | Assigned feature | Login required |
|---|---|---|---|---|
| UC-01 | Request Blood Provision | Hospital Staff | F-01 | Yes |
| UC-02 | View Shipment Details | Hospital Staff | F-01 | Yes |
| UC-03 | Confirm Blood Received | Hospital Staff | F-01 | Yes |
| UC-04 | Record Blood Usage | Hospital Staff | F-02 | Yes |
| UC-05 | Log Surgical Schedules with Blood Demand | Hospital Staff | F-03 | Yes |
| UC-06 | Sign in with Hospital account | Hospital Staff | F-04 | No (sign-in) |
| UC-07 | View Request Queue | NBC Blood Storage and Distribution Department | F-01 | Yes |
| UC-08 | Approve & Dispatch Blood Order | NBC Blood Storage and Distribution Department | F-01 | Yes |
| UC-09 | View Inventory Dashboard | NBC Blood Storage and Distribution Department, Hospital Staff, NBC Operations | F-02 | Yes |
| UC-10 | View Near-Expiry Blood Units | NBC Blood Storage and Distribution Department | F-02 | Yes |
| UC-11 | Receive Below-Threshold Alert | NBC Blood Storage and Distribution Department, NBC Operations | F-02 | Yes |
| UC-12 | Sign in with NBC account | NBC Blood Storage and Distribution Department, NBC Forecasting Analyst, NBC Operations | F-04 | No (sign-in) |
| UC-13 | Validate Clinical Demand Data | NBC Forecasting Analyst | F-03 | Yes |
| UC-14 | Respond to Data Verification Request | Hospital Staff | F-03 | Yes |
| UC-15 | Review and Approve Blood Forecast | NBC Forecasting Analyst | F-03 | Yes |
| UC-16 | View Validated Blood Forecast | NBC Operations | F-03 | Yes |
| UC-17 | Synchronise NBC Inventory | Time (scheduler); secondary: Blood Management Software | F-02 | No (system-initiated) |

## Table 2. Feature list (flows into W1)

| Feature ID | Feature name (business noun) | Scope in one sentence | Primary actors served | Owner | Use cases covered |
|---|---|---|---|---|---|
| F-01 | Blood Ordering & Fulfillment | Manage blood requests from submission and queueing through approval, dispatch, shipment visibility and receipt confirmation. | Hospital Staff, NBC Blood Storage and Distribution Department | Owner A | UC-01, UC-02, UC-03, UC-07, UC-08 |
| F-02 | Inventory Monitoring & Usage | Maintain hospital blood usage and inventory visibility, while surfacing near-expiry units and below-threshold alerts. | Hospital Staff, NBC Blood Storage and Distribution Department, NBC Operations, Blood Management Software | Owner B | UC-04, UC-09, UC-10, UC-11, UC-17 |
| F-03 | Clinical Demand & Forecasting | Capture forward demand, validate hospital data, generate and approve forecasts, and expose validated forecasts for planning. | Hospital Staff, NBC Forecasting Analyst, NBC Operations | Owner C | UC-05, UC-13, UC-14, UC-15, UC-16 |
| F-04 | Access & Authorization | Authenticate hospital and NBC users and enforce role- and department-scoped access across NBSP. | All NBSP users | Owner D | UC-06, UC-12 |

Feature count: 4 (allowed 3 to 6): PASS. Coverage against the CVCA: every primary actor (Hospital Staff, NBC Blood Storage and Distribution Department, NBC Forecasting Analyst, NBC Operations) is served by at least one feature.

## Table 3. Won't-have (recorded, never dropped silently)

| Excluded from scope | How it surfaced | Reason for exclusion |
|---|---|---|
| Blood stock intake and blood donation management | Use Case List - External System Integration assumption | The existing Blood Management Software remains the source system for NBC stock intake and donation operations. |
| Model development, training, evaluation and retraining | Use Case List - Processes Outside the System | Handled by the NBSP Data/ML Team outside NBSP; NBSP only runs the active deployed model. |
| Blood allocation planning / optimisation | UC-16 and Processes Outside the System | NBC Operations performs allocation planning outside NBSP; actual requests and dispatches remain UC-01 and UC-08. |
| Replacement of the existing Blood Management Software | Context Diagram / CVCA | The existing software remains an external system connected to NBSP through API synchronisation. |
| Configuration screens for alert thresholds and anomaly-rule parameters | Context Diagram; UC-11 and UC-13 assumptions | Configured by an NBSP administrator at deployment, as for accounts; no dedicated use case in this release. Values stay configurable, not hard-coded: thresholds, anomaly rules, near-expiry window per product, verification deadline, forecast cut-off, sync interval, BMS timeout. |
| Cancellation of a blood request by the hospital | Team decision | The hospital asks the Dept, which records Not approved with reason "Cancelled by hospital" (FR-01-09). |
| Blood products other than red blood cells | Team decision | Product type is a field everywhere; release 1 enables red blood cells only. Other products continue by phone. |
| Below-threshold alerts on hospital stock | Team decision | Release 1 alerts on NBC stock only; hospital thresholds follow once hospital inventory data is reliable. |
| Blood bags other than 350 ml (250 ml, 450 ml) | Team decision | Release 1 counts one unit as one 350 ml bag. The bag volume is stored as a field (default 350) everywhere, so a later release adds other volumes without a data change. |
| Regenerating a rejected forecast item | AD-UC-15 | A rejected item is not regenerated in release 1; its reason goes to the NBSP Data/ML Team outside NBSP, which owns the model (see model development above). |
| Import of surgical schedules from hospital information systems (HIS) | Lecturer feedback on UC-05 | Release 1: Hospital Staff enter the daily total in NBSP (BR-11), which needs no data about single surgeries. An HIS interface would add an external system per hospital, an integration requirement and a data mapping; it is left to a later release. |
| Native mobile app (iOS / Android) | ADR-001 | Release 1 is one responsive web app. Users work at desks; no use case needs camera, offline mode or push; app-store releases and two more platforms to test are not covered by W2. |
| Reports to MoH / NIHBT (performance reporting) | CVCA; Architecture §6, open point 1 | StR-08 was withdrawn on 29/11/2026: no use case produces reports in release 1. NBC keeps reporting outside NBSP; the request, dispatch and usage data stay in the NBSP database for a later release. |

## Table 4. Data functions

| Data group | ILF / EIF | Why | Function points |
|---|---|---|---|
| Blood request & shipment records | ILF | NBSP creates and maintains request status, selected units, ETA and shipment confirmation. | 10 |
| Hospital inventory & usage records | ILF | NBSP maintains hospital inventory through receipt and usage/discard transactions. | 10 |
| Clinical demand & verification records | ILF | NBSP stores scheduled/periodic demand inputs, validation status, verification requests and responses. | 10 |
| Forecast, review & version history | ILF | NBSP stores draft/approved forecasts, adjustments, reviewer decisions and immutable publication versions. | 10 |
| User accounts & role assignments | ILF | NBSP authenticates hospital/NBC accounts and applies role- and department-scoped permissions. | 10 |
| NBC inventory snapshot | EIF | NBSP reads periodically synchronised NBC inventory from the existing Blood Management Software and does not maintain the source records. | 7 |
| **Total data-function points** |  |  | **57** |

The data group names are the names Screen Specs use as data sources.

## Business rules

| BR | Rule |
|---|---|
| BR-01 | A blood request needs a blood type chosen from the 8 valid types (A+, A-, B+, B-, AB+, AB-, O+, O-), a blood product from the enabled list (release 1: red blood cells), an urgency of Emergency, Urgent or Periodic, and a quantity that is a whole number of 1 or more. One unit is one bag of 350 ml; release 1 accepts 350 ml bags only. A missing or invalid value means no request is created. |
| BR-02 | A request moves in order Pending, Dispatched, Received, or from Pending to Not approved (final, reason required). Only a Pending request can be approved and dispatched. The non-approval reason is one of: No eligible stock, Request data incorrect, Cancelled by hospital, Other (Other needs a note). |
| BR-03 | Hospital Staff can confirm receipt only for a shipment in Dispatched status, and only once per shipment, so units are never added to hospital inventory twice. Receipt covers the whole shipment; damaged or missing units are recorded afterwards as Discarded in blood usage (UC-04) with reason "Damaged on arrival" or "Missing on arrival". |
| BR-04 | Only eligible blood units (not expired, available) can be assigned to an order. If eligible stock is insufficient, dispatch is blocked. There is no partial dispatch: the assigned units must cover the requested quantity. |
| BR-05 | The request queue is ordered by urgency first (Emergency, Urgent, Periodic), then by submission time. |
| BR-06 | Hospital Staff see only their own hospital's requests and inventory. NBC users see only the data allowed for their role and department. |
| BR-07 | A forecast item is published only after the NBC Forecasting Analyst approves it, as is or with an adjusted value and a reason. Rejected and undecided (Draft) items are not published. Each publication is a new version; earlier versions are kept. |
| BR-08 | A demand record whose verification request is still unanswered at the forecast cut-off is excluded from the forecast. |
| BR-09 | Units are used earliest expiry first (FEFO): NBSP pre-selects eligible units by earliest expiry when the Dept dispatches (the Dept can change the selection), and deducts hospital lots by earliest expiry when usage is recorded. |
| BR-10 | A blood request also needs: a needed-by date and time (dd/MM/yyyy HH:mm, Vietnam time UTC+07:00) that is not in the past; a contact name (1 to 100 characters); a contact phone of 10 or 11 digits starting with 0 (spaces and dots ignored). The reason is optional, at most 500 characters. A missing or invalid value means no request is created. |
| BR-11 | Planned blood demand (UC-05) is entered as one total per day, not per surgery: one line per hospital, planned date, blood type and blood product, with the total units planned for that day (whole number of 1 or more). A periodic transfusion plan also gives the number of patients and the cycle in days (whole numbers of 1 or more). NBSP stores no data about single surgeries or patients. The planned date must be after today and inside the forecast period that is open or the next one, and the plan of a period is entered or changed only before the forecast cut-off of that period (schedule configurable, Table 3). Emergency and other actual use is recorded in blood usage (UC-04), not here. An invalid value means no plan is saved. |
