# Screen Spec: S-F01-04 Order review and dispatch

| Field | Value |
|---|---|
| Screen ID | S-F01-04 |
| Screen name | Order review and dispatch (Vietnamese UI title: "Xem xét & điều phối đơn máu") |
| Actor | NBC Blood Storage and Distribution Department (the Dept) |
| Priority | Must (screen-list.md). The "Không phê duyệt yêu cầu" action serves FR-01-09, priority Should in W4 v2 |
| Feature | F-01 Blood Ordering & Fulfillment |
| Use cases / FRs | UC-08 · FR-01-03, FR-01-08, FR-01-09 |
| Activity diagrams | AD-UC-08 v0.7, SD-UC-08 v4.1 (checked against this spec on 04/12/2026) |
| Usage flow | NBC Dept Flow 1 "Fulfil hospital blood requests": S-F01-03 → **S-F01-04** → S-F01-03 |
| Mockup images | `img/S-F01-04-default.png`, `img/S-F01-04-empty.png`, `img/S-F01-04-loading-opening.png`, `img/S-F01-04-loading-dispatch.png`, `img/S-F01-04-loading-not-approve.png`, `img/S-F01-04-error-invalid-eta.png`, `img/S-F01-04-error-insufficient-stock.png` (insufficient stock), `img/S-F01-04-error-unit-taken.png`, `img/S-F01-04-error-not-pending.png`, `img/S-F01-04-error-bms-open.png`, `img/S-F01-04-error-bms-submit.png`, `img/S-F01-04-error-shipment-not-saved.png`, `img/S-F01-04-error-uncertain-result.png`, `img/S-F01-04-success-dispatched.png`, `img/S-F01-04-success-not-approved.png`, `img/S-F01-04-default-modal-confirm.png`, `img/S-F01-04-default-modal-not-approve.png`, `img/S-F01-04-error-insufficient-stock-modal-not-approve.png`; numbered: the same names ending in `-numbered.png` (section 2) |
| Frame size | 1440 px wide (desktop, UI conventions v2.0 §2.1), 1024 px high in all states |
| Source of the mockup | `nbsp-ui-mockups.html` v4 (06/12/2026), tab "S-F01-04" (15 states; after a confirm the demo shows the matching loading state, then the success state; the two modals open from the buttons, and "Xác nhận không phê duyệt" leads to the state "Success: không phê duyệt" with the reason chosen) |
| Version | v2.4, 06/12/2026 (changes at the end of this file; PNG mockups exported from the HTML v4) |
| Status | Draft |

## 1. Purpose

**Shown when:** Dept staff opened a Pending request from the request queue. They check the request and the eligible NBC units, choose the units and the ETA and approve and dispatch the order, or record that the request is not approved, with a reason (UC-08).

**The user leaves this screen when:** the dispatch or the non-approval is confirmed by the server and the user presses "Quay lại hàng đợi", or the user opens the queue from the breadcrumb or another menu item, or signs out.

## 2. Mockup

![S-F01-04 default](img/S-F01-04-default.png)

**Layout:** same shell as S-F01-01. Left card: request information (read-only). Right card: eligible units with a checkbox per row, the selection counter, the ETA, the three buttons; in the success states it is replaced by the shipment summary or the decision result. The two modals open over the frame.

**Numbered images:** each number is the # of the element inventory (section 3). Elements 8, 14, 18 to 27 appear only in some states or in the modals.

| State or modal | Image | Numbers shown |
|---|---|---|
| Default (with data) | ![](img/S-F01-04-default-numbered.png) | 1–7, 9–13, 15–17 |
| Empty | ![](img/S-F01-04-empty-numbered.png) | 1–7, 9, 11–17, 20 |
| Loading: opening the request | ![](img/S-F01-04-loading-opening-numbered.png) | 1–7, 9, 13, 15–17, 26 |
| Loading: dispatch in progress | ![](img/S-F01-04-loading-dispatch-numbered.png) | 1–13, 15–17 |
| Loading: non-approval being recorded | ![](img/S-F01-04-loading-not-approve-numbered.png) | 1–13, 15–17 |
| Error: invalid ETA | ![](img/S-F01-04-error-invalid-eta-numbered.png) | 1–7, 9–17, 22 |
| Error: insufficient stock (FR-01-08) | ![](img/S-F01-04-error-insufficient-stock-numbered.png) | 1–17 |
| Error: unit taken by another request | ![](img/S-F01-04-error-unit-taken-numbered.png) | 1–17 |
| Error: request no longer Pending | ![](img/S-F01-04-error-not-pending-numbered.png) | 1–17 |
| Error: Blood Management Software not answering when the request opens | ![](img/S-F01-04-error-bms-open-numbered.png) | 1–9, 12–17, 24, 25 |
| Error: Blood Management Software not answering at submit | ![](img/S-F01-04-error-bms-submit-numbered.png) | 1–13, 15–17 |
| Error: shipment not saved | ![](img/S-F01-04-error-shipment-not-saved-numbered.png) | 1–13, 15–17 |
| Error: uncertain result (connection lost) | ![](img/S-F01-04-error-uncertain-result-numbered.png) | 1–17, 27 |
| Success (dispatched) | ![](img/S-F01-04-success-dispatched-numbered.png) | 1–9, 21 |
| Success (not approved) | ![](img/S-F01-04-success-not-approved-numbered.png) | 1–9, 23 |
| Modal "Confirm approve & dispatch" | ![](img/S-F01-04-default-modal-confirm-numbered.png) | 18 |
| Modal "Not approve request" | ![](img/S-F01-04-default-modal-not-approve-numbered.png) | 19 |
| Modal "Not approve request", stock short (reason preselected with N) | ![](img/S-F01-04-error-insufficient-stock-modal-not-approve-numbered.png) | 19 |

