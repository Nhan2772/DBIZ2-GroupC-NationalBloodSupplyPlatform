# Sequence Diagram: SD-UC-14 Respond to Data Verification Request

| Field | Value |
|---|---|
| Use case | UC-14 Respond to Data Verification Request (extends UC-13) |
| Version | v2 (02/12/2026: input check added; one result notification to the analyst; aligned with AD-UC-14 v1.1) |
| FRs | FR-03-04; supporting: FR-04-04 (audit of the response and change history); related FR-04-03 |
| Trigger | UC-13 creates a verification request (Open); the response deadline starts |
| Screen | S-F03-03 |

```mermaid
sequenceDiagram
    actor HS as Hospital Staff
    participant P as NBSP Web App
    participant B as NBSP Backend
    participant D as NBSP Database
    actor FA as NBC Forecasting Analyst

    Note over B,D: UC-13 created the request (Open), the response deadline starts
    alt Hospital opens the request before the deadline
        HS->>P: Open verification request (email link or menu)
        P->>B: Get request
        B->>D: Query request, flagged record, reason and analyst note
        D-->>B: Request details
        B-->>P: Request details
        P-->>HS: Show flagged record, reason and analyst note
        HS->>P: Choose confirm, correct or supplement, enter value and note, submit
        P->>B: Submit response
        B->>B: Check required fields
        alt Missing value or note
            B-->>P: Missing fields, nothing saved
            P-->>HS: Show what is missing and keep the entered data, request stays Open
        else Complete
            B->>D: Save response and change history, set request Responded, append audit record (FR-03-04, FR-04-04)
            D-->>B: Saved
            B-->>FA: Notify result: response (ADR-006)
            B-->>P: Response saved
            P-->>HS: Show success
        end
    else Deadline passes without a response (scheduler, ADR-004)
        B->>D: Set request Overdue (FR-03-04)
        B-->>FA: Notify result: no response (ADR-006)
    end
```

Notes:

- Both outcomes end with one result notification to the analyst, "response" or "no response". The analyst decides on the record in UC-13 (SD-UC-13 v2); UC-14 does not change the record status, which stays Pending Verification until then.
- After a missing-field error, Hospital Staff complete the response and submit again; the check runs again on every submission.
- After the request is Overdue it opens read-only and no response can be saved (AD-UC-14 open question 2).
- The hospital is taken from the signed-in user's session, and a user can open only requests of their own hospital (FR-04-03).
