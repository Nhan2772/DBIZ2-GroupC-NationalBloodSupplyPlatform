# ADR-009: Handle BMS reservation failures and keep Emergency requests moving during an outage

> DBIZ 2 – Group C. NBSP architecture decision. Back to [Architecture](../architecture.md).

| Field | Value |
|---|---|
| Status | **Proposed** |
| Date | 2026-11-29 (architecture v3) |
| Related | [ADR-003](ADR-003-bms-integration.md), [ADR-004](ADR-004-scheduler.md), [ADR-006](ADR-006-notifications.md); StR-10, SyR-04, SyR-18; FR-01-03 |

## Context

[ADR-003](ADR-003-bms-integration.md) reserves units with one call to the BMS, timeout 10 s, and
blocks dispatch when the BMS fails. Three cases are left open:

1. **Unknown result.** The call times out, but the BMS did reserve the units. NBSP shows an error
   and keeps the request Pending, while the units stay reserved in the BMS and cannot be used.
2. **Failed release.** NBSP reserved the units, could not save the shipment, and the release call
   also fails. The units again stay reserved.
3. **Outage.** When the BMS or NBSP is down, every dispatch is blocked, including **Emergency**
   requests (BR-01). Blood for an Emergency cannot wait for the system to come back.

## Decision (Proposed)

1. **Idempotent reservation.** The BMS adapter sends the request ID as the reservation reference.
   Before any new attempt for the same request, the adapter asks the BMS whether a reservation with
   that reference exists, and reuses it instead of reserving again. *Assumption to confirm with the
   BMS supplier: the API accepts a client reference or can be queried by one.*
2. **Unknown result.** After a timeout the dispatch attempt is stored as "reservation unknown"; the
   request stays Pending and the Dept sees that the result is being checked.
3. **Reconciliation job.** The Scheduler ([ADR-004](ADR-004-scheduler.md)) runs a reconciliation
   job every few minutes (interval configurable). For each "reservation unknown" attempt and each
   pending release, it asks the BMS for the reservation by reference:
   - reserved and a shipment is saved: nothing to do;
   - reserved and no shipment is saved: release it;
   - not reserved: close the attempt so the Dept can try again.

   A release that still fails after a set number of tries is sent by email to the Dept, which
   releases the units in the BMS by hand.
4. **Emergency fallback.** During an outage, the Dept handles an Emergency request by phone and the
   BMS directly (or the NBC paper procedure if the BMS is down too), as NBC does today. After
   recovery the Dept records the dispatch in NBSP as a **manual dispatch** with units, ETA and the
   reason "Outage". The request then moves to Dispatched and the hospital confirms receipt as usual,
   so the request history and hospital inventory stay complete (SyR-18). If the hospital could not
   submit the request in NBSP, it submits it after recovery and the Dept links the manual dispatch
   to it.

## Alternatives considered

| Option | Why not chosen |
|---|---|
| Retry the reservation automatically several times | Without a reference the BMS could reserve the units twice; the user waits longer. |
| Queue the dispatch and send it when the BMS is back | Emergency blood cannot wait, and the units may be gone when the queue runs. |
| Dispatch from the NBSP snapshot without a reservation | The same unit could go to two hospitals; the BMS stops being the source of record. |
| Accept the risk with no fallback | A blocked Emergency request is a patient-safety risk. NBC still has its manual procedure; NBSP only needs to record what happened. |

## Consequences

- **W1:** a new FR is needed, proposed FR-01-10 "Record manual dispatch after an outage" (FE and BE
  rows), plus an INT row for the reconciliation job ([Architecture §6](../architecture.md#6-open-points),
  point 8).
- The BMS supplier must confirm the reference or query feature before FR-01-03-INT is built; if it
  does not exist, the reconciliation job compares reserved units by request in the next sync
  instead.
- NBC must write down its outage procedure for Emergency requests; NBSP links to it from the error
  state of S-F01-04.
- The dispatch history shows which dispatches were manual, so reports can separate them.

## Revision history

| Rev | Date | Change |
|---|---|---|
| r1 | 2026-11-29 | **Proposed** in architecture v3. |