The numbered version of each image has the same name ending in `-numbered.png`. Image names follow `S-F01-04-[state]-[detail]`, the state being one of the five of ui-conventions §3.1. Every state and variant of section 4 has an image.

Request IDs and unit IDs are shown as `[Mã yêu cầu]` and `[Mã đơn vị]` (ui-conventions §2.2). Hospital names, quantities, bag volumes, dates and contact data are sample data; the request (Bệnh viện A, O−, 4 đơn vị, thể tích Bất kỳ, Khẩn, sent 20/11/2026 07:55) is the third row of the queue on S-F01-03; the units were read from the BMS at 20/11/2026 08:40. Only the approved design tokens of UI conventions §6 (OQ-08, 05/12/2026) are used, except the modal backdrop, which is text-primary at 50 % opacity (open question 14).

## 3. Element inventory

Data groups (W0 Table 4): **Blood request & shipment records** (ILF) and **NBC inventory snapshot** (EIF, the Blood Management Software data group; on this screen the units are read directly through the BMS API when the request opens and at submit, FR-01-03, not from the periodic sync).

### 3.1 Page frame (all states)

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Brand | Logo and text | static: "NBSP", "Chuỗi cung ứng máu" | Yes | none |
| 2 | Menu | Navigation (links, reachable with Tab) | static; role group "BỘ PHẬN PHÂN PHỐI NBC" and the items allowed for the Dept (FR-04-03): "Hàng đợi yêu cầu" (selected: background, left bar, bold text), "Tổng quan tồn kho", "Đơn vị máu gần hết hạn" | Yes | none |
| 3 | Account info | Text | `user.department.name`, role "Bộ phận Lưu trữ & Phân phối máu NBC" from the session | Yes | none |
| 4 | Sign out | Secondary button | static: "Đăng xuất" | Yes | none |
| 5 | Breadcrumb | Link and text | "Hàng đợi yêu cầu" (link to S-F01-03, conventions §3) + " / [Mã yêu cầu]" | Yes | none |
| 6 | Title | Header | static: "Xem xét & điều phối đơn máu" | Yes | none |
| 7 | Subtitle | Text | static: "Kiểm tra yêu cầu và tồn kho hợp lệ, sau đó phê duyệt và điều phối hoặc ghi lý do không phê duyệt." | Yes | none |
| 8 | Banner | Banner | error (`role="alert"`): reason of the block (texts in section 4); loading (`role="status"`): "Đang gửi yêu cầu điều phối. Vui lòng chờ hệ thống xác nhận." while the dispatch is sent, "Đang ghi nhận quyết định không phê duyệt. Vui lòng chờ hệ thống xác nhận." while the non-approval is sent; success (`role="status"`): "Đã phê duyệt và điều phối. Đơn máu đã chuyển sang Đã xuất kho." or "Đã ghi nhận quyết định không phê duyệt cùng lý do." (ui-conventions §4.2) | No | shown only in the error (except invalid ETA), sending (dispatch or non-approval) and success states; not while the request opens |

