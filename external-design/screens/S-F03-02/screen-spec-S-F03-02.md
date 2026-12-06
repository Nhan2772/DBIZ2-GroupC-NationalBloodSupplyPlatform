# Screen Spec: S-F03-02 Demand Data Review

| Field | Value |
|---|---|
| Screen ID | `S-F03-02` |
| Screen name | Demand Data Review (UI title: **“Rà soát dữ liệu nhu cầu”**) |
| Actor | NBC Forecasting Analyst — Chuyên viên phân tích dự báo NBC |
| Priority | Should (per Screen List; does not change any FR priorities) |
| Feature | F-03 Clinical Demand & Forecasting |
| Use cases / FRs | UC-13 · FR-03-02, FR-03-03; related FR-03-04, FR-03-08, FR-04-03, FR-04-04 |
| Activity / Sequence | [`AD-UC-13`](../../../activity/AD-UC-13.md) (v0.9) · [`SD-UC-13`](../../../use-case/SD-UC-13.md) (v2) |
| Usage Flow | NBC Forecasting Analyst Flow 1, [`usage-flow.md`](../../usage-flow.md) |
| Frame size | **1440 × 1024 px**, desktop, 1× (no mobile mockup) |
| Mockup images | `img/S-F03-02-{default,empty,loading,error,success}.png`, the two Default variants `img/S-F03-02-{responded,waiting}.png`, and each corresponding `-numbered.png` (14 PNG). HTML sources of the two variants: `src/S-F03-02-{responded,waiting}.html` (1440 × 1024, Inter, UI conventions §6 tokens) |
| Design reference | **Canonical screen `external-design/screens/S-F01-01`** (same outer layout); project UI Conventions v2.0 |
| Version | v3.2 · 02/12/2026 (changes at the end of this file) |
| Status | Draft — pending group review |

## 1. Purpose

**Shown when:** an authorised NBC Forecasting Analyst opens the clinical demand review workspace through the common sign-in (`S-F04-01`), the Analyst menu, or the link in the verification-result email (response or no response, ADR-006), which opens the record. The analyst selects a hospital, date range and blood group. NBSP loads usage quantities, transfusion-patient counts, scheduled demand, flags and their reasons (`FR-03-02`).

**Main task:** choose a flagged record and **Chấp nhận bản ghi**, **Loại khỏi dự báo**, or **Yêu cầu xác minh**. A verification request becomes `Pending Verification` and is handed off to Hospital Staff on UC-14; it is **not** an instant successful verification. While the hospital has not answered, the record shows "Đang chờ bệnh viện phản hồi". When the result comes back, the record returns to the review with the hospital response (or "no response" when the request is `Overdue`) and the analyst accepts or excludes it; a "no response" record can be accepted only with a note (`FR-03-03`, AD-UC-13 v0.9). A record is sent for verification at most once. The server appends the decision history (`FR-04-04`).

**Leaves this screen when:** the user explicitly selects “Xem xét & duyệt dự báo” (`S-F03-04`) from the sidebar or logs out to `S-F04-01`. Completing UC-13 does **not** immediately navigate to UC-15: closing the demand period and generating a forecast draft are background processes (`FR-03-08`, `FR-03-05`).

## 2. Mockup

![S-F03-02 Default](img/S-F03-02-default.png)

**Shared NBSP layout:** the same role-aware left sidebar, NBSP brand, 64px account/logout bar, breadcrumb, page heading, subtitle, white rounded cards, form controls, typography, colors, spacing and desktop margins used by the group's **S-F01-01** reference. The only structural difference is the business content: a demand/forecast table in the primary (left) card and its record-review panel in the supporting (right) card. **No alternate HuyếtMạch logo, top-bar global search, analytics KPI card row, or bottom account avatar.**

**Numbered images:** the blue numbers in each image refer directly to the element IDs in §3. **Five original + five numbered** images are provided, following the sample S-F01-01's exact naming convention.

