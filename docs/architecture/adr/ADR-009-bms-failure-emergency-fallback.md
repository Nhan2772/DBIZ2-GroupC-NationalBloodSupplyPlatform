# ADR-009: Keep Emergency requests moving during a BMS or NBSP outage

> DBIZ 2 – Group C. NBSP architecture decision. Back to [Architecture](../architecture.md).

| Field | Value |
|---|---|
| Status | **Proposed** |
| Date | 29/11/2026 (architecture v3) |
| Last revision | r2, 04/12/2026 (reservation cases removed; outage recorded with existing functions) |
| Related | [ADR-003](ADR-003-bms-integration.md), [ADR-006](ADR-006-notifications.md); StR-10, SyR-04; FR-01-03, FR-01-08, FR-01-09, FR-02-07 |

## Context

[ADR-003](ADR-003-bms-integration.md) r3 makes NBSP read the BMS only: the available units are read
when the Dept opens a request and again when it dispatches, and dispatch is blocked when the BMS
does not answer (FR-01-03). Since NBSP reserves nothing in the BMS, there is no unknown reservation
and no failed release to reconcile (the cases 1 and 2 of r1 are gone).

One case is left: during an **outage** of the BMS or of NBSP, every dispatch in NBSP is blocked,
including **Emergency** requests (BR-01). Blood for an Emergency cannot wait for the system to come
back.

## Decision (Proposed)

1. **During the outage** the Dept handles an Emergency request by phone and the BMS directly, or
   by the NBC paper procedure if the BMS is down too, as NBC does today. The error state of
   S-F01-04 links to the NBC outage procedure.
2. **After recovery** the outage is recorded with functions that already exist, so no new use case
   or FR is needed (W0 Table 3):
   - if the hospital had submitted the request in NBSP, the Dept records it as Not approved with
     reason Other and the note "delivered outside NBSP during an outage" (FR-01-09);
   - the hospital adds the units it received to its stock with a stock count, reason "Received
     outside NBSP during an outage" (FR-02-07, BR-12).

The request history then shows the outage in the note, and the hospital inventory stays correct.

## Alternatives considered

| Option | Why not chosen |
|---|---|
| A "manual dispatch" record in NBSP (r1, proposed FR-01-10) | Adds an alternative path to the frozen UC-08 flow, a new FR and two screens for a rare case; the stock count and the Not approved note give the same history. |
| Queue the dispatch and send it when the BMS is back | Emergency blood cannot wait, and the units may be gone when the queue runs. |
| Dispatch from the NBSP snapshot without reading the BMS | The same unit could go to two hospitals; the BMS stops being the source of record. |
| Accept the risk with no fallback | A blocked Emergency request is a patient-safety risk. NBC still has its manual procedure; NBSP only needs to record what happened. |

## Consequences

- No new W1 row; W2 and W5 are unchanged. The outage path uses FR-01-09 (Should) and FR-02-07
  (Should).
- NBC must write down its outage procedure for Emergency requests; NBSP links to it from the error
  state of S-F01-04.
- Dispatches made during an outage are not counted in NBSP's allocation history (they appear as
  Not approved with the outage note); the forecast for that period may be slightly low.

## Revision history

| Rev | Date | Change |
|---|---|---|
| r1 | 29/11/2026 | **Proposed** in architecture v3: idempotent reservation, unknown result, reconciliation job, manual dispatch record (FR-01-10). |
| r2 | 04/12/2026 | **Proposed:** reservation cases removed (ADR-003 r3, NBSP reads only); manual dispatch record replaced by Not approved "Other" and a hospital stock count; reconciliation job withdrawn from ADR-004. |