### 3.2 Request and units

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 9 | Request info | Card of rows | "Mã yêu cầu" `request.id`, "Bệnh viện" `hospital.name`, "Nhóm máu" `request.blood_type`, "Chế phẩm máu" `request.blood_product`, "Số lượng" `request.quantity`, "Thể tích túi" `request.bag_volume` (250 ml, 350 ml, 450 ml or "Bất kỳ", BR-01), "Mức độ khẩn" `request.urgency` (chip with the Vietnamese label of S-F01-03: Cấp cứu, Khẩn, Định kỳ), "Cần trước ngày" `request.needed_by`, "Lý do yêu cầu" `request.reason`, "Người liên hệ" `request.contact_name` · `request.contact_phone`, "Gửi lúc" `request.created_at`, "Trạng thái" `request.status` (chip "Đang chờ xử lý", "Đã xuất kho / đang vận chuyển" or "Không được phê duyệt", ui-conventions §1.2; plain text "Không còn ở trạng thái Đang chờ xử lý" in that error, and "Chưa xác định" after a lost connection). While the request opens, the ID is shown and the other values are skeletons | Yes | read-only |
| 10 | Eligible units | Table with a checkbox per row (caption for assistive technology) | `unit.id`, `unit.blood_type`, `unit.bag_volume`, `unit.expiry_date` (dd/MM/yyyy), days left, read from the Blood Management Software when the screen opens (read only, FR-01-03, SD-UC-08); only eligible units (not expired, available, of the requested bag volume unless "Bất kỳ", and not already in another NBSP shipment, BR-04, FR-01-03); earliest expiry first and pre-selected up to the requested quantity (BR-09). Columns: checkbox, "Mã đơn vị", "Nhóm máu", "Thể tích túi", "Hạn dùng", "Còn lại" ("Còn N ngày"). A unit that was taken meanwhile stays in the list, struck through, with "Không còn khả dụng". Unchecked boxes have a `color/border-strong` #7A8C82 border; boxes are greyed (`color/disabled-bg`) only while locked (loading, insufficient stock, request no longer Pending) | Yes | selected units = requested quantity (no partial dispatch) |
| 11 | Sync note | Helper text | "Đọc từ Blood Management Software lúc [dd/MM/yyyy HH:mm]. Hệ thống kiểm tra lại tình trạng đơn vị khi gửi điều phối." (`units.read_at`, FR-01-03). After a submit refused because a unit was taken, the time is the one of the read made at submit, and the list is the one of that read | Yes | shown when the list was read (conventions §3); hidden when the units could not be read (element 24) |
| 12 | Selection counter | Text | "Đã chọn N / Q đơn vị yêu cầu", N = selected, Q = `request.quantity` | Yes | read-only |
| 13 | ETA | Date and time input with label and helper | label "Dự kiến đến (ETA) *"; `shipment.eta`; empty when the screen opens (the user enters it, FR-01-03); helper "Định dạng dd/MM/yyyy HH:mm, giờ Việt Nam; phải sau thời điểm hiện tại."; placeholder "dd/MM/yyyy HH:mm" when empty | Yes | valid date and time; after the current time; on error see element 22; disabled while loading and whenever no dispatch is possible (no eligible unit, insufficient stock, units not read, request no longer Pending), the reason being element 14 |
| 14 | Disabled reason | Helper text | under the buttons while "Phê duyệt và điều phối" is disabled (not loading), one text per cause (conventions §3: a disabled action says why); not shown while the request opens: fewer units selected "Cần chọn đủ Q đơn vị (hiện N) để phê duyệt và điều phối."; invalid or empty ETA "Nhập ETA hợp lệ để phê duyệt và điều phối."; no eligible unit "Không có đơn vị máu hợp lệ để điều phối."; insufficient stock "Kho NBC chỉ có N / Q đơn vị [nhóm máu] hợp lệ. Có thể chọn “Không phê duyệt yêu cầu” và ghi lý do, hoặc mở lại yêu cầu sau để đọc lại tồn kho từ Blood Management Software." (the units are read when the request opens, FR-01-03, not from the periodic sync); units not read "Chưa đọc được đơn vị máu nên chưa thể điều phối."; result of the last action unknown "Chưa xác định được kết quả thao tác trước. Chọn “Làm mới dữ liệu” để tải lại trạng thái yêu cầu rồi mới thử lại."; request no longer Pending "Yêu cầu không còn ở trạng thái Đang chờ xử lý nên không thể điều phối hoặc không phê duyệt." | No | shown only while the approve button is disabled |
| 15 | Approve and dispatch | Primary button | label "Phê duyệt và điều phối"; while the dispatch is sent a spinner and "Đang điều phối…" | Yes | enabled only when N = Q and ETA is valid and the request is Pending; disabled while the request opens, while anything is sent and after a lost connection |
| 16 | Not approve | Secondary (destructive) button | label "Không phê duyệt yêu cầu"; while the non-approval is sent a spinner and "Đang ghi nhận…" | Yes | disabled while the request opens, while anything is sent, after a lost connection and when the request is no longer Pending |
| 17 | Back to queue | Secondary button | label "Quay lại hàng đợi" | Yes | disabled only while a dispatch or a non-approval is sent; enabled while the request opens (nothing is sent) |

