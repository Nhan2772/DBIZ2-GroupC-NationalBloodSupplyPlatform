# W6 Financial Appraisal: Cash Flow, NPV, IRR and Payback

> DBIZ2 Group C. v4 (06/12/2026). Mirror of the sheet `W6_Financial_Appraisal` in `W6_Financial_Appraisal_v4.xlsx` (sheets `W2_Rollup`, `W5_Handover`, `W6_Financial_Appraisal`; every figure is a formula). **Provisional:** costs trace to W2/W5 v3, but the benefit drivers and the one-time onboarding cost are placeholders (9 yellow cells). Do not present NPV or IRR as observed results (README); read the break-even and sensitivity tables (section 4).

## What changed from the previous W6

| Topic | Previous W6 | v4 | Source |
|---|---|---|---|
| Scenario costs | Sheet: 46.500.000 / 60.920.000 / 77.580.000 VND (a roll-up in no repository version); markdown: v3 costs with v1 benefits | 47.460.000 / 63.300.000 / 79.460.000 VND, 170.2 / 229.0 / 287.2 p-h, computed from the 55 L3 rows | W2 v3, W5 v3 (04/12/2026) |
| Effective priorities | Per-feature hours of an older W4 (FR-01-09 Could, FR-03-01 Must) | FR-01-09 Should; FR-02-03, FR-02-04, FR-03-01, FR-03-04, FR-04-04, FR-04-05 Could | W4 v3 |
| Benefit coverage rule | Share of the whole feature's effort in scope | Share of the effort of the L2 functions that drive each benefit (section 1.6) | Review 06/12/2026 |
| Wastage benefit (D2) | 39–66 % credited in Pessimistic and Base | 0 % until the near-expiry list FR-02-03 (Could) is built | W4 v3; FR-02-03 |
| One-time cost | 0 | Onboarding (W5 question 7) and personal-data compliance documents (ADR-008), placeholders | W5 §4–§5; ADR-008 |
| Volumes | Unspecified product | Red blood cells only | BR-01; W5 questions 5, 13 |
| Running cost note | Hosting, support, maintenance | Also the email-service subscription; to check against the hosting quote | ADR-006, ADR-008; Architecture point 10 |
| Decision signal | ACCEPT | ACCEPT (provisional) while placeholders remain | W5 §5; README |
| Sensitivity and self-check | Announced, not in the export | Sections 4 and 5 present; all checks OK | — |

## 1. Assumptions

### 1.1 General

| Assumption | Value | Status | Note |
|---|---|---|---|
| Discount rate | 12.0% | Previous W6 | Replace with the course / NBC hurdle rate if one is given |
| Evaluation horizon | 5 years | Previous W6 | Years beyond the horizon are switched off |
| Running cost, % of build cost per year | 12.0% | Previous W6; ADR-006, ADR-008 | Hosting in Viet Nam, support, maintenance, email subscription (ADR-006, ADR-008); not a quote |
| Contingency on the Must set | 0.0% | W5 §2; Parameters §8 | 0 %: the Could pool is the contingency (W5 §2) |
| Must-set cost | 47.460.000 | W5_Handover | Committed scenario cost (W2/W5 v3) |
| Benefit realisation factor | 100.0% | Team choice | 100 % = as modelled |

### 1.2 Scale (placeholders)

| Assumption | Value | Note |
|---|---|---|
| Hospitals live at steady state | 20 | pilot cohort; scope is 180+ hospitals |
| Red-cell requests per hospital per month | 8 | NBC order log |
| Loaded staff cost (VND/h) | 100.000 | salary × overhead |

### 1.3 Other one-time cost in Year 0 (new)

| Item | Quantity | Rate (VND) | Cost (VND) | Status |
|---|---|---|---|---|
| Hospital onboarding (opening-balance import, accounts, training), W5 question 7 | 4 h × 20 hospitals | 200.000 | 16.000.000 | PLACEHOLDER |
| Personal-data compliance documents (ADR-008) | 16 h | 300.000 | 4.800.000 | PLACEHOLDER |
| Other quoted items (security audit, migration) | — | — | 0 | until quoted |
| **Total** | | | **20.800.000** | |

