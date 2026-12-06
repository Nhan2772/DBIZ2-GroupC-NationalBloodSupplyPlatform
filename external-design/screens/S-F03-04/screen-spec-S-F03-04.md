# Screen Spec: S-F03-04 Forecast review and approval

| Field | Value |
|---|---|
| Screen ID | S-F03-04 |
| Screen name | Forecast review and approval (Vietnamese UI title: "Xem xét & duyệt dự báo") |
| Actor | NBC Forecasting Analyst |
| Priority | Must |
| Feature | F-03 Clinical Demand & Forecasting |
| Activity diagrams | [AD-UC-15](../../../activity/AD-UC-15.md) v1.4.1 (actions a1 to a6, decisions d0, d1, d2; s2 to s5). Sequence diagram: [SD-UC-15](../../../use-case/SD-UC-15.md) v2.2 |
| Usage Flow | NBC Forecasting Analyst Flow 2 ([usage-flow.md](../../usage-flow.md)) |
| Mockup images | `img/S-F03-04-default-needs-review-item.png` (main image), three more default images, one empty, one loading, two error and one success image, and the nine `-numbered` images (section 2) |
| Frame width | 1440px desktop, height 1024px or more when the content is longer (exported at 1x; `ui-conventions.md` §2.1) |
| Figma frame | [NBSP — page "Analyst · S-F03-02, S-F03-04"](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=207-813), 9 state frames and 9 numbered frames; frame name = image name |
| Status | Draft v4.0, 06/12/2026 |

## 1. Purpose

**Shown when:** the demand data of a forecast period is Finalised (FR-03-08), NBSP has run the
active model and stored a Draft forecast batch (FR-03-05), and the NBC Forecasting Analyst opens it
from the menu or from an email: draft ready, draft could not be generated, or review-deadline
reminder. The batch holds one value per scope (NBC-wide or one hospital), day, blood group and
product of the period, split into the groups Cần xem xét (Needs Review) and Bình thường (Normal),
and lists the hospitals skipped for insufficient data.

**Main task:** decide every Needs Review item: approve it as is, adjust its value with a reason and
approve it, or reject it with a reason; approve as is and reject also work for several selected
items at once. Then approve the remaining Normal items in one action and publish. Publishing creates
a new version that holds only the approved items; earlier versions are kept and the decisions of
the batch are locked (FR-03-06, BR-07).

**The user leaves this screen when:** they open "Rà soát dữ liệu nhu cầu" (S-F03-02) from the menu
or sign out (S-F04-01). Publishing does not open S-F03-05: that screen belongs to NBC Operations
(UC-16).

## 2. Mockup

![S-F03-04 default, one Needs Review item](img/S-F03-04-default-needs-review-item.png)

**Layout (all states):** the shared NBSP shell (sidebar 240 px with the analyst menu, top bar
64 px, page header). Below it, the main card (740 px, elements 8 to 20 and 32, 33, 34, 38, 39)
holds the batch, its groups and table, and the batch actions; the review card on the right (380 px,
elements 21 to 31, 35 to 37) holds the selected item or items and the decision.

**Numbered:** each number is the # of the element inventory in section 3, placed at the top-right
corner of its element. An element that appears several times in one image is numbered once
(element 13 on the header checkbox, element 16 on the first status chip of the selected rows).

| State | Numbered image | Numbers shown |
|---|---|---|
| Default: one Needs Review item | ![numbered](img/S-F03-04-default-needs-review-item-numbered.png) | 1–29 |
| Default: several items selected | ![numbered](img/S-F03-04-default-multiple-selected-numbered.png) | 1–21, 23, 25, 26, 28–30 |
| Default: ready to publish | ![numbered](img/S-F03-04-default-ready-to-publish-numbered.png) | 1–29, 31 |
| Default: confirm publication | ![numbered](img/S-F03-04-default-confirm-publish-numbered.png) | 1–17, 21–29, 32 |
| Empty: no draft | ![numbered](img/S-F03-04-empty-no-draft-numbered.png) | 1–8, 21, 33 |
| Loading: retrieving the draft | ![numbered](img/S-F03-04-loading-retrieving-draft-numbered.png) | 1–8, 14, 18, 19, 21, 34 |
| Error: adjustment reason required | ![numbered](img/S-F03-04-error-adjust-reason-required-numbered.png) | 1–29, 35, 36 |
| Error: result unknown | ![numbered](img/S-F03-04-error-connection-unknown-numbered.png) | 1–29, 37 |
| Success: version published | ![numbered](img/S-F03-04-success-version-published-numbered.png) | 1–12, 14–17, 21–23, 29, 38, 39 |

