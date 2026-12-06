# Screen Spec: S-F03-02 Demand data review

| Field | Value |
|---|---|
| Screen ID | S-F03-02 |
| Screen name | Demand data review (Vietnamese UI title: "Rà soát dữ liệu nhu cầu") |
| Actor | NBC Forecasting Analyst |
| Priority | Should (Screen List: FR-03-02 and FR-03-03 are both Should in W4) |
| Feature | F-03 Clinical Demand & Forecasting |
| Activity diagrams | [AD-UC-13](../../../activity/AD-UC-13.md) v0.10.3 (actions a1, a2, decision d2; s3, s4, s5; w1). Sequence diagram: [SD-UC-13](../../../use-case/SD-UC-13.md) v2.1 |
| Usage Flow | NBC Forecasting Analyst Flow 1 ([usage-flow.md](../../usage-flow.md)) |
| Mockup images | `img/S-F03-02-default-flagged-record.png` (main image), three more default images, one empty, one loading, two error and one success image, and the nine `-numbered` images (section 2) |
| Frame width | 1440px desktop, height 1024px or more when the record card is longer (exported at 1x; `ui-conventions.md` §2.1) |
| Figma frame | [NBSP — page "Analyst · S-F03-02, S-F03-04"](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=204-813), 9 state frames and 9 numbered frames; frame name = image name |
| Status | Draft v4.0, 06/12/2026 |

## 1. Purpose

**Shown when:** the plan deadline of a forecast period has passed and NBSP has flagged the demand
records of the whole period (FR-03-02, BR-11). The NBC Forecasting Analyst opens this screen as
the home screen after sign-in, from the menu, or from the verification-result email (a hospital
response or no response), which opens the record concerned. The analyst chooses a hospital, a date
range and a blood group; NBSP shows the demand records of the period with their flags and reasons.

**Main task:** decide each flagged record: accept it, exclude it from the forecast, or send it once
to the hospital for verification (FR-03-03; verification only when FR-03-04 is delivered). A record
sent for verification waits for the hospital, and the analyst goes on with other records. When the
result comes back (a response, or no response by the deadline), the record returns to the review
with the hospital response and the analyst accepts or excludes it.

**The user leaves this screen when:** they open "Xem xét & duyệt dự báo" (S-F03-04) from the menu
or sign out (S-F04-01). A decision never moves the analyst to S-F03-04: the period is closed
(FR-03-08) and the draft forecast is created (FR-03-05) in the background.

## 2. Mockup

![S-F03-02 default, flagged record](img/S-F03-02-default-flagged-record.png)

**Layout (all states):** the shared NBSP shell of S-F01-01 and S-F01-02 (sidebar 240 px with the
analyst menu, top bar 64 px, page header). Below it, the main card (740 px, elements 8 to 18 and
31, 33) holds the period, the filters and the demand table; the record card on the right (380 px,
elements 19 to 37) holds the selected record and the decision.

**Numbered:** each number is the # of the element inventory in section 3, placed at the top-right
corner of its element. An element that appears several times in one image is numbered once (for
example element 17 on the selected row only, element 16 on its first tag).

| State | Numbered image | Numbers shown |
|---|---|---|
| Default: flagged record | ![numbered](img/S-F03-02-default-flagged-record-numbered.png) | 1–27 |
| Default: waiting for the hospital | ![numbered](img/S-F03-02-default-waiting-hospital-numbered.png) | 1–22, 27, 28 |
| Default: hospital responded | ![numbered](img/S-F03-02-default-hospital-responded-numbered.png) | 1–25, 27, 29 |
| Default: confirm exclusion | ![numbered](img/S-F03-02-default-confirm-exclude-numbered.png) | 1–23, 30 |
| Empty: no matching data | ![numbered](img/S-F03-02-empty-no-matching-data-numbered.png) | 1–13, 19, 31, 32 |
| Loading: retrieving data | ![numbered](img/S-F03-02-loading-retrieving-data-numbered.png) | 1–12, 14, 19, 33 |
| Error: note required | ![numbered](img/S-F03-02-error-note-required-numbered.png) | 1–25, 27, 29, 34, 35 |
| Error: result unknown | ![numbered](img/S-F03-02-error-connection-unknown-numbered.png) | 1–27, 36 |
| Success: verification requested | ![numbered](img/S-F03-02-success-verification-requested-numbered.png) | 1–22, 27, 28, 37 |