### 1.4 Benefit drivers (full scope, red blood cells; placeholders)

| Driver | Feature | Annual volume | Effect | Unit value (VND) | Full-scope benefit (VND/yr) |
|---|---|---|---|---|---|
| D1 Staff time saved per blood request (request to receipt) | F-01 | 1.920 | 0.17 h | 100.000 | 32.640.000 |
| D2 NBC red-cell units discarded at expiry, avoided | F-02 | 300 | 15.0% | 600.000 | 27.000.000 |
| D3 Emergency re-supply trips avoided | F-03 | 150 | 20.0% | 500.000 | 15.000.000 |
| **Total** | | | | | **74.640.000** |

Adoption ramp (placeholder): Year 1 30 %, Year 2 60 %, Year 3 85 %, Year 4–5 100 %.

### 1.6 Benefit-driver map

A driver delivers its benefit in proportion to the person-hours of its own L2 functions that are in scope:

- **D1** staff time per request: FR-01-01 to FR-01-09 (all F-01; FR-01-09 is Should).
- **D2** wastage avoided: FR-02-03 near-expiry list only (Could). FEFO pre-selection at dispatch (FR-01-03) and the below-threshold alert (FR-02-04) are not credited; change the flags in the sheet if NBC attributes wastage to them.
- **D3** emergency trips avoided: FR-03-01 to FR-03-08 (all F-03; FR-03-01 and FR-03-04 Could, FR-03-02 and FR-03-03 Should).
- F-04 is an enabler with no cash line.

### 1.7 Coverage and steady-state benefit (VND / year, before the realisation factor)

| Driver | Coverage Pess | Coverage Base | Coverage Opt | Pessimistic | Base | Optimistic |
|---|---|---|---|---|---|---|
| D1 | 93.4% | 100.0% | 100.0% | 30.495.766 | 32.640.000 | 32.640.000 |
| D2 | 0.0% | 0.0% | 100.0% | 0 | 0 | 27.000.000 |
| D3 | 48.7% | 76.9% | 100.0% | 7.307.692 | 11.538.462 | 15.000.000 |
| **Total** | | | | **37.803.459** | **44.178.462** | **74.640.000** |

## 2. Scenarios and cash flow (VND)

| Scenario | Build cost (W5) | Other one-time | Year-0 investment | Benefit / yr | Running cost / yr |
|---|---|---|---|---|---|
| Pessimistic: Must only | 47.460.000 | 20.800.000 | 68.260.000 | 37.803.459 | 5.695.200 |
| Base: Must + Should | 63.300.000 | 20.800.000 | 84.100.000 | 44.178.462 | 7.596.000 |
| Optimistic: full scope | 79.460.000 | 20.800.000 | 100.260.000 | 74.640.000 | 9.535.200 |

Pessimistic is a cost floor, not a release that runs on its own (W5 §1).

### Pessimistic: Must only

| Line item | Year 0 | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 |
|---|---|---|---|---|---|---|
| Benefits | 0 | 11.341.038 | 22.682.075 | 32.132.940 | 37.803.459 | 37.803.459 |
| Running cost | 0 | -5.695.200 | -5.695.200 | -5.695.200 | -5.695.200 | -5.695.200 |
| Investment (build + contingency + one-time) | -68.260.000 | 0 | 0 | 0 | 0 | 0 |
| Net cash flow | -68.260.000 | 5.645.838 | 16.986.875 | 26.437.740 | 32.108.259 | 32.108.259 |
| Cumulative net cash flow | -68.260.000 | -62.614.162 | -45.627.287 | -19.189.547 | 12.918.712 | 45.026.970 |
| PV of net cash flow | -68.260.000 | 5.040.926 | 13.541.833 | 18.817.861 | 20.405.379 | 18.219.088 |
| Cumulative PV | -68.260.000 | -63.219.074 | -49.677.241 | -30.859.380 | -10.454.001 | 7.765.088 |

### Base: Must + Should

