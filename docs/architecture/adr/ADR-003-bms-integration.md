# ADR-003: Integrate with the Blood Management Software through one adapter

> DBIZ 2 – Group C. NBSP architecture decision. Back to [Architecture](../architecture.md).

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 19/11/2026 (architecture v1) |
| Last revision | r3.1, 04/12/2026 (units already in an NBSP shipment are left out at dispatch) |
| Related | [ADR-004](ADR-004-scheduler.md), [ADR-009](ADR-009-bms-failure-emergency-fallback.md); SyR-04, SyR-13; NFR-03 |

## Context

NBC inventory lives in its existing Blood Management Software (BMS); NBSP must not make NBC enter
stock twice (StR-06). Reading stock for dashboards and alerts is frequent and can tolerate a short
delay, but the units chosen for an order must match the stock at that moment. The Context Diagram used to say "real-time inventory
sync", while the Use Case Diagram said UC-09 reads periodically synced data (open point 5 in
[Architecture](../architecture.md#6-open-points), now closed).

## Decision

All traffic with the BMS goes through one BMS adapter, and **NBSP only reads from the BMS**.

- Stock for dashboards, the near-expiry list and alerts comes from a periodic sync into an NBSP
  inventory snapshot, per unit (UC-17, FR-02-05).
- The available units of an order are read directly from the BMS when the Dept opens the request
  and read again when it dispatches, so a unit issued in the meantime is refused (UC-08, FR-01-03).
  NBSP also leaves out the units already in one of its own shipments: the BMS still lists them as
  available until the Dept issues them there, so only NBSP knows they are taken (W0 BR-04).
- NBSP never reserves, issues or changes units in the BMS. The Dept issues the dispatched units
  in the BMS as today, using the unit IDs that NBSP shows (W0 Table 3). This keeps the read-only rule of
  the Use Case Diagram note on UC-08, AD-UC-08 and SD-UC-08; the second read at submit is an IF
  clause of FR-01-03 that the AD and SD do not draw (AD-UC-08 open question 1).

**Target state (later release).** NBSP sends the order to the BMS, the BMS issues the units and
returns the unit list, so the Dept enters each dispatch once. This needs a write API from the BMS
supplier and a new revision of UC-08.

## Alternatives considered

| Option | Why not chosen |
|---|---|
| Direct BMS call on every screen load (true real-time read) | 180+ hospitals reading the dashboard would load the BMS, and every screen would fail when the BMS is down. |
| Periodic sync only, no direct read at dispatch | The snapshot can be minutes old; the Dept could choose a unit already issued since the last sync. |
| Reserve the selected units in the BMS from NBSP (r1 and r2) | Needs a write API from the BMS supplier, handling of unknown results and failed releases (reconciliation job), and contradicts the frozen UC-08 flow; the Dept would still issue the units in the BMS. Replaced in r3 by the read-only decision and the target state above. |
| Event push from the BMS (webhooks or a message queue) | The BMS API offers no confirmed event feed; it would also need changes on the NBC side. Can replace the periodic sync later behind the same adapter. |
| Shared database with the BMS | Couples NBSP to the BMS schema and gives NBSP write access to the source of record. Rejected by StR-06 (BMS remains the source system, W0 Table 3). |
| Separate adapters for the periodic sync and for the read at dispatch | Two places to keep credentials, mappings and error handling for the same API. |

## Consequences

- The sync never writes back to the BMS; if the BMS returns an error or invalid data, the previous
  snapshot is kept and the failure is logged (FR-02-05).
- Screens show "Đồng bộ gần nhất" with the snapshot time and never call the data real-time
  (FR-02-02). Context Diagram v4.1 already says "scheduled API sync".
- The direct read at dispatch is tried once, with a timeout of 10 s (configurable, W0 Table 3); a
  reply later than the timeout counts as an error (NFR-03).
- If the BMS is unavailable when an order is approved, approval is blocked and the request stays
  Pending (FR-01-03). What happens to an **Emergency** request during an outage is decided in
  [ADR-009](ADR-009-bms-failure-emergency-fallback.md).
- Known limitation: until the Dept issues the dispatched units in the BMS, the inventory snapshot
  still counts them, so the dashboard, the near-expiry list and the threshold check can show slightly
  more NBC stock than there is; the next sync after the issue corrects it. Dispatch itself is safe
  (BR-04). A check of units dispatched in NBSP but still available in the BMS after a set time is
  left to a later release.
- The Dept enters each dispatch twice, in NBSP and in the BMS, until the target state is built
  (W0 Table 3; W5 question 11).
- The BMS API must return data per unit (W5 question 10). If it returns totals only, the Dept
  scans or types the unit IDs when dispatching and the near-expiry list (FR-02-03) is dropped.
- W1 carries INT work items for the scheduled connector (FR-02-05-INT) and the direct read with
  timeout handling (FR-01-03-INT).

## Revision history

| Rev | Date | Change |
|---|---|---|
| r1 | 19/11/2026 | Decision accepted; timeout, idempotency key and release rule added before 22/11/2026. |
| r2 | 29/11/2026 | Alternatives added. The note "Context Diagram wording to be corrected" removed: Context v4.1 is corrected. Failure cases handed to ADR-009. Decision unchanged. |
| r3 | 04/12/2026 | **Accepted:** reservation removed; NBSP only reads the BMS (sync, and direct read at dispatch and at submit), as in the frozen Use Case Diagram, AD-UC-08 and SD-UC-08. Target state recorded. |
| r3.1 | 04/12/2026 | Clarification, decision unchanged: NBSP leaves out the units already in one of its own shipments, because the BMS lists them as available until the Dept issues them (W0 BR-04, W1 FR-01-03); snapshot lag recorded as a known limitation. |
