# Sequence Diagram: SD-UC-06 Sign in with hospital account

Lesson 4, analysis level: how the parts of NBSP talk to each other when Hospital Staff sign in with a hospital account. The lifelines are the elements of the
[physical design](../architecture/architecture.md). UC-06 has no activity diagram ("not needed" in
[activity-index](../activity/activity-index.md): same sign-in for every flow, no business decision).

| Field | Value |
|---|---|
| Use case | UC-06 Sign in with hospital account |
| Version | v2.1 (02/12/2026: account must be Active and a hospital account; after sign-in, the screen requested by an email link opens, otherwise S-F01-01; aligned with SD-UC-12) |
| FRs | FR-04-01; related FR-04-03 |
| Business rules | BR-06 |
| Screen | S-F04-01 |

```mermaid
sequenceDiagram
  actor H as Hospital Staff
  participant P as NBSP Web App
  participant B as NBSP Backend
  participant D as NBSP Database
  H->>P: enter account name and password, click "Sign In"
  P->>B: send credentials payload (username, password)
  B->>D: query hospital account by username
  D-->>B: account data and password hash (or not found)
  B->>B: verify password, account is Active and is a hospital account
  alt valid hospital credentials
    B->>B: create session scoped to the user's hospital (FR-04-01, BR-06)
    B-->>P: return auth success and session
    P-->>H: open the screen requested by an email link (for example S-F03-03), otherwise the blood request form (S-F01-01)
  else invalid credentials, account not Active, or not a hospital account
    B-->>P: return authentication error, no session created
    P-->>H: show one sign-in failure message, keep account name, clear password
  end
```

The `alt` fragment is an outcome decided inside the system, so it belongs in a sequence diagram.

Notes:

- The session is created only inside the `valid hospital credentials` branch, so an invalid sign-in never produces a session or token.
- The Database only returns the stored account; the Backend checks the password.
- The failure message is the same for every cause (unknown account, wrong password, account not Active, account of the other type), as SR-003 of S-F04-01 requires.
- After a sign-in that started from an email link (for example the verification email of UC-14) or an expired session, the user returns to the screen the link asked for; otherwise the first screen is S-F01-01 (S-F04-01 interactions 5 and 9, SR-008). SD-UC-12 follows the same rule for NBC accounts.
- Account locking after repeated failed sign-ins is proposed in NFR-05 ([architecture](../architecture/architecture.md)) and ADR-002 r3 (limits are configuration values) but has no FR yet, so it is not drawn here. A locked account sees the same failure message (S-F04-01 open question 2).

## Change log

Earlier versions, moved from the header on 06/12/2026 (wording unchanged):

- v2: session created only for valid credentials; failure message per SR-003 of S-F04-01
