# W2 Costing and roll-up: NBSP

> DBIZ2 Group C. Function list and effective priorities exactly as in the team's costing sheet (29 L2, 55 L3). W1, W2 and W4 agree: same 29 L2 and 55 L3, same base hours, same EARS precision, same effective priorities (checked 04/12/2026, v3).

Lesson 5 (block W2). Fully derived from [W1](w1-function-list.md), the effective priorities in [W4](w4-priorities.md) and the class Parameters:

- Person-hours = base hours x AI leverage factor + base hours x verification factor.
- AI leverage: FE 0.35, BE 0.7, INT 1.0. Verification factor: 0.15 when the EARS criterion is precise, 0.4 when it is vague.
- Rate: FE Junior 200.000 VND/h; BE and INT Senior 300.000 VND/h.

## Cost per L3 work item

| L3 ID | Feature | L2 ID | Layer | Base hours | AI factor | AI-adj. hours | Verif. factor | Verif. hours | Person-hours | Band | Rate | Cost (VND) | Current priority | Effective priority | Risk order | Task key |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| FR-01-01-FE | F-01 | FR-01-01 | FE | 8 | 0.35 | 2.8 | 0.15 | 1.2 | 4.0 | Junior | 200.000 | 800.000 | Must | Must | 3 | 3009 |
| FR-01-01-BE | F-01 | FR-01-01 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Must | 2 | 2010 |
| FR-01-02-FE | F-01 | FR-01-02 | FE | 4 | 0.35 | 1.4 | 0.15 | 0.6 | 2.0 | Junior | 200.000 | 400.000 | Must | Must | 3 | 3011 |
| FR-01-02-BE | F-01 | FR-01-02 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Must | 2 | 2012 |
| FR-01-03-FE | F-01 | FR-01-03 | FE | 8 | 0.35 | 2.8 | 0.15 | 1.2 | 4.0 | Junior | 200.000 | 800.000 | Must | Must | 3 | 3013 |
| FR-01-03-BE | F-01 | FR-01-03 | BE | 16 | 0.70 | 11.2 | 0.15 | 2.4 | 13.6 | Senior | 300.000 | 4.080.000 | Must | Must | 2 | 2014 |
| FR-01-03-INT | F-01 | FR-01-03 | INT | 8 | 1.00 | 8.0 | 0.15 | 1.2 | 9.2 | Senior | 300.000 | 2.760.000 | Must | Must | 1 | 1015 |
| FR-01-04-FE | F-01 | FR-01-04 | FE | 8 | 0.35 | 2.8 | 0.15 | 1.2 | 4.0 | Junior | 200.000 | 800.000 | Must | Must | 3 | 3016 |
| FR-01-04-BE | F-01 | FR-01-04 | BE | 4 | 0.70 | 2.8 | 0.15 | 0.6 | 3.4 | Senior | 300.000 | 1.020.000 | Must | Must | 2 | 2017 |
| FR-01-05-FE | F-01 | FR-01-05 | FE | 4 | 0.35 | 1.4 | 0.15 | 0.6 | 2.0 | Junior | 200.000 | 400.000 | Must | Must | 3 | 3018 |
| FR-01-05-BE | F-01 | FR-01-05 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Must | 2 | 2019 |
| FR-01-06-FE | F-01 | FR-01-06 | FE | 4 | 0.35 | 1.4 | 0.15 | 0.6 | 2.0 | Junior | 200.000 | 400.000 | Must | Must | 3 | 3020 |
| FR-01-06-BE | F-01 | FR-01-06 | BE | 4 | 0.70 | 2.8 | 0.15 | 0.6 | 3.4 | Senior | 300.000 | 1.020.000 | Must | Must | 2 | 2021 |
| FR-01-07-BE | F-01 | FR-01-07 | BE | 4 | 0.70 | 2.8 | 0.15 | 0.6 | 3.4 | Senior | 300.000 | 1.020.000 | Must | Must | 2 | 2022 |
| FR-01-08-FE | F-01 | FR-01-08 | FE | 4 | 0.35 | 1.4 | 0.15 | 0.6 | 2.0 | Junior | 200.000 | 400.000 | Must | Must | 3 | 3023 |
| FR-01-08-BE | F-01 | FR-01-08 | BE | 4 | 0.70 | 2.8 | 0.15 | 0.6 | 3.4 | Senior | 300.000 | 1.020.000 | Must | Must | 2 | 2024 |
| FR-01-09-FE | F-01 | FR-01-09 | FE | 4 | 0.35 | 1.4 | 0.15 | 0.6 | 2.0 | Junior | 200.000 | 400.000 | Must | Should | 3 |  |
| FR-01-09-BE | F-01 | FR-01-09 | BE | 4 | 0.70 | 2.8 | 0.15 | 0.6 | 3.4 | Senior | 300.000 | 1.020.000 | Must | Should | 2 |  |
| FR-02-01-FE | F-02 | FR-02-01 | FE | 8 | 0.35 | 2.8 | 0.15 | 1.2 | 4.0 | Junior | 200.000 | 800.000 | Must | Must | 3 | 3027 |
| FR-02-01-BE | F-02 | FR-02-01 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Must | 2 | 2028 |
| FR-02-02-FE | F-02 | FR-02-02 | FE | 8 | 0.35 | 2.8 | 0.15 | 1.2 | 4.0 | Junior | 200.000 | 800.000 | Must | Should | 3 |  |
| FR-02-02-BE | F-02 | FR-02-02 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Should | 2 |  |
| FR-02-03-FE | F-02 | FR-02-03 | FE | 4 | 0.35 | 1.4 | 0.40 | 1.6 | 3.0 | Junior | 200.000 | 600.000 | Should | Could | 3 |  |
| FR-02-03-BE | F-02 | FR-02-03 | BE | 8 | 0.70 | 5.6 | 0.40 | 3.2 | 8.8 | Senior | 300.000 | 2.640.000 | Should | Could | 2 |  |
| FR-02-04-FE | F-02 | FR-02-04 | FE | 4 | 0.35 | 1.4 | 0.15 | 0.6 | 2.0 | Junior | 200.000 | 400.000 | Must | Could | 3 |  |
| FR-02-04-BE | F-02 | FR-02-04 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Could | 2 |  |
| FR-02-05-BE | F-02 | FR-02-05 | BE | 4 | 0.70 | 2.8 | 0.15 | 0.6 | 3.4 | Senior | 300.000 | 1.020.000 | Must | Must | 2 | 2035 |
| FR-02-05-INT | F-02 | FR-02-05 | INT | 8 | 1.00 | 8.0 | 0.15 | 1.2 | 9.2 | Senior | 300.000 | 2.760.000 | Must | Must | 1 | 1036 |
| FR-02-06-FE | F-02 | FR-02-06 | FE | 4 | 0.35 | 1.4 | 0.15 | 0.6 | 2.0 | Junior | 200.000 | 400.000 | Must | Should | 3 |  |
| FR-02-06-BE | F-02 | FR-02-06 | BE | 4 | 0.70 | 2.8 | 0.15 | 0.6 | 3.4 | Senior | 300.000 | 1.020.000 | Must | Should | 2 |  |
| FR-02-07-FE | F-02 | FR-02-07 | FE | 8 | 0.35 | 2.8 | 0.15 | 1.2 | 4.0 | Junior | 200.000 | 800.000 | Should | Should | 3 |  |
| FR-02-07-BE | F-02 | FR-02-07 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Should | Should | 2 |  |
| FR-03-01-FE | F-03 | FR-03-01 | FE | 8 | 0.35 | 2.8 | 0.15 | 1.2 | 4.0 | Junior | 200.000 | 800.000 | Must | Could | 3 |  |
| FR-03-01-BE | F-03 | FR-03-01 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Could | 2 |  |
| FR-03-02-FE | F-03 | FR-03-02 | FE | 8 | 0.35 | 2.8 | 0.15 | 1.2 | 4.0 | Junior | 200.000 | 800.000 | Must | Should | 3 |  |
| FR-03-02-BE | F-03 | FR-03-02 | BE | 16 | 0.70 | 11.2 | 0.15 | 2.4 | 13.6 | Senior | 300.000 | 4.080.000 | Must | Should | 2 |  |
| FR-03-03-FE | F-03 | FR-03-03 | FE | 4 | 0.35 | 1.4 | 0.15 | 0.6 | 2.0 | Junior | 200.000 | 400.000 | Must | Should | 3 |  |
| FR-03-03-BE | F-03 | FR-03-03 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Should | 2 |  |
| FR-03-04-FE | F-03 | FR-03-04 | FE | 8 | 0.35 | 2.8 | 0.15 | 1.2 | 4.0 | Junior | 200.000 | 800.000 | Must | Could | 3 |  |
| FR-03-04-BE | F-03 | FR-03-04 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Could | 2 |  |
| FR-03-05-BE | F-03 | FR-03-05 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Must | 2 | 2049 |
| FR-03-05-INT | F-03 | FR-03-05 | INT | 8 | 1.00 | 8.0 | 0.15 | 1.2 | 9.2 | Senior | 300.000 | 2.760.000 | Must | Must | 1 | 1050 |
| FR-03-06-FE | F-03 | FR-03-06 | FE | 8 | 0.35 | 2.8 | 0.15 | 1.2 | 4.0 | Junior | 200.000 | 800.000 | Must | Must | 3 | 3051 |
| FR-03-06-BE | F-03 | FR-03-06 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Must | 2 | 2052 |
| FR-03-06-INT | F-03 | FR-03-06 | INT | 4 | 1.00 | 4.0 | 0.15 | 0.6 | 4.6 | Senior | 300.000 | 1.380.000 | Must | Must | 1 | 1053 |
| FR-03-07-FE | F-03 | FR-03-07 | FE | 8 | 0.35 | 2.8 | 0.15 | 1.2 | 4.0 | Junior | 200.000 | 800.000 | Must | Must | 3 | 3054 |
| FR-03-07-BE | F-03 | FR-03-07 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Must | 2 | 2055 |
| FR-03-08-BE | F-03 | FR-03-08 | BE | 4 | 0.70 | 2.8 | 0.15 | 0.6 | 3.4 | Senior | 300.000 | 1.020.000 | Must | Must | 2 | 2056 |
| FR-04-01-FE | F-04 | FR-04-01 | FE | 4 | 0.35 | 1.4 | 0.15 | 0.6 | 2.0 | Junior | 200.000 | 400.000 | Must | Must | 3 | 3057 |
| FR-04-01-BE | F-04 | FR-04-01 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Must | 2 | 2058 |
| FR-04-02-FE | F-04 | FR-04-02 | FE | 4 | 0.35 | 1.4 | 0.15 | 0.6 | 2.0 | Junior | 200.000 | 400.000 | Must | Must | 3 | 3059 |
| FR-04-02-BE | F-04 | FR-04-02 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Must | 2 | 2060 |
| FR-04-03-BE | F-04 | FR-04-03 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Must | 2 | 2061 |
| FR-04-04-BE | F-04 | FR-04-04 | BE | 8 | 0.70 | 5.6 | 0.15 | 1.2 | 6.8 | Senior | 300.000 | 2.040.000 | Must | Could | 2 |  |
| FR-04-05-INT | F-04 | FR-04-05 | INT | 8 | 1.00 | 8.0 | 0.15 | 1.2 | 9.2 | Senior | 300.000 | 2.760.000 | Should | Could | 1 |  |

