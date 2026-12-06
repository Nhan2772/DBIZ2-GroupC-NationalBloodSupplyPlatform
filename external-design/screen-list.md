# Screen List: NBSP (National Blood Supply Chain Platform)

 
Screen ID pattern: `S-<feature>-<nn>`. Screen spec path pattern: `screens/s-fxx-nn/screen-spec-s-fxx-nn.md`, images in `screens/s-fxx-nn/img/`; a path in the table whose file does not exist yet is the planned location. The ID takes the feature that owns the use case, even when
two actors share the screen. `S-F00-<nn>` is kept for a screen that belongs to no feature (none yet).

**12 screens.** `S-F03-01` was withdrawn on 21/11/2026: its use case (UC-05) is a tab of `S-F02-01` (team decision, S-F02-01 spec v2.0). The ID stays in the table, marked withdrawn, and is not reused.

**Home screen after sign-in, one per role** (FR-04-01, FR-04-02; `S-F04-01` spec, interactions 5 to 8): Hospital Staff `S-F01-01`, NBC Blood Storage and Distribution Department `S-F01-03`, NBC Forecasting Analyst `S-F03-02`, NBC Operations `S-F03-05`. A sign-in started from an email link opens the screen of that link instead. Every other screen is reached through the menu, a link on another screen or an email.
 
