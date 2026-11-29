# ADR-001: One web app with a Hospital workspace and an NBC workspace

> DBIZ 2 – Group C. NBSP architecture decision. Back to [Architecture](../architecture.md).

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 2026-11-19 (architecture v1) |
| Last revision | r2, 2026-11-29 (alternatives added; no change to the decision) |
| Related | [ADR-002](ADR-002-identity-provider.md), [ADR-010](ADR-010-module-ownership.md); NFR-09 |

## Context

NBSP has four actors in two organisations: Hospital Staff in 180+ receiving hospitals, and the NBC
Blood Storage and Distribution Dept., NBC Forecasting Analyst and NBC Operations at NBC. Both sides
sign in (UC-06, UC-12), and some screens are shared: the inventory dashboard S-F02-02 serves
Hospital Staff, the Dept and NBC Operations with a different data scope for each. Hospital and NBC
staff work at desks in wards, blood banks and offices.

## Decision

Build one responsive web app for every actor, with a Hospital workspace and an NBC workspace. The
workspace and the menu follow the user's role and organisation. No native mobile app in this
release.

## Alternatives considered

| Option | Why not chosen |
|---|---|
| Two web apps, one for hospitals and one for NBC | Shared screens (S-F02-02, S-F04-01) would be built and tested twice; two deployments and two sign-in flows for the same users and data. |
| Native mobile app (alone or with the web app) | Users work at desks; app-store release cycles and two more platforms to test; no use case needs camera, offline mode or push. Cost not covered by W2. |
| Desktop client installed in each hospital | 180+ sites to install and update; hospital IT policies differ. A browser needs nothing installed. |

## Consequences

- One sign-in screen S-F04-01 serves all four actors.
- Every screen applies the role's data scope (FR-04-03); the check itself sits in the Access and
  Audit module ([ADR-010](ADR-010-module-ownership.md)), so a shared screen such as S-F02-02 shows
  each actor only its own scope.
- Release 1 wireframes are drawn for desktop browsers at 1440 px; narrower windows need their own
  decision ([UI Conventions §2](../../external-design/ui-conventions.md)).
- "Native mobile app" must be recorded as Won't-have in W0 Table 3
  ([Architecture §6](../architecture.md#6-open-points), point 11). **Not done yet.**

## Revision history

| Rev | Date | Change |
|---|---|---|
| r1 | 2026-11-19 | Decision accepted (architecture v1). |
| r2 | 2026-11-29 | Alternatives added; consequence on W0 Table 3 marked as still open. Decision unchanged. |