| State | Image |
|---|---|
| Default: flagged record | `img/S-F03-02-default-flagged-record.png` |
| Default: waiting for the hospital | `img/S-F03-02-default-waiting-hospital.png` |
| Default: hospital responded | `img/S-F03-02-default-hospital-responded.png` |
| Default: confirm exclusion | `img/S-F03-02-default-confirm-exclude.png` |
| Empty: no matching data | `img/S-F03-02-empty-no-matching-data.png` |
| Loading: retrieving data | `img/S-F03-02-loading-retrieving-data.png` |
| Error: note required (no hospital response) | `img/S-F03-02-error-note-required.png` |
| Error: result unknown | `img/S-F03-02-error-connection-unknown.png` |
| Success: verification requested | `img/S-F03-02-success-verification-requested.png` |

All colours come from the design tokens in
[ui-conventions.md](../../ui-conventions.md#6-design-tokens-and-visual-conventions) (Figma colour
variables). Fonts and corners follow the same section, except the shared shell (open question 8).
The sample data (Bệnh viện A, O+, period 30/11/2026 – 06/12/2026, plan deadline Wednesday
25/11/2026 17:00, cut-off Friday 27/11/2026 17:00) follows the release 1 example of W0 BR-11; the
values are test data.

## 3. Element inventory