| Screen ID | Screen name | Actor | Feature | Shown when (purpose) | Entry points | Use cases / FRs served | Priority | Screen spec |
|---|---|---|---|---|---|---|---|---|
| S-F04-01 | Sign in | Hospital Staff, NBC Blood Storage and Distribution Department, NBC Forecasting Analyst, NBC Operations | F-04 | First visit, or session expired; hospital and NBC accounts sign in here | Any link while signed out | UC-06, UC-12 · FR-04-01, FR-04-02 | Must | `screens/s-f04-01/screen-spec-s-f04-01.md` |
| S-F01-01 | Blood request form | Hospital Staff | F-01 | Hospital Staff needs blood: enters blood product, blood type, bag volume, quantity, urgency, needed-by date and time and a contact person, and submits (BR-01, BR-10) | Home after sign in (Hospital Staff); menu | UC-01 · FR-01-01, FR-01-06 | Must | `screens/s-f01-01/screen-spec-s-f01-01.md` |
| S-F01-02 | Shipment details | Hospital Staff | F-01 | Hospital Staff sees the list of the hospital's requests with their status (Pending, Dispatched, Received, Not approved with its reason, and for No eligible stock the number of eligible units), opens one, sees the shipment details once Dispatched and confirms that the blood arrived. The list is part of FR-01-04 (see note below) | Menu; success state of S-F01-01 | UC-02, UC-03 · FR-01-04, FR-01-05, FR-01-07 | Must | `screens/s-f01-02/screen-spec-s-f01-02.md` |
| S-F01-03 | Request queue | NBC Blood Storage and Distribution Department | F-01 | NBC staff looks at pending blood requests within their scope, by urgency and status | Home after sign in (NBC Dept); menu | UC-07 · FR-01-02 | Must | `screens/s-f01-03/screen-spec-s-f01-03.md` |
| S-F01-04 | Order review and dispatch | NBC Blood Storage and Distribution Department | F-01 | NBC staff opens one request, checks eligible stock (units already in an NBSP shipment left out, BR-04), then approves and dispatches or does not approve | S-F01-03 | UC-08 · FR-01-03, FR-01-08, FR-01-09 | Must | `screens/s-f01-04/screen-spec-s-f01-04.md` |
| S-F02-01 | Blood usage and demand record | Hospital Staff | F-02 (also serves F-03) | Hospital Staff records what the hospital has to record (Hospital Staff Flow 2), on three tabs: "Sử dụng máu" (UC-04), "Nhu cầu theo kế hoạch" (UC-05, daily totals, BR-11) and "Số dư đầu kỳ / Kiểm kê" (FR-02-07: opening balance first, then stock counts with a reason, per blood type and product, quantity and earliest expiry date; NBC units only; the difference is stored as an inventory adjustment). A quantity above the configured maximum per record is refused (BR-12) | Menu "Sử dụng & nhu cầu máu" | UC-04, UC-05 · FR-02-01, FR-02-06, FR-02-07, FR-03-01 | Must | `screens/s-f02-01/screen-spec-s-f02-01.md` |
| S-F02-02 | Inventory dashboard | Hospital Staff, NBC Blood Storage and Distribution Department, NBC Operations | F-02 | A user checks blood stock; the content depends on the role | Menu; success state of S-F02-01 ("Xem tổng quan tồn kho"); below-threshold alert email (only when FR-02-04, Could, is delivered) | UC-09 · FR-02-02 | Should | `screens/s-f02-02/screen-spec-s-f02-02.md` |
| S-F02-03 | Near-expiry units | NBC Blood Storage and Distribution Department | F-02 | NBC staff reviews units close to their expiry date | S-F02-02; menu (NBC) | UC-10 · FR-02-03 | Could | `screens/s-f02-03/screen-spec-s-f02-03.md` |
| S-F03-01 | ~~Blood demand log~~ (withdrawn 21/11/2026) | — | — | Merged into S-F02-01, tab "Nhu cầu theo kế hoạch" | — | UC-05 · FR-03-01 now on S-F02-01 | — | none (do not create) |
| S-F03-02 | Demand data review | NBC Forecasting Analyst | F-03 | After the plan deadline of a forecast period, the analyst reviews the demand data of that period (BR-11) with its anomaly flags and records a validation decision | Home after sign in (analyst); menu; verification-result email | UC-13 · FR-03-02, FR-03-03 | Should | `screens/S-F03-02/screen-spec-S-F03-02.md` |
| S-F03-03 | Verification response | Hospital Staff | F-03 | Hospital Staff answers a data-verification request raised by the analyst (Hospital Staff Flow 3) | Link in the verification email; menu | UC-14 · FR-03-04 | Could | `screens/s-f03-03/screen-spec-s-f03-03-2.md` |
| S-F03-04 | Forecast review and approval | NBC Forecasting Analyst | F-03 | The analyst checks the draft blood-demand forecast and approves it | Menu (analyst); emails: draft ready, draft could not be generated, review-deadline reminder (FR-03-05, FR-03-06) | UC-15 · FR-03-06 | Must | `screens/S-F03-04/screen-spec-S-F03-04.md` |
| S-F03-05 | Validated forecast | NBC Operations | F-03 | NBC Operations reads the approved forecast | Home after sign in (NBC Operations); menu; email that the forecast was not published by the review deadline (FR-03-06) | UC-16 · FR-03-07 | Must | `screens/s-f03-05/screen-spec-s-f03-05.md` |
 
Note on S-F01-02: the request list is not a separate FR. It is counted inside FR-01-04 (W1 FR-01-04-FE, M 8 h since W1 v3 of 04/12/2026; SD-UC-02 "open My Requests and select").

Note on priority: a screen takes the highest effective priority (W4) of the FRs it serves. S-F03-02 serves FR-03-02 and FR-03-03, both Should in W4, so the screen is Should (changed from Must on 04/12/2026).
 
## Modals and overlays
 
| Modal | Opened from screen | Purpose |
|---|---|---|
| Confirm approve & dispatch | S-F01-04 | Shows the request ID, the number and blood type of the selected units and the ETA, and asks the Dept to confirm; shows the unit IDs that the Dept issues in the Blood Management Software; on confirm NBSP reads the Blood Management Software again and refuses a unit that is no longer available there or is already in another NBSP shipment (BR-04), then sets the request to Dispatched; NBSP never writes to the BMS (FR-01-03, ADR-003, AD-UC-08 section 5) |
| Not approve request | S-F01-04 | When stock is short, the reason No eligible stock is preselected with the number of eligible units (FR-01-08); otherwise choose Request data incorrect, Cancelled by hospital or Other + note (FR-01-09). Confirm Not approved (BR-02) |
 