| State | Image |
|---|---|
| Default: one Needs Review item | `img/S-F03-04-default-needs-review-item.png` |
| Default: several items selected | `img/S-F03-04-default-multiple-selected.png` |
| Default: ready to publish | `img/S-F03-04-default-ready-to-publish.png` |
| Default: confirm publication | `img/S-F03-04-default-confirm-publish.png` |
| Empty: no draft | `img/S-F03-04-empty-no-draft.png` |
| Loading: retrieving the draft | `img/S-F03-04-loading-retrieving-draft.png` |
| Error: adjustment reason required | `img/S-F03-04-error-adjust-reason-required.png` |
| Error: result unknown | `img/S-F03-04-error-connection-unknown.png` |
| Success: version published | `img/S-F03-04-success-version-published.png` |

All colours come from the design tokens in
[ui-conventions.md](../../ui-conventions.md#6-design-tokens-and-visual-conventions) (Figma colour
variables). Fonts and corners follow the same section, except the shared shell (open question 7).
The sample batch (period 30/11/2026 – 06/12/2026, Hồng cầu lắng, created 27/11/2026 17:20 after the
cut-off, review deadline Saturday 28/11/2026 12:00) follows the release 1 example of W0 BR-11; the
values are test data.

## 3. Element inventory

Vietnamese texts are written as they appear in the mockup.

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Brand | Logo and text | static: "NBSP", "Chuỗi cung ứng máu" | Yes | none |
| 2 | Analyst menu | Navigation | static: "CHUYÊN VIÊN PHÂN TÍCH DỰ BÁO"; items "Rà soát dữ liệu nhu cầu" and "Xem xét & duyệt dự báo" (current) | Yes | only the screens of the analyst role (FR-04-03) |
| 3 | Account | Text | `session.unit_name` ("[Tên đơn vị NBC]"), static role "Chuyên viên phân tích dự báo" | Yes | none |
| 4 | Sign out | Secondary button | static: "Đăng xuất" | Yes | none |
| 5 | Breadcrumb | Text | static: "Dự báo nhu cầu máu / Xem xét & duyệt dự báo"; the first part names the feature and is not a link | Yes | none |
| 6 | Page title | Header | static: "Xem xét & duyệt dự báo" | Yes | none |
| 7 | Page description | Text | static: "Xem bản dự báo nháp, duyệt từng mục và công bố phiên bản gồm các mục đã duyệt." | Yes | none |
| 8 | Forecast batch | Select, label "Bản dự báo" | `batch.period` and `batch.state` ("Kỳ 30/11/2026 – 06/12/2026 · Dự báo nháp" / "· Đã công bố"); the batches of the periods in the analyst's scope | Yes | one batch; opening from an email selects the batch of that email |
| 9 | Batch information | Information strip | "Chế phẩm" `batch.product`; "Tạo lúc" `batch.created_at`; "Hạn duyệt" `batch.review_deadline` | Yes | read-only; review deadline from configuration (W0 Table 3) |
| 10 | Item counts | Text | "`total` mục · Dự báo nháp `draft` · Đã duyệt `approved` · Đã từ chối `rejected`" | Yes | counts of the whole batch |
| 11 | Skipped hospitals | Information notice | title "`n` bệnh viện bị bỏ qua do thiếu dữ liệu"; `batch.skipped_hospitals` (names); "Các bệnh viện này không có giá trị dự báo trong bản này." | No | shown when the list is not empty; list from FR-03-05, the UI decides nothing |
| 12 | Review groups | Tabs | "Cần xem xét (`n`)", "Bình thường (`n`)" | Yes | changing tab changes the view only, never a decision |
| 13 | Item selection | Checkbox in the header and in each row | header: all undecided items of the page; row: one item | No | only Draft items can be selected; hidden after publication |
| 14 | Forecast items | Table | one row per item: "Phạm vi" `item.scope` ("Toàn NBC" or hospital); "Ngày" `item.date`; "Nhóm máu" `item.blood_group`; "Dự báo (đơn vị)" `item.system_units`; "Giá trị duyệt (đơn vị)" `item.approved_units` ("—" until approved; the adjusted value when adjusted); "Độ chính xác kỳ trước" `item.previous_accuracy`; "Trạng thái" (element 16) | Yes | numbers right-aligned; "—" when no value |
| 15 | Selected rows | Table row state | `color/success-bg` background and a `color/primary` bar on the left for each selected row | No | the rows of element 13 that are checked |
| 16 | Item status | Chip | `Draft` "Dự báo nháp"; `Approved` "Đã duyệt"; `Rejected` "Đã từ chối" (ui-conventions §1.2) | Yes | text always shown (SR-008) |
| 17 | Pagination | Pager | "Hiển thị `from`–`to` / `count` mục", pages | Yes | none |
| 18 | Approve Normal group | Secondary button | "Duyệt nhóm Bình thường (`n` mục)"; after use "Đã duyệt nhóm Bình thường" (disabled) | Yes before publication | enabled only when no Needs Review item is Draft (SR-004); approves only the Normal items still Draft |
| 19 | Publish | Primary button | static: "Công bố phiên bản" | Yes before publication | enabled only when no item of the batch is Draft and at least one is Approved (SR-005); opens element 32 |
| 20 | Publish condition | Helper text | why element 18 or 19 is disabled, or "Có thể công bố: không còn mục Dự báo nháp và có `approved` mục đã duyệt." | Yes before publication | none |
| 21 | Review card header | Header and text | static: "Xét duyệt mục dự báo"; one item: `item.scope` · `item.blood_group` · `product` · `item.date`; several items: "`n` mục đã chọn" | Yes | none |
| 22 | Item details | Label–value rows | "Dự báo hệ thống" `item.system_units`; "Giá trị duyệt" `item.approved_units` (when approved); "Độ chính xác kỳ trước" `item.previous_accuracy`; "Nhóm xét duyệt" `item.group`; "Trạng thái" `item.status`; after a decision "Người duyệt" `decision.reviewer` and "Thời điểm quyết định" `decision.at` | Yes when one item is selected | read-only |
| 23 | Review reason | Warning notice | title "Lý do cần xem xét"; `item.flag_reason` from the forecasting service | Yes for a Needs Review item | the UI defines no threshold |
| 24 | Adjusted value | Number input with unit "đơn vị", label "Giá trị điều chỉnh"; help "Để trống nếu duyệt nguyên giá trị." | `decision.adjusted_units`; placeholder "Nhập giá trị mới" | No | one item only; whole number of 0 or more [open question 3]; different from `item.system_units`; with element 25 filled |
| 25 | Reason | Multi-line text, label "Lý do điều chỉnh hoặc từ chối" ("… *" when required) | `decision.reason`; placeholder "Bắt buộc khi điều chỉnh hoặc từ chối" | Yes for adjust and reject | not empty for adjust and reject (FR-03-06); optional for approve as is |
| 26 | Approve as is | Primary button | "Duyệt nguyên giá trị"; with several items "Duyệt nguyên giá trị (`n` mục)" | Yes | saves at once (SR-003) |
| 27 | Adjust and approve | Secondary button | static: "Điều chỉnh và duyệt" | Yes when one item is selected | needs elements 24 and 25; hidden when several items are selected |
| 28 | Reject | Destructive secondary button | "Từ chối"; with several items "Từ chối (`n` mục)" | Yes | needs element 25 |
| 29 | Decision help | Helper text | "Mỗi quyết định được lưu ngay khi bấm, kèm người duyệt và thời gian. Có thể đổi quyết định trước khi công bố."; several items: adjusting is per item; after publication: "Quyết định đã khóa sau khi công bố phiên bản." | Yes | none |
| 30 | Selected items | List | one line per selected item: `scope` · `blood_group` · `date` · `system_units` đơn vị | No | shown when two or more items are selected |
| 31 | Decision result | Success banner | "Đã duyệt mục dự báo." or "Đã ghi nhận quyết định từ chối mục dự báo cùng lý do. Mục này không được công bố." (ui-conventions §4.2) | No | only after the server saved the decision |
| 32 | Publication confirmation | Inline confirmation | title "Công bố phiên bản dự báo?"; "Phiên bản mới gồm `approved` mục đã duyệt của kỳ `period` và được Bộ phận Vận hành NBC xem. `rejected` mục đã từ chối không được công bố. Sau khi công bố, các quyết định của bản này bị khóa; các phiên bản trước vẫn được lưu."; buttons "Hủy" and "Công bố phiên bản" | No | replaces elements 18 to 20 until confirmed or cancelled |
| 33 | No draft | Empty message (main card) and placeholder (review card) | "Chưa có bản dự báo nháp cho kỳ này."; "Hệ thống tạo bản nháp sau khi dữ liệu nhu cầu của kỳ được chốt và gửi email khi bản nháp sẵn sàng hoặc khi chưa tạo được bản nháp."; review card "Chưa có mục để xét duyệt" | No | shown when the selected period has no batch |
| 34 | Loading | Status line and skeleton | "Đang tải bản dự báo nháp…" with clock icon; grey bars (`color/border`); elements 18 and 19 disabled | No | shown while the batch loads |
| 35 | Decision error | Error banner | title "Chưa lưu quyết định"; "Nhập lý do điều chỉnh cho mục dự báo rồi bấm Điều chỉnh và duyệt lại." | No | nothing saved; the typed value kept |
| 36 | Field error | Inline message with error icon, and `color/error` border on the field | "Nhập lý do khi điều chỉnh giá trị dự báo."; other texts (no image): "Nhập lý do khi từ chối mục dự báo.", "Nhập giá trị điều chỉnh là số nguyên từ 0 trở lên.", "Giá trị điều chỉnh phải khác giá trị hệ thống." | No | shown with element 35; removed when the field is corrected |
| 37 | Result unknown | Error banner with button | title "Chưa xác định được kết quả"; "Chưa xác định được kết quả thao tác. Hãy tải lại trạng thái hiện tại trước khi thử lại." (ui-conventions §4.2); button "Làm mới dữ liệu" | No | the item stays as shown before; nothing claimed as saved or published |
| 38 | Publication success | Success banner | title "Đã công bố phiên bản dự báo"; "Đã công bố phiên bản dự báo. Phiên bản chỉ gồm các mục đã duyệt và sẵn sàng cho bộ phận vận hành xem." (ui-conventions §4.2) | No | only after the server confirms the version |
| 39 | Published version | Summary card | chip "Phiên bản đã công bố"; "Phiên bản" `version.id`; "Kỳ dự báo"; "Công bố lúc" `version.published_at`; "Người công bố" `version.published_by`; "Mục đã công bố" `version.approved_count`; "Mục đã từ chối (không công bố)" `version.rejected_count`; "Các quyết định của bản này đã khóa. Các phiên bản trước vẫn được lưu." | No | read-only |