## Roll-up per feature

| Feature | Name | L2 | L3 | Base h | Must p-h | Should p-h | Could p-h | In-scope p-h | In-scope cost (VND) | Must share | Transactional FP | Base h per FP |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F-01 | Blood Ordering & Fulfillment | 9 | 18 | 112 | 76.8 | 5.4 | 0 | 82.2 | 22.460.000 | 93% | 20 | 5.6 |
| F-02 | Inventory Monitoring & Usage | 7 | 14 | 92 | 23.4 | 27.0 | 20.6 | 71.0 | 19.400.000 | 33% | 26 | 3.5 |
| F-03 | Clinical Demand & Forecasting | 8 | 16 | 124 | 45.6 | 26.4 | 21.6 | 93.6 | 25.880.000 | 49% | 31 | 4.0 |
| F-04 | Access & Authorization | 5 | 7 | 48 | 24.4 | 0 | 16.0 | 40.4 | 11.720.000 | 60% | 8 | 6.0 |
| **Project** | | **29** | **55** | **376** | **170.2** | **58.8** | **58.2** | **287.2** | **79.460.000** | **59%** | **85** | **4.4** |

## The three headline figures

| Scenario | Scope | Person-hours | Cost (VND) | Meaning |
|---|---|---|---|---|
| Committed | Must only | 170.2 | 47.460.000 | What the team guarantees to deliver |
| Expected | Must + Should | 229.0 | 63.300.000 | The figure given to the client; the base cash flow in W6 |
| Ceiling | Must + Should + Could | 287.2 | 79.460.000 | If the Could pool is never consumed |