### 3.3 State- and modal-specific elements

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 18 | Confirm modal | Modal (`role="dialog"`) | title "Xác nhận phê duyệt và điều phối"; request ID, number and blood type of units, ETA; list "Mã đơn vị sẽ điều phối" of the selected units (unit ID, bag volume, expiry date); helper "Hệ thống sẽ kiểm tra lại Blood Management Software và chuyển đơn sang Đã xuất kho. Sau khi xác nhận, hãy xuất kho đúng các đơn vị này trong Blood Management Software."; buttons "Hủy" and "Phê duyệt và điều phối" | No | opened by element 15; closes with Escape without changing anything |
| 19 | Not-approve modal | Modal (`role="dialog"`) | title "Nhập lý do không phê duyệt"; text "Yêu cầu [Mã yêu cầu] sẽ chuyển sang trạng thái Không được phê duyệt và bệnh viện sẽ thấy lý do."; single choice of reasons. **When stock is short** (FR-01-08: insufficient stock, or the empty state with N = 0): four reasons, "Không còn đủ tồn kho hợp lệ" preselected, and the text adds "Hiện còn N đơn vị hợp lệ; bệnh viện sẽ thấy số này để gửi lại yêu cầu.". **Otherwise** (stock enough, or the units could not be read so N is unknown): only the three reasons of FR-01-09, none selected at first: "Dữ liệu yêu cầu không chính xác", "Bệnh viện đã hủy yêu cầu", "Khác" (BR-02: No eligible stock is set only through FR-01-08, with the number of eligible units; screen-list.md, modal "Not approve request"); note field (label "Ghi chú (bắt buộc nếu chọn Khác)", helper "Tối đa 500 ký tự."); helper "Chọn một lý do để tiếp tục." (or "Nhập ghi chú khi chọn Khác."); buttons "Hủy" and "Xác nhận không phê duyệt" | No | opened by element 16; the confirm button stays disabled until one reason is chosen (and a note when "Khác" is chosen); note at most 500 characters; closes with Escape |
| 20 | Empty message | Message block | static: "Không có đơn vị máu hợp lệ" + "Kho NBC hiện không có đơn vị [nhóm máu] nào hợp lệ để điều phối. Có thể chọn “Không phê duyệt yêu cầu” và ghi lý do." | No | shown only in the empty state, in place of the unit table |
| 21 | Shipment summary | Card of rows and a table | rows `request.id`, `request.blood_type`, `request.quantity`, `shipment.eta`, `request.status` (chip "Đã xuất kho / đang vận chuyển"); table "Mã đơn vị đã điều phối": one row per unit of the shipment, `unit.id`, `unit.blood_type`, `unit.bag_volume`, `unit.expiry_date`; note "Hãy xuất kho đúng các đơn vị này trong Blood Management Software." (W0 Table 3, FR-01-03: the Dept issues the units in the BMS with the unit IDs shown); primary button "Quay lại hàng đợi" and secondary button "Sao chép mã đơn vị" (IDs copyable, ui-conventions §2.2) | No | read-only; shown only in the dispatched success state |
| 22 | ETA error message | Inline text with error icon, red border on element 13 | "Nhập ETA theo dd/MM/yyyy HH:mm, sau thời điểm hiện tại." (replaces the helper; linked to the field with `aria-describedby`) | No | shown only when the ETA is invalid or in the past; the value is kept |
| 23 | Decision result | Card of rows | title "Kết quả xử lý"; `request.id`, "Quyết định" chip "Không được phê duyệt", "Lý do không phê duyệt" `request.not_approved_reason`, "Ghi chú" `request.not_approved_note` ("—" when empty); for No eligible stock also "Số đơn vị hợp lệ còn lại" `request.available_count`; helper "Bệnh viện xem trạng thái và lý do tại Chi tiết lô hàng. Với yêu cầu Cấp cứu hoặc Khẩn, hãy gọi điện báo bệnh viện." (W0 Table 3); primary button "Quay lại hàng đợi" | No | read-only; shown only in the not-approved success state |
| 24 | Units error block | Message block | static: "Danh sách đơn vị chưa được hiển thị" + "Do lỗi đọc dữ liệu, chưa thể kết luận là không có đơn vị hợp lệ. Chọn “Làm mới dữ liệu” để thử lại." (ui-conventions §4.1: an unknown result is not shown as empty) | No | shown only when the Blood Management Software did not answer when the request opened, in place of the unit table; never shows the empty message (20) |
| 25 | Reload units | Secondary button | label "Làm mới dữ liệu" (ui-conventions §1.3), inside element 24 | No | shown with element 24; disabled while loading |
| 26 | Opening status and skeleton | Text (`role="status"`) and skeleton rows in both cards | "Đang tải yêu cầu và đơn vị máu từ Blood Management Software…"; skeleton values in the request info (9, except the ID) and skeleton rows in the unit table; no counter (12) and no sync note (11) yet | No | shown only while the request and the units are loaded when the screen opens |
| 27 | Reload status | Secondary button | label "Làm mới dữ liệu" (ui-conventions §1.3), at the right end of the error banner (8) | No | shown only after a lost connection (uncertain result) |

## 4. States