| State | Numbered image | Numbers visible |
|---|---|---|
| **Default** | ![S-F03-02 default numbered](img/S-F03-02-default-numbered.png) | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24 |
| **Empty** | ![S-F03-02 empty numbered](img/S-F03-02-empty-numbered.png) | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 25 |
| **Loading** | ![S-F03-02 loading numbered](img/S-F03-02-loading-numbered.png) | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 26 |
| **Error** | ![S-F03-02 error numbered](img/S-F03-02-error-numbered.png) | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 27, 28 |
| **Success** | ![S-F03-02 success numbered](img/S-F03-02-success-numbered.png) | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 29, 30 |
| **Default — result returned** (v3.2) | ![S-F03-02 responded numbered](img/S-F03-02-responded-numbered.png) | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 31 |
| **Default — waiting for hospital** (v3.2) | ![S-F03-02 waiting numbered](img/S-F03-02-waiting-numbered.png) | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 32 |

Element 32 appears twice in the waiting image (status chip in the selected table row and the notice in the record card) and is numbered once, on the notice.

| State | Original PNG |
|---|---|
| **Default** | [`img/S-F03-02-default.png`](img/S-F03-02-default.png) |
| **Empty** | [`img/S-F03-02-empty.png`](img/S-F03-02-empty.png) |
| **Loading** | [`img/S-F03-02-loading.png`](img/S-F03-02-loading.png) |
| **Error** | [`img/S-F03-02-error.png`](img/S-F03-02-error.png) |
| **Success** | [`img/S-F03-02-success.png`](img/S-F03-02-success.png) |
| **Default — result returned** | [`img/S-F03-02-responded.png`](img/S-F03-02-responded.png) (record 03/10/2026 corrected by the hospital from 40 to 14 đơn vị on 12/10/2026 10:20; Accept and Exclude only) |
| **Default — waiting for hospital** | [`img/S-F03-02-waiting.png`](img/S-F03-02-waiting.png) (record 03/10/2026 Pending Verification, deadline 14/10/2026 17:00; no decision buttons) |

All UI labels are Vietnamese. The output is a **1440 × 1024 px desktop image**, using the tokens in [UI Conventions v2.0](../../ui-conventions.md). Representative values are test data, not real hospital records or new business thresholds.

## 3. Element inventory

Every number refers to a visible element or UI group; English terms in the spec are for engineering traceability, while labels rendered in the images are Vietnamese.

### 3.1. Page frame — all states

| # | Element | Type | Content / data source | Required | Validation and behaviour |
|---:|---|---|---|---|---|
| 1 | Brand | Logo + text | `NBSP`; “Chuỗi cung ứng máu” | Yes | Exact structure/position as S-F01-01; no actor-specific rebranding. |
| 2 | Menu for Forecasting Analyst | Role-based navigation | “Rà soát dữ liệu nhu cầu”, “Xem xét & duyệt dự báo”; active item highlighted | Yes | Only screens authorised to Analyst are displayed (FR-04-03). |
| 3 | Account header | Read-only session text | NBC unit/account display name from the authenticated session (exact API field pending); role “Chuyên viên phân tích dự báo” | Yes | No unrelated account or simulated personal name. |
| 4 | Đăng xuất | Secondary button | Static action label | Yes | Ends session; navigates to `S-F04-01`. |
| 5 | Breadcrumb | Read-only navigation context | “Dự báo và dữ liệu / [Tên màn hình]” | Yes | Text contextual only; does not create a new screen/route. |
| 6 | Page title | Heading | Screen title in Vietnamese | Yes | Must equal UI Conventions and Screen List. |
| 7 | Subtitle | Supporting text | One short description of business task | Yes | No claim that the system has completed a task prematurely. |

### 3.2. Demand data and review controls