Vietnamese texts are written as they appear in the mockup.

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Brand | Logo and text | static: "NBSP", "Chuỗi cung ứng máu" | Yes | none |
| 2 | Analyst menu | Navigation | static: "CHUYÊN VIÊN PHÂN TÍCH DỰ BÁO"; items "Rà soát dữ liệu nhu cầu" (current: background, bar and bold text) and "Xem xét & duyệt dự báo" | Yes | only the screens of the analyst role (FR-04-03) |
| 3 | Account | Text | `session.unit_name` ("[Tên đơn vị NBC]"), static role "Chuyên viên phân tích dự báo" | Yes | none |
| 4 | Sign out | Secondary button | static: "Đăng xuất" | Yes | none |
| 5 | Breadcrumb | Text | static: "Dự báo nhu cầu máu / Rà soát dữ liệu nhu cầu"; the first part names the feature and is not a link | Yes | none |
| 6 | Page title | Header | static: "Rà soát dữ liệu nhu cầu" | Yes | none |
| 7 | Page description | Text | static: "Kiểm tra dữ liệu nhu cầu của kỳ dự báo và quyết định với các bản ghi bất thường trước khi dự báo." | Yes | none |
| 8 | Period being reviewed | Information strip | "Kỳ dự báo" `period.start` – `period.end`; "Hạn nhập kế hoạch" `period.plan_deadline` with "đã qua"; "Hạn chốt dự báo" `period.cutoff` | Yes | the period whose plan deadline has passed and is not Finalised; read-only |
| 9 | Hospital | Select, label "Bệnh viện" | `filter.hospital_id`; the hospitals of the analyst's scope | Yes | one hospital; only hospitals in scope (FR-04-03) |
| 10 | Date range | Date-range picker, label "Khoảng thời gian" | `filter.date_from`, `filter.date_to` (`dd/MM/yyyy`); default from the earliest usage date of the period to `period.end` | Yes | start ≤ end; both inside the dates of the period's records |
| 11 | Blood group | Select, label "Nhóm máu" | `filter.blood_group`: O+, O−, A+, A−, B+, B−, AB+, AB− | Yes | one value |
| 12 | Filter button | Primary button | static: "Lọc dữ liệu"; while loading "Đang tải…" (disabled) | Yes | disabled while loading |
| 13 | Result summary | Text | hospital · blood group · date range of the query; "`count` bản ghi · `flagged` bất thường · `pending` đang chờ xác minh" | Yes | counts of the returned records only |
| 14 | Demand table | Table | one row per record (hospital, day, blood group of the period, BR-11): "Ngày" `record.date`; "Sử dụng (đơn vị)" `record.usage_units`; "BN truyền máu" `record.patient_count` (periodic-transfusion plans, FR-03-01); "Kế hoạch (đơn vị)" `record.planned_units`; "Cảnh báo" `record.flag_reason` (short form); "Trạng thái" (element 17); link "Xem" | Yes | "—" when a value does not exist, never 0 (ui-conventions §2.2); numbers right-aligned; 6 rows per page |
| 15 | Selected row | Table row state | the row of the record shown in the record card: `color/success-bg` background and a `color/primary` bar on the left | No | exactly one row, the one of element 19 |
| 16 | Late-entry tag | Tag in the date cell | static: "Nhập muộn"; shown when `record.late_entry` (a usage row saved after the plan deadline of the period of its usage date, BR-11) | No | read-only |
| 17 | Row status | Chip | flagged without decision "Cần quyết định"; `Pending Verification` without result "Đang chờ xác minh"; result returned "Có phản hồi" or "Không phản hồi"; `Accepted` "Đã chấp nhận"; `Excluded` "Đã loại khỏi dự báo"; "—" when the record is not flagged | Yes | text always shown; colour only supports it (SR-008) |
| 18 | Pagination | Pager | "Hiển thị `from`–`to` / `count` bản ghi", pages | Yes | none |
| 19 | Record card header | Header and text | static: "Chi tiết bản ghi"; `hospital` · `blood_group` · `product` · `record.date` | Yes | the record of element 15 |
| 20 | Record status | Chip | same labels as element 17; "Có phản hồi · cần quyết định", "Không phản hồi · cần quyết định" for a returned result | Yes when a record is selected | read-only |
| 21 | Record values | Label–value rows | "Sử dụng" `record.usage_units`; "BN truyền máu định kỳ" `record.patient_count`; "Nhu cầu kế hoạch" `record.planned_units`; "Lưu lúc" `record.saved_at` | Yes when a record is selected | "—" for a missing value |
| 22 | Anomaly reason | Warning notice | title "Dữ liệu bất thường"; for a record awaiting decision: "Bản ghi này có dấu hiệu bất thường: `record.flag_reason`. Vui lòng chọn hướng xử lý." (ui-conventions §4.2); otherwise "Lý do: `record.flag_reason`." | Yes when the record is flagged | text comes from the configured rule (FR-03-02); the UI defines no threshold |
| 23 | Decision note | Multi-line text, label "Ghi chú quyết định (không bắt buộc)"; "Ghi chú quyết định *" after no response | `decision.note`; placeholder "Nhập ghi chú; ghi chú được gửi kèm yêu cầu xác minh" (or "Nhập ghi chú nếu cần làm rõ quyết định" once verification is no longer possible) | No (Yes to accept after no response) | required only to accept a record whose result is "no response" (SR-004); maximum length [open question 9] |
| 24 | Accept | Primary button | static: "Chấp nhận bản ghi" | Yes when a decision is possible | hidden while the record waits for the hospital (SR-005) |
| 25 | Exclude | Destructive secondary button | static: "Loại khỏi dự báo" | Yes when a decision is possible | opens element 30; hidden while the record waits for the hospital |
| 26 | Request verification | Secondary button | static: "Yêu cầu xác minh" | No | shown only if FR-03-04 is delivered and the record was never sent for verification (SR-003) |
| 27 | Decision help | Helper text | by case: once-only rule and the latest deadline ("Hạn phản hồi muộn nhất là hạn chốt dự báo `period.cutoff`."); "Bản ghi đã được yêu cầu xác minh một lần nên không thể yêu cầu lại." (+ "Nếu chấp nhận, giá trị `response.corrected_value` đơn vị được dùng cho dự báo." after a correction); while waiting, the cut-off rule (BR-08) | Yes when a record is selected | none |
| 28 | Waiting for the hospital | Information notice with clock icon, then "Ghi chú đã gửi bệnh viện" | title "Đang chờ bệnh viện phản hồi"; "Đang chờ bệnh viện phản hồi. Bản ghi sẽ quay lại danh sách rà soát khi có kết quả." (ui-conventions §4.2); "Gửi lúc `verification.sent_at` · Hạn phản hồi `verification.deadline`"; `verification.note` | No | shown when the record is `Pending Verification` and no result has come back; no decision button then |
| 29 | Verification result | Panel | **Response:** title "Phản hồi của bệnh viện", `verification.responded_at`; "Bệnh viện đã phản hồi yêu cầu xác minh. Xem phản hồi rồi chấp nhận hoặc loại bản ghi."; "Hướng phản hồi" `response.type` ("Xác nhận dữ liệu đúng", "Sửa dữ liệu", "Bổ sung thông tin", as on S-F03-03); the field changed with `record.prior_value` struck through → `response.corrected_value` (Correct only); "Lý do sửa" / "Thông tin bổ sung" / "Ghi chú" `response.note`. **No response:** warning notice "Không có phản hồi (quá hạn)", "Yêu cầu xác minh đã quá hạn. Vui lòng xem lại bản ghi và quyết định hướng xử lý theo quy định.", "Hạn phản hồi: `verification.deadline`" | No | shown when the verification result has come back (AD-UC-13 a2); read-only |
| 30 | Exclusion confirmation | Inline confirmation in the record card | title "Loại bản ghi khỏi dự báo?"; "Bản ghi `record.date` · `hospital` · `blood_group` (`value` đơn vị) sẽ không được dùng cho dự báo kỳ `period`. Quyết định được lưu cùng người thực hiện và thời gian."; buttons "Hủy" and "Loại khỏi dự báo" (`color/error` fill) | No | shown after element 25; replaces elements 24 to 27 until confirmed or cancelled; the note (23) is kept |
| 31 | No matching data | Empty message | info icon; "Không có dữ liệu phù hợp với bộ lọc hiện tại. Hãy thay đổi bộ lọc hoặc thử lại." (ui-conventions §4.2); button "Xóa bộ lọc" | No | shown when the query returns no record |
| 32 | No record selected | Placeholder in the record card | "Chưa chọn bản ghi"; "Không có bản ghi phù hợp để xem chi tiết và quyết định." | No | shown when no record is selected |
| 33 | Loading | Status line and skeleton | "Đang tải dữ liệu nhu cầu…" with clock icon; grey bars (`color/border`) in the table and the record card | No | shown while the query runs |
| 34 | Decision error | Error banner | title "Chưa chấp nhận bản ghi"; "Bản ghi không có phản hồi của bệnh viện cần có ghi chú. Nhập ghi chú rồi chấp nhận lại." | No | after Accept without a note on a "no response" record; nothing saved |
| 35 | Note error | Inline message with error icon, and `color/error` border on element 23 | static: "Nhập ghi chú trước khi chấp nhận bản ghi không có phản hồi." | No | shown with element 34; removed when the note gets text |
| 36 | Result unknown | Error banner with button | title "Chưa xác định được kết quả"; "Chưa xác định được kết quả thao tác. Hãy tải lại trạng thái hiện tại trước khi thử lại." (ui-conventions §4.2); button "Làm mới dữ liệu" | No | shown when a decision got no answer; the record stays as it was on screen |
| 37 | Success | Success banner | after a verification request: title "Đã gửi yêu cầu xác minh", "Đã ghi nhận yêu cầu xác minh. Bản ghi đang chờ phản hồi từ bệnh viện." (ui-conventions §4.2); after Accept "Đã chấp nhận bản ghi." and after Exclude "Đã loại bản ghi khỏi dự báo." (no image) | No | only after the server confirms (SR-007) |

