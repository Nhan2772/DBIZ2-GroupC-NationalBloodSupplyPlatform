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
| Configuration screens for alert thresholds and anomaly-rule parameters | Context Diagram; UC-11 and UC-13 assumptions | Configured by an NBSP administrator at deployment, as for accounts; no dedicated use case in this release. Values stay configurable, not hard-coded: thresholds, anomaly rules, near-expiry window per product, verification deadline, forecast period length, plan deadline and forecast cut-off (per blood product, BR-11), forecast review deadline and reminder time, draft-forecast retry interval, sync interval, stale-inventory limit (default 2 sync intervals), BMS timeout, maximum quantity per blood request (BR-10) and per usage record (BR-12). |
| Cancellation of a blood request by the hospital | Team decision | The hospital asks the Dept, which records Not approved with reason "Cancelled by hospital" (FR-01-09). |
| Blood products other than red blood cells (platelets, plasma, cryoprecipitate) | Team decision; review 04/12/2026 | Product type is a field everywhere; release 1 enables red blood cells, the product hospitals request most. Platelets keep only 3 to 5 days and their demand changes with outbreaks, so they need a short forecast period configured for that product (BR-11) and a more frequent review cycle; they follow in a later release. Other products continue by phone. |
| Below-threshold alerts on hospital stock | Team decision | Release 1 alerts on NBC stock only; hospital thresholds follow once hospital inventory data is reliable. |
| Regenerating a rejected forecast item | AD-UC-15 | A rejected item is not regenerated in release 1; its reason goes to the NBSP Data/ML Team outside NBSP, which owns the model (see model development above). |
| Import of surgical schedules from hospital information systems (HIS) | Lecturer feedback on UC-05 | Release 1: Hospital Staff enter the daily total in NBSP (BR-11), which needs no data about single surgeries. An HIS interface would add an external system per hospital, an integration requirement and a data mapping; it is left to a later release. |
| Native mobile app (iOS / Android) | ADR-001 | Release 1 is one responsive web app. Users work at desks; no use case needs camera, offline mode or push; app-store releases and two more platforms to test are not covered by W2. |
| Notification to the hospital when a request is Dispatched or Not approved | SD-UC-08, ADR-006 | Hospital Staff read the status, the shipment details and the Not approved reason on S-F01-02 (FR-01-04). Procedure outside NBSP: when an Emergency or Urgent request is Not approved, the Dept phones the hospital at once. Email or SMS status notices are left to a later release (ADR-006). |
| Partial dispatch | BR-04, AD-UC-08; review 04/12/2026 | No partial dispatch in release 1 (BR-04). Workaround: the request is Not approved with reason No eligible stock and the number of eligible units available (BR-02, FR-01-08); the hospital submits a new request for that number; Emergency cases are also phoned. First candidate for release 2: dispatch the available units with reason "Partial, shortage" and close the rest of the request. |
| Writing to the Blood Management Software (reserving or issuing units from NBSP) | Use Case Diagram note on UC-08; ADR-003 | NBSP only reads the BMS. The Dept issues the dispatched units in the BMS as today, using the unit IDs shown in the NBSP confirmation; NBSP reads the BMS again when the dispatch is submitted, so a unit already taken is refused (FR-01-03). Target state for a later release: NBSP sends the order, the BMS issues the units and returns the unit list (ADR-003). |
| Administration screens for accounts and configuration | ADR-002; Architecture SyR-17 | The NBSP administrator creates accounts, assigns organisation and role, resets passwords and sets the configuration values with an administrator script, at deployment and during operation; the script also re-runs a failed draft forecast (FR-03-05), and it logs every change (who, when, what). No NBSP screen and no separate FR in release 1; the script is costed in W1 FR-04-02-BE. Administration delegated to each hospital is left to a later release. |
| Editing or cancelling a saved blood usage record | Review 04/12/2026 | A saved usage record is never edited or deleted. If too few units were recorded, Hospital Staff record the missing units as a new usage record; if too many, they correct the stock with a stock count (FR-02-07, reason "Wrong usage record"). The forecast input is corrected through verification (UC-13, UC-14, FR-03-04). |
| Blood not supplied by NBC | Review 04/12/2026 | NBSP tracks only units supplied by NBC (NBC label on the bag): usage records, the opening balance and stock counts cover those units only (BR-12). Units from the hospital's own collection or from other blood centres are not recorded; the forecast is the demand on NBC. |
| Recording a dispatch made outside NBSP during an outage | ADR-009 | During an outage the Dept handles an Emergency request by phone and the BMS, or by the NBC paper procedure. After recovery the Dept records the open request as Not approved, reason Other, note "delivered outside NBSP during an outage" (FR-01-09); the hospital adds the received units with a stock count (FR-02-07, reason "Received outside NBSP during an outage"). |
| Reports to MoH/NIHBT | CVCA; Architecture open point 1 | No use case produces reports in release 1; the data stays in the NBSP database for a later release. |

