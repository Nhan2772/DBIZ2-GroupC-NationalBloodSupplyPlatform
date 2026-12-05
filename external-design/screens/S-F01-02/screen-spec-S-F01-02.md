# Screen Spec: S-F01-02 Shipment details

| Field | Value |
|---|---|
| Screen ID | S-F01-02 |
| Screen name | Shipment details (Vietnamese UI title: "Chi tiết lô hàng") |
| Actor | Hospital Staff |
| Priority | Must |
| Feature | F-01 Blood Ordering & Fulfillment (UC-02, UC-03) |
| Activity diagrams | AD-UC-03 v0.2 (action "Confirm arrival of dispatched shipment" (a1)); UC-02 has no activity diagram ("not needed", `activity-index.md`). Sequence diagrams: SD-UC-02 v1.1, SD-UC-03 v1.1 |
| Mockup images | `img/S-F01-02-default-dispatched.png`, `img/S-F01-02-default-pending.png`, `img/S-F01-02-default-not-approved.png`, `img/S-F01-02-empty.png`, `img/S-F01-02-loading.png`, `img/S-F01-02-error.png`, `img/S-F01-02-success.png`; numbered: the same seven names ending in `-numbered.png` (section 2) |
| Frame width | 1440px desktop (exported at 1x, 1440 pixels; `ui-conventions.md` §2.1). Height grows with the content: 1024px (Pending, Empty), 1104px (Not approved), 1181px (Error, Success), 1185px (Dispatched, Loading); the page scrolls vertically |
| Figma frame | [NBSP — Hospital Staff screens](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=169-747), page "Hospital Flow 1", frames "S-F01-02 · Chi tiết lô hàng · 1a" to "· 5" (row y = 4400; the numbered images are the exported frames with number badges drawn on top, not separate Figma frames); shared components in "Components – S-F01-02" |
| Status | Draft v2.1, 06/12/2026 (mockup and numbered images added) |

## 1. Purpose

