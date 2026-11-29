# ADR-003: Integrate with the Blood Management Software through one adapter

> DBIZ 2 – Group C. NBSP architecture decision. Back to [Architecture](../architecture.md).

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 2026-11-19 (architecture v1) |
| Last revision | r2, 2026-11-29 (alternatives added; failure handling moved to ADR-009) |
| Related | [ADR-004](ADR-004-scheduler.md), [ADR-009](ADR-009-bms-failure-emergency-fallback.md); SyR-04, SyR-13; NFR-03 |

## Context

NBC inventory lives in its existing Blood Management Software (BMS); NBSP must not make NBC enter
stock twice (StR-06). Reading stock is frequent and can tolerate a short delay, but reserving units
for an order must be exact at that moment. The Context Diagram used to say "real-time inventory
sync", while the Use Case Diagram said UC-09 reads periodically synced data (open point 5 in
[Architecture](../architecture.md#6-open-points), now closed).

## Decision

All traffic with the BMS goes through one BMS adapter. Reading stock uses a periodic sync into an
NBSP inventory snapshot (UC-17). Reserving units when an order is dispatched uses a direct call to
the BMS (UC-08).

## Alternatives considered

| Option | Why not chosen |
|---|---|
| Direct BMS call on every screen load (true real-time read) | 180+ hospitals reading the dashboard would load the BMS, and every screen would fail when the BMS is down. |
| Periodic sync only, including reservations (no direct call) | A unit could be dispatched twice between two syncs; reservation must be exact at that moment. |
| Event push from the BMS (webhooks or a message queue) | The BMS API offers no confirmed event feed; it would also need changes on the NBC side. Can replace the periodic sync later behind the same adapter. |
| Shared database with the BMS | Couples NBSP to the BMS schema and gives NBSP write access to the source of record. Rejected by StR-06 (BMS remains the source system, W0 Table 3). |
| Separate adapters for reading and for reserving | Two places to keep credentials, mappings and error handling for the same API. |

## Consequences

- The sync never writes back to the BMS; if the BMS returns an error or invalid data, the previous
  snapshot is kept and the failure is logged (FR-02-05).
- Screens show "Đồng bộ gần nhất" with the snapshot time and never call the data real-time
  (FR-02-02). Context Diagram v4.1 already says "scheduled API sync".
- The reservation call is tried once, with a timeout of 10 s (configurable, W0 Table 3); a reply
  later than the timeout counts as an error. The request ID is the idempotency key, so a repeated
  submission returns the first result. If NBSP cannot save the shipment after the units were
  reserved, it releases the reservation (FR-01-03).
- If the BMS is unavailable when an order is approved, approval is blocked and the request stays
  Pending (FR-01-03). What happens to an unknown reservation after a timeout, to a failed release,
  and to an **Emergency** request during an outage is decided in
  [ADR-009](ADR-009-bms-failure-emergency-fallback.md).
- W1 carries INT work items for the scheduled connector (FR-02-05-INT) and the reservation call
  with timeout handling (FR-01-03-INT).

## Revision history

| Rev | Date | Change |
|---|---|---|
| r1 | 2026-11-19 | Decision accepted; timeout, idempotency key and release rule added before 2026-11-22. |
| r2 | 2026-11-29 | Alternatives added. The note "Context Diagram wording to be corrected" removed: Context v4.1 is corrected. Failure cases handed to ADR-009. Decision unchanged. |