## Table 4. Data functions

| Data group | ILF / EIF | Why | Function points |
|---|---|---|---|
| Blood request & shipment records | ILF | NBSP creates and maintains request status, selected units, ETA and shipment confirmation. | 10 |
| Hospital inventory & usage records | ILF | NBSP maintains hospital inventory lots through receipt, usage/discard, opening balance and stock-count adjustments, and the below-threshold alerts on NBC stock (Open, Resolved). | 10 |
| Clinical demand & verification records | ILF | NBSP stores scheduled/periodic demand inputs, validation status, verification requests and responses. | 10 |
| Forecast, review & version history | ILF | NBSP stores draft/approved forecasts, adjustments, reviewer decisions and immutable publication versions. | 10 |
| User accounts & role assignments | ILF | NBSP authenticates hospital/NBC accounts and applies role- and department-scoped permissions. | 10 |
| NBC inventory snapshot | EIF | NBSP reads periodically synchronised NBC inventory from the existing Blood Management Software and does not maintain the source records. | 7 |
| **Total data-function points** |  |  | **57** |

The data group names are the names Screen Specs use as data sources.

## Business rules

| BR | Rule |
|---|---|
| BR-01 | A blood request needs a blood type chosen from the 8 valid types (A+, A-, B+, B-, AB+, AB-, O+, O-), a blood product from the enabled list (release 1: red blood cells), an urgency of Emergency, Urgent or Periodic, a bag volume of 250 ml, 350 ml, 450 ml or Any (default Any), and a quantity that is a whole number of 1 or more. One unit is one bag; the quantity counts bags of the chosen volume. The bag volume matters only for choosing NBC units (BR-04) and is shown with the shipment; hospital stock is kept per blood type and product. A missing or invalid value means no request is created. |
| BR-02 | A request moves in order Pending, Dispatched, Received, or from Pending to Not approved (final, reason required). Only a Pending request can be approved and dispatched. The non-approval reason is one of: No eligible stock, Request data incorrect, Cancelled by hospital, Other (Other needs a note). No eligible stock is set through FR-01-08 when the eligible units are fewer than requested, and states the number of eligible units available at that moment for the requested blood type, product and bag volume, so the hospital can submit a new request for that number. |
| BR-03 | Hospital Staff can confirm receipt only for a shipment in Dispatched status, and only once per shipment, so units are never added to hospital inventory twice. Receipt covers the whole shipment; damaged or missing units are recorded afterwards as Discarded in blood usage (UC-04) with reason "Damaged on arrival" or "Missing on arrival". |
| BR-04 | Only eligible blood units (not expired, available in the Blood Management Software, of the requested bag volume unless the request says Any) can be assigned to an order. If eligible stock is insufficient, dispatch is blocked. There is no partial dispatch: the assigned units must cover the requested quantity. |
| BR-05 | The request queue is ordered by urgency first (Emergency, Urgent, Periodic), then by submission time. |
| BR-06 | Hospital Staff see only their own hospital's requests and inventory. NBC users see only the data allowed for their role and department. |
| BR-07 | A forecast item is published only after the NBC Forecasting Analyst approves it, as is or with an adjusted value and a reason. Rejected and undecided (Draft) items are not published. Each publication is a new version; earlier versions are kept. |
| BR-08 | A flagged demand record that has no final status (Accepted or Excluded) at the forecast cut-off is excluded from the forecast and flagged (FR-03-08). This includes a record not yet reviewed and a record whose verification request is still unanswered. |
| BR-09 | Units are used earliest expiry first (FEFO): NBSP pre-selects eligible units by earliest expiry when the Dept dispatches (the Dept can change the selection), and deducts hospital lots by earliest expiry when usage is recorded. A Discarded record with reason Expired deducts only lots already expired on the usage date; every other record (Used, or Discarded for another reason) deducts only lots not expired on the usage date. |
| BR-10 | A blood request also needs: a needed-by date and time (dd/MM/yyyy HH:mm, Vietnam time UTC+07:00) that is not in the past; a contact name (1 to 100 characters); a contact phone of 10 or 11 digits starting with 0 (spaces and dots ignored). The reason is optional, at most 500 characters. The quantity may not exceed the configured maximum per request (Table 3). A missing or invalid value means no request is created. |
| BR-11 | Planned blood demand (UC-05) is entered as one total per day, not per surgery: one line per hospital, planned date, blood type and blood product, with the total units planned for that day (whole number of 1 or more). A periodic transfusion plan also gives the number of patients and the cycle in days (whole numbers of 1 or more). NBSP stores no data about single surgeries or patients. The planned date must be after today and inside the forecast period that is open or the next one, and the plan of a period is entered or changed only before the plan deadline of that period. The plan deadline is fixed and known in advance and comes before the forecast cut-off; at the plan deadline NBSP applies the anomaly rules to every demand record of the period, for all hospitals (FR-03-02), and the NBC Forecasting Analyst reviews the demand data of the period (UC-13) only after that, so a period finalised before the cut-off (FR-03-08) never misses a plan. If no record is flagged, the period is Finalised at the plan deadline. A second entry for the same hospital, date, blood type and product replaces the first. Forecast period length, plan deadline and cut-off are configurable per blood product (Table 3). Release 1 example (red blood cells): weekly period Monday to Sunday; plan deadline Wednesday 17:00, forecast cut-off Friday 17:00 and forecast review deadline Saturday 12:00 of the week before. Emergency and other actual use is recorded in blood usage (UC-04), not here. An invalid value means no plan is saved. **Demand data of a period** (FR-03-02, FR-03-05, FR-03-08): (1) the plan lines whose planned date is in the period; (2) the blood usage records (UC-04) saved in NBSP after the plan deadline of the previous period and up to the plan deadline of this period, whatever their usage date. A usage record is checked and decided once, in the first flag run after it is saved, so a Finalised period is never reopened; a usage record saved after the plan deadline belongs to the next period and is not used in the forecast of this one. Usage is summed per hospital, usage date and blood group within one period, so a record saved late for a day already decided forms a new row in a later period. The forecast model receives the plan lines of the period and the usage rows of this and earlier periods that are not Excluded, with NBC allocation history; how far back it looks is part of the model package (ADR-005). Forecast accuracy compares a forecast with the usage recorded for the same usage dates at the time the accuracy is computed. |
| BR-12 | A blood usage record (UC-04) needs: a blood type from the 8 valid types; a blood product from the enabled list; a quantity that is a whole number of 1 or more and not above the configured maximum per record; a usage date that is not in the future and not before the hospital's opening-balance date (or its go-live date when it has no opening balance); a status Used or Discarded; and a reason from the list: for Used, Surgery, Emergency or trauma, Periodic transfusion or Other treatment; for Discarded, Expired, Damaged on arrival, Missing on arrival, Damaged in storage or Other (Other needs a note). Only units supplied by NBC (NBC label on the bag) are recorded; units from other sources are not. A stock count (FR-02-07) also needs a reason: Wrong usage record, Received outside NBSP during an outage, or Other (with a note). A missing or invalid value means nothing is saved. |