| Line item | Year 0 | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 |
|---|---|---|---|---|---|---|
| Benefits | 0 | 13.253.538 | 26.507.077 | 37.551.692 | 44.178.462 | 44.178.462 |
| Running cost | 0 | -7.596.000 | -7.596.000 | -7.596.000 | -7.596.000 | -7.596.000 |
| Investment (build + contingency + one-time) | -84.100.000 | 0 | 0 | 0 | 0 | 0 |
| Net cash flow | -84.100.000 | 5.657.538 | 18.911.077 | 29.955.692 | 36.582.462 | 36.582.462 |
| Cumulative net cash flow | -84.100.000 | -78.442.462 | -59.531.385 | -29.575.692 | 7.006.769 | 43.589.231 |
| PV of net cash flow | -84.100.000 | 5.051.374 | 15.075.795 | 21.321.870 | 23.248.816 | 20.757.871 |
| Cumulative PV | -84.100.000 | -79.048.626 | -63.972.832 | -42.650.962 | -19.402.146 | 1.355.725 |

### Optimistic: full scope

| Line item | Year 0 | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 |
|---|---|---|---|---|---|---|
| Benefits | 0 | 22.392.000 | 44.784.000 | 63.444.000 | 74.640.000 | 74.640.000 |
| Running cost | 0 | -9.535.200 | -9.535.200 | -9.535.200 | -9.535.200 | -9.535.200 |
| Investment (build + contingency + one-time) | -100.260.000 | 0 | 0 | 0 | 0 | 0 |
| Net cash flow | -100.260.000 | 12.856.800 | 35.248.800 | 53.908.800 | 65.104.800 | 65.104.800 |
| Cumulative net cash flow | -100.260.000 | -87.403.200 | -52.154.400 | 1.754.400 | 66.859.200 | 131.964.000 |
| PV of net cash flow | -100.260.000 | 11.479.286 | 28.100.128 | 38.371.219 | 41.375.277 | 36.942.212 |
| Cumulative PV | -100.260.000 | -88.780.714 | -60.680.587 | -22.309.368 | 19.065.910 | 56.008.122 |

## 3. Results

| Metric | Pessimistic | Base | Optimistic | How it is calculated |
|---|---|---|---|---|
| Year-0 investment (VND) | 68.260.000 | 84.100.000 | 100.260.000 | Build cost (W5) + contingency + one-time cost |
| Steady-state benefit per year (VND) | 37.803.459 | 44.178.462 | 74.640.000 | Section 1.7 × realisation factor |
| Total benefits over horizon (VND) | 141.762.970 | 165.669.231 | 279.900.000 | Sum of Benefits |
| Total running cost over horizon (VND) | 28.476.000 | 37.980.000 | 47.676.000 | Sum of Running cost |
| Net cash flow over horizon, undiscounted (VND) | 45.026.970 | 43.589.231 | 131.964.000 | Sum of Net cash flow |
| PV of benefits (VND) | 96.555.009 | 112.837.605 | 190.640.384 | Benefits × discount factor |
| PV of all costs (VND) | 88.789.921 | 111.481.880 | 134.632.262 | Investment + running × discount factor |
| NPV at 12 % (VND) | 7.765.088 | 1.355.725 | 56.008.122 | Year-0 flow + NPV() of Years 1–5 |
| IRR | 15.6% | 12.5% | 28.1% | IRR() over Years 0–5 |
| Simple payback (years) | 3.60 | 3.81 | 2.97 | Last negative year + unrecovered / next flow |
| Simple payback (months) | 43.2 | 45.7 | 35.6 | Years × 12 |
| Discounted payback (years) | 4.57 | 4.93 | 3.54 | Same on cumulative PV |
| Profitability index | 1.11 | 1.02 | 1.56 | 1 + NPV / Year-0 investment |
| Benefit-cost ratio | 1.09 | 1.01 | 1.42 | PV benefits / PV costs |
| Break-even benefit level | 92.0% | 98.8% | 70.6% | 1 − NPV / PV benefits |
| Decision signal | ACCEPT (provisional) | ACCEPT (provisional) | ACCEPT (provisional) | ACCEPT when NPV > 0 and IRR > 12 %; provisional while placeholders remain |

