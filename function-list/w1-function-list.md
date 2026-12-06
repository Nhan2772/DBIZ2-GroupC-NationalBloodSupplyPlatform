# W1 Function List: NBSP

## L2 functions

| Feature | L2 ID | L2 function name | Actor | EARS acceptance criterion | Source trace | Initial priority | FP type |
|---|---|---|---|---|---|---|---|
| F-01 | FR-01-01 | Request blood provision | Hospital Staff | WHEN Hospital Staff submits a blood product, blood type, bag volume (250 ml, 350 ml, 450 ml or Any), quantity, urgency, needed-by date and time, a contact person (name and phone) and an optional reason, NBSP SHALL validate the input against BR-01 and BR-10, create a Pending blood request and place it in the NBC request queue. | UC:UC-01; SD:UC-01; AD:AD-UC-01; BR-01, BR-10 | Must | EI |
| F-01 | FR-01-02 | View request queue | NBC Blood Storage and Distribution Department | WHEN an authorised NBC Blood Storage and Distribution Department user opens the request queue, NBSP SHALL display pending requests within their scope ordered by urgency and then submission time. | UC:UC-07; SD:UC-07; BR-05 | Must | EQ |
| F-01 | FR-01-03 | Approve and dispatch blood order | NBC Blood Storage and Distribution Department | WHEN an authorised NBC Blood Storage and Distribution Department user opens a pending request and asks to view available blood, NBSP SHALL read the available units of the requested blood type, product and bag volume from the Blood Management Software (read only), leave out the units already in an NBSP shipment (BR-04) and propose eligible units in FEFO order (earliest expiry first); WHEN the user approves and dispatches the request, selects as many units as requested (BR-04, no partial dispatch) and enters an ETA, NBSP SHALL read the Blood Management Software again, save the shipment details with the selected unit IDs and set the request to Dispatched; IF the request is no longer Pending, a selected unit is no longer available in the Blood Management Software or is already in another NBSP shipment, the ETA is not in the future or the shipment cannot be saved, NBSP SHALL reject the action, keep the request Pending and show the reason; IF the Blood Management Software is unavailable or returns an error, NBSP SHALL block dispatch and keep the request Pending. NBSP never writes to the Blood Management Software: the Dept issues the dispatched units there, using the unit IDs shown (W0 Table 3). | UC:UC-08; SD:UC-08; AD:AD-UC-08; ASM:BMS API (read only); BR-02, BR-04, BR-09 | Must | EI |
| F-01 | FR-01-04 | View shipment details | Hospital Staff | WHEN Hospital Staff opens My Requests, NBSP SHALL list the requests of their hospital with their status (Pending, Dispatched, Received, Not approved with its reason); WHEN Hospital Staff opens a Dispatched or Received request, NBSP SHALL display the assigned units with bag volume and expiry date, the shipment status and the ETA, without changing stored data. | UC:UC-02; SD:UC-02; BR-02, BR-06 | Must | EQ |
| F-01 | FR-01-05 | Confirm blood received | Hospital Staff | WHEN Hospital Staff confirms arrival of a dispatched shipment, NBSP SHALL mark the request Received and add the received units to that hospital inventory as lots with their expiry dates (BR-09); hospital stock is kept per blood type and product, not per bag volume (BR-01). | UC:UC-03; SD:UC-03; AD:AD-UC-03; BR-03 | Must | EI |
| F-01 | FR-01-06 | Reject invalid blood request with reasons | NBSP | IF the submitted blood product, blood type, quantity, urgency, needed-by date and time or contact person fails validation, NBSP SHALL create no blood request, SHALL show the reason for each invalid field and SHALL let Hospital Staff correct and resubmit. | AD:AD-UC-01; UC:UC-01; SD:UC-01 | Must | NC |
| F-01 | FR-01-07 | Reject confirmation of a shipment that is not Dispatched | NBSP | IF the shipment is not in Dispatched status when Hospital Staff confirms arrival, NBSP SHALL reject the confirmation, SHALL change neither the request nor the hospital inventory and SHALL state the reason. | AD:AD-UC-03; UC:UC-03; SD:UC-03 | Must | NC |
| F-01 | FR-01-08 | Block dispatch when eligible stock is insufficient | NBSP | IF the eligible blood units (BR-04: returned by the Blood Management Software and not already in an NBSP shipment) for the requested blood type, product and bag volume are fewer than the requested quantity, NBSP SHALL prevent dispatch (BR-04), SHALL show the shortage and the number of eligible units to the NBC Blood Storage and Distribution Department user and SHALL leave the order Pending and the inventory unchanged; WHEN the user then confirms Not approved, NBSP SHALL set the order Not approved with reason No eligible stock and the number of eligible units available (BR-02), shown to the hospital on S-F01-02. | AD:AD-UC-08; UC:UC-08; SD:UC-08; BR-02, BR-04 | Must | NC |
| F-01 | FR-01-09 | Record blood order non-approval with reason | NBSP | WHEN an authorised NBC Blood Storage and Distribution Department user declines a pending blood order for a reason other than No eligible stock (Request data incorrect, Cancelled by hospital, or Other with a note; BR-02), NBSP SHALL set the order to Not approved, store the reason, show it to the hospital and SHALL prevent the order from proceeding to allocation and dispatch. | AD:AD-UC-08; UC:UC-08; SD:UC-08; BR-02 | Must | NC |
| F-02 | FR-02-01 | Record blood usage | Hospital Staff | WHEN Hospital Staff records, for units supplied by NBC, blood type, blood product, unit quantity, usage date, used/discarded status and reason (BR-12), NBSP SHALL deduct the units from hospital inventory, earliest-expiry lot first (BR-09: a Discarded record with reason Expired takes lots already expired on the usage date; every other record takes only lots not expired on the usage date), and append the transaction to usage history. | UC:UC-04; SD:UC-04; AD:AD-UC-04; BR-09, BR-12 | Must | EI |
| F-02 | FR-02-02 | View role-scoped inventory dashboard | NBC Blood Storage and Distribution Department, NBC Operations, Hospital Staff | WHEN an authorised user opens the inventory dashboard, NBSP SHALL identify the user role and display only the inventory scope permitted for that role, including the latest NBC synchronisation timestamp; hospital lots past their expiry date that are not recorded as Discarded SHALL be left out of available stock and shown separately as expired, not yet discarded; IF the last valid synchronisation is older than the configured stale limit, NBSP SHALL label the NBC inventory as not up to date. | UC:UC-09; SD:UC-09; Context; AD:AD-UC-17 (stale label); BR-09 | Must | EQ |
| F-02 | FR-02-03 | View near-expiry blood units | NBC Blood Storage and Distribution Department | WHEN a NBC Blood Storage and Distribution Department user opens the near-expiry list, NBSP SHALL display available units approaching expiry with blood type, expiry date and storage location, calculate days remaining and order them by earliest expiry. | UC:UC-10; SD:UC-10 | Should | EO |
| F-02 | FR-02-04 | Receive below-threshold alert | NBC Blood Storage and Distribution Department, NBC Operations | WHEN, after a successful synchronisation, the stock of a blood type is below its threshold (loaded at deployment), NBSP SHALL open one alert for that blood type if none is Open, and SHALL notify the NBC Blood Storage and Distribution Department and NBC Operations by in-app badge and email; WHEN the stock of that blood type is back at or above the threshold, NBSP SHALL set the alert Resolved. | UC:UC-11; SD:UC-11; AD:AD-UC-11 | Must | EO |
| F-02 | FR-02-05 | Synchronise NBC inventory from Blood Management Software | NBSP | WHEN the scheduled inventory synchronisation runs at the configured interval, NBSP SHALL read the latest NBC inventory per unit (unit ID, blood type, product, bag volume, expiry date, storage location, status) and the source timestamp from the external Blood Management Software and update the NBSP inventory snapshot without writing back to the source; IF the source returns an error, returns invalid data (one invalid row rejects the whole reply) or does not reply within the configured timeout, NBSP SHALL keep the previous snapshot and log the failure. The threshold check that follows a successful synchronisation is FR-02-04. | UC:UC-17; Context:BMS; SD:UC-17; AD:AD-UC-17; ADR-004; ASM:periodic sync | Must | EI |
| F-02 | FR-02-06 | Reject invalid or excessive blood usage record with reasons | NBSP | IF the usage record is incomplete or invalid (BR-12) or the quantity exceeds the units the record may use (the lots allowed by BR-09 for that status and reason on the usage date), NBSP SHALL change neither the inventory nor the usage history, SHALL show the reason and SHALL let Hospital Staff correct and resubmit. | AD:AD-UC-04; UC:UC-04; SD:UC-04; BR-09, BR-12 | Must | NC |
| F-02 | FR-02-07 | Record opening balance and stock count | Hospital Staff | WHEN Hospital Staff enters the opening balance (first time) or a stock count (later) per blood type and blood product, with the earliest expiry date of the counted units and, for a stock count, a reason (BR-12), NBSP SHALL count only units supplied by NBC that are not expired, compare the count with the recorded lots that are not expired, add a lot when the count is higher or deduct lots earliest expiry first when it is lower, and store the difference as an inventory adjustment, not as blood usage; IF a quantity, expiry date or reason is missing or invalid, NBSP SHALL save nothing and SHALL show the reason. | UC:UC-04; AD:AD-UC-04 (precondition); screen S-F02-01 (opening balance and stock count tab); BR-09, BR-12; W0 Table 3; W2; W4 | Should | EI |
| F-03 | FR-03-01 | Log scheduled or periodic blood demand | Hospital Staff | WHEN Hospital Staff submits a scheduled-surgery or periodic-transfusion plan as a daily total per date, blood type and blood product (BR-11; periodic transfusion also gives the number of patients and the cycle in days), NBSP SHALL validate and store the plan as forecasting input, a second entry for the same hospital, date, blood type and product replacing the first; IF a required demand field is missing or invalid, the date is outside the allowed window, or the plan deadline of that date's forecast period has passed, NBSP SHALL save no plan, SHALL show the reason and SHALL let Hospital Staff correct and resubmit. | UC:UC-05; SD:UC-05; AD:AD-UC-05; BR-11 | Must | EI |
| F-03 | FR-03-02 | Review clinical demand data and anomaly flags | NBC Forecasting Analyst | WHEN the plan deadline of a forecast period passes (BR-11), NBSP SHALL apply the configured validation rules to every demand record of the period, for all hospitals, and store each flag with its triggering reason; WHEN the NBC Forecasting Analyst selects a hospital, date range and blood group of such a period, NBSP SHALL display blood usage, transfusion-patient counts (from periodic-transfusion plans, FR-03-01) and scheduled demand with the stored flags and reasons. | UC:UC-13; SD:UC-13; AD:AD-UC-13; BR-11; ADR-004 | Must | EO |
| F-03 | FR-03-03 | Record demand-data validation decision | NBC Forecasting Analyst | WHEN the NBC Forecasting Analyst accepts (optionally with a note), excludes or requests verification of a flagged record, NBSP SHALL store the status Accepted or Excluded with the analyst and time, or mark the record Pending Verification and notify the hospital; NBSP SHALL offer verification only once per record, and only when hospital responses are available (FR-03-04 delivered); WHEN a verification result is received (hospital response, or no response by the deadline), NBSP SHALL show the record again with the hospital response and prior value and SHALL let the analyst accept or exclude it. | UC:UC-13; SD:UC-13; AD:AD-UC-13 (EARS v4, approved by the team 04/12/2026) | Must | EI |
| F-03 | FR-03-04 | Respond to data verification request | Hospital Staff | WHEN Hospital Staff submits a confirmation, a correction (value and note) or a supplement (information) for an Open verification request, NBSP SHALL save the response and change history, set the request Responded and notify the NBC Forecasting Analyst; IF a correction or supplement lacks its value or note, NBSP SHALL save nothing, keep the entered data and keep the request Open; IF the deadline (configured, at the latest the forecast cut-off of the period, BR-11) passes without a response, NBSP SHALL mark the request Overdue, notify the NBC Forecasting Analyst that there is no response and SHALL accept no further response. A correction changes only the demand record used for forecasting; it changes neither the hospital usage history nor the hospital inventory, which Hospital Staff correct with a stock count (FR-02-07). | UC:UC-14; SD:UC-14; AD:AD-UC-14; ADR-004 | Must | EI |
| F-03 | FR-03-05 | Generate draft blood-demand forecast | NBSP | WHEN the demand data of a forecasting period is marked Finalised (FR-03-08), NBSP SHALL start a background job that runs the active model using the demand data of that period (BR-11) except Excluded records, and NBC allocation history, create a versioned Draft forecast with one value per hospital and NBC-wide, date, blood group and product for the days of the period, list the hospitals skipped for insufficient data, and notify the NBC Forecasting Analyst; IF no model is active or the model run fails, NBSP SHALL create no draft, log the failure, notify the NBC Forecasting Analyst and retry the run at the configured retry interval until the forecast review deadline (Scheduler, ADR-004); the NBSP administrator can also start the run again with the administrator script (FR-04-02). | UC:UC-15 trigger; SD:UC-15; AD:AD-UC-15; ADR-005, ADR-006; ASM:active model | Must | EO |
| F-03 | FR-03-06 | Review and approve blood forecast | NBC Forecasting Analyst | WHEN the NBC Forecasting Analyst reviews a Draft forecast batch, NBSP SHALL show the Needs Review and Normal groups with flag reasons and previous accuracy, SHALL support approval as is, adjustment of one item with a new value and reason, and rejection with a reason (approval as is and rejection also for several selected items at once), and bulk approval of the remaining Normal items, storing each decision with reviewer and time; WHEN the analyst selects Publish, NBSP SHALL publish only approved items as a new immutable version, keep earlier versions and lock the decisions of the batch (BR-07); Publish SHALL be enabled only when no item of the batch is Draft and at least one item is Approved; NBSP SHALL remind the analyst before the configured review deadline and, IF the deadline is reached and the batch is not published, SHALL notify the NBC Forecasting Analyst and NBC Operations without publishing automatically. Every NBSP email notice is sent through one email-service integration (FR-03-06-INT, ADR-006). | UC:UC-15; SD:UC-15; AD:AD-UC-15; BR-07; ADR-004, ADR-006 | Must | EI |
| F-03 | FR-03-07 | View validated blood forecast | NBC Operations | WHEN NBC Operations selects a scope (NBC-wide or one hospital), blood group and time horizon (forecast period), NBSP SHALL display approved forecasts with approval timestamp, recent forecast accuracy, current inventory and the last inventory synchronisation timestamp; IF none exists for the selected period, it SHALL display the last approved forecast of an earlier period labelled as previous period, or a no-approved-forecast message when there is none; IF the last valid synchronisation is older than the configured stale limit, it SHALL label the inventory as not up to date. | UC:UC-16; SD:UC-16 | Must | EO |
| F-03 | FR-03-08 | Close validation period at forecast cut-off | NBSP | WHEN the plan deadline of the period has passed and every flagged record of the period (all hospitals and blood groups) has a final status, or WHEN the forecast cut-off is reached, NBSP SHALL exclude any record still unresolved from forecasting, flag it, and mark the demand data of the period Finalised (BR-08); IF no record of the period is flagged, the period is Finalised at the plan deadline. | UC:UC-13; SD:UC-13; AD:AD-UC-13; ASM:forecast cut-off; split from FR-03-03; BR-08 | Must | NC |
| F-04 | FR-04-01 | Sign in with hospital account | Hospital Staff | WHEN Hospital Staff submits valid credentials of an Active hospital account, NBSP SHALL establish an authenticated session scoped to that hospital, expose only hospital-authorised functions and open the screen requested by an email link, otherwise the blood request form (S-F01-01); IF the credentials are invalid, the account is not Active or it is not a hospital account, NBSP SHALL create no session and SHALL show one sign-in failure message. | UC:UC-06; SD:UC-06 | Must | EI |
| F-04 | FR-04-02 | Sign in with NBC account | NBC Blood Storage and Distribution Department, NBC Forecasting Analyst, NBC Operations | WHEN an NBC user submits valid credentials of an Active account with an NBC role, NBSP SHALL establish an authenticated session with the user role and department permissions and open the screen requested by an email link, otherwise the home screen of the role; IF the credentials are invalid, the account is not Active or it has no NBC role, NBSP SHALL create no session and SHALL show one sign-in failure message. WHEN the NBSP administrator runs the administrator script to create or deactivate an account, assign organisation and role, reset a password or change a configuration value, NBSP SHALL apply the change and log it (who, when, what); the script also starts a failed draft forecast again (FR-03-05). No screen in release 1 (W0 Table 3). | UC:UC-12; SD:UC-12; ADR-002; W0 Table 3 | Must | EI |
| F-04 | FR-04-03 | Enforce role-based authorisation | NBSP | WHEN an authenticated user invokes an NBSP function or data query, NBSP SHALL permit only actions and data scopes authorised for that user role and department. | derived: UC-06/09/12/13/15/16 | Must | NC |
| F-04 | FR-04-04 | Maintain audit trail for validation and forecast decisions | NBSP | WHEN a clinical-data or forecast decision is saved, NBSP SHALL append the actor, timestamp, prior value, final value/status and note to an audit record without overwriting earlier history. | UC:UC-13/14/15; ASM:version history | Must | NC |
| F-04 | FR-04-05 | Operate deployment and regression-test gate | NBSP | WHEN a new NBSP release is promoted, the delivery pipeline SHALL run the defined automated unit, integration and smoke tests and SHALL block promotion if a critical test fails. | Method:C4 hidden tech; derived:all UCs | Should | NC |