## 4. States

| State | What the user sees | Trigger |
|---|---|---|
| Default | Four images. **One Needs Review item:** tab Cần xem xét (4), item Bệnh viện A · O+ · 02/12/2026 (38 đơn vị, 74%) checked; review card with details 22, reason 23, empty value 24 and reason 25, the three decision buttons; 18 and 19 disabled with condition 20. **Several items selected:** two items of Bệnh viện B checked; list 30, a shared reason, "Duyệt nguyên giá trị (2 mục)" and "Từ chối (2 mục)"; no adjustment. **Ready to publish:** all four Needs Review items decided (one adjusted 38 → 30, one rejected), the Normal group approved; counts "Dự báo nháp 0 · Đã duyệt 125 · Đã từ chối 1"; 19 enabled; the rejected item selected with banner 31, reviewer and time. **Confirm publication:** confirmation 32 with Hủy and Công bố phiên bản | The batch exists and the analyst works on it |
| Empty (no data) | Element 8 shows the next period; message 33 in the main card and placeholder 33 in the review card | The selected period has no batch yet (not Finalised, or the draft could not be generated) |
| Loading | Element 8 kept; status line 34, grey table and review card; 18 and 19 disabled | The screen opens or another batch is selected, and the server has not answered |
| Error | **Adjustment reason required:** value 30 entered, reason empty; banner 35, field 25 marked "*" with red border and message 36; the item stays "Dự báo nháp" and its "Giá trị duyệt" stays "—". **Result unknown:** banner 37 with "Làm mới dữ liệu"; the item shown unchanged | Reason required: "Điều chỉnh và duyệt" (or "Từ chối") without a reason. Unknown: timeout or connection lost after a decision or Publish |
| Success / confirmation | Banner 38 and summary 39 above the table; element 8 "· Đã công bố"; no checkboxes and no batch buttons; the review card read-only with "Quyết định đã khóa sau khi công bố phiên bản." Item-level success (banner 31) is shown in the "ready to publish" image | The server published the version (FR-03-06, BR-07) |