| # | Element | Type | Content / data source | Required | Validation and behaviour |
|---:|---|---|---|---|---|
| 8 | Dữ liệu nhu cầu heading | Card title + description | Section title and purpose | Yes | Left main card is aligned with S-F01-01 primary card. |
| 9 | Bệnh viện | Select | `filter.hospital_id` — sample “Bệnh viện A” | Yes | Authorised hospital only, required for filtered query. |
| 10 | Khoảng thời gian | Date-range select | `filter.date_from`, `date_to`, `dd/MM/yyyy` | Yes | Start ≤ end; dates are not invented by the UI. |
| 11 | Nhóm máu | Select | `filter.blood_group`: example O+ | Yes | Only configured ABO+Rh values; may change before query. |
| 12 | Áp dụng bộ lọc | Primary button | Run demand-data query | Yes | Disabled while query is loading. |
| 13 | Phạm vi / số liệu tổng | Read-only summary strip | Response counts: all records, flagged, Pending Verification | If loaded | Numbers refer to same filter and returned dataset. 24/3/1 are mock values. |
| 14 | Bảng dữ liệu nhu cầu | Table | `record.date`, `hospital`, `blood_group`, `usage_units`, `patient_count`, `scheduled_demand_units`, `record.status` | If records | One row per record; clinic counts labelled; no fabricated hospital privacy scope. |
| 15 | Dòng đang chọn | Selected table row | `record.id`, highlighted first row with “Xem” action | If selected | Panel must reference exactly this record; highlight uses green bar + background. |
| 16 | Phân trang | Pagination | Current page, total records | If multiple records | Shown 1–5/24 only as mock data; number of rows configurable. |
| 17 | Chi tiết bản ghi | Support card | Record context: hospital, day, blood group | Yes | Right card reuses form/card style of S-F01-01. |
| 18 | Trạng thái bản ghi | Status chip | UI anomaly flag ("Bất thường") / record `Pending Verification` waiting ("Đang chờ xác minh") / result returned ("Đã có phản hồi · chờ quyết định") | If record | Distinguish the anomaly flag, the verification-request Overdue state and the demand-record Pending Verification state; do not combine them into one database status. |
| 19 | Các chỉ số bản ghi | Read-only key/value | Hospital, blood group, used units, patient count, planned demand | If selected | Must match selected `record.id`. |
| 20 | Lý do cần xem xét | Warning notice | `flag_reason` or overdue explanation supplied by system | If flagged | Does not invent anomaly threshold. |
| 21 | Ghi chú quyết định | Textarea | `decision.note` | Conditional | Required for Overdue acceptance; otherwise per W1. |
| 22 | Chấp nhận bản ghi | Primary button | `decision.action=accept` | If eligible | Overdue branch requires non-empty note; no save when validation fails. |
| 23 | Loại khỏi dự báo | Secondary button | `decision.action=exclude` | If eligible | Store Excluded + audit; no automatic forecast publish. |
| 24 | Yêu cầu xác minh | Secondary button | `decision.action=request_verification` | If eligible | Create request, mark Pending Verification and notify Hospital via the verification email. **Hidden** once the record has been sent for verification, also after the result comes back (once per record, AD-UC-13 d2 guard, SR-13-10). |

### 3.3. State-specific elements

| # | Element | Type | Content / data source | Required | Validation and behaviour |
|---:|---|---|---|---|---|
| 25 | Empty placeholder | Info state | “Không có dữ liệu phù hợp”; adjust filters | Empty | Means current query is empty, not necessarily that the full dataset is empty. |
| 26 | Loading skeleton | Placeholder | Demand table and selected-record panel while retrieving | Loading | No record decision can be submitted while loading. |
| 27 | Error banner | Alert | “Chưa thể chấp nhận bản ghi”; overdue note required | Error | Server record remains unchanged. |
| 28 | Inline note error | Validation text | “Nhập ghi chú trước khi chấp nhận bản ghi quá hạn.” | Error | Displayed beneath textarea; error not conveyed by color alone. |
| 29 | Success banner | Status message | “Đã ghi nhận yêu cầu xác minh…” | Success | Shown after verified server response. |
| 30 | Pending Verification information | Read-only notice | Record now waiting for Hospital UC-14 | Success | Not confused with Accepted/verified. |
| 31 | Phản hồi của bệnh viện | Read-only panel in the record card | `verification.result` ("Bệnh viện đã phản hồi" or "Không có phản hồi (quá hạn)"); for a response: `response.type` (Xác nhận / Sửa / Bổ sung), `record.prior_value` → `response.corrected_value` (Correct only), `response.note`, `verification.responded_at` | If the verification result has come back | Read-only; shown above the decision buttons so the analyst decides with the response in view (AD-UC-13 a2, SR-13-11). Accept and Exclude are offered, Request verification is hidden. Image: `S-F03-02-responded.png`. |
| 32 | Đang chờ bệnh viện phản hồi | Status label in the table row (14) and the record card (18) | `record.status` = Pending Verification and no result yet; text "Đang chờ bệnh viện phản hồi" with clock icon, plus "Hạn `verification.deadline`" | If Pending Verification without result | Read-only; Accept, Exclude and Request verification are not offered for this record until the result comes back or the cut-off is reached (AD-UC-13 d1). Image: `S-F03-02-waiting.png`. |