| State | What the user sees | Trigger |
|---|---|---|
| Default (with data) | Request info (9), eligible units (10) with the earliest-expiry units pre-selected up to the requested quantity, sync note (11), counter "Đã chọn Q / Q", ETA entered by the user, "Phê duyệt và điều phối" enabled. On opening, the ETA is empty and the button is disabled with "Nhập ETA hợp lệ để phê duyệt và điều phối." | Request is Pending and the eligible units cover the requested quantity |
| Empty (no data) | Request info (9), the empty message (20) instead of the unit table, counter "Đã chọn 0 / Q", empty ETA (disabled), "Phê duyệt và điều phối" disabled with its reason (14); "Không phê duyệt yêu cầu" stays enabled and its modal (19) preselects "Không còn đủ tồn kho hợp lệ" with "Hiện còn 0 đơn vị hợp lệ" | Request is Pending and the Blood Management Software, read when the request opens, returns no eligible unit for the requested blood type, product and bag volume (BR-04, FR-01-03; FR-01-08 with zero units) |
| Loading | **Opening the request (drawn):** status text and skeletons (26) in both cards, no banner, no counter and no sync note, ETA, approve and not-approve disabled without a reason text (14); "Quay lại hàng đợi" and the menu stay usable. **Dispatch in progress (drawn):** loading banner (8) "Đang gửi yêu cầu điều phối…", unit checkboxes and ETA locked, "Phê duyệt và điều phối" shows a spinner and "Đang điều phối…", the other buttons disabled so the order cannot be sent twice. **Non-approval being recorded (drawn):** loading banner (8) "Đang ghi nhận quyết định không phê duyệt…", units and ETA locked, "Không phê duyệt yêu cầu" shows a spinner and "Đang ghi nhận…", the other buttons disabled | The screen opens and the server has not returned the request and the units (SD-UC-08 messages 3 to 7); or the user confirmed a modal and the server has not answered |
| Error | No change to the request or to the stock in any case below. **Invalid ETA (drawn):** no banner; red border and message (22) under the ETA, value kept, approve disabled with its reason (14). **Insufficient stock (drawn, FR-01-08):** banner "Không đủ đơn vị máu hợp lệ để điều phối. Đơn chưa được chuyển sang Đã xuất kho." (ui-conventions §4.2), counter "Đã chọn N / Q", the N units shown with their boxes locked and the ETA disabled (no dispatch is possible), approve disabled with the insufficient-stock reason (14); "Không phê duyệt yêu cầu" stays enabled and its modal (19) preselects "Không còn đủ tồn kho hợp lệ" with N. **Blood Management Software not answering when the request opens (drawn, FR-01-03 first read):** banner "Chưa đọc được đơn vị máu từ Blood Management Software. Đơn vẫn ở trạng thái Đang chờ xử lý. Vui lòng thử lại; với yêu cầu Cấp cứu, xử lý theo quy trình sự cố của NBC." (link to the NBC outage procedure, ADR-009); the units error block (24) with "Làm mới dữ liệu" (25) instead of the table, no sync note, counter "Đã chọn 0 / Q", ETA disabled, approve disabled with "Chưa đọc được đơn vị máu nên chưa thể điều phối."; "Không phê duyệt yêu cầu" stays enabled with the three reasons of FR-01-09 only (the number of eligible units is unknown). **Unit taken by another request (drawn, FR-01-03):** "Không thể điều phối: một đơn vị đã chọn vừa được điều phối cho yêu cầu khác. Đơn vẫn ở trạng thái Đang chờ xử lý. Vui lòng chọn lại đơn vị."; the list and the sync note (11) show the read made at submit, the unit is struck through and the Dept reselects. The same text covers a unit that the Blood Management Software no longer lists as available at the check before saving. **Request no longer Pending (drawn, FR-01-03, SR-001):** "Không thể điều phối: yêu cầu này không còn ở trạng thái Đang chờ xử lý. Quay lại hàng đợi để xem danh sách mới."; units, ETA, approve and not-approve locked; only "Quay lại hàng đợi" and the menu stay usable. **Blood Management Software not answering at submit (drawn, FR-01-03):** "Chưa thể điều phối vì Blood Management Software không phản hồi. Đơn vẫn ở trạng thái Đang chờ xử lý. Vui lòng thử lại sau; với yêu cầu Cấp cứu, xử lý theo quy trình sự cố của NBC." (link to the NBC outage procedure, ADR-009); selection and ETA kept, approve enabled for a retry. A BMS answer later than the timeout (10 s, ADR-003) counts here: it is a known result from the server. **Shipment not saved (drawn, FR-01-03):** "Chưa lưu được lô hàng. Đơn vẫn ở trạng thái Đang chờ xử lý. Vui lòng thử lại."; selection and ETA kept, approve enabled. **Uncertain result (drawn):** "Chưa xác định được kết quả thao tác. Hãy tải lại trạng thái hiện tại trước khi thử lại." (ui-conventions §4.2, §4.1: neither success nor failure is claimed); status in the request info "Chưa xác định"; selection and ETA kept but locked; approve and not-approve disabled with their reason (14), so the order cannot be sent twice before the real status is known; "Làm mới dữ liệu" (27) reloads the request. Only when the connection between the browser and NBSP is lost before the server answers a dispatch or a non-approval | ETA invalid or in the past; available units fewer than requested when opening or at the check before saving; a unit or the request changed meanwhile; the Blood Management Software refuses, errors or does not answer in time when the request opens or at submit; NBSP cannot save the shipment; the connection is lost |
| Success / confirmation | **Dispatched (drawn):** success banner (8), request info with status chip "Đã xuất kho / đang vận chuyển", shipment summary (21) with the table of the dispatched unit IDs to issue in the BMS, buttons "Quay lại hàng đợi" and "Sao chép mã đơn vị". **Not approved (drawn, sample: No eligible stock after the insufficient-stock state):** banner "Đã ghi nhận quyết định không phê duyệt cùng lý do.", request info with status chip "Không được phê duyệt", decision result (23) with the chosen reason, the number of eligible units (No eligible stock only) and the note, button "Quay lại hàng đợi" | The server confirmed the dispatch (Blood Management Software read again, shipment created with the unit IDs, request Dispatched, FR-01-03), or confirmed the non-approval (FR-01-09) |

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Unit checkbox (10) | click | Selects or clears that unit; updates the counter, the approve button and its reason | stays |
| 2 | ETA (13) | enter | Stores the value and checks it (format, after the current time); if invalid, shows element 22 and the ETA reason (14); if valid, clears them | stays |
| 3 | Approve and dispatch (15) | click | Opens the confirm modal (18) | stays |
| 4 | Confirm modal, "Phê duyệt và điều phối" | click | Shows the loading state "dispatch in progress"; re-checks that the request is still Pending and reads the Blood Management Software again to check that the units are still available; creates the shipment with the unit IDs and sets Dispatched (FR-01-03); NBSP writes nothing to the Blood Management Software; else shows the matching error state (section 4) | stays (success or error state) |
| 5 | Confirm modal, "Hủy" or Escape | click, key | Closes the modal, nothing changes | stays |
| 6 | Not approve (16) | click | Opens the not-approve modal (19) | stays |
| 7 | Not-approve modal, reason and note | choose, enter | Enables "Xác nhận không phê duyệt" once a reason is chosen (and a note for "Khác") | stays |
| 8 | Not-approve modal, "Xác nhận không phê duyệt" | click | Shows the loading state "non-approval being recorded"; records Not approved with the reason and note and blocks dispatch (FR-01-09); shows the not-approved success state. If the request is no longer Pending, shows that error | stays |
| 9 | Not-approve modal, "Hủy" or Escape | click, key | Closes the modal, nothing changes | stays |
| 9a | Reload units (25) | click | Shows the loading state and reads the Blood Management Software again (FR-01-03); shows the default, empty, insufficient-stock or "not answering when the request opens" state | stays |
| 9c | Reload status (27) | click | Shows the loading state "opening the request" and reads the request and the units again; then shows the dispatched or not-approved success state if the lost action was recorded, the default state if the request is still Pending, or the matching error state | stays |
| 9b | Copy unit IDs (21) | click | Copies the dispatched unit IDs, one per line, for the issue in the Blood Management Software; nothing changes in NBSP | stays |
| 10 | Back to queue (17, 21, 23) | click | Returns to the queue; after a confirmed dispatch or non-approval the queue shows the matching success banner | S-F01-03 |
| 11 | Breadcrumb "Hàng đợi yêu cầu" (5) | click | Opens the queue | S-F01-03 |
| 12 | Menu item "Hàng đợi yêu cầu" | click | Opens the queue | S-F01-03 |
| 13 | Menu item "Tổng quan tồn kho" | click | Opens the inventory dashboard | S-F02-02 |
| 14 | Menu item "Đơn vị máu gần hết hạn" | click | Opens the near-expiry units | S-F02-03 |
| 15 | Sign out (4) | click | Ends the session | S-F04-01 |

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-001 | Only a Pending request can be approved and dispatched or not approved. A request that is no longer Pending is rejected on submit with the reason, and its actions are locked. | BR-02, FR-01-03 |
| SR-002 | Only eligible units (not expired, available) are listed and selectable. | BR-04 |
| SR-003 | The selected units must cover exactly the requested quantity: there is no partial dispatch. | BR-04, AD-UC-08 |
| SR-004 | The units with the earliest expiry date are pre-selected; the Dept can change the selection. | BR-09 |
| SR-005 | If eligible stock is insufficient, dispatch is blocked and the request and the inventory stay unchanged. | BR-04, FR-01-08 |
| SR-006 | Approve, unit selection, ETA and dispatch are one action: there is no separate "Approved" state. | AD-UC-08, W1 FR-01-03 |
| SR-007 | A non-approval needs one reason (a note when "Khác", at most 500 characters); "Not approved" is a final state. | BR-02, FR-01-09 |
| SR-008 | The screen shows "success" only after the server confirmed; while it waits, the fields and buttons are disabled so the order cannot be sent twice. | ui-conventions §3, W1 FR-01-03 |
| SR-009 | State is never shown by colour alone: chips have marker and text, an error has an icon and text, a selected unit has a tick. | ui-conventions §5 |
| SR-010 | The Dept sees only requests and data allowed for its role. | BR-06, FR-04-03 |
| SR-011 | The unit list is read from the Blood Management Software when the screen opens and is shown with the read time; the system reads it again when the order is submitted. | FR-01-03, ui-conventions §3, SD-UC-08 |
| SR-012 | NBSP never writes to the Blood Management Software: after a confirmed dispatch the Dept issues the shown units there (W0 Table 3). If NBSP cannot save the shipment, nothing changes and the request stays Pending. A Blood Management Software error or timeout blocks dispatch and keeps the request Pending; an Emergency request then follows the NBC outage procedure. | FR-01-03, SD-UC-08, ADR-003, ADR-009 |
| SR-013 | If the Blood Management Software does not answer when the request opens, no unit list and no "empty" result is shown; dispatch is blocked; Not approved stays possible with the FR-01-09 reasons. | FR-01-03, FR-01-09, ui-conventions §4.1 |
| SR-014 | The reason "Không còn đủ tồn kho hợp lệ" (No eligible stock) is offered only when the eligible units are fewer than requested (including zero), preselected and stored with that number; otherwise only Request data incorrect, Cancelled by hospital and Other are offered. | BR-02, FR-01-08, FR-01-09, screen-list.md |
| SR-015 | After a confirmed dispatch the unit IDs of the shipment stay visible on the success state, with the reminder to issue them in the Blood Management Software. | W0 Table 3, FR-01-03, SR-012 |

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| FR-01-03 | Provides unit selection, ETA and the approve-and-dispatch action; shows the shipment and the Dispatched status; shows the "no longer valid", BMS and save errors |
| FR-01-08 | Blocks dispatch and shows the shortage reason when eligible units are insufficient |
| FR-01-09 | Provides the "Không phê duyệt yêu cầu" action with the reason list and shows the confirmation |
| FR-04-03 | Shows only the menu items and the data allowed for the signed-in Dept user |

