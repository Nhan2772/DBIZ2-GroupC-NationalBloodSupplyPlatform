# Activity Diagram: AD-UC-17 Synchronise NBC Inventory

| Field | Value |
| :---- | :---- |
| AD ID | `AD-UC-17` |
| Use case | `UC-17 Synchronise NBC Inventory` |
| Feature | `F-02 Inventory Monitoring & Usage` |
| Primary actor | Time (the scheduled inventory synchronisation starts the flow). Secondary actor: Blood Management Software (external system), which answers the request |
| Lanes | NBSP · Blood Management Software |
| Inputs (L3-L5) | Context Diagram (Fig. 2, API synchronisation with the Blood Management Software) · Use Case Diagram (Fig. 3, UC-17 approved 2026-11-01) · Sequence: `SD-UC-17` · ADR-003, ADR-004 · Assumption "NBC inventory is synchronised periodically" · W1 row FR-02-05 |
| Trigger | The scheduled inventory synchronisation runs (every N minutes, configurable) |
| Preconditions | The connection to the Blood Management Software (BMS) API is configured; the synchronisation interval and the BMS timeout are configured (W0 Table 3) |
| Success end state | The NBSP inventory snapshot holds the latest NBC stock with its source timestamp, and the threshold check (AD-UC-11) has run |
| Failure end state(s) | BMS returns an error, invalid data or no reply within the timeout: the previous snapshot stays unchanged, the failure is logged and the threshold check does not run |
| FRs covered | `FR-02-05` · cross-reference `FR-02-04` (call step to AD-UC-11) |
| Business rules applied | None with a BR ID. Assumption: UC-17 only reads from BMS and never writes back; NBSP makes no write to the BMS in any use case, UC-08 included (ADR-003 r3) |
| Version / status | v0.5.2 · Draft (04/12/2026, text only, no node or flow changed: "Business rules applied" no longer refers to reservations in UC-08) |
| Author | Lê Thanh Nga (Project Brief) |

## 1. Diagram

Notation follows the DBIZ2 activity profile. Rendered with `swimlane-beta` (Mermaid 11.16 or later).

```mermaid
swimlane-beta TB
  subgraph SYS["NBSP"]
    t1@{ shape: hourglass }
    s1("Request latest NBC inventory (FR-02-05)")
    d0{"Valid inventory<br>data received?"}
    s4("Keep previous snapshot and log the failure (FR-02-05)")
    s2("Update inventory snapshot with source timestamp (FR-02-05)")
    s3("Check thresholds and create alerts (FR-02-04, AD-UC-11)")
    stop@{ shape: fr-circ }
  end
  subgraph BMS["Blood Management Software"]
    b1("Return latest inventory and source timestamp, or an error (FR-02-05)")
  end
  t1 -->|"every N min"| s1 --> b1 --> d0
  d0 -->|"[no]"| s4 --> stop
  d0 -->|"[yes]"| s2 --> s3 --> stop
```

&nbsp;

Reading notes:

- **Started by time, not by a person.** The time event `t1` starts each run; BMS is a lane because it answers the request. Each run is one activity: the next run starts again at `t1`.
- **One end node.** Both paths end at the single activity final `stop`. Several flows may enter an activity final; it is not an action.
- **`[no]` covers three cases:** BMS returns an error, the data is invalid, or BMS does not reply within the configured timeout (NBSP stops waiting and treats it as an error, open question 3). The guard is kept short so the labels do not overlap.
- **`every N min`**: the interval is configurable (open question 1).
- **Invalid data** means negative or non-integer units, or an unknown blood type (open question 2). One invalid row rejects the whole reply, so the snapshot is never half updated.
- **`s3` is a call step.** The comparison with the thresholds and the alert are drawn in AD-UC-11, not copied here.
- **Not drawn: stale inventory.** While runs fail, no threshold check runs, so no below-threshold alert can be raised. S-F02-02 and S-F03-05 therefore label the inventory "Dữ liệu chưa cập nhật" when the last valid sync is older than the stale limit (open question 4).

## 2. Node trace

| Node | Kind | Text | Traces to |
| :---- | :---- | :---- | :---- |
| t1 | Time event | Scheduled synchronisation starts the activity | FR-02-05, ADR-004 |
| s1 | Action | Request latest NBC inventory | FR-02-05 |
| b1 | Action (BMS lane) | Return latest inventory and source timestamp, or an error | FR-02-05 |
| d0 | Decision | Valid inventory data received? | FR-02-05 (IF clause, EARS v2) |
| s2 | Action | Update inventory snapshot with source timestamp | FR-02-05 |
| s3 | Action (call step) | Check thresholds and create alerts | FR-02-04 (AD-UC-11) |
| s4 | Action | Keep previous snapshot and log the failure | FR-02-05 (IF clause, EARS v2) |