## L3 work items

| L3 ID | L2 ID | Layer | L3 work item | Size | Base hours | EARS precise? | Hidden work? |
|---|---|---|---|---|---|---|---|
| FR-01-01-FE | FR-01-01 | FE | Portal form for blood product, blood type, bag volume, quantity, urgency, needed-by, contact, optional reason and submit action | M | 8 | Yes | No |
| FR-01-01-BE | FR-01-01 | BE | Validate request payload (blood product, blood type, bag volume, quantity and its maximum, urgency, needed-by, contact; BR-01, BR-10); create Pending request (the NBC queue reads Pending requests, no separate queue record) | M | 8 | Yes | No |
| FR-01-02-FE | FR-01-02 | FE | NBC request-queue screen with urgency/status display | S | 4 | Yes | No |
| FR-01-02-BE | FR-01-02 | BE | Authorised pending-request query and urgency/submission-time ordering | M | 8 | Yes | No |
| FR-01-03-FE | FR-01-03 | FE | Approve-and-dispatch screen: available-blood view for the requested bag volume, FEFO unit selection, unit IDs shown for the issue in the Blood Management Software, ETA and validation feedback | M | 8 | Yes | No |
| FR-01-03-BE | FR-01-03 | BE | Revalidate request, ETA and requested quantity (BR-04); leave out units already in an NBSP shipment, when the units are proposed and again at submit, with one unit ID per shipment enforced by the database so two concurrent dispatches cannot take the same unit; persist shipment with unit IDs; update request to Dispatched | L | 16 | Yes | No |
| FR-01-03-INT | FR-01-03 | INT | Read available NBC units from the Blood Management Software API (read only) when the request is opened and again at submit; handle timeout | M | 8 | Yes | Yes |
| FR-01-04-FE | FR-01-04 | FE | Hospital My Requests list with status and Not approved reason; shipment-detail panel with unit volume, expiry, ETA and status | M | 8 | Yes | No |
| FR-01-04-BE | FR-01-04 | BE | Read the hospital's requests and authorised shipment details with assigned unit metadata | S | 4 | Yes | No |
| FR-01-05-FE | FR-01-05 | FE | Confirm Received action and result state | S | 4 | Yes | No |
| FR-01-05-BE | FR-01-05 | BE | Atomically mark shipment Received and add units to hospital inventory as lots (blood type, product, expiry date) | M | 8 | Yes | No |
| FR-01-06-FE | FR-01-06 | FE | Show a reason per invalid field and keep entered values so the user can correct and resubmit | S | 4 | Yes | No |
| FR-01-06-BE | FR-01-06 | BE | Enforce allowed values and mandatory fields for blood product, blood type, quantity, urgency, needed-by and contact; return a reason per invalid field | S | 4 | Yes | Yes |
| FR-01-07-BE | FR-01-07 | BE | Check shipment status is Dispatched before marking Received; reject a repeat confirmation so units are never added twice | S | 4 | Yes | Yes |
| FR-01-08-FE | FR-01-08 | FE | Display insufficient-stock reason with the number of eligible units, prevent dispatch confirmation and offer Not approve with reason "No eligible stock" | S | 4 | Yes | No |
| FR-01-08-BE | FR-01-08 | BE | Compare available eligible units (type, product, volume; units already in an NBSP shipment left out, BR-04) with the requested quantity before dispatch; keep the order Pending and inventory unchanged; on confirmation set Not approved with reason No eligible stock and the available count | S | 4 | Yes | Yes |
| FR-01-09-FE | FR-01-09 | FE | Provide non-approval action and reason entry (Request data incorrect, Cancelled by hospital, Other with note) for the NBC Blood Storage and Distribution Department | S | 4 | Yes | No |
| FR-01-09-BE | FR-01-09 | BE | Set the order Not approved and store the reason; prevent further allocation and dispatch | S | 4 | Yes | Yes |
| FR-02-01-FE | FR-02-01 | FE | Usage/discard entry form with blood type, product, quantity, usage date, status and reason | M | 8 | Yes | No |
| FR-02-01-BE | FR-02-01 | BE | Validate usage (BR-12); deduct hospital inventory per lot, earliest expiry first, from the lots BR-09 allows (Discarded-Expired: expired lots; other records: lots not expired on the usage date); append usage/discard history | M | 8 | Yes | No |
| FR-02-02-FE | FR-02-02 | FE | Role-scoped inventory dashboard with hospital/blood-type filters, sync timestamp, stale-inventory label and expired-not-discarded row | M | 8 | Yes | No |
| FR-02-02-BE | FR-02-02 | BE | Aggregate authorised hospital/NBC inventory, leave expired lots out of available stock, and expose latest sync timestamp and stale flag | M | 8 | Yes | No |
| FR-02-03-FE | FR-02-03 | FE | Near-expiry unit list with storage location and days-remaining display | S | 4 | No | No |
| FR-02-03-BE | FR-02-03 | BE | Query eligible units, calculate remaining days and sort by expiry | M | 8 | No | No |
| FR-02-04-FE | FR-02-04 | FE | In-app alert badge and banner on the inventory dashboard, with alert detail | S | 4 | Yes | No |
| FR-02-04-BE | FR-02-04 | BE | Threshold comparison after each successful sync; one Open alert per blood type, Resolved on recovery; email to recipients through FR-03-06-INT | M | 8 | Yes | Yes |
| FR-02-05-BE | FR-02-05 | BE | Map, validate (reject the whole reply on any invalid row) and timestamp the unit-level synchronised NBC inventory snapshot | S | 4 | Yes | Yes |
| FR-02-05-INT | FR-02-05 | INT | Scheduled connector (ADR-004) to read NBC inventory from Blood Management Software with configured interval and timeout | M | 8 | Yes | Yes |
| FR-02-06-FE | FR-02-06 | FE | Show the reason and keep entered values so the user can correct and resubmit the usage record | S | 4 | Yes | No |
| FR-02-06-BE | FR-02-06 | BE | Check BR-12 values and the quantity the record may use (lots allowed by BR-09) before deducting; return the reason | S | 4 | Yes | No |
| FR-02-07-FE | FR-02-07 | FE | Opening balance and stock count tab on the blood usage screen (quantity and earliest expiry date per blood type and product; count table pre-filled with the recorded stock and a difference column; reason for a stock count), with the reason for an invalid entry | M | 8 | Yes | No |
| FR-02-07-BE | FR-02-07 | BE | Validate and store the opening balance as lots (also used by the go-live import of opening balances, W5 question 7); for a stock count, compare with recorded inventory, add or deduct lots (FEFO) and store an inventory adjustment kept apart from usage history | M | 8 | Yes | No |
| FR-03-01-FE | FR-03-01 | FE | Demand-plan form for surgery or periodic transfusion (daily total per date, blood type and product; periodic: patients and cycle); show the reason and keep entered values when the plan is invalid | M | 8 | Yes | No |
| FR-03-01-BE | FR-03-01 | BE | Validate (BR-11: fields, date window, plan deadline) and store or replace the daily demand line as forecasting input | M | 8 | Yes | No |
| FR-03-02-FE | FR-03-02 | FE | Analyst demand-data view with filters, flags and reason display | M | 8 | Yes | No |
| FR-03-02-BE | FR-03-02 | BE | Aggregate usage/patient/schedule data; run the configured anomaly rules for the whole period at the plan deadline (Scheduler job, ADR-004) and store the flags | L | 16 | Yes | No |
| FR-03-03-FE | FR-03-03 | FE | Analyst actions: Accept, Exclude, Request Verification (hidden once used) and note; hospital response and prior value shown | S | 4 | Yes | No |
| FR-03-03-BE | FR-03-03 | BE | Persist validation status with analyst and time; create verification request (once per record) and email the hospital through FR-03-06-INT; return the record to review when the verification result arrives | M | 8 | Yes | No |
| FR-03-04-FE | FR-03-04 | FE | Hospital verification-request view and confirm/correct/supplement form (note that a correction updates forecast data only); error state keeping entered data; read-only Overdue state | M | 8 | Yes | No |
| FR-03-04-BE | FR-03-04 | BE | Persist response/change history; set Responded, or Overdue by deadline job (ADR-004); email the analyst through FR-03-06-INT | M | 8 | Yes | No |
| FR-03-05-BE | FR-03-05 | BE | Forecast-cycle orchestration on period Finalised: load the period's demand data except Excluded records and allocation history; store Draft version; list skipped hospitals; model-error handling (no draft, log, notice, retry until the review deadline) | M | 8 | Yes | Yes |
| FR-03-05-INT | FR-03-05 | INT | Invoke the active deployed forecast model and capture model output/version | M | 8 | Yes | Yes |
| FR-03-06-FE | FR-03-06 | FE | Forecast-review workspace for Normal/Needs Review, multi-select, adjustments and reasons, Publish button with enable rule | M | 8 | Yes | No |
| FR-03-06-BE | FR-03-06 | BE | Apply approvals/rejections (single and multi-select), Publish guard, immutable publication versioning and decision lock, review audit, review-deadline reminder and notices | M | 8 | Yes | No |
| FR-03-06-INT | FR-03-06 | INT | Email-service integration used by every notice of NBSP (ADR-006): provider connection, Vietnamese templates, retry and send log; FR-02-04, FR-03-03, FR-03-04, FR-03-05 and the FR-03-06 reminder send through it | S | 4 | Yes | Yes |
| FR-03-07-FE | FR-03-07 | FE | Read-only validated-forecast dashboard with scope (NBC-wide or hospital), blood group and period filters and inventory context | M | 8 | Yes | No |
| FR-03-07-BE | FR-03-07 | BE | Query approved forecast, accuracy and current inventory; previous-period fallback, stale-inventory flag and no-result state | M | 8 | Yes | No |
| FR-03-08-BE | FR-03-08 | BE | Apply cut-off rule: exclude and flag unresolved records; set the period Finalised | S | 4 | Yes | Yes |
| FR-04-01-FE | FR-04-01 | FE | Hospital sign-in screen, one failure message, return to the screen requested by an email link | S | 4 | Yes | No |
| FR-04-01-BE | FR-04-01 | BE | Credential, Active-account and account-type check; hospital-scoped session creation | M | 8 | Yes | No |
| FR-04-02-FE | FR-04-02 | FE | NBC sign-in screen, one failure message, return to the screen requested by an email link | S | 4 | Yes | No |
| FR-04-02-BE | FR-04-02 | BE | Credential, Active-account and NBC-role check; role/department session creation; administrator script for accounts (create, assign organisation and role, deactivate, reset password), configuration values and re-run of a failed draft forecast, every change logged (W0 Table 3, ADR-002) | M | 8 | Yes | Yes |
| FR-04-03-BE | FR-04-03 | BE | Central role, department and data-scope permission checks on protected endpoints | M | 8 | Yes | Yes |
| FR-04-04-BE | FR-04-04 | BE | Append-only audit records for validation decisions, verification, forecast review and publication decisions | M | 8 | Yes | Yes |
| FR-04-05-INT | FR-04-05 | INT | CI/CD packaging, automated regression/integration tests and promotion gate | M | 8 | Yes | Yes |

