# ADR-007: Build the business layer as one deployable with separate modules

> DBIZ 2 – Group C. NBSP architecture decision. Back to [Architecture](../architecture.md).

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 2026-11-19 (architecture v1) |
| Last revision | r2, 2026-11-29 (alternatives added; module list updated; details in ADR-010) |
| Related | [ADR-005](ADR-005-forecast-model-outside.md), [ADR-010](ADR-010-module-ownership.md); NFR-08 |

## Context

The business layer has four domain services (Order, Clinical data, Forecast, Inventory), an Access
and Audit module ([ADR-010](ADR-010-module-ownership.md)), a Scheduler and two adapters (BMS,
Notification). Separate deployables would each need their own deployment, pipeline, monitoring and
data store, and calls between them would cross the network. The delivery pipeline must run unit,
integration and smoke tests before each release (FR-04-05; by hand while this Could item is not built). The team is small and release 1 has
376 base hours (W1 v3, 04/12/2026).

## Decision

Build the business layer as one deployable with separate modules and one NBSP database. Modules
talk to each other only through their module interfaces.

## Alternatives considered

| Option | Why not chosen |
|---|---|
| Microservices (one deployable and database per service) | Five or more pipelines, network calls and distributed transactions (receipt adds hospital stock in another service); far beyond the W2 budget and team size. |
| One deployable with no module boundaries | Fastest at first, but any later split becomes a rewrite; ownership of data (for example hospital inventory) stays unclear. |
| Serverless functions per use case | Cold starts and many small deployments; the Scheduler and the transaction across Order and Inventory are harder to build. |

## Consequences

- One build, one test gate and one deployment for the whole business layer (FR-04-05).
- One database keeps all module data, with one schema per module; a module reads or writes another
  module's data only through that module's interface ([ADR-010](ADR-010-module-ownership.md)).
- Because there is one database, a write that spans two modules (receipt, usage) runs in one
  transaction ([ADR-010](ADR-010-module-ownership.md)).
- Role and data-scope checks (FR-04-03) run in one place, the Access and Audit module, for every
  module.
- The forecast model runtime is outside this deployable ([ADR-005](ADR-005-forecast-model-outside.md)).
- Clear module boundaries keep the option to split a module out later; that split would need a new
  ADR.

## Revision history

| Rev | Date | Change |
|---|---|---|
| r1 | 2026-11-19 | Decision accepted. |
| r2 | 2026-11-29 | Alternatives added; Access and Audit module and schema-per-module named, with details in ADR-010. Decision unchanged. |