**Reading.** With the v3 costs and the same placeholders, the Base NPV falls from about 71 million (old per-feature rule, no one-time cost) to about 22 million when the wastage benefit is tied to FR-02-03, and to about 1.4 million once the placeholder onboarding and compliance cost (20.8 million) is added. Base now needs 98.8 % of the modelled benefits to break even: the decision depends on the benefit evidence and on the onboarding cost that NBC must supply (W5 §5). Optimistic, which includes the near-expiry list, keeps a clear margin.

## 4. Sensitivity

### 4.1 Base NPV (VND) by benefit realisation and discount rate

| Realisation | 8.0% | 10.0% | 12.0% | 15.0% | 20.0% |
|---|---|---|---|---|---|
| 40.0% | -63.489.949 | -64.985.088 | -66.346.838 | -68.169.969 | -70.719.432 |
| 50.0% | -50.755.280 | -53.007.656 | -55.063.077 | -57.821.718 | -61.695.118 |
| 60.0% | -38.020.610 | -41.030.224 | -43.779.317 | -47.473.468 | -52.670.804 |
| 80.0% | -12.551.272 | -17.075.359 | -21.211.796 | -26.776.967 | -34.622.175 |
| 100.0% | 12.918.066 | 6.879.505 | 1.355.725 | -6.080.466 | -16.573.546 |
| 120.0% | 38.387.405 | 30.834.369 | 23.923.246 | 14.616.034 | 1.475.082 |

### 4.2 NPV (VND) by scenario and benefit realisation (12 %)

| Realisation | Pessimistic | Base | Optimistic |
|---|---|---|---|
| 40.0% | -50.167.918 | -66.346.838 | -58.376.109 |
| 50.0% | -40.512.417 | -55.063.077 | -39.312.070 |
| 60.0% | -30.856.916 | -43.779.317 | -20.248.032 |
| 80.0% | -11.545.914 | -21.211.796 | 17.880.045 |
| 100.0% | 7.765.088 | 1.355.725 | 56.008.122 |
| 120.0% | 27.076.089 | 23.923.246 | 94.136.198 |

### 4.3 Base NPV by hospitals live (D1 benefit and onboarding cost scale with hospitals)

| Hospitals | Base NPV (VND) | Profitability index |
|---|---|---|
| 10 | -32.327.703 | 0.58 |
| 20 | 1.355.725 | 1.02 |
| 40 | 68.722.581 | 1.69 |
| 90 | 237.139.721 | 2.69 |
| 180 | 540.290.572 | 3.55 |

## 5. Self-check

| Check | Result |
|---|---|
| W5 scenario costs and hours = figures written in w5-handover.md (v3) | OK |
| Driver map (1.6) person-hours = W2 in-scope total | OK |
| Every L2 of the map is found in W2_Rollup (no missing match) | OK |
| W2 threshold checks (Must ≤ 60%, Could ≥ 20%, in-scope ≤ 300 p-h) | OK |
| Coverages of section 1.7 between 0% and 100% | OK |
| Year-0 investment rises Pessimistic < Base < Optimistic | OK |
| Base NPV in section 3 = sum of the Base PV row (VND) | OK |
| Base NPV in section 3 = closed-form NPV used by section 4 (VND) | OK |
| Running cost = rate × build cost for every scenario | OK |
| Placeholders remaining (information: the result stays provisional while > 0) | OK – provisional |
| **All checks** | **ALL OK** |

## Before quoting the result

- Replace the 9 placeholders with NBC evidence: hospitals live, requests per hospital, staff cost, the three benefit drivers, the ramp-up, onboarding hours per hospital and compliance hours (W5 questions 7 and 13).
- Confirm with NBC which functions act on wastage (section 1.6): crediting FEFO at dispatch (FR-01-03, Must) would raise D2 in every scenario.
- Replace the 12 % running cost with a hosting quote (ADR-008).