## 4. States

| State | What the user sees | Trigger |
|---|---|---|
| **Default** | Shared NBSP shell; demand filter, slim summary (not separate analytics cards), result table and selected-record detail on right. Analyst chooses Accept/Exclude/Request Verification. | Valid query returns at least one record. |
| **Empty** | Filter controls remain; left table area shows “Không có dữ liệu phù hợp”; right card explains no record is selected; no decision actions. | Filtered query returns zero rows. |
| **Loading** | Filter values persist but action is disabled; table and detail become skeletons, no success message. | Initial load or filter submission before server responds. |
| **Error** | Right panel shows overdue verification, missing-note banner and inline error. Existing values and selected row are preserved. | Analyst attempts Accept on Overdue without a note. No decision is stored. |
| **Success** | Right panel shows verified creation of a verification request; selected record shows “Đang chờ xác minh”. | Server records request and reports success; Hospital response is still outstanding. |
| **Default — result returned** | Selected row chip "Đã có phản hồi"; record card chip "Đã có phản hồi · chờ quyết định", the flag reason, then the hospital response panel (element 31: response type, 40 → 14 đơn vị, reason, time); note field; Accept and Exclude only, with the line that the record cannot be sent for verification again. When the result is "no response" the panel says "Không có phản hồi (quá hạn)" and Accept needs a note (Error state). | The verification result of the selected record has come back (UC-14 response, or the deadline passed). |
| **Default — waiting for hospital** | Selected row chip "Đang chờ bệnh viện"; record card chip "Đang chờ xác minh", the flag reason, and the notice "Đang chờ bệnh viện phản hồi" with the sending time and the deadline (element 32); no note field and no decision buttons; a line that the record is excluded if still undecided at the cut-off. | The selected record is Pending Verification and its result has not come back. |

**Other supported behaviours not illustrated as separate PNGs:** Non-empty result sets with no flagged rows (read-only, no decision), Accepted/Excluded confirmation messages, a hospital response returning an item for analyst re-review, uncertain network outcome, and the background deadline/cut-off rule. A Pending Verification record cannot be presented as Accepted merely because the email was sent. Each uses this same Screen ID and is described in AD/SD.

## 5. Interactions and navigation

| # | Element | User action | System response | Screen |
|---:|---|---|---|---|
| 1 | Sidebar review | Click | Retains or reopens current workspace. | `S-F03-02` |
| 2 | Sidebar forecast | Click | Opens draft-review workspace; does not create draft. | `S-F03-04` |
| 3 | Filters | Select hospital, dates, blood group | Updates temporary selections; validates scope. | Stays |
| 4 | Áp dụng bộ lọc | Click | Retrieve demand data / flags for selected scope; Loading → Default or Empty. | Stays |
| 5 | Table row “Xem” | Click | Loads matching record into right card; for a record whose verification result came back, also shows the hospital response (31); for a record still waiting, shows the waiting label (32) and no actions. | Stays |
| 6 | Chấp nhận bản ghi | Click | Stores Accepted + audit if conditions met; missing overdue note → Error. | Stays |
| 7 | Loại khỏi dự báo | Click | Stores Excluded + audit; record excluded from forecast inputs. | Stays |
| 8 | Yêu cầu xác minh | Click | Saves request and marks Pending Verification; display Success after server confirms; the button is then hidden for this record for good. | Stays |
| 9 | Pagination | Click | Returns next page of authorised filtered data. | Stays |
| 10 | Đăng xuất | Click | Ends the session. | `S-F04-01` |