## 8. Responsive and accessibility notes

- Smallest supported width: 1440 px (desktop only). The mockups are drawn at 1440 px wide, as UI conventions v2.0 §2.1 require; a narrower window and mobile are out of scope for this release (same wording as S-F01-01). The unit table scrolls inside its card if it becomes wider than the card.
- Information never carried by colour alone: urgency and status chips have marker and text; a selected unit has a tick (and "Đã chọn" for assistive technology); an error has an icon and text; the disabled approve button is explained by element 14.
- Every field has a visible label; required fields are marked with *. The ETA error sits under the field and is linked to it (`aria-invalid`, `aria-describedby`). Modals have a title, move the focus into the modal, close with Escape without losing the screen state, and name the object and the effect (ui-conventions §3).
- Body text contrast at least 4.5:1: secondary text uses `color/text-secondary` #566A60 (5.8:1 on white, 5.1:1 on the page background). Borders of inputs, unchecked checkboxes, radio options, chips and secondary buttons use `color/border-strong` #7A8C82 (3.6:1 on white, above 3:1); disabled buttons and locked checkboxes use `color/disabled-bg` #DCE5DE; error banners use `color/error` on `color/error-bg` (8.2:1); the loading banner and the note of element 21 use `color/background` with a `color/border-strong` border (ui-conventions §6 token rules). Buttons 44 px high.
- The error banner uses `role="alert"`; the loading and success banners use `role="status"`. Menu items and the breadcrumb link are reachable with Tab.

## 9. Open questions