## 3. Branches and acceptance tests

| Branch | Given | When | Then |
| :---- | :---- | :---- | :---- |
| d0 [yes] | BMS returns O- = 45 units with source timestamp 2026-10-31 08:00 | The scheduled sync runs | The snapshot is updated with timestamp 08:00 and the threshold check starts (AD-UC-11) |
| d0 [no] (invalid data) | The snapshot holds O- = 45 units from 07:45; BMS returns O- = -5 units | The scheduled sync runs | The snapshot still shows O- = 45 units at 07:45, the failure is logged and no threshold check runs |
| d0 [no] (error) | The snapshot holds O- = 45 units from 07:45; BMS returns an error | The scheduled sync runs | The snapshot is unchanged, the failure is logged and no threshold check runs |
| d0 [no] (timeout) | The snapshot holds O- = 45 units from 07:45; BMS does not answer within the configured timeout | The scheduled sync runs | The snapshot is unchanged, the failure is logged and no threshold check runs; after the stale limit S-F02-02 shows "Dữ liệu chưa cập nhật" |

## 4. Object states used

| Object | States in this diagram | Full state list (all diagrams) |
| :---- | :---- | :---- |
| Inventory snapshot | None (the snapshot is replaced, it has no status) | None |

## 5. Screens touched

| Actor action | Screen ID |
| :---- | :---- |
| None: the activity is started by time and has no human actor | No screen of its own (ADR-004). The result is visible on S-F02-02 Inventory dashboard and S-F03-05 Validated forecast ("Đồng bộ gần nhất", stale label) |

## 6. Open questions

| # | Question | Blocking? | Default applied |
| :---- | :---- | :---- | :---- |
| 1 | [NEEDS CLARIFICATION: what is the synchronisation interval, 15 minutes or 1 hour?] To: client | No | Interval is configurable; not fixed in code |
| 2 | [NEEDS CLARIFICATION: what makes inventory data invalid (negative or non-integer units, unknown blood type)?] To: client | No | Negative or non-integer units and unknown blood types are invalid; one invalid row rejects the whole reply |
| 3 | [NEEDS CLARIFICATION: how long does NBSP wait for BMS, and is a failed synchronisation retried before the next interval?] To: client | No | One attempt per interval with the configured BMS timeout; the next interval retries |
| 4 | [NEEDS CLARIFICATION: is anyone notified after repeated failures? Risk: while syncs fail, the threshold check does not run, so no below-threshold alert can be raised and the Dept may read "no alert" as "stock is fine"] To: client | No | No email in release 1. S-F02-02 and S-F03-05 label the inventory "Dữ liệu chưa cập nhật" when the last valid sync is older than the stale limit (default 2 sync intervals, configurable, W0 Table 3) |
| 5 | RESOLVED 04/12/2026 (ADR-003 r3, Context Diagram v4.2, W0 Table 3): NBSP never writes to the Blood Management Software. UC-17 is read-only and UC-08 makes no reservation either; the Dept issues the dispatched units in the BMS. Original question: the Context Diagram showed two-way API synchronisation while FR-02-05 says NBSP only reads; confirm that UC-17 stays read-only and that reservations (UC-08) are the only write | No | UC-17 is read-only; NBSP has no write to the BMS |
| 6 | RESOLVED 2026-11-01: UC-17 approved as a new use case; AD-UC-11 starts from the call made by this diagram | No | UC-17 |
| 7 | RESOLVED 2026-11-01: the IF clause for an error or invalid data is added to the EARS of FR-02-05 | No | FR-02-05 EARS v2 |

## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Renders on mermaid.live | Pass (rendered with mermaid-cli 11.16.0; confirm on mermaid.live) | | |
| Every decision has guards on all outgoing flows | Pass (d0) | | |
| Every fork has a matching join | Pass (no fork) | | |
| Every system action cites an FR | Pass (s3 is a call step to AD-UC-11, FR-02-04) | | |
| Every FR of UC-17 appears in the diagram | Pass (1 of 1: FR-02-05) | | |
| Lane names match the Context Diagram | Pass (NBSP, Blood Management Software) | | |
| AI critic prompt run, findings resolved or logged | Pass, 3 findings: primary actor was BMS instead of Time → fixed; timeout not named → reading note on `[no]`; stale inventory after repeated failures → open question 4 | | |

## 8. Change log

Earlier versions, moved from the header on 06/12/2026 (wording unchanged):

- v0.5.1, 04/12/2026, text only, no node or flow changed: open question 5 resolved by ADR-003 r3
- v0.5, 02/12/2026: template format; primary actor is Time; short guards so labels do not overlap; stale-inventory label as default for open question 4