**Shown when:** Hospital Staff follow their request after submitting it (Hospital Staff Flow 1 "Order
blood and Receive", `usage-flow.md` v2.4: S-F04-01 → S-F01-01 → **S-F01-02**). The screen lists the
hospital's own requests with their status: Pending, Dispatched, Received, or Not approved with its
reason (FR-01-04, BR-02). For a Dispatched or Received request it shows the assigned units with bag
volume and expiry date, the shipment status and the ETA, without changing stored data (UC-02). After
the staff have physically received and checked the whole shipment, they confirm receipt once on the
same screen (UC-03): NBSP marks the request Received and adds the units to the hospital inventory
(FR-01-05), or rejects the confirmation and changes nothing if the shipment is not Dispatched
(FR-01-07). The screen is opened:

- from "Xem chi tiết lô hàng" in the success state of S-F01-01, with the new Pending request selected;
- from the menu item "Chi tiết lô hàng" on any Hospital Staff screen, with the newest request
  selected (open question 1).

This is the only place where the hospital learns that a request was Not approved and why: no message
is sent to the hospital (ui-conventions §1.2). When an Emergency or Urgent request is Not approved,
the Dept also phones the hospital (procedure outside NBSP, W0 Table 3).

**The user leaves this screen when:** receipt is confirmed (success state, then "Xem tổng quan tồn
kho" or "Ghi nhận đơn vị hỏng hoặc thiếu"), the user presses "Gửi yêu cầu mới" (empty state or a Not
approved request) or the breadcrumb "Yêu cầu cấp máu", opens another menu item, or signs out.

## 2. Mockup

![S-F01-02 default, Dispatched selected](img/S-F01-02-default-dispatched.png)

**Layout (all states):** sidebar on the left (brand, role group, Hospital Staff menu with "Chi tiết
lô hàng" current); top bar (hospital name, role, Sign out); breadcrumb, title and subtitle; card
"Yêu cầu của bệnh viện" on the left (status filter, request list, details of the selected request);
card "Xác nhận đã nhận máu" on the right (receipt guidance, check box, confirm button, result).

**Numbered:** each number is the # of the element inventory in section 3, placed at the top-right
corner of the element (moved slightly outward where it would cover text). Elements 15 and 22 appear
only when a Pending or Not approved request is selected (or, for 22, when nothing is selected); 23
only in the empty state and with a Not approved request; 24 only in the empty state; 25 only in the
loading state; 26 only in the error state; 27 only in the success state; 28 to 30 only when the
selected request is Received. A repeated element (a row of the list, a chip) is numbered once.

| Frame | State | Height | Numbered image | Numbers shown |
|---|---|---|---|---|
| 1a | Default, Dispatched selected | 1185px | ![Default, Dispatched selected, numbered](img/S-F01-02-default-dispatched-numbered.png) | 1–14, 16–21 |
| 1b | Default, Pending selected | 1024px | ![Default, Pending selected, numbered](img/S-F01-02-default-pending-numbered.png) | 1–12, 15, 16, 22 |
| 1c | Default, Not approved selected | 1104px | ![Default, Not approved selected, numbered](img/S-F01-02-default-not-approved-numbered.png) | 1–12, 15, 16, 22, 23 |
| 2 | Empty | 1024px | ![Empty, numbered](img/S-F01-02-empty-numbered.png) | 1–9, 16, 22–24 |
| 3 | Loading | 1185px | ![Loading, numbered](img/S-F01-02-loading-numbered.png) | 1–14, 16, 17, 19–21, 25 |
| 4 | Error (repeated confirmation) | 1181px | ![Error (repeated confirmation), numbered](img/S-F01-02-error-numbered.png) | 1–14, 16, 26, 28, 29 |
| 5 | Success | 1181px | ![Success, numbered](img/S-F01-02-success-numbered.png) | 1–14, 16, 27–30 |

| Frame | State | Image |
|---|---|---|
| 1a | Default, Dispatched selected | `img/S-F01-02-default-dispatched.png` |
| 1b | Default, Pending selected | `img/S-F01-02-default-pending.png` |
| 1c | Default, Not approved selected | `img/S-F01-02-default-not-approved.png` |
| 2 | Empty | `img/S-F01-02-empty.png` |
| 3 | Loading | `img/S-F01-02-loading.png` |
| 4 | Error (repeated confirmation) | `img/S-F01-02-error.png` |
| 5 | Success | `img/S-F01-02-success.png` |

Sample data in every frame: YC-2026-017 Pending (A+, 4 đơn vị, Bất kỳ), YC-2026-018 Dispatched
(O−, 2 đơn vị, 350 ml, ETA 22/11/2026 10:00), YC-2026-016 Not approved ("Không còn đủ tồn kho hợp
lệ", 2 eligible units), YC-2026-015 Received. The Error frame shows variant A of banner 26 (repeated
confirmation, FR-01-07); variants B and C and the Received view without banner are described in
section 4 only.

All colours, fonts and corners come from the design tokens in
[ui-conventions.md](../../ui-conventions.md#6-design-tokens-and-visual-conventions--proposed-for-figma);
every fill and stroke in the Figma frames is bound to a `color/*` variable.

## 3. Element inventory

Vietnamese labels are written as they appear in the mockup.

### 3.1 Page frame (all states)

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Brand | Logo and text | static: "NBSP", "Chuỗi cung ứng máu" | Yes | none |
| 2 | Menu | Navigation | static; role group "NHÂN VIÊN BỆNH VIỆN" and the items allowed for Hospital Staff (FR-04-03, ui-conventions §1.3): "Yêu cầu cấp máu", "Chi tiết lô hàng" (current, marked by background, left bar and bold text), "Sử dụng & nhu cầu máu", "Phản hồi xác minh" (only when FR-03-04 is delivered, SR-011), "Tổng quan tồn kho". No count badge | Yes | none |
| 3 | Account info | Text | `hospital.name` ("[Tên bệnh viện]") and the role "Nhân viên bệnh viện", from the session | Yes | none |
| 4 | Sign out | Secondary button | label "Đăng xuất" | Yes | none |
| 5 | Breadcrumb | Text with link | "Yêu cầu cấp máu" (link to S-F01-01) / "Chi tiết lô hàng" | Yes | none |
| 6 | Title | Header | static: "Chi tiết lô hàng" | Yes | none |
| 7 | Subtitle | Text | static: "Theo dõi yêu cầu cấp máu, xem đơn vị đã điều phối và xác nhận khi đã nhận thực tế." | Yes | none |

### 3.2 Request card (left)

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 8 | Request card title | Header and caption | static: "Yêu cầu của bệnh viện", "Chỉ hiển thị các yêu cầu thuộc bệnh viện đã đăng nhập." | Yes | none |
| 9 | Status filter | Label and select | label "Trạng thái"; values "Tất cả" (default), "Đang chờ xử lý", "Đã xuất kho / đang vận chuyển", "Đã xác nhận nhận máu", "Không được phê duyệt" (`request.status`, BR-02, ui-conventions §1.2) | Yes | one value of the list; filters only inside the hospital's own requests (BR-06) |
| 10 | Request list | List of rows | per row: `request.id`; `request.blood_type` · `request.quantity` + " đơn vị" · `request.bag_volume`; "Gửi " + `request.created_at` (dd/MM/yyyy HH:mm); status chip from `request.status` (Pending "Đang chờ xử lý", Dispatched "Đang vận chuyển", Received "Đã xác nhận nhận máu", Not approved "Không được phê duyệt"); link "Xem", or "Đang xem" on the selected row (background and left bar) | Yes, when the hospital has requests | read-only; only requests of the session's hospital (BR-06, FR-04-03) |
| 11 | Selected request header | Header and status chip | "Chi tiết yêu cầu " + `request.id`; chip `request.status` with its full label ("Đang chờ xử lý", "Đã xuất kho / đang vận chuyển", "Đã xác nhận nhận máu", "Không được phê duyệt") | Yes, when a request is selected | read-only |
| 12 | Request information | Label–value rows | "Nhóm máu / chế phẩm" `request.blood_type` · `request.blood_product`; "Thể tích túi" `request.bag_volume`; "Số lượng" `request.quantity` + " đơn vị"; "Mức độ khẩn" `request.urgency`; "Cần trước ngày" `request.needed_by`; "Gửi lúc" `request.created_at` | Yes, when a request is selected | read-only |
| 13 | Shipment information | Label–value rows | "Mã lô hàng" `shipment.id`; "Dự kiến đến (ETA)" `shipment.eta` (dd/MM/yyyy HH:mm) | Yes, when the request is Dispatched or Received | read-only (FR-01-04); the ETA is an estimate, never shown as delivery (SR-004) |
| 14 | Assigned units | Table with title | title "Đơn vị máu đã phân công", count `shipment.unit_count` + " đơn vị"; columns "Mã đơn vị" `unit.id`, "Nhóm máu" `unit.blood_type`, "Chế phẩm" `unit.blood_product`, "Thể tích" `unit.bag_volume`, "Hạn dùng" `unit.expiry_date` (dd/MM/yyyy) | Yes, when the request is Dispatched or Received | read-only (FR-01-04); unit IDs and expiry dates never truncated |
| 15 | Request status message | Banner in place of elements 13 and 14 | **Pending** (information): "Chưa có thông tin lô hàng được điều phối cho yêu cầu này. Vui lòng kiểm tra lại sau." **Not approved** (`color/error` on `color/error-bg`): title "Yêu cầu không được phê duyệt"; rows "Lý do" `request.not_approved_reason` ("Không còn đủ tồn kho hợp lệ", "Dữ liệu yêu cầu không chính xác", "Bệnh viện đã hủy yêu cầu", "Khác"), "Ghi chú" `request.not_approved_note` (only when given), "Số đơn vị hợp lệ hiện có" `request.available_count` (only for "Không còn đủ tồn kho hợp lệ", FR-01-08); text "Nếu vẫn cần máu, vui lòng gửi yêu cầu mới." and button 23 (ui-conventions §4.2) | Yes, when a Pending or Not approved request is selected | read-only |

### 3.3 Receipt card (right)

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 16 | Receipt card title | Header and subtitle | static: "Xác nhận đã nhận máu", "Chỉ thực hiện sau khi nhận hàng thực tế." | Yes | none |
| 17 | Receipt summary | Label–value rows | "Yêu cầu" `request.id`; "Mã lô hàng" `shipment.id`; "Đơn vị dự kiến" `shipment.unit_count` + " đơn vị " + `request.blood_type` + " · " + `request.blood_product` | Yes, when the request is Dispatched | read-only |
| 18 | Receipt guidance | Banner (`role="status"`) with information icon | title "Đang vận chuyển"; text "Lô hàng đang vận chuyển. Chỉ xác nhận sau khi bệnh viện đã nhận và kiểm tra lô." (ui-conventions §1.2, §4.2) | Yes, when the request is Dispatched | none |
| 19 | Physical-check box | Check box with label | "Tôi đã nhận và kiểm tra thực tế toàn bộ lô hàng này." | Yes, when the request is Dispatched | never ticked by default or from the ETA; must be ticked before element 20 is enabled (SR-007) |
| 20 | Confirm receipt | Primary button | label "Xác nhận đã nhận máu"; while sending a spinner and "Đang xác nhận…" | Yes, when the request is Dispatched | enabled only when the request is Dispatched and element 19 is ticked; disabled while sending |
| 21 | Receipt note | Information box | static: "Toàn bộ lô được xác nhận một lần; số đơn vị được cộng vào tồn kho bệnh viện. Đơn vị hỏng hoặc thiếu được ghi nhận sau tại Sử dụng & nhu cầu máu." (BR-03) | Yes, when the request is Dispatched | none |
| 22 | No-action message | Icon, title and text | title "Chưa có lô hàng cần xác nhận" (ui-conventions §3.1); text by case: nothing selected "Chọn yêu cầu đã xuất kho để xem đơn vị máu và xác nhận khi đã nhận thực tế."; Pending "Yêu cầu đang chờ NBC xử lý. Nút xác nhận xuất hiện khi lô hàng đã xuất kho."; Not approved "Yêu cầu không được phê duyệt nên không có lô hàng để xác nhận." | Yes, when the request is not Dispatched or Received, or nothing is selected | none |
| 23 | New request | Secondary button | label "Gửi yêu cầu mới" | No | none |
| 28 | Receipt result | Label–value rows | "Mã lô hàng" `shipment.id`; "Số đơn vị đã nhận" `shipment.unit_count` + " đơn vị"; "Xác nhận lúc" `shipment.received_at` (dd/MM/yyyy HH:mm); "Trạng thái" chip "Đã xác nhận nhận máu"; note "Lô này đã được xác nhận và không thể xác nhận lần hai." | Yes, when the request is Received | read-only |
| 29 | View inventory | Secondary button | label "Xem tổng quan tồn kho" | No | none |
| 30 | Record damaged or missing units | Link button | label "Ghi nhận đơn vị hỏng hoặc thiếu" | No | none |

### 3.4 State messages

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 24 | Empty list | Icon, title and text in place of the list and the details | "Chưa có yêu cầu cấp máu"; "Bệnh viện chưa gửi yêu cầu nào. Tạo yêu cầu mới để NBC xem xét." and button 23. With a filter other than "Tất cả" and no match: "Không có bản ghi phù hợp bộ lọc" (ui-conventions §3.1) and no button | No | none |
| 25 | Sending banner | Banner (`role="status"`) with spinner, in place of element 18 | static: "Đang ghi nhận xác nhận nhận máu. Vui lòng chờ hệ thống xác nhận và không nhấn lại." | No | shown only while the confirmation is being sent |
| 26 | Error banner | Banner (`role="alert"`) with error icon, at the top of the receipt card | three variants. A, repeated confirmation: "Không thể xác nhận lần nữa" / "Lô hàng này đã được xác nhận nhận máu. Không ghi tăng tồn kho lần nữa." B, not yet Dispatched: "Không thể xác nhận nhận máu" / "Chưa thể xác nhận nhận máu vì lô hàng chưa ở trạng thái đã xuất kho/điều phối." C, unknown result: "Chưa rõ kết quả xác nhận" / "Chưa xác định được kết quả thao tác. Hãy tải lại trạng thái hiện tại trước khi thử lại." (ui-conventions §4.1, §4.2) | No | A and B only after the server rejects (FR-01-07); C only when no answer arrives |
| 27 | Success banner | Banner (`role="status"`) with tick icon, at the top of the receipt card | static: "Đã xác nhận nhận máu" / "Các đơn vị máu được ghi nhận vào tồn kho bệnh viện." (ui-conventions §4.2) | No | shown only after the server confirms |

## 4. States

| State | What the user sees | Trigger |
|---|---|---|
| Default | Request list with the selected request, its information (12) and the receipt card. Three images. **Dispatched** (YC-2026-018): shipment information with ETA, the two assigned units with bag volume and expiry date; receipt summary, guidance "Đang vận chuyển", check box ticked by the user, Confirm receipt enabled, receipt note. **Pending** (YC-2026-017): message 15 "Chưa có thông tin lô hàng được điều phối…"; receipt card shows message 22, no confirm action. **Not approved** (YC-2026-016): message 15 with reason "Không còn đủ tồn kho hợp lệ", "Số đơn vị hợp lệ hiện có: 2" and button "Gửi yêu cầu mới"; receipt card shows message 22. **Received** (no image): shipment information and units read-only; receipt card shows the result (28) and buttons 29 and 30, no confirm action | The hospital's requests loaded; a request selected with "Xem", or preselected (section 1) |
| Empty (no data) | Status filter; block 24 "Chưa có yêu cầu cấp máu" with button "Gửi yêu cầu mới"; receipt card shows message 22 for "nothing selected". With a filter other than "Tất cả" and no match: "Không có bản ghi phù hợp bộ lọc", no button | The hospital has no request, or none matches the filter |
| Loading | Sending banner (25) in place of the guidance; check box and Confirm receipt disabled, the button shows a spinner and "Đang xác nhận…" so the confirmation cannot be sent twice; the list and the details stay visible. On first load of the list (no image) grey placeholders replace the list and the details | The user pressed Confirm receipt and the server has not answered |
| Error | **Repeated confirmation** (image): banner 26 variant A; the screen reloads the request, so the row and chips show "Đã xác nhận nhận máu" and the receipt card shows the result (28) and "Xem tổng quan tồn kho"; request and inventory unchanged (FR-01-07). **Not yet Dispatched** (no image): banner 26 variant B; status reloaded; nothing changed (FR-01-07). **Unknown result** (no image): banner 26 variant C; neither success nor failure is claimed; the screen reloads the request status before the button can be used again | The server rejected the confirmation because the shipment is not Dispatched (already Received, for example confirmed by a colleague, or not yet dispatched); or the connection was lost before the server answered |
| Success / confirmation | Success banner (27); the row and the chips show "Đã xác nhận nhận máu"; receipt result (28) with shipment ID, number of units received and time; buttons "Xem tổng quan tồn kho" and "Ghi nhận đơn vị hỏng hoặc thiếu"; no second confirm action | The server marked the request Received and added the units to the hospital inventory as lots with their expiry dates (FR-01-05) |

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Status filter (9) | choose a value | Reloads the list with the hospital's requests of that status (BR-06); selects the first row, or shows block 24 | stays |
| 2 | "Xem" in a request row (10) | click | Selects the request and loads its details (FR-01-04): Dispatched → 12–14 and 16–21; Received → 12–14 and 28–30; Pending or Not approved → 12, 15 and 22 | stays |
| 3 | Physical-check box (19) | tick or untick | Enables or disables Confirm receipt; saves nothing | stays |
| 4 | Confirm receipt (20) | click | AD-UC-03 action a1. Shows the loading state; the server checks that the shipment is Dispatched, then marks the request Received and adds all its units to the hospital inventory (FR-01-05), or rejects and changes nothing (FR-01-07) | stays (loading, then success or error state) |
| 5 | View inventory (29) | click | Opens the hospital inventory | S-F02-02 |
| 6 | New request (23) | click (empty state, Not approved request) | Opens the empty request form | S-F01-01 |
| 7 | Breadcrumb "Yêu cầu cấp máu" (5) | click | Opens the request form | S-F01-01 |
| 8 | Record damaged or missing units (30) | click (Received request) | Opens the blood usage record, tab "Sử dụng máu", to record Discarded units with reason "Damaged on arrival" or "Missing on arrival" (BR-03) | S-F02-01 |
| 9 | Menu item "Yêu cầu cấp máu" (2) | click | Opens the request form | S-F01-01 |
| 10 | Menu item "Chi tiết lô hàng" (2) | click | Current screen; reloads the list | stays |
| 11 | Menu item "Sử dụng & nhu cầu máu" (2) | click | Opens the usage and planned demand record | S-F02-01 |
| 12 | Menu item "Phản hồi xác minh" (2) | click (only shown when FR-03-04 is delivered) | Opens the verification response | S-F03-03 |
| 13 | Menu item "Tổng quan tồn kho" (2) | click | Opens the inventory dashboard | S-F02-02 |
| 14 | Sign out (4) | click | Ends the session | S-F04-01 |

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-001 | The list and every detail belong to the signed-in hospital only; the hospital comes from the session, not from the screen. | BR-06, FR-04-03, SD-UC-02 |
| SR-002 | Shipment information and units (with bag volume and expiry date), shipment status and ETA are shown only for a Dispatched or Received request, read-only; opening them changes no stored data. | FR-01-04, SD-UC-02 |
| SR-003 | A request has one of four statuses: Pending, Dispatched, Received, Not approved. Not approved is final and shows its stored reason (and, for "Không còn đủ tồn kho hợp lệ", the number of eligible units) here; no message is sent to the hospital and no other screen shows it. | BR-02, FR-01-08, FR-01-09, ui-conventions §1.2 |
| SR-004 | Dispatched and the ETA are never shown as delivered; "Đang vận chuyển" is an explanatory label of Dispatched, not a status. | ui-conventions §1.2, OQ-06 |
| SR-005 | Receipt can be confirmed only for a Dispatched shipment and only once; any other status is rejected with the reason, and neither the request nor the inventory changes. | BR-03, FR-01-07, AD-UC-03 |
| SR-006 | A valid confirmation marks the request Received and adds all its units to the hospital inventory together, as lots with their expiry dates (hospital stock per blood type and product, not per bag volume). Only the whole shipment is confirmed; damaged or missing units are recorded afterwards on S-F02-01 as Discarded. | FR-01-05, BR-03, BR-09, AD-UC-03 |
| SR-007 | Confirm receipt is enabled only when the selected request is Dispatched and the physical-check box is ticked; the box is never ticked by default. The server check of SR-005 still applies. | ui-conventions §1.2 (receipt note), §3 |
| SR-008 | "Success" is shown only after the server confirms; while waiting, Confirm receipt is disabled so it cannot be sent twice. If the result is unknown, the screen reloads the status before allowing a new try. | ui-conventions §3, §4.1; SD-UC-03 v1.1 |
| SR-009 | State is never shown by colour alone: chips have a marker and a word, banners an icon and a title. | ui-conventions §5 |
| SR-010 | No count badge on the menu. | `screen-list.md`, ui-conventions OQ-03 |
| SR-011 | The menu item "Phản hồi xác minh" is shown only when FR-03-04 (Could) is delivered. | `screen-transition.md` §1, ui-conventions §1.3 |

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| FR-01-04 | Lists the hospital's requests with their status and the Not approved reason (the list is part of FR-01-04, `screen-list.md`), and displays the assigned units with bag volume and expiry date, the shipment status and the ETA of a Dispatched or Received request |
| FR-01-05 | Provides the Confirm receipt action and the success state (Received, units added to the hospital inventory) |
| FR-01-07 | Shows the rejection and its reason when the shipment is not Dispatched, with request and inventory unchanged |
| FR-01-08, FR-01-09 | Related: shows the Not approved reason recorded by the Dept on S-F01-04, with the number of eligible units for "Không còn đủ tồn kho hợp lệ" |
| FR-04-03 | Shows only the menu items and the hospital data allowed for the signed-in Hospital Staff |

## 8. Responsive and accessibility notes

- The mockups are drawn at 1440px wide only (ui-conventions §2.1); a narrow window and mobile are
  out of scope for this release. If added later, the receipt card moves under the request card.
- Keyboard: Tab follows the reading order (menu, status filter, request rows, details, check box,
  Confirm receipt, other buttons); a focus outline is visible; Space ticks the check box; Enter
  activates a row link or a button.
- The guidance, sending and success banners use `role="status"`; the error banner uses `role="alert"`.
- Statuses use a chip with a marker and text, never colour alone; unit IDs, expiry dates, the ETA and
  request IDs are never truncated.
- Contrast: body text `color/text-primary` on white 15:1; secondary text `color/text-secondary`
  `#566A60` 5.8:1 on white; borders of inputs, chips and the check box `color/border-strong` 3.6:1.
  The primary button is 48px high; other targets at least 24 × 24px.
- Body text 14–16px; helper text 13px.

## 9. Open questions

| # | Question | Blocking? | Status |
|---|---|---|---|
| 1 | [NEEDS CLARIFICATION: in which order is the request list sorted, which request is selected when the screen opens from the menu, and is the list paged when a hospital has many requests? No FR or SD sets it.] | No | Open. Default: newest first; the newest request is selected; the list scrolls, no paging in release 1. |
| 2 | Colours in the old HTML mockup that were not tokens (selected row, table header, borders, placeholders). | No | Closed 05/12/2026: the screen was redrawn in Figma with `color/*` variables only. |
| 3 | [NEEDS CLARIFICATION: should a Not approved request with "Không còn đủ tồn kho hợp lệ" open the request form prefilled (blood type, product, bag volume, quantity = eligible units)? Same question as S-F01-01 open question 11.] | No | Open. Default: empty form. |
| 4 | [NEEDS CLARIFICATION: add to ui-conventions §4.2 the texts this spec proposes: the receipt guidance title "Đang vận chuyển", the sending banner (25), the error titles of banner 26 and the no-action messages (22).] | No | Open. Default: the texts of this spec. |

---

## Completion checklist

- [x] The mockup is a separate cropped image file, named with the Screen ID, at the frame width.
      *(seven state images, exported 06/12/2026)*
- [x] The numbered image exists, and its numbers match the # column of the element inventory.
      *(seven numbered images, 30 elements; numbers per image in section 2)*
- [x] Every visible element in the mockup appears in the element inventory.
- [x] Every colour in the mockup is a design token from ui-conventions.md.
- [x] Every input element has a validation rule or an explicit "none". *(elements 9, 19, 20)*
- [x] All five states are filled in.
- [x] Every navigation target is a Screen ID that exists in the Screen List. *(S-F01-01, S-F02-01,
      S-F02-02, S-F03-03, S-F04-01)*
- [x] Every element that displays data names the field it displays.
- [x] Every linked FR exists in the Function List, and every action of this screen in AD-UC-03 is
      covered by an interaction row. *(a1 "Confirm arrival of dispatched shipment" → interaction 4)*
