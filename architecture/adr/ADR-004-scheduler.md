# ADR-004: Add a scheduler for timed jobs

> DBIZ 2 – Group C. NBSP architecture decision. Back to [Architecture](../architecture.md).

| Field | Value |
|---|---|
| Status | Accepted (r2 accepted 2026-12-04) |
| Date | 2026-11-19 (architecture v1) |
| Last revision | r2.2, 2026-12-04 |
| Related | [ADR-003](ADR-003-bms-integration.md), [ADR-005](ADR-005-forecast-model-outside.md), [ADR-009](ADR-009-bms-failure-emergency-fallback.md); SyR-13, SyR-16 |

## Context

Several jobs in NBSP start with nobody clicking anything: the periodic inventory sync (UC-17), the
threshold check after each sync (UC-11, FR-02-04) and the draft forecast once demand data is
finalised (FR-03-05). Two more rules are driven by time and are Must FRs: a verification request
becomes Overdue at its deadline (FR-03-04), and the validation period closes at the forecast
cut-off (FR-03-08). The Use Case Diagram note on UC-15 says draft forecasts come from a background
job that is not a use case (open point 7 in [Architecture](../architecture.md#6-open-points)).

## Decision

Add a Scheduler in the business layer. It starts the inventory sync through the BMS adapter, and
the forecast generation in the Forecast service. The threshold check in the Inventory service is
called by the sync itself, in the same run, after each valid sync (SD-UC-11, SD-UC-17); it is not
a separate Scheduler job.

**r2 amendment (Accepted 2026-12-04).** The Scheduler also starts:

1. the **Overdue check** in the Forecast service at each verification deadline (FR-03-04);
2. the **cut-off job** in the Forecast service at the forecast cut-off, which excludes unresolved
   records and marks the period Finalised (FR-03-08); the draft forecast (FR-03-05) runs after it;
3. the **forecast review reminder** in the Forecast service: a reminder to the Analyst before the review deadline, and a notice to the Analyst and NBC Operations at the deadline if the batch is not published (FR-03-06, AD-UC-15). It never publishes.

Every job is idempotent (running it twice gives the same result), records its start, end and
outcome, and, when several instances of the deployable run, executes on one instance only (a lock
row in the database).

## Alternatives considered

| Option | Why not chosen |
|---|---|
| Operating-system cron calling NBSP endpoints | Schedule lives outside the code and the test gate; job history and locking must be built anyway. |
| Check the rules when a user opens a screen ("lazy" Overdue and cut-off) | The forecast would not start if nobody opens a screen; Overdue notices would be late. |
| Separate job service or workflow engine | One more deployable and data store, against [ADR-007](ADR-007-modular-monolith.md); the number of jobs is small. |

## Consequences

- UC-17, UC-11, FR-03-05 and FR-03-08 have no screen of their own; their results appear on
  S-F02-02, S-F03-02 and S-F03-04 or by notification (Screen List, "What is deliberately not a
  screen").
- The sync interval, the forecast trigger time, the verification deadline, the cut-off and the
  forecast review deadline are configuration values (W0 Table 3), set by the NBSP administrator.
- W1 already covers the job logic (FR-02-05-INT, FR-02-04-BE, FR-03-05-BE, FR-03-08-BE). The
  scheduler frame itself (locking, job log) is hidden work inside those rows.
- Open point 7 is closed.

## Revision history

| Rev | Date | Change |
|---|---|---|
| r1 | 2026-11-19 | Decision accepted: sync, threshold check, draft forecast. Overdue and cut-off named only as candidates. |
| r2 | 2026-11-29 | **Proposed:** Overdue check, cut-off job and reservation reconciliation added as Scheduler jobs; job rules (idempotent, logged, single instance). Alternatives added. |
| r2.1 | 2026-12-02 | **Proposed:** forecast review reminder added as a Scheduler job (item 4). |
| r2.2 | 2026-12-04 | r2 **accepted** (the frozen SD-UC-13 and SD-UC-14 and W1 FR-03-04, FR-03-06, FR-03-08 rely on it). Reservation reconciliation withdrawn (ADR-003 r3, ADR-009 r2). Threshold check described as called by the sync in the same run. |