Not drawn, same screen: tab Bình thường (the analyst may also adjust or reject a Normal item, as
for a Needs Review item; AD-UC-15 reading notes); a batch with no Needs Review item (tab Cần xem
xét empty, 18 enabled at once, AD-UC-15 d0 [no]); every item rejected (19 stays disabled, nothing
is published); the review deadline passed without publication (the batch stays open, NBSP never
publishes by itself; the analyst and NBC Operations were emailed); no permission ("Tài khoản không
có quyền truy cập nội dung này.").

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Menu item "Rà soát dữ liệu nhu cầu" (2) | click | Opens the demand data review | S-F03-02 |
| 2 | Menu item "Xem xét & duyệt dự báo" (2) | click | Reloads this screen; creates nothing | stays |
| 3 | Forecast batch (8) | choose | Loading state, then the batch (default) or the empty state | stays |
| 4 | Group tabs (12) | click | Shows the items of that group; no decision changes | stays |
| 5 | Row or row checkbox (13, 14) | click | Selects or clears the item; the review card shows one item or the list of several | stays |
| 6 | Header checkbox (13) | click | Selects or clears all Draft items of the page | stays |
| 7 | Duyệt nguyên giá trị (26) | click | Saves each selected item as Approved with its system value, reviewer and time and appends an audit record (FR-03-06, FR-04-04); banner 31; table and counts updated | stays |
| 8 | Điều chỉnh và duyệt (27) | click | One item with a valid new value and a reason: saves Approved with system value, adjusted value, reason, reviewer and time; banner 31. Missing reason or invalid value: error state, nothing saved | stays |
| 9 | Từ chối (28) | click | With a reason: saves each selected item as Rejected with the reason, reviewer and time; banner 31. Without a reason: error state with "Nhập lý do khi từ chối mục dự báo.", nothing saved | stays |
| 10 | A decided item, then a decision button | click | Until publication the analyst can change the decision; the earlier decision stays in the audit | stays |
| 11 | Duyệt nhóm Bình thường (18) | click | Saves every Normal item still Draft as Approved with reviewer and time (AD-UC-15 a5, s4) | stays |
| 12 | Công bố phiên bản (19) | click | Shows confirmation 32; nothing published yet | stays |
| 13 | Công bố phiên bản in 32 | click | Publishes the approved items as a new version, keeps earlier versions and locks the decisions (FR-03-06, BR-07); success state. NBC Operations sees it on S-F03-05 | stays |
| 14 | Hủy in 32 | click | Closes 32; buttons 18 to 20 come back | stays |
| 15 | Làm mới dữ liệu (37) | click | Reloads the batch from the server and shows the real status of the items | stays |
| 16 | Pagination (17) | click | Next or previous page of the group | stays |
| 17 | — (email link) | open the draft-ready, draft-not-generated or review-reminder email | Opens this screen with the batch of that period (S-F04-01 first when signed out) | S-F03-04 |
| 18 | Đăng xuất (4) | click | Ends the session | S-F04-01 |

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-001 | The screen never runs the model or creates a draft; the batch, its groups, flag reasons, previous accuracy and skipped hospitals come from FR-03-05. | FR-03-05, FR-03-06; AD-UC-15 s1, s2 |
| SR-002 | Approve as is and reject work for one or several selected items; adjust and approve works for one item and needs a new value and a reason; reject needs a reason. Each item gets its own decision and audit record. | FR-03-06; AD-UC-15 d2, a3, a4, s3 |
| SR-003 | Each click on a decision button is the save; there is no separate Save step. A value typed but not submitted is not saved. Until publication a decision can be changed; every change is audited. | SD-UC-15 reading notes; AD-UC-15 reading notes; FR-04-04 |
| SR-004 | "Duyệt nhóm Bình thường" is enabled only when no Needs Review item is Draft, and it approves only the Normal items still Draft. | AD-UC-15 d0, d1, a5, s4 |
| SR-005 | "Công bố phiên bản" is enabled only when no item of the batch is Draft and at least one item is Approved. | FR-03-06; ui-conventions §3.2 |
| SR-006 | Publishing asks for confirmation (element 32), then creates a new version with only the Approved items; Rejected items are not published; earlier versions are kept; the decisions of the batch are locked. | FR-03-06, BR-07; AD-UC-15 s5 |
| SR-007 | NBSP reminds the analyst before the review deadline and, if the batch is not published at the deadline, emails the analyst and NBC Operations; it never publishes by itself. The screen shows the deadline (element 9). | FR-03-06; AD-UC-15 reading notes |
| SR-008 | A status is never shown by colour alone: chips and notices have text, notices have an icon. | ui-conventions §5 |
| SR-009 | Success, new statuses and counts are shown only after the server confirms; a missing answer is shown as unknown (element 37). | ui-conventions §3 (server confirmation), §4.1 |

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| FR-03-06 | Shows the Needs Review and Normal groups with flag reasons and previous accuracy; approve as is, adjust and approve, reject (several items for approve and reject); approve the remaining Normal items; Publish with its enable rule; publishes only approved items as a new version and locks the batch |
| FR-03-05 | Related: shows the result of the background run (the batch and the skipped hospitals); the empty state covers a period without a batch |
| FR-04-03 | Only the analyst menu and the batches of the analyst's scope |
| FR-04-04 | Every decision and every change of decision appends an audit record (Could in W4; reviewer and time are stored by FR-03-06 in any case) |
| FR-03-07 / UC-16 | Related: NBC Operations reads the published version on S-F03-05 |

## 8. Responsive and accessibility notes

- Smallest supported width: 1440px (desktop only, `ui-conventions.md` §2.1); no mobile design in
  release 1. A longer page scrolls vertically; text is never shrunk.
- Tab order: menu → batch select → tabs → header checkbox → rows → pagination → batch actions (18,
  19) → review card (value → reason → Duyệt nguyên giá trị → Điều chỉnh và duyệt → Từ chối). Space
  toggles a checkbox; the tabs use `role="tablist"` with arrow keys. The focus ring uses
  `color/primary`.
- Each checkbox has an accessible name with the scope, date and blood group of its item.
- Banners 35 and 37 use `role="alert"`; status line 34 and banners 31 and 38 use `role="status"`.
  Message 36 is linked to its field with `aria-describedby`, and the field gets `aria-invalid`.
- Disabled buttons 18 and 19 keep the reason in element 20 (`aria-describedby`).
- Confirmation 32 moves the focus to its title; "Hủy" or Escape returns the focus to "Công bố
  phiên bản".
- Buttons are 44px high with text labels; no icon-only action for approval (ui-conventions §5).
- Contrast on the mockups (tokens): `color/warning` on `color/warning-bg` 6.7:1; `color/error` on
  `color/error-bg` 8.2:1; `color/text-secondary` on white 5.8:1; white on `color/primary` 7.3:1.

## 9. Open questions

| # | Question | Blocking? | Status |
|---|---|---|---|
| 1 | [NEEDS CLARIFICATION: can two analysts review the same batch at the same time?] | No (AD-UC-15 open question 1) | Open. Default: the last saved decision per item wins; each decision is audited. |
| 2 | [NEEDS CLARIFICATION: what is the review deadline and when is the reminder sent?] The mockup uses Saturday 12:00 of the week before the period (W0 BR-11 example). | No (AD-UC-15 open question 2) | Open. Default: configurable (W0 Table 3). |
| 3 | [NEEDS CLARIFICATION: what values are allowed for an adjusted forecast (whole number of 0 or more? an upper limit?)] | Yes for element 24 | Open. Default: whole number of 0 or more, different from the system value. |
| 4 | [NEEDS CLARIFICATION: can a published version be corrected?] | No (AD-UC-15 open question 4) | Open. Default: no; decisions are locked after publication. |
| 5 | FR-03-06 does not say whether "Duyệt nhóm Bình thường" may be used before the last Needs Review item is decided; AD-UC-15 draws it after the loop. | No | Deferred until before development of FR-03-06-FE. This spec follows the order of AD-UC-15: the button stays disabled while a Needs Review item is Draft (SR-004). If the team allows earlier use, only SR-004, the button state and help 20 change; no new frame is needed. |
| 6 | The texts of elements 32, 33, 35 and 36 are not yet in ui-conventions §4.2, and the analyst menu labels are not yet in §1.3 (S-F03-02 open questions 6 and 7). | No | Deferred: added to ui-conventions together with the texts of the other screens once all specs are stable. Until then this spec is the source of these texts. |
| 7 | The shared shell copied from S-F01-01 and S-F01-02 uses 15 px for the menu items and the account name, and a 2 px corner on the menu bar; ui-conventions §6 has no such tokens (S-F03-02 open question 8). All colours are tokens. | No | Deferred: decided once for every screen with the sidebar when all screens are done. This screen keeps the shell identical to S-F01-01 and S-F01-02 until then. |
| 8 | [NEEDS CLARIFICATION: how is "Độ chính xác kỳ trước" computed and shown (per scope and blood group, as a percentage)? FR-03-06 and FR-03-07 name it without a formula.] | No | Open. Default: percentage given by the forecasting service. |

---

## Completion checklist

- [x] The mockup is a separate cropped image file, named with the Screen ID, at the frame width.
      *(nine state images, 1440 px wide; name pattern `S-F03-04-[state]-[detail]`)*
- [x] The numbered image exists, and its numbers match the # column of the element inventory.
      *(nine numbered images, 39 elements)*
- [x] Every visible element in the mockup appears in the element inventory.
- [x] Every colour in the mockup is a design token from ui-conventions.md. *(all fills and strokes
      are bound to the Figma colour variables; font size and radius of the shared shell: open
      question 7)*
- [x] Every input element has a validation rule or an explicit "none".
- [x] All five states are filled in.
- [x] Every navigation target is a Screen ID that exists in the Screen List.
- [x] Every element that displays data names the field it displays.
- [x] Every linked FR exists in the Function List, and every actor action of AD-UC-15 (a1 to a6) is
      covered.

## Changes in v4.0 (06/12/2026)

- Rewritten in the template of the other screen specs and checked against ui-conventions (approved
  tokens, message library §4.2, glossary §1.2, §3.2 row of S-F03-04), Screen List, Screen
  Transition, Usage Flow, AD-UC-15 v1.4.1, SD-UC-15 v2.2, W1 FR-03-05/06 and W0 BR-07, BR-11.
- New wireframes built in Figma with the colour variables; images named
  `S-F03-04-[state]-[detail][-numbered].png`. The old images (`S-F03-04-default.png` …) are removed.
- Added: multi-select (checkboxes, list 30, decisions for several items), the Publish enable rule
  of FR-03-06, the review deadline, the skipped hospitals by name, the publication confirmation, the
  item-level result banner, the result-unknown state and the locked view after publication.
- Items follow FR-03-05: one value per scope, day, blood group and product of the period.
- Usage Flow link fixed to `../../usage-flow.md`.