## 4. States

| State | What the user sees | Trigger |
|---|---|---|
| Default | Four images. **Flagged record:** the record of 02/12/2026 (planned 40 đơn vị, "Tăng đột biến") selected, status "Cần quyết định", reason 22, optional note, Accept, Exclude, Request verification and help 27. **Waiting for the hospital:** the record of 22/11/2026 ("Giá trị không hợp lệ", −2 đơn vị) selected, status "Đang chờ xác minh", notice 28 with the sending time and deadline, the note sent; no note field and no decision button. **Hospital responded:** the record of 02/12/2026 back with panel 29 ("Sửa dữ liệu", 40 → 14 đơn vị, reason); Accept and Exclude only. **Confirm exclusion:** after Exclude, confirmation 30 with Hủy and Loại khỏi dự báo; the typed note kept | The query returned records and a record is selected (the first flagged one by default, or the record of the email link) |
| Empty (no data) | The period strip and the filters keep their values (blood group AB− in the image); summary "0 bản ghi"; message 31 with "Xóa bộ lọc"; placeholder 32 in the record card | The query returns no record for the hospital, range and blood group |
| Loading | Filters keep their values; "Lọc dữ liệu" disabled as "Đang tải…"; status line 33 and grey skeleton rows; record card skeleton | The screen opens or the user pressed "Lọc dữ liệu", and the server has not answered |
| Error | **Note required:** the record of 22/11/2026 with result "Không có phản hồi (quá hạn)" (panel 29); banner 34, element 23 marked "*" with red border and message 35; nothing saved. **Result unknown:** banner 36 with "Làm mới dữ liệu"; the typed note kept; the record shown unchanged ("Cần quyết định"); nothing claimed as saved | Note required: Accept on a "no response" record with an empty note (SR-004). Unknown: timeout or connection lost after Accept, Exclude or Request verification |
| Success / confirmation | Banner 37; the record of 02/12/2026 now "Đang chờ xác minh" in the table and the card, notice 28 with "Gửi lúc 26/11/2026 09:12 · Hạn phản hồi 27/11/2026 09:12", the note sent; the summary counts 2 records waiting. Accept and Exclude end the same way with their own banner and status (no image) | The server stored the decision and the audit record (FR-03-03, FR-04-04) |