29 L2 functions, 55 L3 work items, 376 base hours. No row is above the 16-hour ceiling.

NC rows (FR-01-06, FR-01-07, FR-01-08, FR-01-09 ...) score zero function points but carry real work: that gap is why the function-point count is only a cross-check.

## Change log

03/12/2026: aligned with the activity diagrams (AD-UC-01 v0.5, 03 v0.2, 04 v0.3, 05 v0.3, 08 v0.7, 11 v1.1, 13 v0.9, 14 v1.1, 15 v1.4, 17 v0.5). No ID, priority, size or hour changed.

| L2 ID | Change | Source |
|---|---|---|
| FR-01-01 | Contact name and phone, optional reason, BR-01/BR-10 named | AD-UC-01 trigger |
| FR-01-03 | Available units read from BMS before the decision; selected units = requested quantity (BR-04) | AD-UC-08 s1, b1, d1 |
| FR-01-05 | Received units added as lots with expiry dates (needed by BR-09) | AD-UC-04 BR-09 |
| FR-01-08 | Order stays Pending until the Dept records Not approved "No eligible stock"; EARS precise → Yes | AD-UC-08 [not enough] |
| FR-01-09 | State name Not approved, reason shown to hospital; EARS precise → Yes | AD-UC-08 s3, o2 |
| FR-02-01 | Blood product added; deduction earliest-expiry lot first (BR-09) | AD-UC-04 a1, s1 |
| FR-02-02 | Stale-inventory label | AD-UC-17 open question 4 |
| FR-02-04 | "after a successful synchronisation" | AD-UC-11, AD-UC-17 |
| FR-02-05 | Configured interval, timeout = failure, whole reply rejected, threshold check runs only on success | AD-UC-17 |
| FR-02-07 | Entered once, one lot per blood type with earliest expiry date | AD-UC-04 precondition |
| FR-03-01 | Periodic transfusion: number of patients and cycle | AD-UC-05 a2 |
| FR-03-02, 03, 06 | Actor "NBC Forecasting Analyst" (Inputs check finding 5) | activity-index |
| FR-03-03 | EARS v4: decision on verification result, verification once per record. **Re-approval needed** (AD-UC-13 questions 12, 13) | AD-UC-13 |
| FR-03-04 | Required fields check, Responded state, no response after Overdue | AD-UC-14 d2, s1, t1 |
| FR-03-05 | Trigger FR-03-08; model error / no active model | AD-UC-15 failure end state (a) |
| FR-03-06 | Explicit Publish, Publish rule, decision lock, earlier versions kept, reminder, no automatic publication | AD-UC-15 a6, s5, reading notes |

