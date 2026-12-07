# Activity Diagram: AD-UC-04 Record Blood Usage

| Field | Value |
|---|---|
| AD ID | `AD-UC-04` |
| Use case | `UC-04 Record Blood Usage` |
| Feature | `F-02 Inventory Monitoring & Usage` (W0 Table 2) |
| Primary actor | Hospital Staff |
| Lanes | Hospital Staff · NBSP · no external systems |
| Inputs (L3-L5) | Context Diagram v4.2 · Use Case Diagram · Sequence: `SD-UC-04` (v1) · Architecture/ADR: not used · W1 rows: FR-02-01, FR-02-06 · W0 BR-09, BR-12 |
| Trigger | Hospital Staff records blood type, blood product, unit quantity, usage date, used or discarded status and reason (FR-02-01). |
| Preconditions | Hospital Staff is signed in (assumed; UC-06 / FR-04-01). The hospital holds an inventory of that blood type: its opening balance was entered or imported at go-live (FR-02-07, one lot per blood type and product with the earliest expiry date; if FR-02-07 is not delivered, the stock starts at zero at go-live) and units were received (UC-03). |
| Success end state | Units are deducted from the hospital inventory and the transaction is in the usage history. |
| Failure end state(s) | None in this flow: a record that is invalid or exceeds the inventory is rejected with a reason and the flow returns to the check until the record is accepted. Abandoning the record is not modeled (no FR covers it). |
| FRs covered | `FR-02-01` · `FR-02-06` |
| Business rules applied | BR-09 (FEFO: a Discarded record with reason Expired deducts expired lots, every other record deducts lots not expired on the usage date, earliest expiry first) · BR-12 (valid values) |
| Version / status | v0.3.1 · Reviewed (04/12/2026, text only, no node or flow changed: Q2 resolved by BR-12; FEFO note and tests follow BR-09; precondition with go-live fallback) |
| Author | Nguyen Minh Anh |

## 1. Diagram

```mermaid
swimlane-beta TB
  subgraph HS["Hospital Staff"]
    start@{ shape: sm-circ }
    a1("Record blood type, product, quantity, usage date, used or discarded status and reason")
    a2("Correct the record and resubmit")
  end
  subgraph SYS["NBSP"]
    m1{" "}
    d1{"Record valid and enough units in inventory?"}
    s3("Reject record and show the reason (FR-02-06)")
    s1("Deduct units from hospital inventory, earliest expiry first (FR-02-01, BR-09)")
    s2("Append transaction to usage history (FR-02-01)")
    stop1@{ shape: fr-circ }
  end
  start --> a1 --> m1 --> d1
  d1 -->|"[accepted]"| s1 --> s2 --> stop1
  d1 -->|"[invalid or not enough units]"| s3 --> a2 --> m1
```

Reading notes:

- The rejection branch is FR-02-06 (W1): a record that is incomplete or asks for more units than the hospital holds changes nothing; the reason is shown and Hospital Staff correct and resubmit.
- `m1` is a merge. The first submission and every resubmission enter the check through it.
- Deduction order is BR-09 (FEFO): a Discarded record with reason Expired deducts the lots already expired on the usage date; every other record (Used, or Discarded for another reason) deducts only lots not expired on the usage date. Within that set, the earliest expiry date goes first.
- Used and discarded follow the same flow: both deduct units and append history; only the recorded status differs.
- A valid record is defined by BR-12 (Q2 resolved): only units supplied by NBC are recorded.
- Damaged or missing units found at receipt (UC-03) are recorded here as Discarded with reason "Damaged on arrival" or "Missing on arrival" (BR-03).

## 2. Node trace

| Node | Kind | Text | Traces to |
|---|---|---|---|
| m1 | Merge | (first submission or resubmission) | none (control node) |
| d1 | Decision | Record valid and enough units in inventory? | FR-02-01, FR-02-06; valid values pending (Q2) |
| s3 | Action | Reject record and show the reason | FR-02-06 |
| s1 | Action | Deduct units from hospital inventory, earliest expiry first | FR-02-01; BR-09 |
| s2 | Action | Append transaction to usage history | FR-02-01 |

## 3. Branches and acceptance tests

Values in these rows are examples. Replace them when Q2 is answered.

| Branch | Given | When | Then |
|---|---|---|---|
| d1 [accepted] | Hospital O- inventory is 6: 2 units expiring 5 Nov 2026 and 4 units expiring 20 Nov 2026 | Staff records O-, quantity 3, usage date 03 Nov 2026, status Used, reason Surgery | O- inventory is 3, all of it from the 20 Nov lot (both 5 Nov units and 1 of the 20 Nov units were deducted), and the usage history has a new entry for O- x 3, Used, Surgery |
| d1 [invalid or not enough units] | Hospital O- inventory is 1 unit, which expired on 01 Nov 2026 | Staff records O-, quantity 2, usage date 05 Nov 2026, status Discarded, reason Expired, then corrects quantity to 1 and resubmits | After the first submission nothing changes and the reason is shown (FR-02-06). After the resubmission O- inventory is 0 and the history has an entry for O- x 1, Discarded, Expired |

## 4. Object states used

| Object | States in this diagram | Full state list (all diagrams) |
|---|---|---|
| Hospital inventory | none (quantity changes only) | not defined in the workbook |

## 5. Screens touched

| Actor action | Screen ID |
|---|---|
| Record blood usage | S-F02-01 (Blood usage record) |
| Correct the record and resubmit | S-F02-01 (error state) |

## 6. Open questions

| # | Question | Blocking? | Default applied |
|---|---|---|---|
| 1 | [NEEDS CLARIFICATION: Confirm the handling chosen by the team: when the recorded quantity exceeds the hospital inventory or a required field is missing, the system rejects with a reason and Hospital Staff can correct and resubmit.] RESOLVED: approved as FR-02-06 (W1) | No | Closed: reject with a reason, change nothing, correct and resubmit |
| 2 | RESOLVED 04/12/2026 by W0 BR-12: blood type from the 8 types, product from the enabled list, whole quantity of 1 or more up to a configured maximum, usage date not in the future, status Used or Discarded, reason from a list per status (Other needs a note), NBC units only | No | BR-12 |
| 3 | [NEEDS CLARIFICATION: Confirm that units with the earliest expiry date are deducted first, and that this also applies to records with status Discarded.] | No | RESOLVED 18/11, refined 04/12/2026: BR-09, earliest expiry first; Discarded with reason Expired takes expired lots, every other record takes lots not expired on the usage date; inventory is kept per lot. |

## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Renders on mermaid.live | Pass | | |
| Every decision has guards on all outgoing flows | Pass | | |
| Every fork has a matching join | Pass (no fork) | | |
| Every system action cites an FR | Pass | | |
| Every FR of UC-04 appears in the diagram | Pass (2 of 2: FR-02-01, FR-02-06) | | |
| Lane names match the Context Diagram | Pass | | |
| AI critic prompt run, findings resolved or logged | Pass, 3 findings: usage date and product missing in a1 → fixed; damaged units at receipt → reading note (BR-03); valid values of a record → open question 2 (blocking) | | |

## 8. Change log

Earlier versions, moved from the header on 06/12/2026 (wording unchanged):

- v0.3, 02/12/2026: usage date and product in a1 as in FR-02-01 and SD-UC-04; Q1 closed by FR-02-06; Q3 by BR-09; screens and verification log filled