Not drawn, same screen: a scope with data but no flagged record (rows only, status "—", no decision
button, SR-010); a record that is already decided (status "Đã chấp nhận" or "Đã loại khỏi dự báo",
no decision button); the analyst without permission for a hospital ("Tài khoản không có quyền truy
cập nội dung này.", ui-conventions §4.2); a release without FR-03-04 (no element 26, 27 without the
verification sentence, no 28 and 29).

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Menu item "Rà soát dữ liệu nhu cầu" (2) | click | Reloads this screen with the current filters | stays |
| 2 | Menu item "Xem xét & duyệt dự báo" (2) | click | Opens the forecast review; creates nothing | S-F03-04 |
| 3 | Hospital, date range, blood group (9, 10, 11) | choose | Updates the filter values; nothing is queried yet | stays |
| 4 | Lọc dữ liệu (12) | click | Loading state; NBSP returns the records of the period for the filter with their stored flags and reasons (FR-03-02); then the default state with the first flagged record selected, or the empty state | stays |
| 5 | Xem, or a row (14) | click | Shows that record in the record card: decision controls, waiting notice 28 or result panel 29 according to its status | stays |
| 6 | Chấp nhận bản ghi (24) | click | Record awaiting decision, or result "response": stores `Accepted` with the note, analyst and time and appends an audit record (FR-03-03, FR-04-04); success. Result "no response" and empty note: error state (banner 34, message 35), nothing saved | stays |
| 7 | Loại khỏi dự báo (25) | click | Shows confirmation 30; nothing saved yet | stays |
| 8 | Loại khỏi dự báo in 30 | click | Stores `Excluded` with the note, analyst and time and appends an audit record; the record is left out of the forecast inputs; success | stays |
| 9 | Hủy in 30 | click | Closes 30; buttons 24 to 27 come back; the note is kept | stays |
| 10 | Yêu cầu xác minh (26) | click | Stores the verification request with the note, marks the record `Pending Verification`, appends an audit record and emails the hospital (ADR-006); success with notice 28. Element 26 never comes back for this record (SR-003) | stays (the hospital answers on S-F03-03) |
| 11 | Làm mới dữ liệu (36) | click | Reloads the record from the server and shows its real status | stays |
| 12 | Xóa bộ lọc (31) | click | Resets the filters to the defaults (first hospital in scope, date range of the period, the previous blood group) and queries again | stays |
| 13 | Pagination (18) | click | Shows the next or previous page of the same query | stays |
| 14 | — (email link) | open the verification-result email | Opens this screen with the filter of that record and the record selected (S-F04-01 first when signed out) | S-F03-02 |
| 15 | Đăng xuất (4) | click | Ends the session | S-F04-01 |

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-001 | The screen shows the demand data of a forecast period only after its plan deadline; the flags and reasons are those stored by the plan-deadline run for the whole period. The UI computes no flag and shows no threshold. | FR-03-02, BR-11, ADR-004 |
| SR-002 | Each decision applies to one record and is saved with the analyst and the time; every decision appends an audit record. No bulk decision in release 1. | FR-03-03, FR-04-04; AD-UC-13 open question 9 |
| SR-003 | "Yêu cầu xác minh" is offered only when FR-03-04 is delivered and only once per record; it is hidden after the first request, also after the result has come back. | FR-03-03, W4 FR-03-04; AD-UC-13 d2 guard, open question 12 |
| SR-004 | A record whose verification result is "no response" (request `Overdue`) can be accepted only with a note, or excluded. A record with a hospital response, or one never sent, is accepted with an optional note. | FR-03-03 (EARS v4); AD-UC-13 test "accept (no hospital response)" |
| SR-005 | While a record is `Pending Verification` and its result has not come back, it shows "Đang chờ bệnh viện phản hồi" and offers no decision. When the result comes back, it shows the hospital response and the prior value and offers Accept and Exclude. | FR-03-03; AD-UC-13 d1, a2; SD-UC-13 |
| SR-006 | Excluding asks for confirmation (element 30) because it removes the record from the forecast inputs. | ui-conventions §3 (destructive action) |
| SR-007 | Success, the new status and the new counts are shown only after the server confirms; a missing answer is shown as unknown (element 36), never as saved or as failed. | ui-conventions §3 (server confirmation), §4.1 |
| SR-008 | A status is never shown by colour alone: every chip and notice has text, notices have an icon. | ui-conventions §5 |
| SR-009 | Closing the period (FR-03-08) and creating the draft forecast (FR-03-05) run in the background; this screen has no button for them. At the forecast cut-off a record still without a final status is excluded (BR-08). | FR-03-08, FR-03-05, BR-08 |
| SR-010 | A scope with records but no flagged record shows the rows with status "—" and no decision button; this is not the empty state. | AD-UC-13 d1 [no unresolved record] |
| SR-011 | A usage record belongs to the period in which it was saved; a row saved late for an earlier usage date is shown in this period with the tag "Nhập muộn" and never changes a decided row. | BR-11; ui-conventions §2.2 |

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| FR-03-02 | Shows usage, transfusion-patient counts and planned demand of the selected hospital, date range and blood group, with the flags and reasons stored at the plan deadline |
| FR-03-03 | Records Accepted or Excluded with analyst and time, or a verification request (once, when FR-03-04 is delivered); shows a returned record with the hospital response and prior value; requires a note to accept after no response |
| FR-03-04 | Related: the hospital answers on S-F03-03; this screen shows the waiting state (28) and the result (29). Without FR-03-04, elements 26, 28 and 29 are not shown |
| FR-03-08 | Related: the period closes in the background; the cut-off rule is stated in help 27 |
| FR-04-03 | Only the analyst menu and the hospitals in the analyst's scope |
| FR-04-04 | Every decision appends an audit record (Could in W4; analyst and time are stored by FR-03-03 in any case) |