04/12/2026: review against the frozen use cases, sequence diagrams and activity diagrams (no use case, SD or AD changed). No ID, priority, size or hour changed; totals stay 29 L2, 54 L3, 356 base hours. Risk: FR-02-07-BE (stock count) may need more than 4 h; re-estimate in DBIZ3 before it is built.

| L2 ID | Change | Why |
|---|---|---|
| FR-01-01 | Bag volume (250, 350, 450 ml or Any) | BR-01: release 1 accepts every bag volume, not only 350 ml |
| FR-01-03 | Read only: no reservation and no release in the BMS; BMS read again at submit; unit IDs shown for the issue in the BMS; ETA in the future; trace BR-02, BR-09 | Use Case Diagram note and AD-UC-08 / SD-UC-08: NBSP never writes to the BMS |
| FR-01-04 | My Requests list with status and Not approved reason | No message is sent to the hospital (W0 Table 3); this list is where the hospital learns the outcome |
| FR-01-05 | Lots keep the bag volume | BR-01 |
| FR-01-08 | Sets Not approved "No eligible stock" itself, with the number of eligible units | A Must function no longer depends on FR-01-09 (Should); partial dispatch stays Won't-have (W0 Table 3) |
| FR-01-09 | Other reasons only | Split with FR-01-08 |
| FR-02-01, FR-02-06 | BR-12 values; a Used record takes only lots not expired on the usage date | Expired blood is never recorded as transfused (BR-09) |
| FR-02-02 | Expired lots not recorded as Discarded are left out of available stock and shown separately | Available stock matches the units that can be used |
| FR-02-03 | Storage location | SD-UC-10 |
| FR-02-05 | Unit-level snapshot; threshold call moved to FR-02-04 | UC-10 needs unit data; a Must function no longer depends on FR-02-04 (Could) |
| FR-02-07 | Opening balance and stock count; NBC units only; difference stored as an inventory adjustment | Replaces a use case for correcting usage records; covers wrong records, outages and expired units (W0 Table 3) |
| FR-03-01 | Plan deadline; a second entry replaces the first | BR-11 |
| FR-03-02 | Review after the plan deadline; source of transfusion-patient counts | BR-11; SD-UC-13 uses the counts |
| FR-03-03 | Analyst and time stored; EARS v4 approved | AD-UC-13 questions 12, 13 |
| FR-03-04 | A correction changes forecast data only, not usage history or inventory | Inventory is corrected with a stock count (FR-02-07) |
| FR-03-05 | Input = period data except Excluded records; one value per hospital and NBC-wide, date, blood group and product; skipped hospitals | Unflagged records have no Accepted status; SD-UC-15 and ADR-005 |
| FR-03-07 | NBC-wide scope | SD-UC-16 |
| FR-03-08 | Counted over the whole period (all hospitals and blood groups) | Finishing one hospital does not close the period |
| FR-04-01, FR-04-02 | Active account and account-type check, one failure message, return to the email-link screen | SD-UC-06 v2.1, SD-UC-12 |
| L3 rows | Email-service integration recorded as hidden work in FR-02-04-BE, FR-03-03-BE, FR-03-04-BE | Architecture open point 10 |