| # | Question | Blocking? | Status |
|---|---|---|---|
| 1 | RESOLVED (ADR-003 r3, 04/12/2026): NBSP only reads the Blood Management Software; one read attempt at submit, timeout 10 s (configurable); nothing to reserve or release. | No | Closed |
| 2 | [NEEDS CLARIFICATION: ETA rules: not in the past is the default (AD-UC-08 question 4). May it be after "Cần trước ngày"?] | No | Open. Default: after the current time; no check against "Cần trước ngày". |
| 3 | [NEEDS CLARIFICATION: Vietnamese labels for the urgency values (Emergency, Urgent, Periodic, W0 BR-01): proposed "Cấp cứu", "Khẩn", "Định kỳ" as on S-F01-03 and in ui-conventions §1.2.] The status label of `Not approved` is settled: "Không được phê duyệt" (ui-conventions §1.2, S-F01-02), used by the chips of elements 9 and 23 and the text of the modal 19 since v2.4; the button "Không phê duyệt yêu cầu" (§1.3) and the banner "Đã ghi nhận quyết định không phê duyệt cùng lý do." (§4.2) keep their wording. | No | Open (urgency labels only) |
| 4 | [NEEDS CLARIFICATION: the Vietnamese text of the four non-approval reasons is a translation made for this mockup. Confirm.] | No | Open |
| 5 | [NEEDS CLARIFICATION: the copy of the errors "request no longer Pending", "Blood Management Software not answering" (when the request opens and at submit), "shipment not saved", the units error block (24), the disabled reasons "Chưa đọc được đơn vị máu nên chưa thể điều phối." and "Chưa xác định được kết quả thao tác trước…", the opening status (26) and the loading banner of the non-approval is proposed; the project UI conventions define the insufficient-stock, unit-taken and uncertain-result messages only.] | No | Open |
| 6 | RESOLVED 06/12/2026: `screen-transition.md` now returns to the queue "[dispatched, not approved, or left Pending with the reason]" and `usage-flow.md` Dept Flow 1 has the Not approved outcome (FR-01-08, FR-01-09). | No | Closed |
| 7 | RESOLVED: "Cần trước ngày", "Chế phẩm", "Người liên hệ" are in W1 FR-01-01 and BR-10; "Lý do" is optional (BR-10, at most 500 characters) and not yet in the FR-01-01 text. | No | Closed |
| 8 | RESOLVED (ADR-006, AD-UC-08 question 3): no message is sent to the hospital on dispatch or non-approval; the hospital sees the status, and the reason of a non-approval, on S-F01-02. W1 FR-01-04 now lists every request with its status and the Not approved reason (04/12/2026). | No | Closed |
| 9 | RESOLVED 04/12/2026: W1 FR-01-08 sets Not approved "No eligible stock" with the number of eligible units; FR-01-09 covers the other reasons from the BR-02 list; both show the reason to the hospital, and BR-02 makes Not approved final. | No | Closed |
| 10 | [NEEDS CLARIFICATION: the sync note (11) is a design choice (ui-conventions §3 allows it); FR-01-03 does not ask for it. Keep?] | No | Open. Default: keep. |
| 11 | RESOLVED 21/11/2026: AD-UC-08 v0.6 section 5 now says that the user stays on S-F01-04 (success state) and leaves with "Quay lại hàng đợi", and has a row for the non-approval. | No | Closed |
| 12 | [NEEDS CLARIFICATION: maximum length of the non-approval note. The mockup uses 500 characters, as the request reason in BR-10.] | No | Open. Default: 500. |
| 13 | RESOLVED 21/11/2026: the row "Confirm approve & dispatch" is added to the table "Modals and overlays" of `screen-list.md` (to push to GitHub). | No | Closed |
| 14 | [NEEDS CLARIFICATION: the modal backdrop is text-primary at 50 % opacity, but ui-conventions §6 says "a token with changed opacity is not a token". Add a token (for example `color/overlay`) to §6, or say which existing token the backdrop uses.] | No | Open. Default: text-primary at 50 %, as drawn. |
| 15 | [NEEDS CLARIFICATION: after a non-approval recorded for an outage (ADR-009: reason Other, note "delivered outside NBSP during an outage"), the hospital sees "Không được phê duyệt" and the S-F01-02 message "Nếu vẫn cần máu, vui lòng gửi yêu cầu mới" although it received the blood. Is that wording acceptable for this case?] | No | Open. Not changed on this screen. |

---

## Completion checklist

- [x] The mockup images are separate files, named with the Screen ID, at the frame width. *(exported from `nbsp-ui-mockups.html` v4 on 06/12/2026, 18 images; names follow `S-F01-04-[state]-[detail]`)*
- [x] The numbered images exist, and their numbers match the # column of the element inventory. *(exported from v4 on 06/12/2026)*
- [x] Every visible element in the mockup appears in the element inventory.
- [ ] Every colour in the mockup is a design token from ui-conventions.md §6. *(all approved tokens, except the backdrop at 50 %: open question 14)*
- [x] Every input element has a validation rule or an explicit "none".
- [x] All five states are filled in.
- [x] Every navigation target is a Screen ID that exists in the Screen List.
- [x] Every element that displays data names the field it displays.
- [x] Every linked FR exists in the Function List, and every action of this screen in AD-UC-08 v0.6 is covered by an interaction row.

## Changes in v2.4 (06/12/2026)