## 8. Responsive and accessibility notes

- Smallest supported width: 1440px (desktop only, `ui-conventions.md` §2.1); no mobile design in
  release 1. A longer record card makes the page scroll vertically; text is never shrunk.
- Tab order: menu → filters (9, 10, 11) → Lọc dữ liệu → table rows → pagination → record card
  (note → Chấp nhận → Loại khỏi dự báo → Yêu cầu xác minh). Enter or Space on a row opens it. The
  focus ring uses `color/primary`.
- The table has column headers (`th`) with units; the selected row has `aria-selected="true"`.
- Banners 34 and 36 use `role="alert"`; the loading line 33, notice 28 and banner 37 use
  `role="status"`. Message 35 is linked to element 23 with `aria-describedby`, and element 23 gets
  `aria-invalid`.
- Confirmation 30 moves the focus to its title; "Hủy" or Escape returns the focus to "Loại khỏi dự
  báo".
- Buttons are 44px high; primary and secondary actions have text labels, no icon-only action.
- Contrast on the mockups (tokens): `color/warning` on `color/warning-bg` 6.7:1; `color/error` on
  `color/error-bg` 8.2:1; `color/text-secondary` on white 5.8:1; white on `color/primary` 7.3:1;
  white on `color/error` (confirm button) above 9:1.

## 9. Open questions

