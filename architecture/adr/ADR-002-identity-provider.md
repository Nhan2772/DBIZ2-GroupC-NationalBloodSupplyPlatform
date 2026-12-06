# ADR-002: NBSP signs users in itself in release 1

> DBIZ 2 – Group C. NBSP architecture decision. Back to [Architecture](../architecture.md).

| Field | Value |
|---|---|
| Status | Accepted (amended for release 1); r3 amendment **Proposed** |
| Date | 19/11/2026 (architecture v1) |
| Last revision | r3, 29/11/2026 |
| Related | [ADR-008](ADR-008-hosting-data-protection.md), [ADR-010](ADR-010-module-ownership.md); SyR-14, SyR-17; NFR-05 |

## Context

Users come from two kinds of organisation: 180+ hospitals and NBC. Each session must carry the
user's organisation and role, because data is scoped per hospital and per NBC department
(FR-04-01, FR-04-02, FR-04-03). No shared identity provider covering every hospital and NBC is
confirmed for release 1.

## Decision

In release 1 NBSP signs users in itself. An NBSP administrator creates the accounts and assigns
organisation and role; passwords are stored only as salted hashes. An external identity provider
stays a later option.

**r3 amendment (Proposed).**

1. Sign-in, sessions, roles and data scope live in the **Access and Audit module**
   ([ADR-010](ADR-010-module-ownership.md)).
2. Passwords use an adaptive salted hash (for example bcrypt or Argon2). The account locks after
   repeated failed sign-ins, and a session ends after a period without activity. The limits are
   configuration values (NFR-05).
3. Account administration and password reset are done by the NBSP administrator through an
   administrator script (W1 FR-04-02-BE), with no NBSP screen in release 1. The script writes to the
   same tables and logs every change (who, when, what; SyR-17). A self-service "forgot password" flow is not in release 1.

## Alternatives considered

| Option | Why not chosen for release 1 |
|---|---|
| External identity provider shared by MoH, hospitals and NBC (single sign-on) | None is confirmed for all 180+ hospitals and NBC; NBSP would depend on a project outside the team's control. Kept as the later option. |
| Each hospital's own directory (federation per hospital) | 180+ separate integrations, different technologies, no budget in W2. |
| Self-registration with approval by NBC | Adds a use case and an approval workflow; the number of users is small enough for an administrator to create accounts. |
| Self-service password reset by email | Needs a verified email per user and a secure token flow; deferred to keep release 1 small. Administrator reset covers it. |

## Consequences

- No self-registration use case: accounts come from the administrator.
- The NBSP database keeps organisations, users and roles, and the password hashes, in the schema of
  the Access and Audit module.
- Hospital and NBC accounts share the sign-in screen S-F04-01 (UC-06, UC-12).
- Account administration, password reset and configuration values have no screen in release 1
  (W0 Table 3): they are done with an administrator script, costed in W1 FR-04-02-BE
  ([Architecture §6](../architecture.md#6-open-points), point 8, closed 04/12/2026). Administration
  delegated to each hospital is left to a later release.
- Moving to an external identity provider later needs a new ADR that supersedes this one. Keeping
  roles and data scope inside NBSP (not in the identity provider) makes that move smaller.

## Revision history

| Rev | Date | Change |
|---|---|---|
| r1 | 19/11/2026 | Decision taken with architecture v1. The original wording is not kept in the repository. |
| r2 | before 22/11/2026 | Amended for release 1: NBSP signs users in itself; accounts are created by an NBSP administrator; external identity provider becomes a later option. |
| r3 | 29/11/2026 | **Proposed:** module ownership, password and session rules, administrator tool for accounts and reset. Alternatives added. |
| r3.1 | 04/12/2026 | Consequence on account administration updated: Won't-have screen, administrator tool (W0 Table 3). Status of r3 unchanged (Proposed). |
