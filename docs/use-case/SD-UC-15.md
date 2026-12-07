# Sequence Diagram: SD-UC-15 Review and Approve Blood Forecast

| Field | Value |
|---|---|
| Use case | UC-15 Review and Approve Blood Forecast |
| Version | v2.2 (02/12/2026: trigger follows FR-03-08, Finalised early or at the cut-off) |
| FRs | FR-03-05, FR-03-06; supporting: FR-04-04 (audit of review decisions); trigger comes from FR-03-08 (period Finalised) |
| Business rules | BR-07 |

```mermaid
sequenceDiagram
    autonumber
    actor FA as NBC Forecasting Analyst
    participant NBSP as NBSP Backend
    participant AM as Forecast Model

    Note over FA,AM: Trigger - the demand data of the period is marked Finalised (FR-03-08), when no flagged record is left unresolved or when the cut-off job (Scheduler) runs, whichever comes first

    NBSP->>+AM: Run active model with accepted demand data and NBC allocation history
    AM-->>-NBSP: Draft forecast items (NBC-wide and per hospital, by blood group and time horizon), or an error

    alt Model error or no active model
        NBSP->>NBSP: Log the failure, no draft is created
        NBSP->>FA: Notify - draft could not be generated
    else Draft created
        NBSP->>FA: Notify - draft batch ready (hospitals with insufficient data are listed as skipped)

        FA->>+NBSP: Open draft batch
        NBSP-->>FA: Show Needs Review and Normal groups, flag reasons, previous forecast accuracy

        loop Until no Needs Review item is undecided
            alt Approve
                FA->>NBSP: Approve selected items as is, or adjust the value of one item with a reason and approve
            else Reject
                FA->>NBSP: Reject selected items with one reason
            end
            NBSP->>NBSP: Save each decision at once (system and adjusted value, reviewer, time, reason)
        end

        FA->>NBSP: Approve the remaining Normal items in one action
        NBSP->>NBSP: Save each Normal item as Approved (reviewer, time)

        FA->>NBSP: Publish
        NBSP->>NBSP: Publish all approved items of the period as a new version (previous versions kept, rejected items excluded, decisions locked)
        NBSP-->>-FA: Confirm publication (approved and rejected counts)
    end
```

## Reading notes

- Each click on Approve, Adjust or Reject is the save. There is no separate Save button, and a value being typed is not saved until the Analyst clicks an action.
- Until Publish, the Analyst can change a decision by selecting the item again; every change is audited (FR-04-04). After Publish the decisions of the batch are locked.
- Publish is enabled only when no item of the batch is still Draft (FR-03-06) and at least one item is Approved.
- The two alt branches match decision d2 of AD-UC-15: `[approve]` covers approve as is (one or more items) and adjust and approve (one item); `[reject]` needs a reason.
- A rejected item and a hospital skipped for insufficient data get no value in this version; UC-16 shows the last approved value of an earlier period with a "previous period" label (SD-UC-16).
- Review deadline (configurable, W0 Table 3): before the deadline the Scheduler reminds the Analyst; if the batch is still not published at the deadline, the Analyst and NBC Operations are notified. NBSP never publishes on its own (BR-07). These timed notices are not drawn here (ADR-004).
- A rejected item is not regenerated in release 1; its reason goes to the NBSP Data/ML Team outside NBSP (W0 Table 3).

## Change log

Earlier versions, moved from the header on 06/12/2026 (wording unchanged):

- v2.1: explicit Publish step, each decision saved when made, multi-select, model-error branch, review deadline; two decision branches as in AD-UC-15 v1.4
