# SD-UC-13 — Validate Clinical Demand Data

| Field | Value |
|---|---|
| Product | National Blood Supply Chain Platform (NBSP) |
| Use case | UC-13 |
| Feature | F-03 |
| Primary actor | NBC Forecasting Analyst |
| Supporting actor | Hospital Staff (verification handoff) |
| Screen | S-F03-02 — Demand Data Review |
| Function trace | FR-03-02; FR-03-03 (EARS v4); FR-03-08 (closure rule); cross-reference FR-03-04 |
| Related use cases | UC-12 (sign in); UC-14 (verification response); UC-15 (downstream forecast review) |
| Version | v2 (29/11/2026: aligned with AD-UC-13 v0.10: loop over records, the analyst does not wait for the hospital, no separate overdue decision, one verification request per record, cut-off) |
| Status | Draft; review before implementation |

## Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Analyst as NBC Forecasting Analyst
    participant NBSP as NBSP Backend
    actor Hospital as Hospital Staff

    Analyst->>NBSP: Select hospital, date range, and blood group
    activate NBSP
    NBSP-->>Analyst: Display demand data and flag anomalies with reasons
    deactivate NBSP

    par Analyst review
        loop While a record is awaiting a decision
            Analyst->>NBSP: Open the next flagged record (with the hospital response, if any)
            alt Accept record (with note, note required if the hospital did not respond)
                Analyst->>NBSP: Accept record
                activate NBSP
                NBSP-->>Analyst: Record status Accepted, audit appended
                deactivate NBSP
            else Exclude record
                Analyst->>NBSP: Exclude from forecasting
                activate NBSP
                NBSP-->>Analyst: Record status Excluded, audit appended
                deactivate NBSP
            else Request verification (only if never requested for this record)
                Analyst->>NBSP: Request verification
                activate NBSP
                NBSP-)Hospital: Send verification request (UC-14)
                NBSP-->>Analyst: Record marked Pending Verification, analyst goes on with the next record
                deactivate NBSP
            end
        end
        opt Verification result comes back (UC-14)
            Hospital-)NBSP: Response, or no response by the deadline (Overdue is set in UC-14)
            NBSP-->>Analyst: Notify the result, the record is again awaiting a decision
        end
        NBSP->>NBSP: No unresolved record left: mark the period Finalised (FR-03-08)
    and Forecast cut-off
        NBSP->>NBSP: At the cut-off, exclude every unresolved record, flag it, append audit, mark the period Finalised (FR-03-08)
    end
```

## Description

The analyst reviews hospital demand data and system-flagged anomalies record by record and decides to accept, exclude, or request verification. A verification request does not stop the review: the analyst goes on with the next record. When the result comes back from UC-14 (a hospital response, or no response by the deadline), the record is awaiting a decision again and the analyst accepts it (with a note when the hospital did not respond) or excludes it; verification cannot be requested a second time for the same record. The period is Finalised when no record is left unresolved, or at the forecast cut-off, whichever comes first; at the cut-off every unresolved record is excluded.

## Requirement trace

| Requirement | Sequence responsibility |
|---|---|
| FR-03-02 | Display blood usage, transfusion-patient counts and scheduled demand within the selected scope, including anomaly flags and reasons. |
| FR-03-03 | Record Accept, Exclude or Request Verification (once per record); return a record with its verification result to the review; require a note to accept a record without hospital response (EARS v4). |
| FR-03-04 | Cross-reference: the hospital response, the deadline and the Overdue state of the request belong to UC-14. |
| FR-03-08 | Exclude unresolved records at the forecast cut-off and mark the period Finalised, or Finalise when no unresolved record is left. |
| FR-04-04 | Audit record for every decision; detailed audit persistence is not expanded in this use-case-level sequence. |

## Source and review notes

- The branches match [AD-UC-13](../activity/AD-UC-13.md) v0.10: `loop` = d1 [record awaiting decision]; the three `alt` cases = d2; "Verification result comes back" = w1 and the signal from AD-UC-14; "mark the period Finalised" = d1 [no unresolved record] → s8; the second `par` branch = t2 → s7 → s8.
- The `par` block shows that the cut-off runs independently of the review: whichever ends first finalises the period.
- The anomaly rule definitions, deadline, cut-off configuration and detailed persistence/API design are outside this sequence. No new rule values are assumed.
