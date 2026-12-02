# SD-UC-12 — Sign in with NBC Account

| Field | Value |
|---|---|
| Product | National Blood Supply Chain Platform (NBSP) |
| Use case | UC-12 |
| Feature | F-04 |
| Primary actor | NBC user (authorised NBC roles) |
| Screen | S-F04-01 — Sign in (shared with UC-06) |
| Function trace | FR-04-02; related FR-04-03 |
| Status | Reconstructed draft — original SD not located in available sources |

## Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor NBC as NBC user
    participant Portal as NBSP Web App
    participant NBSP as NBSP Backend
    participant DB as NBSP Database

    NBC->>Portal: Enter NBC account credentials
    Portal->>NBSP: Submit NBC sign-in credentials
    NBSP->>DB: Retrieve account and role information
    DB-->>NBSP: Return account information
    NBSP->>NBSP: Verify credentials, account is Active and has an NBC role

    alt Valid NBC credentials
        NBSP->>NBSP: Establish authenticated session with role and department permissions
        NBSP-->>Portal: Return authenticated session and permitted scope
        Portal-->>NBC: Open the role's home screen, or the screen requested by an email link
    else Invalid credentials, account not Active, or no NBC role
        NBSP-->>Portal: Reject sign-in without creating a session
        Portal-->>NBC: Display sign-in failure and allow retry
    end
```

## Description

The UC-12 Sequence Diagram illustrates how authorised NBC user sign in to NBSP using their NBC account. The system verifies the submitted credentials, checks that the account is Active, and establishes an authenticated session with the user's role and department permissions. The Web App then opens the home screen of the role, or the screen requested by an email link (for example the draft-ready email of UC-15), as defined on S-F04-01. If the credentials are invalid, the account is not Active, or the account is not authorised, the system rejects the sign-in without creating an authenticated session and allows the user to try again.

## Requirement trace

| Requirement | Sequence responsibility |
|---|---|
| FR-04-02 | Verify NBC credentials and establish a session containing the user's role and department permissions. |
| FR-04-03 | Related authorisation rule: subsequent requests and data access must remain within the permitted role and department scope. |

## Source and review notes

- The invalid sign-in branch and logical Account Data lifeline are proposed design details; confirm against the original use-case specification. A Locked or deactivated account follows the same failure branch and sees the same message as a wrong password (S-F04-01 SR-003). When and how an account becomes Locked is defined by ADR-002 r3 (Proposed), not by this diagram. No password storage scheme, authentication protocol, MFA or password recovery is assumed. The home screen per role is defined on S-F04-01 (section 5).
- NBC user covers the Department, NBC Forecasting Analyst and NBC Operations. This use case does not automatically launch UC-13 or other workspaces.