## Threshold check (after W4)

| Indicator | Value | Threshold | Verdict |
|---|---|---|---|
| Must share of in-scope effort | 59.3% | at most 60% | PASS |
| Could share (contingency pool) | 20.3% | target 20% | PASS |
| In-scope effort vs team capacity | 287.2 p-h | at most 300 p-h | PASS |
| Hidden technical work, share of effort | 33.4% | at least 10% | PASS |
| L3 rows above 16 hours | 0 | 0 | PASS |
| Feature count | 4 | 3 to 6 | PASS |
| Function-point cross-check: (85 transactional FP + 57 data FP) x 3 h = 426 h, plus 64 h of NC work = 490 h vs 376 bottom-up base h | 23.3% apart | at most 30% | PASS |

Function-point cross-check (04/12/2026): the function points are unchanged. The stock count is counted inside the FR-02-07 external input (EI, 4 FP), and the My Requests list inside the FR-01-04 external inquiry (EQ, 3 FP); the new row FR-03-06-INT and the administrator script in FR-04-02-BE are hidden technical work of functions already counted. Counting the stock count as a second EI and the request list as a second EQ would add 7 FP (21 h, 511 h in total) and give 26.4% apart, still a PASS.

Three observations the team carries into W4:

1. Must sits at 59.3% of the effort, close to the 60% line: only about 5 p-h of new Must work fits before the test fails, so any new Must needs a Must to move down.
2. The Could pool is only 0.3 points above its 20% target. Raising any Could to Should breaks it: for example FR-03-04 (10.8 p-h) to Should lowers the Could share to 16.5%, as open question 4 of AD-UC-13 already warns.
3. In-scope effort of 287.2 p-h leaves only 12.8 p-h (4.3%) of headroom against the 300 p-h capacity. The bottom-up total is the lower side of the range, so plan on the Expected scenario (229.0 p-h) and keep the Could items as the buffer.

