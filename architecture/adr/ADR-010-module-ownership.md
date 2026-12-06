# ADR-010: Module ownership: Access and Audit module, hospital inventory in the Inventory service, one transaction for cross-module writes

> DBIZ 2 – Group C. NBSP architecture decision. Back to [Architecture](../architecture.md).

| Field | Value |
|---|---|
| Status | **Proposed** |
| Date | 29/11/2026 (architecture v3) |
| Related | [ADR-002](ADR-002-identity-provider.md), [ADR-007](ADR-007-modular-monolith.md); SyR-03, SyR-05, SyR-14, SyR-15 |

## Context

Architecture v2 left three responsibilities without a clear owner:

1. **Sign-in, authorisation and audit.** F-01 "Identify the user" was given to "Backend (Order,
   Clinical data... modules)". FR-04-03 (central role and data-scope checks) and FR-04-04
   (append-only audit, Must) had no element.
2. **Hospital inventory.** Receipt (FR-01-05, Order service) adds units; usage (FR-02-01,
   Clinical data service) and the opening balance (FR-02-07) deduct or set them; the dashboard
   (FR-02-02, Inventory service) reads them. Three modules touched the same data.
3. **Transactions.** FR-01-05-BE must "atomically mark the shipment Received and add units to
   hospital inventory", but [ADR-007](ADR-007-modular-monolith.md) lets modules talk only through
   their interfaces.

## Decision (Proposed)

1. **Access and Audit module.** One module owns organisations, users, roles, sessions, password
   hashes, configuration values and the audit trail. Every request from the web app passes its
   check of role and data scope before a domain module runs (FR-04-03). Domain modules write audit
   records only through its interface (FR-04-04); audit records are append-only.
2. **Inventory service owns all inventory.** It keeps the NBC snapshot (from the BMS) and the
   hospital inventory lots (opening balance, receipts, deductions in FEFO order, BR-09, and
   stock-count adjustments, FR-02-07). The Order service calls "add received units"; the Clinical
   data service calls "deduct used units", "set opening balance" and "apply stock count". Only the Inventory service writes these tables.
3. **Verification belongs to the Forecast service.** Validation status, verification requests and
   answers are forecasting data; the Forecast service reads usage and demand plans through the
   Clinical data service interface.
4. **One transaction for cross-module writes.** The calling module opens one database transaction;
   the called module's interface joins it. Receipt and usage either change both the request or usage
   record and the inventory, or change nothing. This is possible because there is one database
   (ADR-007).
5. **One schema per module** in the NBSP database. A module's tables are read and written only
   through that module's code; an automated test in the release gate (FR-04-05) fails if a module
   reads another module's schema directly.

## Alternatives considered

| Option | Why not chosen |
|---|---|
| Hospital inventory in the Clinical data service | Order would then write into Clinical data for receipts, and the dashboard would read two modules for NBC and hospital stock. |
| Hospital inventory in the Order service | Usage records would write into Order; the inventory views would be split. |
| Events between modules with eventual consistency | Needs an outbox and retries; a receipt could show Received before stock is added. Not needed inside one database. |
| Authorisation checks inside each domain module | Repeated code in four modules; easy to forget one endpoint. FR-04-03 asks for one central check. |

## Consequences

- The physical design in [Architecture §4](../architecture.md#4-physical-design) shows the Access
  and Audit module and the calls Order → Inventory and Clinical data → Inventory.
- W1 rows stay as they are; FR-01-05-BE and FR-02-01-BE call the Inventory interface. FR-04-03-BE
  and FR-04-04-BE are built in the Access and Audit module.
- Splitting a module into its own deployable later would turn rule 4 into a distributed
  transaction; that is one reason to keep [ADR-007](ADR-007-modular-monolith.md) for release 1.
- Sequence diagrams that show receipt and usage (SD-UC-03, SD-UC-04) can add the Inventory lifeline
  when they are next revised.

## Revision history

| Rev | Date | Change |
|---|---|---|
| r1 | 29/11/2026 | **Proposed** in architecture v3. |
| r1.1 | 04/12/2026 | Inventory service also owns the stock-count adjustments (FR-02-07). Status unchanged (Proposed). |