| # | Question | Blocking? | Status |
|---|---|---|---|
| 1 | [NEEDS CLARIFICATION: which anomaly rules and thresholds are approved? The reasons in the mockup ("Tăng đột biến", "Giá trị không hợp lệ", "Trùng lặp", "Nhập muộn") follow the initial rule names of AD-UC-13 and are examples.] | Yes (AD-UC-13 open question 2) | Open. Default: show the reason text stored with the flag. |
| 2 | [NEEDS CLARIFICATION: what duration applies to a verification request? BR-11 says the configured duration or the cut-off, whichever comes first; the mockup uses 24 hours.] | No (AD-UC-13 open question 3) | Open. Default: show `verification.deadline` as stored. |
| 3 | [NEEDS CLARIFICATION: confirm that a record can be sent for verification only once.] | No (AD-UC-13 open question 12) | Open. Default: once (SR-003). |
| 4 | [NEEDS CLARIFICATION: when the analyst accepts a corrected record, is the corrected value used for the forecast?] | No (AD-UC-13 open question 14) | Open. Default: yes; help 27 says so. |
| 5 | [NEEDS CLARIFICATION: where do actual transfusion-patient counts come from? Only periodic-transfusion plans give a patient count (FR-03-01), so the column is "—" for usage rows.] | No (AD-UC-13 open question 5) | Open. |
| 6 | The display labels "Cần quyết định", "Có phản hồi" and "Không phản hồi" (UI labels, not database statuses) and the texts of elements 30, 34, 35 and 37 are not yet in ui-conventions §1.2 and §4.2. | No | Deferred: added to ui-conventions together with the texts of the other screens once all specs are stable. Until then this spec is the source of these texts. |
| 7 | The analyst menu labels ("Rà soát dữ liệu nhu cầu", "Xem xét & duyệt dự báo") are not yet in ui-conventions §1.3, which lists only the Hospital Staff menu. | No | Deferred: added with item 6. The labels equal the screen titles of the Screen List. |
| 8 | The shared shell copied from S-F01-01 and S-F01-02 uses 15 px for the menu items and the account name, and a 2 px corner on the menu bar; ui-conventions §6 has no 15 px font or 2 px radius token. All colours are tokens. | No | Deferred: decided once for every screen with the sidebar when all screens are done (add the two values to §6, or change the shell everywhere). This screen keeps the shell identical to S-F01-01 and S-F01-02 until then. |
| 9 | [NEEDS CLARIFICATION: maximum length of the decision note (element 23).] | No | Open. |

---

## Completion checklist

- [x] The mockup is a separate cropped image file, named with the Screen ID, at the frame width.
      *(nine state images, 1440 px wide; name pattern `S-F03-02-[state]-[detail]`)*
- [x] The numbered image exists, and its numbers match the # column of the element inventory.
      *(nine numbered images, 37 elements)*
- [x] Every visible element in the mockup appears in the element inventory.
- [x] Every colour in the mockup is a design token from ui-conventions.md. *(all fills and strokes
      are bound to the Figma colour variables; font size and radius of the shared shell: open
      question 8)*
- [x] Every input element has a validation rule or an explicit "none".
- [x] All five states are filled in.
- [x] Every navigation target is a Screen ID that exists in the Screen List.
- [x] Every element that displays data names the field it displays.
- [x] Every linked FR exists in the Function List, and every actor action of AD-UC-13 on this
      screen (a1, a2, d2) is covered.

## Changes in v4.0 (06/12/2026)

- Rewritten in the template of the other screen specs and checked against ui-conventions (approved
  tokens, message library §4.2, status glossary §1.2, §3.2 row of S-F03-02), Screen List, Screen
  Transition, Usage Flow, AD-UC-13 v0.10.3, SD-UC-13 v2.1, W1 FR-03-02/03 and W0 BR-08, BR-11.
- New wireframes built in Figma with the colour variables; images named
  `S-F03-02-[state]-[detail][-numbered].png`. The old images (`S-F03-02-default.png`, `-responded`,
  `-waiting` …) and the folder `src/` with the two HTML mockups are removed: a screen folder holds only
  the spec and `img/`. The HTML showed the old "responded" and "waiting" images; the Figma frames
  `S-F03-02-default-hospital-responded` and `S-F03-02-default-waiting-hospital` and elements 28 and 29
  now carry that content, so nothing of the flow is lost (the files stay in the Git history).
- Added: the period strip (plan deadline and cut-off, BR-11), the late-entry tag, the default date
  range from the earliest usage date, the inline exclusion confirmation, the "no response" error,
  the result-unknown state and the empty state of the record card.
- Priority is Should, as in the Screen List (W4); the earlier open question on Must vs Should is
  closed.
