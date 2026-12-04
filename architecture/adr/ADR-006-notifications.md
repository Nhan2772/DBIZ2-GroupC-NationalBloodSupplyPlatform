# ADR-006: Send notifications by email through an external email service, with in-app entry points

> DBIZ 2 – Group C. NBSP architecture decision. Back to [Architecture](../architecture.md).

| Field | Value |
|---|---|
| Status | Accepted; r2 clarification **Proposed** |
| Date | 2026-11-19 (architecture v1) |
| Last revision | r2.1, 2026-12-04 |
| Related | [ADR-004](ADR-004-scheduler.md), [ADR-008](ADR-008-hosting-data-protection.md); SyR-07, SyR-12; NFR-06 |

## Context

NBSP must reach users who are not looking at the app: below-threshold alerts for the Dept and NBC
Operations (UC-11), verification requests to hospitals (UC-13, UC-14), the answers and Overdue
notices back to the analyst (FR-03-04), and the "draft forecast ready" notice (FR-03-05). Running a
mail server is outside the team's scope. The Screen List and UI Conventions (OQ-03) decided that
NBSP has **no notification centre and no menu badge**, so "in-app" needs a precise meaning.

## Decision

All notifications go through one Notification adapter and are sent by email through an external
email service.

**r2 clarification (Proposed): what "in-app" means.** NBSP has no inbox. A notification is visible
in the app only where its subject already lives:

| Notification | Email to | Visible in the app as |
|---|---|---|
| Below-threshold alert (FR-02-04) | Dept, NBC Operations | Banner and "Dưới ngưỡng" badge on S-F02-02 |
| Verification request (FR-03-03) | Hospital Staff of that hospital | Open request in the list of S-F03-03 |
| Verification answered or Overdue (FR-03-04) | Forecasting Analyst | Record status on S-F03-02 |
| Draft forecast ready (FR-03-05) | Forecasting Analyst | Draft batch on S-F03-04 |
| Draft could not be generated (FR-03-05) | Forecasting Analyst | No draft batch on S-F03-04 |
| Forecast review reminder, and review deadline passed without Publish (FR-03-06) | Forecasting Analyst; at the deadline also NBC Operations | Draft batch on S-F03-04 |

**Not notified in release 1.** Hospitals get no message when a request is Dispatched or Not
approved (SD-UC-08); they read the status and the reason on S-F01-02. When an Emergency or Urgent
request is Not approved, the Dept phones the hospital (procedure outside NBSP, W0 Table 3).

Each email carries a short subject, the record ID and a link to the screen. It carries no patient
data (NBSP stores none, BR-11) and no stock figures, so a forwarded email leaks nothing that needs
a sign-in. Failed sends are retried by the adapter and logged.

## Alternatives considered

| Option | Why not chosen |
|---|---|
| Notification centre (bell icon and inbox) inside NBSP | Users who are not signed in would still miss it; adds a screen and read/unread state. Rejected in UI Conventions OQ-03. |
| Own mail server | Deliverability, spam reputation and operation are outside the team's scope. |
| SMS or Zalo messages | Per-message cost and a second provider; no use case needs it in release 1. Could be added behind the same adapter for Emergency cases later. |
| Notify hospitals on every status change (dispatch) | Hospitals already see status and shipment details in UC-02; decided not to notify (W0 Table 3). |

## Consequences

- Hospitals are not notified when a request is dispatched and get no low-stock alerts (W0 Table 3);
  they are notified of verification requests. Only the Forecast service and the Inventory service
  send notifications ([Architecture §4](../architecture.md#4-physical-design)).
- The email service is an external system, shown on Context Diagram v4.2
  ([Architecture §6](../architecture.md#6-open-points), point 9, closed).
- Email integration (templates, retries, bounce handling) is hidden work in W1 FR-02-04-BE,
  FR-03-03-BE and FR-03-04-BE, and the subscription sits inside the 12 % running cost of W6
  (point 10, closed).
- The email provider must meet the data rules of [ADR-008](ADR-008-hosting-data-protection.md);
  because emails hold no personal data beyond the recipient address, a provider outside Viet Nam
  is acceptable if NBC agrees.

## Revision history

| Rev | Date | Change |
|---|---|---|
| r1 | 2026-11-19 | Decision accepted: notifications in-app and by email. |
| r2 | 2026-11-29 | **Proposed:** "in-app" defined as the place of each subject (no inbox), email content rule, retry and logging. Title adjusted. Open consequences on the Context Diagram, W1 and W6 marked. Alternatives added. |
| r2.1 | 2026-12-04 | Table completed (draft not generated, review reminder and deadline notice); "not notified" paragraph with the phone procedure; consequences on the Context Diagram, W1 and W6 closed. Status of r2 unchanged (Proposed). |
