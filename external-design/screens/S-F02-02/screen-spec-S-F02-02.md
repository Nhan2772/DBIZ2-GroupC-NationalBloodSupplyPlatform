# Screen Spec: S-F02-02 Inventory dashboard

> DBIZ2 Group C, NBSP. Documentation in English; every user-facing text quoted in this spec is the Vietnamese UI copy.

| Field | Value |
|---|---|
| Screen ID | S-F02-02 |
| Screen name | Inventory dashboard (UI title "Tổng quan tồn kho") |
| Actor | Hospital Staff; NBC Blood Storage and Distribution Department ("the Dept"); NBC Operations (read-only, same data scope as the Dept) |
| Priority | Should (W4 effective priority of FR-02-02; Screen List) |
| Feature | F-02 Inventory Monitoring & Usage |
| Use cases / FRs | UC-09 · FR-02-02 (displays FR-02-04, Could, only when it is delivered; reads FR-02-05) |
| Activity diagrams | None for UC-09: "not needed" in `activity/activity-index.md` (single display step). Related: AD-UC-17 (snapshot, source timestamp, stale label), AD-UC-11 (alert shown here) |
| Mockup images | 9 frames, each with a numbered version (section 2): 5 states for the Dept, permission denied (Hospital Staff), Hospital Staff and NBC Operations variants, and the stale-inventory variant |
| Frame width | 1440 px (desktop, exported at 1x). Height grows with content, minimum 1024 px (UI Conventions §2.1); Default is 1440 × 1214 |
| Figma file | [NBSP – S-F02-02 Tổng quan tồn kho](https://www.figma.com/design/N6HhnBVAxExLAYNgn8tQML), page "S-F02-02 wireframe v1.5": 9 frames and their numbered versions, frame name = PNG file name. The v1.3 frames are kept on the page "Archive – wireframe v1.3 (replaced 06/12/2026)" |
| Status | Reviewed draft (v1.5, 06/12/2026): aligned with W0, W1, W4, UI Conventions and the documents of 04–05/12/2026; wireframes redrawn in Figma and PNGs re-exported. Open questions in section 9 |

## 1. Purpose

**Shown when:** a signed-in user checks the blood stock position (UC-09). The content depends on the role:

- **NBC Blood Storage and Distribution Department:** Dept Flow 1, optional step between the request queue (S-F01-03) and approve and dispatch (S-F01-04); Dept Flow 2, at the start of a shift or after a below-threshold alert email (usage-flow v2.4).
- **NBC Operations:** Ops Flow 2, from its menu or after a below-threshold alert email. Read-only, same data scope as the Dept.
- **Hospital Staff:** from its menu or from the button "Xem tổng quan tồn kho" in the success state of S-F02-01; sees only its own hospital inventory and the NBC available stock.

The screen shows two kinds of inventory that come from different sources:

- **NBC stock (scope "Kho NBC"):** the unit-level snapshot that UC-17 reads from the Blood Management Software (FR-02-05), with its source timestamp and the stale label. Below-threshold alerts exist only for this stock (W0 Table 3).
- **Hospital stock (a hospital scope):** lots that NBSP records itself from receipts, usage and discard records, the opening balance and stock counts (W0 Table 4). It is not synchronised from the BMS, so it has no BMS timestamp, no stale label and no alert.

The dashboard only reads stored data. It never starts a synchronisation.

**The user leaves this screen when:** the Dept opens the near-expiry list (S-F02-03) or goes back to the request queue (S-F01-03); NBC Operations opens the published forecast (S-F03-05) from its menu; Hospital Staff opens another screen of its menu or records an expired lot as discarded (S-F02-01); or any user signs out (S-F04-01).

## 2. Mockup

<a href="img/S-F02-02-default.png"><img src="img/S-F02-02-default.png" width="900" alt="S-F02-02 default"></a>

The five state frames show the **Dept variant**. The permission-denied error is drawn for **Hospital Staff**, the role that can ask for a forbidden scope by URL. Hospital Staff, NBC Operations and the stale inventory each have their own frame (section 4, variants). All values are synthetic.

**Numbered:** each number is the # of the element inventory in section 3. The badge sits to the left of the element it marks (inside the top-right corner for the sidebar and the two cards), so it never covers text. The blue badge colour is an annotation, not a design token. Click an image to open it at full size; the **Figma** link opens the editable frame.

| State | Original image | Numbered image | Element numbers shown |
|---|---|---|---|
| **Default**<br><sub>Dept</sub><br><sub>[Figma](https://www.figma.com/design/N6HhnBVAxExLAYNgn8tQML?node-id=23-3)</sub> | <a href="img/S-F02-02-default.png"><img src="img/S-F02-02-default.png" width="430" alt="S-F02-02 default"></a> | <a href="img/S-F02-02-default-numbered.png"><img src="img/S-F02-02-default-numbered.png" width="430" alt="S-F02-02 default numbered"></a> | <sub>1–21, 29, 30</sub> |
| **Empty**<br><sub>Dept</sub><br><sub>[Figma](https://www.figma.com/design/N6HhnBVAxExLAYNgn8tQML?node-id=23-377)</sub> | <a href="img/S-F02-02-empty.png"><img src="img/S-F02-02-empty.png" width="430" alt="S-F02-02 empty"></a> | <a href="img/S-F02-02-empty-numbered.png"><img src="img/S-F02-02-empty-numbered.png" width="430" alt="S-F02-02 empty numbered"></a> | <sub>1–13, 19–21, 25, 27, 31</sub> |
| **Loading**<br><sub>Dept</sub><br><sub>[Figma](https://www.figma.com/design/N6HhnBVAxExLAYNgn8tQML?node-id=23-529)</sub> | <a href="img/S-F02-02-loading.png"><img src="img/S-F02-02-loading.png" width="430" alt="S-F02-02 loading"></a> | <a href="img/S-F02-02-loading-numbered.png"><img src="img/S-F02-02-loading-numbered.png" width="430" alt="S-F02-02 loading numbered"></a> | <sub>1–13, 19–23, 31</sub> |
| **Error (read failed)**<br><sub>Dept</sub><br><sub>[Figma](https://www.figma.com/design/N6HhnBVAxExLAYNgn8tQML?node-id=23-779)</sub> | <a href="img/S-F02-02-error.png"><img src="img/S-F02-02-error.png" width="430" alt="S-F02-02 error"></a> | <a href="img/S-F02-02-error-numbered.png"><img src="img/S-F02-02-error-numbered.png" width="430" alt="S-F02-02 error numbered"></a> | <sub>1–13, 19–21, 24–26, 31</sub> |
| **Error (permission denied)**<br><sub>Hospital Staff</sub><br><sub>[Figma](https://www.figma.com/design/N6HhnBVAxExLAYNgn8tQML?node-id=23-941)</sub> | <a href="img/S-F02-02-error-denied.png"><img src="img/S-F02-02-error-denied.png" width="430" alt="S-F02-02 error-denied"></a> | <a href="img/S-F02-02-error-denied-numbered.png"><img src="img/S-F02-02-error-denied-numbered.png" width="430" alt="S-F02-02 error-denied numbered"></a> | <sub>1–13, 19, 24, 25, 31</sub> |
| **Success**<br><sub>Dept</sub><br><sub>[Figma](https://www.figma.com/design/N6HhnBVAxExLAYNgn8tQML?node-id=23-1089)</sub> | <a href="img/S-F02-02-success.png"><img src="img/S-F02-02-success.png" width="430" alt="S-F02-02 success"></a> | <a href="img/S-F02-02-success-numbered.png"><img src="img/S-F02-02-success-numbered.png" width="430" alt="S-F02-02 success numbered"></a> | <sub>1–21, 28–30</sub> |
| **Default**<br><sub>Hospital Staff</sub><br><sub>[Figma](https://www.figma.com/design/N6HhnBVAxExLAYNgn8tQML?node-id=23-1473)</sub> | <a href="img/S-F02-02-hospital-default.png"><img src="img/S-F02-02-hospital-default.png" width="430" alt="S-F02-02 hospital-default"></a> | <a href="img/S-F02-02-hospital-default-numbered.png"><img src="img/S-F02-02-hospital-default-numbered.png" width="430" alt="S-F02-02 hospital-default numbered"></a> | <sub>1–13, 15–17, 19, 29, 30, 33, 34</sub> |
| **Default**<br><sub>NBC Operations</sub><br><sub>[Figma](https://www.figma.com/design/N6HhnBVAxExLAYNgn8tQML?node-id=23-1767)</sub> | <a href="img/S-F02-02-ops-default.png"><img src="img/S-F02-02-ops-default.png" width="430" alt="S-F02-02 ops-default"></a> | <a href="img/S-F02-02-ops-default-numbered.png"><img src="img/S-F02-02-ops-default-numbered.png" width="430" alt="S-F02-02 ops-default numbered"></a> | <sub>1–19, 29, 30</sub> |
| **Default, inventory not up to date**<br><sub>Dept</sub><br><sub>[Figma](https://www.figma.com/design/N6HhnBVAxExLAYNgn8tQML?node-id=23-2131)</sub> | <a href="img/S-F02-02-default-stale.png"><img src="img/S-F02-02-default-stale.png" width="430" alt="S-F02-02 default-stale"></a> | <a href="img/S-F02-02-default-stale-numbered.png"><img src="img/S-F02-02-default-stale-numbered.png" width="430" alt="S-F02-02 default-stale numbered"></a> | <sub>1–21, 29, 30, 32</sub> |

All colours, fonts and corners come from the approved design tokens in
[ui-conventions.md §6](../../ui-conventions.md#6-design-tokens-and-visual-conventions) (OQ-08, decided 05/12/2026).

## 3. Element inventory

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | NBSP brand | Logo | static: "NBSP", "Chuỗi cung ứng máu" | Yes | none |
| 2 | Sidebar | Navigation | role group label and the menu items of `session.role` (FR-04-03): Dept "BỘ PHẬN PHÂN PHỐI NBC": "Hàng đợi yêu cầu", "Tổng quan tồn kho", "Đơn vị máu gần hết hạn"; NBC Operations "BỘ PHẬN VẬN HÀNH NBC": "Dự báo đã duyệt", "Tổng quan tồn kho"; Hospital Staff "NHÂN VIÊN BỆNH VIỆN": "Yêu cầu cấp máu", "Chi tiết lô hàng", "Sử dụng & nhu cầu máu", "Phản hồi xác minh" (only when FR-03-04 is delivered), "Tổng quan tồn kho"; footer "Nền tảng quản lý chuỗi cung ứng máu / Giao diện theo quyền truy cập" | Yes | only authorised items; current item = background + left bar + bold text; no badge on the menu (UI Conventions §3, OQ-03). Labels as in S-F01-01, S-F01-03 and S-F03-05 (element 2) |
| 3 | Account header | Text | `session.organisation` in brackets ("[Đơn vị NBC]" or "[Bệnh viện A]") + Vietnamese role label | Yes | never shows another hospital |
| 4 | Đăng xuất | Secondary button | static | Yes | none |
| 5 | Breadcrumb | Text | static: "Kho máu / Tổng quan tồn kho" | Yes | "Kho máu" is a group label, not a link; the current page is not a link |
| 6 | Title | Header | static: "Tổng quan tồn kho" | Yes | |
| 7 | Subtitle | Text | static: "Xem lượng máu theo phạm vi được phân quyền và thời điểm cập nhật gần nhất." | Yes | |
| 8 | Primary task card | Card | container for elements 10–16, 22–30, 32–34 | Yes | |
| 9 | Supporting card | Card | heading "Phạm vi dữ liệu" + "Nội dung được cấp theo vai trò đang đăng nhập." (+ chip "Chỉ đọc" for NBC Operations); container for elements 17–21, 31 | Yes | |
| 10 | Section heading | Text | "Tồn kho theo phạm vi quyền" + caveat by scope: NBC "Dữ liệu kho NBC được đồng bộ định kỳ từ phần mềm quản lý máu (BMS); không phải thông tin thời gian thực."; hospital "Tồn kho bệnh viện do NBSP ghi nhận (nhận máu, sử dụng máu, kiểm kê); không phải thông tin thời gian thực." | Yes | the caveat follows the selected scope; never "thời gian thực" as a claim (FR-02-05) |
| 11 | Phạm vi / Nhóm máu | Select (×2) | `scope` options by role: Dept and Ops "Kho NBC" and the permitted hospitals; Hospital Staff its own hospital and "Kho NBC (sẵn có)"; `blood_group`: "Tất cả" + the 8 ABO/Rh groups (BR-01) | Yes | options never wider than the role's scope (FR-04-03, BR-06); default scope: Dept and Ops "Kho NBC", Hospital Staff own hospital; disabled while loading |
| 12 | Áp dụng bộ lọc | Primary button | static | Yes | disabled while loading |
| 13 | Data-time bar | Text (bar) | left, NBC scope: "Đồng bộ gần nhất: [Ngày giờ]" = `inventory.last_sync_at` (time of the last valid synchronisation, FR-02-05); left, hospital scope: "Cập nhật lần cuối: [Ngày giờ]" = time of the last recorded change of that hospital's stock; when the NBC snapshot is stale, chip "Dữ liệu chưa cập nhật" after the timestamp; right: current scope ("Phạm vi: Kho NBC") or the state label ("Không có bản ghi phù hợp bộ lọc", "Phạm vi truy vấn: không xác định", "Phạm vi truy vấn: ngoài quyền truy cập") | Yes | format `dd/MM/yyyy HH:mm`; "—" when unknown; skeleton while loading; the stale chip only for the NBC scope (FR-02-02 IF clause) |
| 14 | Below-threshold banner | Banner (`role="status"`) | one per Open alert in NBC scope: "Tồn kho nhóm máu [Nhóm máu] đang thấp hơn ngưỡng quy định." + "Kiểm tra chi tiết các nhóm máu bên dưới." | No: Dept and Ops, NBC scope, an Open alert exists, and only when FR-02-04 (Could) is delivered; also in Success | threshold value never shown or hard-coded |
| 15 | Tồn kho theo nhóm máu | Text | heading + count "[n] nhóm máu" | Yes when data exists | |
| 16 | Blood-type tiles | List of tiles | one tile per blood group in the result (8 with "Tất cả"): `inventory.blood_group`, quantity + "đơn vị"; NBC scope for Dept and Ops, when FR-02-04 is delivered: chip "Dưới ngưỡng" (Open alert) or "Không có cảnh báo" | Yes when data exists | quantity = whole number ≥ 0; a real 0 is shown as "0 đơn vị"; hospital scope: expired lots left out (SR-009); no chip in a hospital scope and none for Hospital Staff; chip has text, colour only supports it; stale: SR-010 |
| 17 | Phạm vi dữ liệu | Text (key/value) | "Vai trò" = role label; "Phạm vi" = permitted scope; "Đồng bộ kho NBC" = `inventory.last_sync_at` | Yes (Default, Success, variants) | |
| 18 | Alert detail | Text | heading "Nhóm máu đang chú ý"; per Open alert: "[Nhóm máu] · Dưới ngưỡng" + "Cảnh báo đang mở từ lần đồng bộ [Ngày giờ]. Ngưỡng do cấu hình hệ thống quy định." | No: same condition as element 14 | no acknowledge action, no alert centre, no threshold value |
| 19 | Role-scope note | Text | heading "Nguyên tắc hiển thị" + static text per role (below) | Yes | |
| 20 | Xem đơn vị máu gần hết hạn | Secondary button | static | Dept only, all states | hidden for Hospital Staff and NBC Operations (UC-10 is Dept only) |
| 21 | Về hàng đợi yêu cầu | Tonal button | static | Dept only, all states | other roles use their menu |
| 22 | Skeleton | Placeholder | 8 grey tiles and table rows | No (Loading only) | no numbers or alert status while pending |
| 23 | Loading banner | Banner (`role="status"`) | "Đang tải dữ liệu tồn kho" + "Hệ thống đang đọc dữ liệu đã lưu và kiểm tra phạm vi truy cập." | No (Loading only) | |
| 24 | Error banner | Banner (`role="alert"`) | read failed: "Không tải được dữ liệu tồn kho" + "Không xác định được kết quả truy vấn. Không hiển thị 0 thay cho dữ liệu chưa tải."; permission denied: "Tài khoản không có quyền truy cập nội dung này." (UI Conventions §4.2) + "Phạm vi được yêu cầu nằm ngoài quyền của vai trò đang đăng nhập." | No (Error only) | never shown as 0 stock |
| 25 | Result panel | Icon + text | Empty: "Không có dữ liệu phù hợp với bộ lọc hiện tại." + "Phạm vi đã chọn chưa có bản ghi tồn kho (ví dụ: bệnh viện chưa nhập số dư đầu kỳ). Kết quả trống không có nghĩa là tồn kho bằng 0."; Error: "Chưa thể hiển thị tồn kho" + "Truy vấn dữ liệu đã lưu bị lỗi. Bản đồng bộ từ BMS không bị thay đổi; vui lòng thử tải lại."; permission denied: "Không hiển thị dữ liệu" + "Chọn một phạm vi trong quyền của tài khoản ở bộ lọc phía trên." | No (Empty, Error) | Empty and Error use different text |
| 26 | Thử tải lại | Primary button | static | No (Error, read failed only) | re-reads the stored data, not a BMS sync; not shown for permission denied |
| 27 | Xóa bộ lọc | Secondary button | static | No (Empty only) | resets to the role's default scope and "Tất cả" |
| 28 | Re-query success banner | Banner (`role="status"`) | "Đã tải lại dữ liệu hiển thị" + "Đã đọc lại bản lưu mới nhất trên NBSP; không khởi chạy đồng bộ BMS." | No (Success only) | shown only after the read completes |
| 29 | Làm mới dữ liệu | Secondary button | static | Yes (Default, Success, variants) | re-reads the stored data, not a BMS sync; hidden in Loading, Empty and Error |
| 30 | Chi tiết tồn kho | Table | heading "Chi tiết tồn kho"; columns "Nhóm máu", "Số lượng", "Phạm vi", and for Dept and Ops in NBC scope "Trạng thái cảnh báo" | Yes when data exists | unit "đơn vị"; read-only rows; alert column only under the condition of element 14; "—" in the alert column while stale (SR-010) |
| 31 | State note | Text (supporting card) | replaces 17–18 when there is no data: Loading "Đang đọc dữ liệu tồn kho đã lưu trên NBSP; không gọi đồng bộ BMS."; Empty "Phạm vi đã chọn chưa có bản ghi tồn kho. Thay đổi phạm vi hoặc nhóm máu để kiểm tra."; Error "Chưa hiển thị tồn kho vì truy vấn thất bại. Không suy luận giá trị 0 từ lỗi tải dữ liệu."; permission denied "Không hiển thị dữ liệu ngoài phạm vi quyền của tài khoản." | No (Loading, Empty, Error) | |
| 32 | Stale-inventory banner | Banner (`role="status"`) | "Dữ liệu chưa cập nhật" + "Lần đồng bộ hợp lệ gần nhất lúc [Ngày giờ]. Vui lòng kiểm tra trước khi quyết định." (UI Conventions §4.2 "Inventory not up to date") | No: NBC scope, last valid sync older than the configured stale limit (default 2 sync intervals, W0 Table 3) | not a database status; disappears after the next valid sync |
| 33 | Expired, not discarded | Warning box | "Hết hạn, chưa hủy · [n] đơn vị" + per blood group "[Nhóm máu]: [n]" + "Đã quá hạn dùng nhưng chưa ghi nhận loại bỏ; không tính vào tồn kho khả dụng." | No: hospital scope, at least one lot past its expiry date and not recorded as Discarded | label from UI Conventions §1.2; not a database status (SR-009) |
| 34 | Ghi nhận loại bỏ | Secondary button | static | No: inside element 33, Hospital Staff only | opens S-F02-01, tab "Sử dụng máu", to record Discarded with reason "Hết hạn" (BR-09, BR-12); hidden for the Dept and NBC Operations |

**Element 19 text per role** (no "bạn", UI Conventions §1.1):

- Dept: "Hiển thị kho NBC và tồn kho các bệnh viện được cấp quyền. Số liệu kho NBC là bản đồng bộ gần nhất, không phải thời gian thực."
- NBC Operations: "Chế độ chỉ đọc: cùng phạm vi dữ liệu với Bộ phận Phân phối; không có thao tác xử lý và không mở danh sách gần hết hạn."
- Hospital Staff: "Chỉ hiển thị tồn kho của bệnh viện đang đăng nhập và lượng máu NBC sẵn có; không hiển thị bệnh viện khác."

## 4. States

| State | What the user sees | Trigger |
|---|---|---|
| Default | Tiles (one per blood group) and table for the selected scope, with the data-time bar. In NBC scope for the Dept and NBC Operations, when FR-02-04 is delivered: below-threshold banner, "Dưới ngưỡng" chip on the affected tile and row, and the alert detail. The frame shows the Dept on "Kho NBC" with an Open alert on O−. | Screen opened, authorised query returned data |
| Empty (no data) | "Không có dữ liệu phù hợp với bộ lọc hiện tại." with "Xóa bộ lọc"; no tiles and no 0 values; state note in the supporting card. The frame shows the Dept on a hospital that has no inventory record yet. | Query succeeded and the scope has no inventory record |
| Loading | Loading banner, skeleton bar, tiles and rows; selects and "Áp dụng bộ lọc" disabled; "Làm mới dữ liệu" hidden; Dept buttons 20 and 21 stay available | Query pending |
| Error | **Read failed:** "Không tải được dữ liệu tồn kho" with "Thử tải lại"; timestamp "—"; no values, never a false 0. **Permission denied:** "Tài khoản không có quyền truy cập nội dung này." with no data and no retry; the user picks a permitted scope in the filter (FR-04-03) | Read query failed, or the requested scope is outside the role (for example a hospital URL of another hospital) |
| Success / confirmation | Updated tiles and table, "Đã tải lại dữ liệu hiển thị"; the below-threshold banner stays while the alert is Open; the timestamp stays the snapshot time | "Làm mới dữ liệu" or "Thử tải lại" read completed with data |

**Variants (same Screen ID, not new screens):**

- **Hospital Staff** (`S-F02-02-hospital-default.png`): its own hospital by default, or "Kho NBC (sẵn có)" through the scope select; never another hospital. No banner, chip, alert column or alert detail (W0 Table 3, UC-11 recipients); no elements 20–21. Expired lots not recorded as Discarded are left out of the quantities and shown in element 33 with the button "Ghi nhận loại bỏ" (34).
- **NBC Operations** (`S-F02-02-ops-default.png`): same data as the Dept, read-only (chip "Chỉ đọc"); banner and chips shown under the condition of element 14; no elements 20–21; menu "Dự báo đã duyệt", "Tổng quan tồn kho".
- **Inventory not up to date** (`S-F02-02-default-stale.png`): NBC scope when the last valid synchronisation is older than the stale limit. Chip "Dữ liệu chưa cập nhật" in the data-time bar and banner 32; the last valid snapshot is still shown (UC-17 keeps it after a failed sync); Open alerts keep their chip, the other blood groups show no chip ("—" in the table), SR-010.
- **A failed BMS sync** is not a dashboard error: the previous snapshot stays (FR-02-05) and the stale variant appears only once the stale limit is passed.

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Menu item, S-F02-01 button "Xem tổng quan tồn kho" or alert email link | open | Checks session and role, queries the role's default scope (Loading, then Default, Empty or Error) | stays; S-F04-01 first if not signed in, then back here |
| 2 | Phạm vi / Nhóm máu + Áp dụng bộ lọc | select, click | Re-queries inside the role's scope; a forbidden scope is refused | stays (Loading, then Default, Empty or Error) |
| 3 | Làm mới dữ liệu | click | Re-reads the stored data; no BMS sync | stays (Loading, then Success, Empty or Error) |
| 4 | Thử tải lại | click (Error, read failed) | Re-runs the same query | stays (Loading, then Success, Empty or Error) |
| 5 | Xóa bộ lọc | click (Empty) | Restores the role's default filters and re-queries | stays |
| 6 | Below-threshold banner, "Dưới ngưỡng" chip, stale banner | read | Nothing; no acknowledge action | stays |
| 7 | Xem đơn vị máu gần hết hạn | click (Dept) | Opens the near-expiry list | S-F02-03 |
| 8 | Về hàng đợi yêu cầu | click (Dept) | Opens the request queue | S-F01-03 |
| 9 | Menu items | click (Dept) | "Hàng đợi yêu cầu", "Đơn vị máu gần hết hạn" | S-F01-03, S-F02-03 |
| 10 | Menu item "Dự báo đã duyệt" | click (NBC Operations) | Opens the published forecast | S-F03-05 |
| 11 | Menu items | click (Hospital Staff) | "Yêu cầu cấp máu", "Chi tiết lô hàng", "Sử dụng & nhu cầu máu", "Phản hồi xác minh" (only when FR-03-04 is delivered) | S-F01-01, S-F01-02, S-F02-01, S-F03-03 |
| 12 | Ghi nhận loại bỏ | click (Hospital Staff, element 33 shown) | Opens the usage record to record the expired lots as Discarded, reason "Hết hạn" | S-F02-01 (tab "Sử dụng máu") |
| 13 | Đăng xuất | click | Ends the session | S-F04-01 |

## 6. Screen-level rules

| Rule ID | Rule | Source |
|---|---|---|
| SR-001 | Three roles share S-F02-02; data, filters and actions depend on the signed-in role. The NBC Forecasting Analyst has no access. | Use Case Diagram (UC-09); UI Conventions §0, OQ-02 |
| SR-002 | Hospital Staff sees only its own hospital and the NBC available stock, never another hospital; the backend enforces this, also on direct URL or API calls (permission-denied error). | FR-04-03; BR-06 |
| SR-003 | NBC Operations is read-only with the Dept's data scope and has no link to S-F02-03. | UI Conventions OQ-02; Use Case Diagram (UC-10 = Dept) |
| SR-004 | NBC stock shows the time of the last valid synchronisation and never claims real-time data. Hospital stock shows the time of its last recorded change; it has no BMS timestamp. | FR-02-02, FR-02-05; W0 Table 4; UI Conventions §2.2, §3 |
| SR-005 | "Làm mới dữ liệu" and "Thử tải lại" only re-read stored data; they never start a BMS sync (UC-17 runs on a schedule). | FR-02-05; ADR-004 |
| SR-006 | The below-threshold alert (FR-02-04, Could) reaches the Dept and NBC Operations by email; inside NBSP it shows only as banner 14, the "Dưới ngưỡng" chip and the alert detail 18, with no menu badge and no alert screen. The banner stays in Success while the alert is Open. Until FR-02-04 is delivered, elements 14 and 18, the chips and the alert column are not shown. | FR-02-04; W4; ADR-006; UI Conventions §3.2, OQ-03 |
| SR-007 | Alerts concern NBC stock only: one Open alert per blood type and episode, Resolved when stock recovers. The threshold is set at deployment and never shown or edited here. In a hospital scope no chip and no alert column are shown. | FR-02-04; SD-UC-11; AD-UC-11; W0 Table 3 |
| SR-008 | Empty is not zero stock, Error is not Empty, and Success is shown only after the read completes. A blood group with no stock in a scope that has inventory records is a real 0 and is shown as "0 đơn vị"; a scope with no inventory record at all is Empty. | UI Conventions §2.2, §3.1, §4.1 |
| SR-009 | Hospital scope: lots past their expiry date that are not recorded as Discarded are left out of the quantities (16, 30) and shown in element 33 "Hết hạn, chưa hủy"; Hospital Staff records them through "Ghi nhận loại bỏ" (34) on S-F02-01. | W1 FR-02-02; W0 BR-09; UI Conventions §1.2 |
| SR-010 | When the last valid synchronisation of the NBC stock is older than the configured stale limit, the data-time bar shows the chip "Dữ liệu chưa cập nhật" and banner 32 is shown. While stale, no threshold check runs, so a blood group without an Open alert shows no chip ("—" in the table) instead of "Không có cảnh báo". | W1 FR-02-02 (IF clause); AD-UC-17 open question 4; W0 Table 3 |

## 7. Linked requirements

| FR ID | What this screen does for it |
|---|---|
| FR-02-02 | Displays the role-scoped inventory with filters, the latest NBC sync time, the stale label, and expired-not-discarded hospital lots apart |
| FR-02-04 | Displays the Open below-threshold alert as a banner, a "Dưới ngưỡng" chip and the alert detail, only when this Could function is delivered (email is sent outside this screen) |
| FR-02-05 | Reads the stored NBC snapshot and the time of the last valid synchronisation; does not change the scheduled sync |
| FR-04-03 | Shows only data and actions allowed for the signed-in role; refuses out-of-scope requests |

## 8. Responsive and accessibility notes

- Standard frame width 1440 px; minimum height 1024 px, longer content scrolls vertically; no mobile design in release 1 (UI Conventions §2.1).
- Tab order: menu → Đăng xuất → Phạm vi → Nhóm máu → Áp dụng bộ lọc → state action (Xóa bộ lọc or Thử tải lại) → Làm mới dữ liệu → table → Ghi nhận loại bỏ (Hospital Staff) → Dept-only actions. Tiles are read-only and not focusable.
- Below-threshold and stale states use text ("Dưới ngưỡng", "Dữ liệu chưa cập nhật") plus colour, never colour alone; quantities always carry "đơn vị".
- Error banner `role="alert"`; loading, re-query success, below-threshold and stale banners `role="status"`.
- Body text contrast at least 4.5:1 (`color/text-secondary` #566A60); targets at least 24 × 24 px, buttons 36–44 px.

## 9. Open questions

| # | Question | Blocking? | Status |
|---|---|---|---|
| 1 | [NEEDS CLARIFICATION: which API fields separate NBC available stock from hospital stock, and what is the role-scoped aggregation schema, including "Cập nhật lần cuối" for a hospital?] | For coding | Open. Logical names used in section 3 until the API contract exists. |
| 2 | Screen List says Should, W1 FR-02-02 says Must. | No | **Closed 06/12/2026:** the screen takes the W4 effective priority of its FRs (Screen List note on priority): FR-02-02 is Should. |
| 3 | Is there an approved age after which the snapshot is shown as out of date? | No | **Closed 06/12/2026:** yes, the configured stale limit (default 2 sync intervals, W0 Table 3; FR-02-02 IF clause; AD-UC-17 open question 4). Element 32, SR-010. |
| 4 | [NEEDS CLARIFICATION: default selection and pagination when the Dept can see many hospitals?] | No | Open. Default scope "Kho NBC"; the hospital list in the select is not paginated in the wireframe. |
| 5 | [NEEDS CLARIFICATION: which fields are in the Open-alert payload for the banner and the alert detail (blood type, opening sync time)?] | For coding, only when FR-02-04 is built | Open. Never show a threshold value. |
| 6 | usage-flow said the UC-11 channel was "to confirm". | No | **Closed 06/12/2026:** usage-flow v2.4 ("Use cases without a flow") states email to the Dept and NBC Operations, as UI Conventions OQ-03. |
| 7 | usage-flow v2.4 still says Hospital Staff "has no dashboard flow of its own yet". | No | Open (usage-flow owner). Entry for Hospital Staff taken from the Screen List and Screen Transition (menu, S-F02-01 "Xem tổng quan tồn kho"). |
| 8 | The second lines of banners, the result panels and element 31 are helper copy that is not in the UI Conventions message library; banner 14 drops "Xem tổng quan tồn kho." (an email link, pointless on this screen). | No | Open. Add the helper lines to UI Conventions §4.2 or shorten them. |
| 9 | Hospital Staff menu labels. | No | **Closed 06/12/2026:** labels of UI Conventions §1.3 and S-F01-01 element 2; the withdrawn S-F03-01 is no longer linked. |
| 10 | SR-010 (no "Không có cảnh báo" chip while stale) is a design proposal that answers the risk in AD-UC-17 open question 4. | No | Open: confirm with the client together with AD-UC-17 open question 4. |
| 11 | usage-flow v2.4 still marks the activity diagram of UC-09 and UC-10 as "later", while the activity index says "not needed". | No | Open (usage-flow owner). This spec follows the activity index. |

## Changes in v1.5 (06/12/2026)

- **Stale inventory (FR-02-02 IF clause, AD-UC-17):** new element 32, chip in element 13, rule SR-010, new frame `S-F02-02-default-stale`; open question 3 closed.
- **Two data sources:** NBC stock keeps the BMS timestamp; hospital stock shows "Cập nhật lần cuối" and its own caveat (elements 10, 13; SR-004).
- **Alerts:** NBC stock only (W0 Table 3, SD-UC-11) and only when FR-02-04 (Could since W4 v3) is delivered (elements 14, 16, 18, 30; SR-006, SR-007).
- **Expired, not discarded (SR-009):** label "Hết hạn, chưa hủy" as in UI Conventions §1.2; new elements 33 and 34 and interaction 12; drawn in the Hospital Staff frame.
- **Navigation:** the withdrawn S-F03-01 is no longer linked; Hospital Staff, Dept and NBC Operations menus listed with the labels of the sibling specs; role group labels aligned with S-F01-03 and S-F03-05; S-F02-01 entry label "Xem tổng quan tồn kho".
- **Copy:** "bạn" removed (UI Conventions §1.1) from elements 19 and 25; Empty text explains the case (no inventory record), SR-008 separates a real 0 from Empty.
- **Closed:** open questions 2, 3, 6, 9; tokens approved (UI Conventions OQ-08); activity diagram "not needed" per the activity index.
- **Section 9:** the broken five-column header of the open-question table fixed.
- **Wireframes:** 9 frames and 9 numbered frames redrawn in Figma (page "S-F02-02 wireframe v1.5", v1.3 frames archived) and exported to `img/` from the same model; numbered badges match section 3 and the "Element numbers shown" column.

## Changes in v1.4 (04/12/2026)

- SR-009 added: expired hospital lots not recorded as Discarded are left out of available stock and shown separately (W1 FR-02-02, BR-09).

## Changes in v1.3 (29/11/2026)

- Frames redrawn in Figma; section 2 turned into one four-column table; permission-denied frame given its own files.

## Changes in v1.2 (22/11/2026)

- Permission-denied error and Hospital Staff and NBC Operations variants added; tiles and table show all 8 ABO/Rh groups; Success keeps the below-threshold banner; element 31 added.

---

## Completion checklist

- [x] The mockup is a separate image file, named with the Screen ID, at the frame width.
- [x] The numbered image exists for every frame, and its numbers match the # column of the element inventory.
- [x] Every visible element in the mockup appears in the element inventory.
- [x] Every colour in the mockup is a design token from ui-conventions.md (the badge colour is an annotation).
- [x] Every input element has a validation rule or an explicit "none".
- [x] All five states are filled in.
- [x] Every navigation target is a Screen ID that exists in the Screen List (S-F03-01 withdrawn and not linked).
- [ ] Every element that displays data names the field it displays. *(Logical names only, open question 1.)*
- [x] Every linked FR exists in the Function List; UC-09 has no activity diagram ("not needed", activity index).
- [x] The Figma file holds the frames (v1.5, 06/12/2026).
- [x] The PNGs in `img/` match the v1.5 Figma frames.