- Mockup `nbsp-ui-mockups.html` v4 now carries every text of v2.3 (no "giữ chỗ" left: confirm modal with the unit list, BMS and save errors, decision result) and the bag volume in the request info and the unit table.
- Status label of `Not approved` is "Không được phê duyệt" (ui-conventions §1.2, S-F01-02) in elements 9, 19 and 23; question 3 reworded.
- Not-approve modal (19): "Không còn đủ tồn kho hợp lệ" is offered only when stock is short (insufficient stock, or empty with 0), preselected with N; otherwise only the three FR-01-09 reasons (BR-02, screen-list.md). New SR-014.
- Shipment summary (21) lists the dispatched unit IDs with bag volume and expiry date, the reminder to issue them in the BMS and "Sao chép mã đơn vị" (W0 Table 3, FR-01-03). New SR-015, interaction 9b.
- New error state "Blood Management Software not answering when the request opens" (FR-01-03 first read), elements 24 and 25, interaction 9a, SR-013; the former BMS state is named "at submit".
- Element 10 adds the BR-04 condition "not already in another NBSP shipment" and the column list; element 11 shows the read made at submit after a refused submit; element 13 is disabled when no dispatch is possible; the insufficient-stock reason (14) no longer refers to the periodic sync; the empty state is triggered by the BMS read, not the snapshot.
- Insufficient stock: unit boxes locked and ETA disabled; the modal preselects the reason.
- Folder, spec and image names in upper case with the Screen ID, as S-F01-01 and S-F04-01: `S-F01-04/screen-spec-S-F01-04.md`, images `S-F01-04-[state]-[detail]` with `-numbered` for the numbered copy (for example `S-F01-04-error-bms-open-numbered.png`); all 18 images and their numbered copies exported from HTML v4, plus the new modal image for the stock-short case.
- Three states that were only described are now drawn: Loading "opening the request" (element 26, skeletons), Loading "non-approval being recorded" (spinner on element 16, second loading text of element 8) and Error "uncertain result" (status "Chưa xác định", element 27 "Làm mới dữ liệu", interaction 9c). Images `loading-opening`, `loading-dispatch` (was `loading`), `loading-not-approve`, `error-uncertain-result`. "Quay lại hàng đợi" stays enabled while the request opens.
- Colours follow the tokens approved on 05/12/2026; section 8 rewritten. Question 6 closed; new questions 14 (backdrop token) and 15 (outage wording seen by the hospital).

## Changes in v2.3 (04/12/2026)

- NBSP only reads the Blood Management Software (ADR-003 r3): the confirm modal lists the unit IDs and tells the Dept to issue them in the BMS; no text about holding or releasing units; state "Error: shipment not saved" renamed; SR-011, SR-012 and question 1 rewritten.
- Units are read from the BMS when the screen opens (element 10, sync note 11 reworded); bag volume added to the request info (9) and the unit table (10), BR-01, BR-04.
- Not-approve modal: "Không còn đủ tồn kho hợp lệ" preselected with the number of eligible units when stock is short (FR-01-08); decision result shows that number and reminds the Dept to phone for Emergency and Urgent requests (W0 Table 3). Questions 8 and 9 closed.
- BMS not answering: link to the NBC outage procedure for Emergency requests (ADR-009 r2).
- **To do:** redraw the PNG mockups with the new texts. *(Done in v2.4: exported from HTML v4.)*

## Changes in v2.2 (21/11/2026)

- Header: activity diagrams AD-UC-08 v0.6 and SD-UC-08 v3. The new AD branch "shipment not saved, reservation cancelled" and the separate SD branch "Blood Management Software not answering" match the error states already drawn here ("Error: BMS không phản hồi", "Error: lỗi lưu lô hàng", SR-012); no change to the screen itself.
- Questions 11 and 13 closed (AD-UC-08 section 5 reworded; modal row added to `screen-list.md`).
- Checklist: the AD coverage item no longer refers to a wording difference.

## Changes in v2.1 (21/11/2026)

- New error branches from FR-01-03 and SD-UC-08, drawn in the mockup: request no longer Pending (own text, actions locked), Blood Management Software not answering, shipment not saved with reservation released (new SR-012); the uncertain result is limited to a lost connection.
- ETA: empty on opening; new element 22 (inline error) and an ETA variant of the disabled reason; new state "Error: invalid ETA".
- Insufficient stock: the disabled reason now says what to do next (conventions §4.1) instead of asking to select more units.
- Not approved outcome drawn ("Success: không phê duyệt", element 23); the modal button leads to it; note limited to 500 characters (question 12).
- Labels: "Không phê duyệt yêu cầu" (verb + object, conventions §1.1); "Lý do yêu cầu" in the request card; urgency chip with the Vietnamese label.
- Breadcrumb "Hàng đợi yêu cầu" is a link (conventions §3, interaction 11); menu items reachable with Tab.
- Unchecked checkboxes use the #62756B border (3:1); the grey style is kept for locked boxes only.
- Numbered-image table corrected (default without 14; empty and loading with 11 and 12); question 13 for the screen list.

## Changes in v2.0 (21/11/2026)

- Image names made consistent with S-F01-01; the state "Empty" and the second error (unit taken) now exist in the mockup file; frame height recorded.
- Element inventory rebuilt in the S-F01-01 style: page frame (1 to 8), request and units (9 to 17), state and modal elements (18 to 21). New elements: sync note (11) and disabled reason (14).
- Modal "Không phê duyệt": no reason is preselected, and the confirm button waits for a reason (a note for "Khác"); text says "trạng thái Không phê duyệt" instead of the English code.
- Questions 1, 7 and 8 closed (AD-UC-08 v0.5, W1 FR-01-01, ADR-006); new questions 9 to 11 for the files that still differ from the change-log.
- Colours: only §6 tokens (old question 10 closed). Text sizes raised to conventions §5. Section 8: desktop-only wording of S-F01-01.