04/12/2026 (cost review): sizes and rows changed after the document review; W2, W4, W5 and W6 recalculated.

| L3 ID | Change | Why |
|---|---|---|
| FR-01-04-FE | S 4 h → M 8 h | The screen now has the My Requests list with every status and the Not approved reason, besides the shipment detail |
| FR-02-07-FE, FR-02-07-BE | S 4 h → M 8 h each | Stock count added (pre-filled count table, difference, reason, add or deduct lots, inventory adjustment); BE also serves the go-live import |
| FR-03-06-INT | New row, S 4 h, Must, hidden work | Email integration was only hidden work inside Could and Should rows, while the Must functions FR-03-05 and FR-03-06 also send email. FR-03-06 is the Must function with the reminder; the BE rows of FR-02-04, FR-03-03 and FR-03-04 now send through this row |
| FR-04-02-BE | S 4 h → M 8 h, hidden work | Administrator script for accounts and configuration (no screen in release 1, W0 Table 3); NBSP signs users in itself (ADR-002), so passwords can only be set through it |
| FR-01-08, FR-01-09 (W2 only) | Verification factor 0.40 → 0.15 | W1 already marks their EARS precise; W2 still used the vague factor |

Totals: 29 L2, 55 L3, 376 base hours (was 54 L3, 356 h).

