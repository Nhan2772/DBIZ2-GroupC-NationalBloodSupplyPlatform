# ADR-008: Host NBSP in Viet Nam with encryption, backups and access logging

> DBIZ 2 – Group C. NBSP architecture decision. Back to [Architecture](../architecture.md).

| Field | Value |
|---|---|
| Status | **Proposed** |
| Date | 29/11/2026 (architecture v3) |
| Related | [ADR-002](ADR-002-identity-provider.md), [ADR-005](ADR-005-forecast-model-outside.md), [ADR-006](ADR-006-notifications.md), [ADR-007](ADR-007-modular-monolith.md); StR-09; NFR-01, NFR-04 to NFR-07 |

## Context

- NBSP is a public service under MoH/NIHBT direction. It keeps personal data of hospital and NBC
  staff (names, contact phone, email, sign-in records) and health-related operational data (blood
  usage, discards, planned demand). It keeps no patient-identifying data (BR-11).
- Personal data processing in Viet Nam is governed by the Law on Personal Data Protection
  No. 91/2025/QH15 and Decree 356/2025/ND-CP, both in force from 01/01/2026 (Decree 356 replaces
  Decree 13/2023/ND-CP).
- NBSP must reach the Blood Management Software inside NBC, run batch containers for the forecast
  model ([ADR-005](ADR-005-forecast-model-outside.md)) and stay available for Emergency requests
  (NFR-01).
- W6 assumes a running cost of 12 % of build cost per year for hosting, support and maintenance.
- No architecture decision yet says where NBSP runs.

## Decision (Proposed)

1. **Location.** Run NBSP in a data centre located in Viet Nam: either the MoH/NBC data centre or a
   cloud service of a Vietnamese provider used by public bodies (for example the providers that
   already work with NBC in the CVCA, Viettel and VNPT). The choice between the two is made with NBC
   IT before build starts.
2. **Environments.** Production and staging, separated. Staging holds test data only.
3. **Network.** Public access to the web app over HTTPS only. The link to the BMS goes over a
   private connection or VPN to the NBC network; the BMS is never exposed to the internet.
4. **Protection.** TLS for all traffic; database and backups encrypted at rest; secrets (BMS
   credentials, email key) kept in a secret store, not in code; administrator access to servers
   only with personal accounts and two-factor authentication, and logged.
5. **Backups and recovery.** As NFR-04: point-in-time recovery of the database, daily full backups
   kept 30 days, a restore test each quarter.
6. **Compliance.** NBC acts as the data controller. Before go-live the team helps NBC prepare the
   documents the personal data protection law asks of it (for example the impact assessment of the
   processing) and lists the data NBSP holds, why, and for how long.

## Alternatives considered

| Option | Why not chosen |
|---|---|
| International public cloud region outside Viet Nam | Cross-border transfer of personal data needs extra assessment and approvals; a public health service is expected to keep data in the country. |
| Servers in each hospital | 180+ sites to run; no network-wide view for NBC. |
| Shared server inside the NBC office without a data centre | No redundancy or physical security; cannot meet NFR-01 and NFR-04. |

## Consequences

- The W6 running cost (12 %) must be checked against a real quote for the chosen hosting.
- The hosting must offer a way to run batch containers for the forecast model (ADR-005).
- The email provider of [ADR-006](ADR-006-notifications.md) may sit outside Viet Nam only because
  emails carry no personal data except the recipient address; NBC must agree.
- Security settings (lock-out, session timeout, encryption) become test cases in the release gate
  (FR-04-05).
- Data retention periods (NFR-07) must be agreed with NBC before go-live.

## Revision history

| Rev | Date | Change |
|---|---|---|
| r1 | 29/11/2026 | **Proposed** in architecture v3. |