EARS precision, kept as in W1 (review of 04/12/2026): FR-03-02 stays precise because its criterion fixes the behaviour (rules applied to the whole period at the plan deadline, flag and reason stored, display filters) and the open thresholds (W5 question 4) are configuration values, not behaviour. FR-02-03 stays vague because "approaching expiry" and the storage location depend on the unit-level BMS data still open in W5 question 10. Changing either one would move the Could share off its 20% target (FR-03-02 vague: 19.9%; FR-02-03 precise: 19.4%).

## Changes in v3 (04/12/2026)

| Row | Change | Effect |
|---|---|---|
| FR-01-08-FE, FR-01-08-BE, FR-01-09-FE, FR-01-09-BE | Verification factor 0.40 → 0.15: W1 marks their EARS precise | −1.0 p-h each (Must −2.0, Should −2.0) |
| FR-01-04-FE | S 4 h → M 8 h (My Requests list added) | Must +2.0 p-h |
| FR-02-07-FE, FR-02-07-BE | S 4 h → M 8 h (stock count; go-live import) | Should +5.4 p-h |
| FR-03-06-INT | New row, S 4 h (email-service integration for every notice) | Must +4.6 p-h |
| FR-04-02-BE | S 4 h → M 8 h (administrator script) | Must +3.4 p-h |
| All rows | Rows follow the W1 order; task key = risk order x 1000 + row number + 8, for Must rows | Keys of later rows renumbered |

v2 figures (before this change): Committed 162.2 p-h / 45.160.000, Expected 217.6 / 60.080.000, Ceiling 275.8 / 76.240.000; 54 L3, 356 base h.