04/12/2026 (logic review, option A): no ID, priority, size or hour changed; totals stay 29 L2, 55 L3, 376 base hours.

| L2 ID | Change | Why |
|---|---|---|
| FR-03-02, FR-03-08 | Flags of the whole period computed at the plan deadline; the period is Finalised only after the plan deadline, when every flagged record of the period is decided, or at the cut-off | The analyst opens one hospital at a time, so NBSP could not know the flags of hospitals not yet opened; a period could be closed before all plans were in. AD-UC-13 and SD-UC-13 text aligned |
| FR-03-05 | Draft runs as a background job when the period is Finalised; retry after a model failure until the review deadline; administrator re-run | A failed run left the period without a forecast (AD-UC-15 question 3) |
| FR-03-03 | Verification offered only when FR-03-04 is delivered | FR-03-04 is Could; without it no hospital can answer |
| FR-01-05, FR-02-07 | Hospital stock per blood type and product, without bag volume | Usage records have no bag volume, so per-volume stock would drift |
| FR-02-01, FR-02-06 | BR-09 refined: Discarded with reason Expired takes expired lots; every other record takes lots not expired | Expired-stock and wastage figures stay correct |
| FR-02-07 | Count compared with lots not expired | Expired units are recorded as Discarded (Expired), not hidden in a count adjustment |
| FR-04-02 | Script logs its own changes; re-runs a failed draft | FR-04-04 (audit) is Could |