## 6. Screen-level rules

| ID | Rule | Source |
|---|---|---|
| SR-13-01 | Actor must be NBC Forecasting Analyst; menu/data/action scope verified by backend. | FR-04-03 |
| SR-13-02 | Display usage, patient counts, planned demand, flags and reasons; do not define thresholds in the frontend. | FR-03-02 |
| SR-13-03 | Decisions apply to exactly one selected flagged record. | FR-03-03, AD-UC-13 |
| SR-13-04 | A record whose verification result is "no response" (request Overdue) can be accepted **only with a note**, or excluded. It is decided at the same step as every other record, not in a separate branch. | FR-03-03 v3, AD-UC-13 v0.9 d2 |
| SR-13-05 | Sending verification leaves record Pending Verification; Hospital answers later in UC-14. | FR-03-03, FR-03-04 |
| SR-13-06 | Save action, actor, timestamp and prior/next values in audit log. | FR-04-04 |
| SR-13-07 | Closing a period / generating Draft happens in background, not through UC-13 screen. | FR-03-08, FR-03-05 |
| SR-13-08 | Error/Loading/Success are UI states, not new business-object statuses. | UI Conventions §3 |
| SR-13-09 | If the selected scope has data but **no flagged records**, show ordinary records without validation actions; this is not the Empty state. | AD-UC-13 d1 (no flagged record) |
| SR-13-10 | A record can be sent for verification **once**: "Yêu cầu xác minh" is hidden after the first request, also when the result has come back. | AD-UC-13 d2 guard, open question 12 |
| SR-13-11 | When the verification result comes back, the record returns to the review with the hospital response and the prior value; while it has not come back, the record shows "Đang chờ bệnh viện phản hồi" and offers no decision. | AD-UC-13 d1, a2; SD-UC-13 v2 |

## 7. Linked requirements

| Requirement | Coverage on this screen |
|---|---|
| FR-03-02 | Filter scope, retrieve demand records and show anomaly flags/reasons. |
| FR-03-03 | Record Accepted/Excluded/Pending Verification; require a note for Overdue acceptance. |
| FR-04-03 | Actor-scoped data and actions. |
| FR-04-04 | Append decision audit entries. |
| FR-03-04 / UC-14 | Hospital response is entered on S-F03-03; this screen shows the returned result (element 31) and the waiting label (element 32). |
| FR-03-08 | Forecast cut-off runs independently; no extra button. |

## 8. Desktop and accessibility notes

- **1440 × 1024 px** rendered at 1×; desktop only. The frame uses the exact S-F01-01 visual shell (16px outer margin, 235–240px sidebar, 64px topbar, 2 rounded white content cards).
- Sidebar only contains role-authorised screens; there is no invented global search or user avatar card. `S-F04-01` remains the shared login, not a workspace.
- Table headers and numerical units remain visible. Long content should scroll/paginate at implementation; never shrink to illegibility.
- Each input keeps a persistent label; error messages appear next to related fields and are announced (`role="alert"`), while Success uses `role="status"`.
- Keyboard order: menu → filters → table → detail → note → actions. Focus visible. Minimum meaningful control contrast and text contrast follow UI Conventions §5.

## 9. Mockup corrections and source consistency