## What is deliberately not a screen
 
| Candidate | Why it is not a screen |
|---|---|
| "Request submitted" | Success state of S-F01-01 |
| "Invalid blood request" | Error state of S-F01-01 (FR-01-06): a reason per invalid field |
| "Shipment not Dispatched" | Error state of S-F01-02 (FR-01-07) |
| "Insufficient stock" | Error state of S-F01-04 (FR-01-08): dispatch is blocked |
| "Unit taken by another request" | Error state of S-F01-04 (FR-01-03, BR-04): the unit is refused and the Dept reselects; the request stays Pending |
| "Usage record rejected" | Error state of S-F02-01 (FR-02-06) |
| "Invalid demand plan" | Error state of S-F02-01, tab "Nhu cầu theo kế hoạch": nothing is saved and the reason is shown, including a date outside the allowed window or a forecast period whose plan deadline has passed (FR-03-01, IF clause; BR-11) |
| Receive below-threshold alert (UC-11) | Only when FR-02-04 (Could) is delivered. An email to the Dept and NBC Operations (the channel that reaches them). Inside NBSP only S-F02-02 shows it: a banner above the data and a "Dưới ngưỡng" badge on each affected blood-type tile; no badge on the menu and no alert centre (FR-02-04, ADR-006; W1 FR-02-04-FE) |
| Synchronise NBC inventory (UC-17) | Periodic job with the Blood Management Software, no user interface |
| Generate draft forecast (FR-03-05) | Triggered by the system when the period is Finalised, retried after a failure until the review deadline; the user only sees the result in S-F03-04, or an email when no draft could be generated |
| Close validation period (FR-03-08) | Triggered by the system, no user interface: the period is Finalised at the plan deadline when nothing is flagged, when the last flagged record of the period is decided, or at the forecast cut-off |
| Other timed jobs (ADR-004) | Flag run at the plan deadline (FR-03-02), Overdue check of verification requests (FR-03-04), review-deadline reminder and notice (FR-03-06): Scheduler jobs, no user interface; their results appear on S-F03-02, S-F03-03, S-F03-04 or by email |
| Enforce role-based authorisation (FR-04-03) | Cross-cutting rule applied on every screen |
| Audit trail (FR-04-04) | Recorded in the background; becomes a screen only if the team requires a viewer |

## Change log

| Date | Change | Why |
|---|---|---|
| 04/12/2026 | S-F03-01 marked withdrawn (12 screens); S-F02-01 renamed "Blood usage and demand record" and serves UC-05 and FR-03-01 | Team decision of 21/11/2026 recorded in the S-F02-01 spec v2.0 (open question 12) |
| 04/12/2026 | One home screen per role; "Home after sign in" removed from S-F01-02 and S-F02-02 | FR-04-01, FR-04-02; S-F04-01 spec open question 1 |
| 04/12/2026 | S-F03-02 Must → Should | W4: FR-03-02 and FR-03-03 are Should |
| 04/12/2026 | S-F02-01: a quantity above the configured maximum is refused, not confirmed | BR-12 |
| 04/12/2026 | Note on S-F01-02 updated (FR-01-04-FE M 8 h); S-F03-03 spec path is the actual file | W1 v3; repository |
| 04/12/2026 | BR-04 in S-F01-04 and the dispatch modal; new error row "Unit taken by another request"; FR-03-08 and FR-03-05 rows and a row for the other Scheduler jobs; email entry points of S-F03-04 and S-F03-05; alert entry marked Could | W0 BR-04, BR-11; W1 FR-03-02, FR-03-05, FR-03-06, FR-03-08; ADR-004; W4 FR-02-04 |