04/12/2026 (definition of the demand data of a period): no ID, priority, size or hour changed; totals stay 29 L2, 55 L3, 376 base hours.

| L2 ID | Change | Why |
|---|---|---|
| FR-03-05 | "demand data of that period (BR-11)" | W0 BR-11 now defines the demand data of a period: plan lines dated in the period, and usage records assigned to a period by the time they are saved, so a usage record entered late never reopens a Finalised period |

Risk: FR-03-02-BE already sits at the 16-hour ceiling and now also assigns usage records to periods by the time they are saved; re-estimate it in DBIZ3 before it is built (split the row if it goes above 16 h).

04/12/2026 (units already in an NBSP shipment): no ID, priority, size or hour changed; totals stay 29 L2, 55 L3, 376 base hours.

| L2 ID | Change | Why |
|---|---|---|
| FR-01-03 | Units already in an NBSP shipment are left out when units are proposed and again at submit; IF clause "already in another NBSP shipment" | The Dept issues the units in the BMS only after the dispatch in NBSP (W5 question 11), so the BMS still lists them as available in between and the second BMS read cannot refuse them. BR-04 extended. S-F01-04 already draws the error "unit taken by another request" |
| FR-01-08 | Eligible units counted as in BR-04 | The shortage count must not include units already dispatched in NBSP |

Risk: FR-01-03-BE already sits at the 16-hour ceiling and now also checks the units of other NBSP shipments; re-estimate it in DBIZ3 before it is built (split the row if it goes above 16 h).

04/12/2026 (verification deadline): no ID, priority, size or hour changed; totals stay 29 L2, 55 L3, 376 base hours.

| L2 ID | Change | Why |
|---|---|---|
| FR-03-04 | Deadline = configured duration or the forecast cut-off of the period, whichever comes first (BR-11) | No verification request may still be Open after the cut-off, when its record is excluded (BR-08); closes AD-UC-13 question 15 and AD-UC-14 question 6 |
