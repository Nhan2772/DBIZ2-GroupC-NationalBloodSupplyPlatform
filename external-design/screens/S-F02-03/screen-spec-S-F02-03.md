# Screen Spec: S-F02-03 Near-expiry units

> DBIZ2 Group C, NBSP. Documentation in English; every user-facing text quoted in this spec is the Vietnamese UI copy.

| Field | Value |
|---|---|
| Screen ID | S-F02-03 |
| Screen name | Near-expiry units (UI title "Đơn vị máu gần hết hạn") |
| Actor | NBC Blood Storage and Distribution Department ("the Dept") |
| Priority | Could (W4 effective priority of FR-02-03; Screen List) |
| Feature | F-02 Inventory Monitoring & Usage |
| Use cases / FRs | UC-10 · FR-02-03 (data: FR-02-05; access: FR-04-03) |
| Activity diagrams | None for UC-10: "not needed" in `activity/activity-index.md` (one lane, list or empty list). Behaviour from SD-UC-10 |
| Mockup images | 5 state frames, each with a numbered version (section 2). The permission-denied error is described in section 4 and has no frame |
| Frame width | 1440 px (desktop frame 1440 × 1024, exported at 1x; UI Conventions §2.1) |
| Figma file | [NBSP – S-F02-03 Đơn vị máu gần hết hạn](https://www.figma.com/design/YV3wwLWVScG8wc0t8BTpmv), page "S-F02-03 wireframe v1.5": 5 frames and their numbered versions, frame name = PNG file name; the permission-denied frame is kept on the page "Removed variants (06/12/2026)" |
| Status | Reviewed draft (v1.5, 06/12/2026): aligned with W0, W1, W4, UI Conventions and the documents of 04–05/12/2026; wireframes drawn in Figma and PNGs re-exported. Open questions in section 9 |

## 1. Purpose

**Shown when:** a Dept user opens the near-expiry list from S-F02-02 ("Xem đơn vị máu gần hết hạn") or from the Dept menu ("Đơn vị máu gần hết hạn"), Dept Flow 2 step 3 (usage-flow v2.4). The backend selects the **available NBC units** of the last snapshot (FR-02-05) that are **not already in an NBSP shipment** (BR-04), keeps those inside the **configured near-expiry window of their blood product** (W0 Table 3), calculates the days remaining and sorts by **earliest expiry first** (FR-02-03, SD-UC-10). The screen is read-only: the Dept decides here which units to use first, and allocates them later on S-F01-04.

**Scope:** NBC stock only; hospital-held units are not listed. Hospital Staff and NBC Operations cannot open this screen, although they can open their view of S-F02-02. The window is configurable per blood product and its value is not shown: the screen says "Theo cấu hình hệ thống" (UI Conventions §2.2, OQ-04).

**The user leaves this screen when:** the user goes back to S-F02-02 (button or breadcrumb), opens the request queue S-F01-03 from the menu, or signs out. No unit detail, edit, discard or transfer screen exists.

## 2. Mockup

<a href="img/S-F02-03-default.png"><img src="img/S-F02-03-default.png" width="900" alt="S-F02-03 default"></a>

**Frames:** the five states for the Dept; the permission-denied error is described in section 4 (elements 21, 22 and 26 hold its texts).

**Layout:** the NBSP shell of S-F01-01 and S-F02-02: role-based sidebar, account bar with "Đăng xuất", breadcrumb, title and subtitle, then a primary task card (list) and a supporting card (rules and navigation). All values are synthetic; the sample days do not define the near-expiry window.

**Numbered:** each number is the # of the element inventory in section 3. The badge sits to the left of the element it marks (inside the top-right corner for the sidebar and the two cards), so it never covers text. The blue badge colour is an annotation, not a design token. Click an image to open it at full size; the **Figma** link opens the editable frame.

| State | Original image | Numbered image | Element numbers shown |
|---|---|---|---|
| **Default**<br><sub>Dept</sub><br><sub>[Figma](https://www.figma.com/design/YV3wwLWVScG8wc0t8BTpmv?node-id=7-2)</sub> | <a href="img/S-F02-03-default.png"><img src="img/S-F02-03-default.png" width="430" alt="S-F02-03 default"></a> | <a href="img/S-F02-03-default-numbered.png"><img src="img/S-F02-03-default-numbered.png" width="430" alt="S-F02-03 default numbered"></a> | <sub>1–19</sub> |
| **Empty**<br><sub>Dept</sub><br><sub>[Figma](https://www.figma.com/design/YV3wwLWVScG8wc0t8BTpmv?node-id=7-264)</sub> | <a href="img/S-F02-03-empty.png"><img src="img/S-F02-03-empty.png" width="430" alt="S-F02-03 empty"></a> | <a href="img/S-F02-03-empty-numbered.png"><img src="img/S-F02-03-empty-numbered.png" width="430" alt="S-F02-03 empty numbered"></a> | <sub>1–12, 16–19, 22</sub> |
| **Loading**<br><sub>Dept</sub><br><sub>[Figma](https://www.figma.com/design/YV3wwLWVScG8wc0t8BTpmv?node-id=7-414)</sub> | <a href="img/S-F02-03-loading.png"><img src="img/S-F02-03-loading.png" width="430" alt="S-F02-03 loading"></a> | <a href="img/S-F02-03-loading-numbered.png"><img src="img/S-F02-03-loading-numbered.png" width="430" alt="S-F02-03 loading numbered"></a> | <sub>1–12, 17–20, 24</sub> |
| **Error (query failed)**<br><sub>Dept</sub><br><sub>[Figma](https://www.figma.com/design/YV3wwLWVScG8wc0t8BTpmv?node-id=7-648)</sub> | <a href="img/S-F02-03-error.png"><img src="img/S-F02-03-error.png" width="430" alt="S-F02-03 error"></a> | <a href="img/S-F02-03-error-numbered.png"><img src="img/S-F02-03-error-numbered.png" width="430" alt="S-F02-03 error numbered"></a> | <sub>1–11, 18, 19, 21–23, 26</sub> |
| **Success**<br><sub>Dept</sub><br><sub>[Figma](https://www.figma.com/design/YV3wwLWVScG8wc0t8BTpmv?node-id=7-890)</sub> | <a href="img/S-F02-03-success.png"><img src="img/S-F02-03-success.png" width="430" alt="S-F02-03 success"></a> | <a href="img/S-F02-03-success-numbered.png"><img src="img/S-F02-03-success-numbered.png" width="430" alt="S-F02-03 success numbered"></a> | <sub>1–19, 25</sub> |

All colours, fonts and corners come from the approved design tokens in
[ui-conventions.md §6](../../ui-conventions.md#6-design-tokens-and-visual-conventions) (OQ-08, decided 05/12/2026).

## 3. Element inventory

### 3.1. Page frame (all states)

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | NBSP brand | Logo | static: "NBSP", "Chuỗi cung ứng máu" | Yes | none |
| 2 | Sidebar | Navigation | Dept role group "BỘ PHẬN PHÂN PHỐI NBC": "Hàng đợi yêu cầu", "Tổng quan tồn kho", "Đơn vị máu gần hết hạn" (current); on permission denied, the menu of the signed-in role with no current item | Yes | only authorised items (FR-04-03); current item = background + left bar + bold text; no badge on the menu |
| 3 | Account header | Text | `session.organisation` in brackets + Vietnamese role label | Yes | never shows another hospital |
| 4 | Đăng xuất | Secondary button | static | Yes | none |
| 5 | Breadcrumb | Text + link | "Kho máu / Tổng quan tồn kho / Đơn vị máu gần hết hạn"; only "Tổng quan tồn kho" is a link (S-F02-02) | Yes | "Kho máu" is a group label, as on S-F02-02; links only to Screen List screens |
| 6 | Title | Header | static: "Đơn vị máu gần hết hạn" (UI Conventions §3.2) | Yes | |
| 7 | Subtitle | Text | static: "Kiểm tra đơn vị máu khả dụng tại kho NBC, xếp theo hạn dùng sớm nhất." | Yes | |
| 8 | Primary task card | Card | container for elements 10–16, 20–25 | Yes | |
| 9 | Supporting card | Card | heading "Thông tin danh sách" + "Quy tắc xem đơn vị máu gần hết hạn."; container for elements 17–19, 26 | Yes | |

### 3.2. Near-expiry list

| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 10 | Section heading | Text | "Danh sách đơn vị máu gần hết hạn" + "Đơn vị khả dụng tại kho NBC trong khoảng cảnh báo đã cấu hình; không đặt số ngày cố định." | Yes | no window value shown (OQ-04) |
| 11 | Data-time bar | Text (bar) | left "Tính số ngày còn lại lúc: [Ngày giờ]" = time of the calculation; right "Đồng bộ kho NBC gần nhất: [Ngày giờ]" = `inventory.last_sync_at`; chip "Dữ liệu chưa cập nhật" after it when the NBC snapshot is stale | Yes (not in permission denied) | `dd/MM/yyyy HH:mm`; "—" when unknown (Error); skeleton while loading; calculation time and sync time kept apart (UI Conventions §3 "Sync information") |
| 12 | Danh sách theo hạn dùng | Section heading | static | Yes (Default, Empty, Loading, Success) | |
| 13 | Làm mới danh sách | Secondary button | static | Default, Success | re-reads the list and recalculates days; never changes a unit; not a BMS sync |
| 14 | Fixed-sort note | Text | "Thứ tự cố định: hạn dùng tăng dần (sớm nhất trước)." | Default, Success | headers are not sort controls (FR-02-03) |
| 15 | Unit table | Read-only table | columns "Mã đơn vị" (`unit.id`), "Nhóm máu" (`unit.blood_type`), "Thể tích túi" (`unit.bag_volume`), "Hạn dùng ↑" (`unit.expiry_date`), "Còn lại" (chip "Còn [N] ngày", `unit.days_left`), "Vị trí lưu trữ" (`unit.storage_location`) | Yes when records exist | unit IDs never truncated; dates `dd/MM/yyyy`; blood type ABO+Rh; bag volume shown with each NBC unit (UI Conventions §2.2); expiry column `aria-sort="ascending"` |
| 16 | Result count | Text | Default and Success "[n] đơn vị · hạn dùng sớm nhất trước"; Empty "Kết quả: 0 đơn vị phù hợp" | Default, Empty, Success | count of the displayed result only, not of the inventory; not shown in Loading or Error |
| 17 | Scope and criterion | Key/value | "Phạm vi" Kho NBC; "Chế phẩm" Hồng cầu lắng (release 1, BR-01); "Trạng thái" Khả dụng, chưa thuộc lô hàng; "Tiêu chí" Theo cấu hình hệ thống; "Sắp xếp" Hạn dùng sớm nhất trước | Default, Empty, Loading, Success | no allocation or threshold controls |
| 18 | Read-only note | Text | "Lưu ý" + "Số ngày còn lại do hệ thống tính khi truy vấn. Danh sách chỉ để xem; không giữ chỗ, điều phối, chuyển kho hay ghi hủy đơn vị tại đây." | Yes (not in permission denied) | other use cases own every change |
| 19 | Quay lại tổng quan tồn kho | Secondary button | static | Yes, all states | opens S-F02-02 |
| 20 | Loading banner | Banner (`role="status"`) | "Đang tải danh sách đơn vị máu" + "Hệ thống đang lọc đơn vị khả dụng và tính số ngày còn lại." | Loading | no count while pending |
| 21 | Error banner | Banner (`role="alert"`) | query failed: "Không tải được danh sách đơn vị máu gần hết hạn" + "Danh sách chưa được hiển thị. Điều này không có nghĩa là không có đơn vị gần hết hạn."; permission denied: "Tài khoản không có quyền truy cập nội dung này." (UI Conventions §4.2) + "Danh sách đơn vị máu gần hết hạn chỉ dành cho Bộ phận Lưu trữ & Phân phối máu NBC." | Error | never read as an empty list or zero |
| 22 | Result panel | Icon + text | Empty: "Không tìm thấy đơn vị máu gần hết hạn." + "Không có đơn vị khả dụng nào tại kho NBC nằm trong khoảng cảnh báo đã cấu hình tại thời điểm tính."; Error: "Chưa có danh sách" + "Truy vấn thất bại; chưa xác định được số đơn vị gần hết hạn. Thử lại để đọc lại danh sách từ NBSP."; permission denied: "Không hiển thị dữ liệu" + "Quay lại tổng quan tồn kho để xem tồn kho trong phạm vi của tài khoản." | Empty, Error | Empty and Error use different text |
| 23 | Thử lại | Primary button | static | Error (query failed) | re-runs the query only; not shown for permission denied |
| 24 | Skeleton rows | Placeholder | table header and 6 grey rows | Loading | no invented IDs or dates |
| 25 | Re-query success banner | Banner (`role="status"`) | "Đã tải lại danh sách thành công" + "Số ngày còn lại đã được tính lại. Không có trạng thái đơn vị máu nào bị thay đổi." | Success | a read result, not an inventory change |
| 26 | State note | Text (supporting card) | replaces 17 when there is no list: query failed "Không tải được dữ liệu từ NBSP. Chưa xác định được số đơn vị gần hết hạn."; permission denied "Không hiển thị dữ liệu ngoài phạm vi quyền của tài khoản." | Error | |

## 4. States

| State | What the user sees | Trigger | Data effect |
|---|---|---|---|
| Default | Units sorted by expiry date, earliest first, with unit ID, blood type, bag volume, expiry date, days left and storage location; result count | Authorised query returns one or more eligible units | None; read-only |
| Empty | "Không tìm thấy đơn vị máu gần hết hạn.", "Kết quả: 0 đơn vị phù hợp" | Query succeeds with no eligible unit | None; not an error |
| Loading | Loading banner, skeleton bar and rows; no count; "Làm mới danh sách" hidden | Query pending | None |
| Error | **Query failed (drawn):** alert, timestamps "—", no unit data and no false 0, "Thử lại". **Permission denied (not drawn):** "Tài khoản không có quyền truy cập nội dung này.", no data-time bar, no data, no retry, state note 26 and "Quay lại tổng quan tồn kho" | Server or network failure; or a role other than the Dept opens the route directly | None (SR-10-01, FR-04-03) |
| Success / confirmation | Updated calculation time, list and success banner | "Làm mới danh sách" or "Thử lại" returned records | None; no unit or shipment changes |

**Variant:** when the NBC snapshot is older than the stale limit, the data-time bar shows the chip "Dữ liệu chưa cập nhật" (SR-10-08); the list is still the last valid snapshot. Not drawn as a separate frame (same chip as S-F02-02 element 13).

## 5. Interactions and navigation

| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Button "Xem đơn vị máu gần hết hạn" on S-F02-02, menu item or route | open | Backend verifies the Dept role, selects eligible NBC units, applies the window of each product, calculates days and sorts ascending | stays (Loading, then Default, Empty or Error); S-F04-01 first if not signed in |
| 2 | Làm mới danh sách / Thử lại | click | Re-reads the same authorised list and recalculates days | stays (Loading, then Success, Empty or Error) |
| 3 | Quay lại tổng quan tồn kho / breadcrumb "Tổng quan tồn kho" | click | Navigates back | S-F02-02 |
| 4 | Menu item "Hàng đợi yêu cầu" | click | Opens the request queue | S-F01-03 |
| 5 | Menu item "Tổng quan tồn kho" | click | Opens the inventory dashboard | S-F02-02 |
| 6 | Đăng xuất | click | Ends the session | S-F04-01 |
| 7 | Row or unit ID | click | Nothing: no unit detail screen exists | stays |
| 8 | Column header | click | Nothing: the order is fixed | stays |

## 6. Screen-level rules

| ID | Rule | Source |
|---|---|---|
| SR-10-01 | Only the Dept is authorised; the menu item and S-F02-02 button are never shown to Hospital Staff or NBC Operations, and the backend refuses the route for them. | Screen List; FR-02-03; FR-04-03; S-F02-02 SR-003 |
| SR-10-02 | Units must be NBC stock, available in the last BMS snapshot, and not already in an NBSP shipment (a dispatched unit stays "available" in the BMS until the Dept issues it there). Hospital-held units are excluded. | FR-02-03; FR-02-05; BR-04; SD-UC-10 |
| SR-10-03 | The near-expiry window is configured per blood product at deployment; no value is shown or coded in the UI and there is no setup screen. | W0 Table 3; UI Conventions §2.2, OQ-04 |
| SR-10-04 | The backend calculates the days remaining per unit at the calculation time shown in element 11; dates in `dd/MM/yyyy`. | FR-02-03; SD-UC-10 |
| SR-10-05 | Order by expiry date ascending; not chosen by the user. | FR-02-03 |
| SR-10-06 | Read-only: no reserve, transfer, allocate, discard, threshold-configure or incident action. | UC-10; Screen List; W1 scope |
| SR-10-07 | Empty is a successful zero-result query; Error leaves the result count unknown. | UI Conventions §2.2, §3.1, §4.1 |
| SR-10-08 | The NBC sync time is context; "Làm mới danh sách" never starts a BMS sync. When the snapshot is older than the stale limit, the chip "Dữ liệu chưa cập nhật" is shown. | FR-02-05; FR-02-02 (stale label); UI Conventions §3 |

## 7. Linked requirements

| Requirement | Screen responsibility |
|---|---|
| FR-02-03 | Reads and displays eligible units with blood type, expiry date, storage location and days left, earliest expiry first |
| FR-02-05 | Supplies the unit-level NBC snapshot (unit ID, blood type, product, bag volume, expiry date, storage location, status) and its timestamp; no write to the BMS |
| FR-04-03 | Dept-only access; refuses other roles |
| BR-04 | Units already in an NBSP shipment are left out, as on S-F01-04 |

## 8. Desktop and accessibility notes

- Frames 1440 × 1024 px (1x); a longer list scrolls vertically. Unit ID, blood type, bag volume, expiry and location are never truncated.
- The table has a caption, column headers and `aria-sort="ascending"` on "Hạn dùng"; the sort note is visible; headers are not clickable.
- "Còn [N] ngày" chips carry text; colour only supports it. Loading and success use `role="status"`, errors `role="alert"`.
- Tab order: menu → Đăng xuất → breadcrumb link → Làm mới danh sách or Thử lại → table → Quay lại tổng quan tồn kho.
- Body text contrast at least 4.5:1; buttons 36–44 px high.

## 9. Open questions

| ID | Question | Blocking? | Status |
|---|---|---|---|
| OQ-10-01 | Exact near-expiry window per blood product and the configuration payload. | Backend | Partly answered: configured per product at deployment (W0 Table 3). Values for red blood cells still open (UI Conventions OQ-04); never derive them from sample rows. |
| OQ-10-02 | Definition of an available unit. | Backend | **Closed 04/12/2026, extended 06/12/2026:** "available" is the status in the last per-unit BMS snapshot (FR-02-05, ADR-003 r3), minus the units already in an NBSP shipment (BR-04), as on S-F01-04. Confirm with the team. |
| OQ-10-03 | How are partial-day, zero-day and expired cases calculated and labelled? | For calculation | Open. Wireframe uses whole days ("Còn [N] ngày"); a unit past its expiry date is not available in the BMS. |
| OQ-10-04 | Paging and tie-break for units with the same expiry date; unit ID source. | No | Open. Wireframe: no paging; same-date units keep the backend order (sample [ĐV-004], [ĐV-005]). |
| OQ-10-05 | Screen List Could vs W1 FR-02-03 Should. | No | **Closed 06/12/2026:** the screen takes the W4 effective priority (Could). |
| OQ-10-06 | Should the source sync time be shown (not required by FR-02-03)? | No | **Closed 06/12/2026:** yes, as context with the stale chip (UI Conventions §3 "Sync information"). |
| OQ-10-07 | Must the old Figma frames be replaced? | No | **Closed:** the Figma file holds the v1.5 frames. |
| OQ-10-08 | UI Conventions §4.2 gives the empty message "…theo phạm vi đang chọn." and points to "S-F02-03 OQ-13", which does not exist; this screen has no scope filter. | No | Open (UI Conventions owner): replace the library text with "Không tìm thấy đơn vị máu gần hết hạn." and the reference with OQ-10-08. |

## Changes in v1.5 (06/12/2026)

- **BR-04:** units already in an NBSP shipment are left out (SR-10-02, OQ-10-02, element 17 "Khả dụng, chưa thuộc lô hàng").
- **Table:** new column "Thể tích túi" (UI Conventions §2.2); header "Nhóm máu"; "Còn [N] ngày" chips; same-expiry sample rows; no "Trang 1/1" while paging is open.
- **Stale label** in the data-time bar (SR-10-08); OQ-10-06 closed.
- **Numbering:** elements renumbered 1–26 without gaps (old 22–27 are now 20–25; new 26 state note); the "Dữ liệu minh họa" footer removed; the duplicated back button in Empty removed.
- **Breadcrumb:** "Kho máu" is a group label, as on S-F02-02.
- **Closed or updated:** OQ-10-01 (per product), OQ-10-05 (W4 Could), OQ-10-07; tokens approved (UI Conventions OQ-08); activity diagram "not needed" per the activity index; new OQ-10-08 on the message library.
- **Sections:** the old source-consistency section and its note on a plural file name removed (no such file in the repository); the broken five-column header of the open-question table fixed; header line and Use cases / FRs row added as in the other specs.
- **Wireframes:** the 5 state frames and their numbered versions drawn in Figma (page "S-F02-03 wireframe v1.5") and exported to `img/` from the same model.
- **Images named by state only** (team decision 06/12/2026): `img/` holds exactly `S-F02-03-<default|empty|loading|error|success>[-numbered].png`; the permission-denied frame was moved in Figma to the page "Removed variants (06/12/2026)" and is described in section 4.

## Changes in v1.3 (29/11/2026)

- Section 2 turned into one four-column table; permission-denied frame added to the plan.

---

## Completion checklist

- [x] Five state frames and five numbered frames, 1440 × 1024 px; English spec, Vietnamese UI.
- [x] The numbered images match the # column of the element inventory and the "Element numbers shown" column.
- [x] Dept only; near-expiry window configurable and not shown.
- [x] All SD-UC-10 unit fields shown, earliest expiry first, read-only.
- [x] Empty and Error distinguished; no false zero; no unit-management function added.
- [x] Every colour is a design token (the badge colour is an annotation).
- [x] Every navigation target exists in the Screen List.
- [ ] Field names confirmed by the API contract. *(Logical names until the backend contract exists.)*
- [ ] Near-expiry window values and day calculation confirmed (OQ-10-01, OQ-10-03).