| Issue in earlier file | Correction in this version |
|---|---|
| HuyếtMạch branding, account avatar and independent sidebar language | Replaced with **NBSP / Chuỗi cung ứng máu** and shared Analyst-role sidebar matching S-F01-01. |
| Topbar had different navigation and badges | Replaced with account title and outlined “Đăng xuất” button. |
| Multiple standalone KPI cards made it look like a different product | Replaced with a compact summary strip inside the main business card. |
| Data grid and controls floated across multiple dashboard panels | Consolidated under one left white card, with one supporting review card on the right. |
| 5 numbered files were incomplete or did not use current reference style | Exported all 5 numbered screenshots using blue element IDs matching §3. |
| Error/Success semantics risked changing the record too early | Error keeps record unchanged; Success confirms verification request only, not hospital response. |

## 10. Open questions

| # | Question | Blocking? | Status |
|---|---|---|---|
| 1 | What precise anomaly rules/thresholds are configured by the client? | Yes | Open; illustrated reason is only an example. |
| 2 | What deadline applies to a hospital verification request? | No | Open; overdue branch uses system-provided flag. |
| 3 | What are the backend record IDs, precise sorting and page-size rules? | No | Open; only proposed presentation in mock. |
| 4 | Should supplementary light warning/status backgrounds be formalized as UI color tokens? | No | Open; follow project UI Conventions OQ-08. |
| 5 | Screen List assigns `Should` to S-F03-02 while W1 marks FR-03-02 and FR-03-03 `Must`. Which priority controls delivery? | Yes for scope planning | Leave Screen List priority unchanged until the team resolves the discrepancy. |

---

## Completion checklist

- [x] 7 original PNG + 7 numbered PNG (five states and two Default variants), lower-case and in this screen's `img/` folder.
- [x] All screenshots **1440 × 1024 px** and aligned to reference S-F01-01.
- [x] Every numbered bubble corresponds to §3; each state contains only its relevant numbers.
- [x] UI copy is Vietnamese; labels/values use formats from UI Conventions.
- [x] Every action traces to the listed UC/FR or an open question.
- [x] Navigation targets exist in Screen List; no extra screen for error/success.
- [x] Error and Success show server-state distinctions clearly.
- [ ] Actual anomaly thresholds and deadlines to be agreed before code handoff.

## Changes in v3.2 (02/12/2026)

- Aligned with AD-UC-13 v0.9 and SD-UC-13 v2: new element 31 (hospital response and prior value on the returned record) and element 32 ("Đang chờ bệnh viện phản hồi" label); element 24 hidden once used; SR-13-04 reworded ("no response" decided at the same step), new SR-13-10 and SR-13-11; purpose, interactions 5 and 8 and FR-03-04 row updated.
- Two Default variants added with images: `S-F03-02-responded.png` (element 31) and `S-F03-02-waiting.png` (element 32), each with its numbered image (14 PNG in total). They follow the S-F01-01 shell; the warning chip and the flag-reason box use the `color/warning` and `color/warning-bg` tokens of UI conventions §6, so they look slightly redder than the amber of the five v3.1 images (open question 4).
- Usage Flow link fixed to `../../usage-flow.md` (the v3.1 path `../usage-flow.md` pointed inside `screens/`); entry from the verification-result email added to the purpose.
- The HTML sources of the two variants are in `src/` so the images can be edited or rebuilt in Figma without redrawing.
- Element 18 lists the two new chip texts; §4 has the two variant rows; §2 tables list the new images.

## Changes in v3.1 (21/11/2026)

- Corrected the relative Usage Flow link to `../usage-flow.md` and retained the real GitHub source paths.
- Clarified the separation of anomaly flag, verification-request Overdue and demand-record Pending Verification.
- Kept UC-13 decisions single-record and UC-14 response / FR-03-08 cut-off asynchronous, per authoritative AD-UC-13 v0.7.
- Screen priority remains **Should** as in Screen List; the two linked W1 functions are individually **Must**. This project-level prioritisation mismatch must not be silently overwritten.


- Rebuilt layout to match group's **S-F01-01** visually; did not import unrelated LabDesk content.
- Removed analytics-dashboard chrome and independent branding from all five states.
- Regenerated 10 PNG images; updated numbered element mapping and screen-level details.
