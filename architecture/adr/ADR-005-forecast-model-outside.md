# ADR-005: Build and retrain the forecast model outside NBSP

> DBIZ 2 – Group C. NBSP architecture decision. Back to [Architecture](../architecture.md).

| Field | Value |
|---|---|
| Status | Accepted; r2 amendment **Proposed** |
| Date | 19/11/2026 (architecture v1) |
| Last revision | r2, 29/11/2026 |
| Related | [ADR-004](ADR-004-scheduler.md), [ADR-007](ADR-007-modular-monolith.md); SyR-08 |

## Context

NBC needs a demand forecast that its analysts check before it is used (StR-04). Building and
retraining a model is data-science work done by the NBSP Data/ML Team, not by NBSP users, and it
needs its own tools and release cycle (Use Case Diagram note). Data-science models are usually
written in a different language and library stack from a web backend, so how the package runs
affects the "one deployable" rule of [ADR-007](ADR-007-modular-monolith.md).

## Decision

The forecast model is built and retrained outside NBSP. NBSP only runs the current versioned model
package to produce draft forecasts, and keeps the analysts' rejection reasons for the Data/ML Team
to review.

**r2 amendment (Proposed): how the package runs.**

1. The model package is delivered as a versioned container image with a fixed input and output
   contract (input: the demand data of the Finalised period as defined in W0 BR-11, that is the plan
   lines of the period and the usage rows of this and earlier periods, except Excluded records, and NBC
   allocation history; how far back the package reads the usage rows is decided inside the package; output: one forecast value per hospital and NBC-wide, date, blood type and
   product for the days of the period, with a "Normal" or "Needs Review" flag, and the hospitals
   skipped for insufficient data; FR-03-05). The period length is configured per blood product
   (BR-11), so a short-lived product such as platelets can later use a short period without a
   change to the contract.
2. The Forecast service starts it as a **batch job** in its own runtime, outside the business-layer
   deployable, and reads the result when it ends. No network call to the model during a user
   request.
3. The active package version is a configuration value. A new version is activated only after it
   has produced a forecast on test data in the staging environment.

## Alternatives considered

| Option | Why not chosen |
|---|---|
| Train and retrain inside NBSP, with an analyst screen | Adds use cases, compute cost and data-science tooling to NBSP; the Data/ML Team already owns the model (W0 Table 3). |
| Run the model inside the backend process (same language library) | Ties the model's language and libraries to the backend; a model update would need a full NBSP release. |
| Model as an always-on prediction web service | Forecasts run once per period; an always-on service costs more and adds a runtime dependency during working hours. |
| Rule-based forecast (moving average) with no model | Simpler, but cannot use planned demand and seasonality; the analysts' review step would carry more manual adjustment. Could be the fallback if no package is ready for go-live. |

## Consequences

- No use case for training or retraining.
- The Forecast service invokes the active model package and records its output and version with
  each draft (FR-03-05, FR-03-05-INT).
- The analyst approves or rejects each item with a reason, and only approved items are published as
  a new immutable version (FR-03-06, UC-15). A rejected item is not regenerated in release 1 (W0
  Table 3).
- Rejection reasons and decisions are kept in the NBSP database with an audit record (FR-04-04).
- [ADR-007](ADR-007-modular-monolith.md) "one deployable" covers the business layer only; the model
  runtime is a second, external artefact with its own release cycle. Hosting must provide a place
  to run batch containers ([ADR-008](ADR-008-hosting-data-protection.md)).
- Handing over a new model package is a process agreed with the Data/ML Team, outside the app.

## Revision history

| Rev | Date | Change |
|---|---|---|
| r1 | 19/11/2026 | Decision accepted. |
| r2 | 29/11/2026 | **Proposed:** package runs as a versioned batch container with a fixed contract, outside the deployable; activation rule. Alternatives added. |
| r2.1 | 04/12/2026 | Package contract aligned with W1 FR-03-05 (period data except Excluded records, NBC-wide values, skipped hospitals); period length per blood product. Status of r2 unchanged (Proposed). |
| r2.2 | 04/12/2026 | Input of the package contract refers to the definition of the demand data of a period in W0 BR-11; the look-back on usage history is decided inside the package. Status of r2 unchanged (Proposed). |
