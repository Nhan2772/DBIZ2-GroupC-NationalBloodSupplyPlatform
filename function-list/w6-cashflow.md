# W6 Financial Appraisal: Cash Flow, NPV, IRR and Payback


## 1. Assumptions

| Assumption | Value | Unit | Source / note |
|---|---|---|---|
| Discount rate (hurdle rate) | 12.0% | % per year | Retained from the previous W6 version. Replace with the course / NBC hurdle rate if one is specified. |
| Evaluation horizon | 5 | years (1 to 5) | Years beyond the horizon are switched off in section 2 (benefits and running cost become 0). |
| Annual running cost as % of build cost | 12.0% | % of build / year | Retained from the previous W6. Hosting, support, maintenance, and the external email service subscription (ADR-006; Architecture open point 10). Starts in Year 1. Not a supplier quote. |
| Contingency rate on the Must set | 0.0% | % of Must cost | W5 section 2: 0%, because the Could pool is already the scope contingency (Parameters §8). No double count. |
| Must-set cost (contingency base) | 47.460.000 | VND | Committed scenario cost from W2_Rollup (v3, 04/12/2026). |
| Other one-time cost (rollout, migration, training) | - | VND | Not in W2/W5. Enter hospital onboarding, data migration, training, security audit if quoted. Added to Year 0. |
| Benefit realisation factor (haircut on modelled benefits) | 100.0% | % of modelled | 100% = benefits as modelled below. Lower it for a conservative view (see also section 4). |

## Pessimistic: Must only

Cost floor only: the Must set alone cannot close a request for a reason other than No eligible stock, nor run the outage procedure of ADR-009 (W5 section 1).

| Line item | Year 0 | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 |
|---|---|---|---|---|---|---|
| Benefits (v1, not yet recalculated) | 0 | 13.524.969 | 27.049.937 | 38.320.744 | 45.083.229 | 45.083.229 |
| Running cost | 0 | -5.695.200 | -5.695.200 | -5.695.200 | -5.695.200 | -5.695.200 |
| Investment (build + contingency + other) | -47.460.000 | 0 | 0 | 0 | 0 | 0 |
| Net cash flow | -47.460.000 | 7.829.769 | 21.354.737 | 32.625.544 | 39.388.029 | 39.388.029 |
| Cumulative net cash flow | -47.460.000 | -39.630.231 | -18.275.494 | 14.350.050 | 53.738.079 | 93.126.108 |
| PV of net cash flow | -47.460.000 | 6.990.865 | 17.023.866 | 23.222.218 | 25.031.805 | 22.349.825 |

## Base: Must + Should

| Line item | Year 0 | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 |
|---|---|---|---|---|---|---|
| Benefits (v1, not yet recalculated) | 0 | 17.585.602 | 35.171.203 | 49.825.872 | 58.618.672 | 58.618.672 |
| Running cost | 0 | -7.596.000 | -7.596.000 | -7.596.000 | -7.596.000 | -7.596.000 |
| Investment (build + contingency + other) | -63.300.000 | 0 | 0 | 0 | 0 | 0 |
| Net cash flow | -63.300.000 | 9.989.602 | 27.575.203 | 42.229.872 | 51.022.672 | 51.022.672 |
| Cumulative net cash flow | -63.300.000 | -53.310.398 | -25.735.195 | 16.494.677 | 67.517.349 | 118.540.021 |
| PV of net cash flow | -63.300.000 | 8.919.288 | 21.982.783 | 30.058.389 | 32.425.830 | 28.951.634 |

## Optimistic: full scope

| Line item | Year 0 | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 |
|---|---|---|---|---|---|---|
| Benefits (v1, not yet recalculated) | 0 | 22.392.000 | 44.784.000 | 63.444.000 | 74.640.000 | 74.640.000 |
| Running cost | 0 | -9.535.200 | -9.535.200 | -9.535.200 | -9.535.200 | -9.535.200 |
| Investment (build + contingency + other) | -79.460.000 | 0 | 0 | 0 | 0 | 0 |
| Net cash flow | -79.460.000 | 12.856.800 | 35.248.800 | 53.908.800 | 65.104.800 | 65.104.800 |
| Cumulative net cash flow | -79.460.000 | -66.603.200 | -31.354.400 | 22.554.400 | 87.659.200 | 152.764.000 |
| PV of net cash flow | -79.460.000 | 11.479.286 | 28.100.128 | 38.371.219 | 41.375.277 | 36.942.212 |

## Results

> Provisional: the cost side uses W5 v3 (04/12/2026; v2 Base was 60.080.000 VND, NPV 63.650.810); the benefit side is still v1 (see the note at the top). NPV, IRR, payback, PI, BCR and break-even will change when the benefits are recalculated.

| Metric | Pessimistic: Must only | Base: Must + Should | Optimistic: full scope | How it is calculated |
|---|---|---|---|---|
| Year-0 investment (VND) | 47.460.000 | 63.300.000 | 79.460.000 | Build cost from W5 + contingency + other one-time cost |
| Steady-state benefit per year (VND) | 45.083.229 | 58.618.672 | 74.640.000 | Section 1.6 (to write): sum over features of full-scope benefit x coverage, x realisation factor. v1 figure, not yet recalculated |
| Total benefits over horizon (VND) | 169.062.108 | 219.820.021 | 279.900.000 | Sum of the Benefits row (after ramp-up) |
| Total running cost over horizon (VND) | 28.476.000 | 37.980.000 | 47.676.000 | Sum of the Running cost row |
| Net cash flow over horizon, undiscounted (VND) | 93.126.108 | 118.540.021 | 152.764.000 | Sum of Net cash flow, Year 0 to Year 5 |
| PV of benefits (VND) | 115.148.500 | 149.719.804 | 190.640.384 | Benefits x discount factor |
| PV of all costs: investment + running (VND) | 67.989.921 | 90.681.880 | 113.832.262 | Costs x discount factor |
| NPV at 12% (VND) | 47.158.579 | 59.037.924 | 76.808.122 | Year-0 flow + NPV() of Year 1-5 flows at the discount rate in B10 |
| IRR | 38.5% | 37.1% | 37.9% | IRR() over Year 0-5 net cash flow; "n/a" if no sign change |
| Simple payback (years) | 2.56 | 2.61 | 2.58 | Last year with negative cumulative cash flow + unrecovered amount / next year's cash flow |
| Simple payback (months) | 30.7 | 31.3 | 31.0 | Years x 12 |
| Discounted payback (years) | 3.01 | 3.07 | 3.04 | Same method on cumulative PV |
| Profitability index | 1.99 | 1.93 | 1.97 | 1 + NPV / Year-0 investment; above 1.00 creates value (PV of net inflows / Year-0 investment) |
| Benefit-cost ratio (PV benefits / PV all costs) | 1.69 | 1.65 | 1.67 | Above 1.00 means PV of benefits exceeds PV of all costs |
| Break-even benefit level (% of modelled benefits for NPV = 0) | 59.0% | 60.6% | 59.7% | 1 - NPV / PV of benefits. Below 100% = headroom; above 100% = NPV already negative |
| Decision signal | ACCEPT (provisional) | ACCEPT (provisional) | ACCEPT (provisional) | ACCEPT when NPV > 0 and IRR > discount rate |
