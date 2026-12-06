# SD-UC-13 — Validate Clinical Demand Data

| Field | Value |
|---|---|
| Use case | UC-13 |
| Feature | F-03 |
| Primary actor | NBC Forecasting Analyst |
| Supporting actor | Hospital Staff (verification handoff, UC-14) |
| Screen | S-F03-02 — Demand Data Review |
| Function trace | FR-03-02; FR-03-03; FR-03-08; FR-04-04; cross-reference FR-03-04 (UC-14) |
| Business rules | BR-08, BR-11 |
| Related use cases | UC-12 (sign in); UC-14 (verification response); UC-15 (downstream forecast review) |
| Version | v2.1 (04/12/2026, text only, no message order changed: flags of the whole period come from the plan-deadline run; "no unresolved record" counts the whole period) |
| Status | Draft; review before implementation |

## Sequence Diagram

```mermaid
sequenceDiagram
    actor A as NBC Forecasting Analyst
    participant P as NBSP Web App
    participant B as NBSP Backend
    participant D as NBSP Database
    actor H as Hospital Staff

    A->>P: Select hospital, date range and blood group
    P->>B: Get demand data (hospital, date range, blood group)
    B->>D: Query usage, transfusion-patient counts and scheduled demand
    D-->>B: Demand records
    B->>B: Read the flags and reasons stored by the plan-deadline run of the anomaly rules (FR-03-02)
    B-->>P: Records with flags and reasons
    P-->>A: Show demand data and flagged records

    loop Each flagged record awaiting decision
        A->>P: Choose accept (optional note), exclude, or request verification
        P->>B: Submit decision
        alt Accept
            B->>D: Store Accepted with note and append audit record (FR-03-03, FR-04-04)
        else Exclude
            B->>D: Store Excluded and append audit record (FR-03-03, FR-04-04)
        else Request verification (only if not requested before)
            B->>D: Store request, mark record Pending Verification and append audit record (FR-03-03, FR-04-04)
            B-->>H: Notify hospital by email (ADR-006), starts UC-14
        end
        D-->>B: Saved
        B-->>P: Updated record status
        P-->>A: Show status and continue with the next record
    end

    alt No unresolved record left in the whole period (all hospitals)
        B->>D: Mark demand period Finalised (FR-03-08)
    else Forecast cut-off reached (scheduler, ADR-004)
        B->>D: Exclude and flag unresolved records, append audit records, mark period Finalised (FR-03-08, FR-04-04)
    end
```

## Description

At the plan deadline of a forecast period (BR-11) NBSP applies the configured anomaly rules to every demand record of the period, for all hospitals, and stores the flags with their reasons. The analyst then selects a hospital, a date range and a blood group, and NBSP shows the demand data with those flags. The analyst then decides on the flagged records one at a time: accept (with an optional note), exclude, or request verification from the hospital. After a request the analyst does not wait: the record is marked Pending Verification and the analyst carries on with the next record. When no flagged record of the whole period is left unresolved, or when the forecast cut-off is reached, NBSP closes the period: unresolved records are excluded and flagged, and the demand period is marked Finalised, so only reviewed data goes on to forecasting.

## Requirement trace

| Requirement | Sequence responsibility |
|---|---|
| FR-03-02 | Flag the records of the whole period at its plan deadline; display blood usage, transfusion-patient counts and scheduled demand within the selected scope, with anomaly flags and reasons. |
| FR-03-03 | Store Accepted or Excluded, or mark the record Pending Verification and notify the hospital. A verification result (response or no response) is decided in the same loop. |
| FR-03-08 | When no flagged record of the whole period is unresolved (after the plan deadline) or the cut-off is reached, exclude and flag unresolved records and mark the period Finalised. |
| FR-04-04 | Append an audit record for every decision and for each record excluded at the cut-off. |
| FR-03-04 | Cross-reference: UC-14 handles the hospital response and the deadline, and returns one result to the analyst. |

## Source and review notes

- Matches AD-UC-13 v0.10: one decision step for every flagged record, including a record whose verification result came back. UC-14 (SD-UC-14 v2) returns one result, "response" or "no response"; the record comes back to the review list with the hospital response and is decided in the loop above (accept with a note, or exclude). There is no separate Overdue branch.
- A record awaiting decision is a flagged record with no final status that is not Pending Verification, or a Pending Verification record whose verification result has come back. "Request verification" is offered only once per record (AD-UC-13 open question 12).
- W1 FR-03-03 uses the EARS v4 wording (approved 04/12/2026, AD-UC-13 open question 13): a verification result, response or no response, is decided by the analyst.
- The forecast cut-off can come at any time, also while the loop is still running (time event t2 in AD-UC-13): it ends the review, and every record still without a final status is excluded and flagged.
- The anomaly rules, the response deadline and the cut-off schedule are configuration values and are not assumed here (AD-UC-13 open questions 1 to 3). Draft generation (FR-03-05) and review (UC-15) start after the period is Finalised.

## Change log

Earlier versions, moved from the header on 06/12/2026 (wording unchanged):

- v2, 02/12/2026: redrawn to match AD-UC-13 v0.9
