# Screen Spec: S-F04-01 Sign in
 
| Field | Value |
|---|---|
| Screen ID | S-F04-01 |
| Screen name | Sign in (Vietnamese UI title: "Đăng nhập") |
| Actor | Hospital Staff; NBC Blood Storage and Distribution Department; NBC Forecasting Analyst; NBC Operations |
| Priority | Must |
| Feature | F-04 Access & Authorization |
| Activity diagrams | None: UC-06 and UC-12 are "not needed" in `activity-index.md` (the same sign-in in every flow, with no business decision). Sequence diagrams: SD-UC-06 v2.1, SD-UC-12 (reconstructed draft) |
| Mockup images | `img/S-F04-01-empty-no-account-selected.png` (opening state), two default images, one loading image, four error images and seven `-numbered` images (section 2) |
| Frame width | 1440px desktop, height 1024px (exported at 1x, 1440 pixels; `ui-conventions.md` §2.1) |
| Figma frame | [NBSP — Hospital Staff screens](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=41-168), 8 state frames and 7 numbered frames |
| Status | Draft v2.0, 05/12/2026 |
 
## 1. Purpose
 
**Shown when:** a user opens NBSP without a session (first visit or after signing out), their
session has expired, or a signed-out user follows an email or alert link to an NBSP screen. One
shared screen for all four actors: the account category "Bệnh viện" runs UC-06 (FR-04-01) and
"Trung tâm Máu QG" runs UC-12 (FR-04-02). An NBC user does not pick their role here; the role comes
from the account.
 
**The user leaves this screen when:** the server confirms the sign-in and creates the session. NBSP
then opens the screen the email or alert link asked for, or the screen the user was on when the
session expired; otherwise the home screen of the role (section 5, interactions 5 to 9). There is
no other way out: release 1 has no registration or password-recovery screen (SR-006).
 
## 2. Mockup
 
![S-F04-01 empty](img/S-F04-01-empty-no-account-selected.png)
 
**Layout (all states):** dark-green brand panel on the left (560 px, elements 1 to 3); white
sign-in card (520 px wide) centred on the page background on the right (elements 4 to 16). No
sidebar and no top bar (`ui-conventions.md` §2.1).
 
**Numbered:** each number is the # of the element inventory in section 3, placed at the top-right
corner of its element. Element 6 (status banner) appears only in the "sign-in failed" and "result
unknown" error states, element 12 only in the empty state, elements 14 and 15 only in the
validation error and element 16 only in the session-expired state. Elements 14 and 15 are numbered
once, on the account-name field; the password field shows the same two elements.
 
| State | Numbered image | Numbers shown |
|---|---|---|
| Empty | ![S-F04-01 empty numbered](img/S-F04-01-empty-no-account-selected-numbered.png) | 1–5, 7–13 |
| Default (NBC filled) | ![S-F04-01 default numbered](img/S-F04-01-default-nbc-filled-numbered.png) | 1–5, 7–11, 13 |
| Loading | ![S-F04-01 loading numbered](img/S-F04-01-loading-submitting-numbered.png) | 1–5, 7–11, 13 |
| Error: validation | ![S-F04-01 validation numbered](img/S-F04-01-error-validation-numbered.png) | 1–5, 7–11, 13–15 |
| Error: sign-in failed | ![S-F04-01 sign-in failed numbered](img/S-F04-01-error-sign-in-failed-numbered.png) | 1–11, 13 |
| Error: result unknown | ![S-F04-01 result unknown numbered](img/S-F04-01-error-connection-unknown-numbered.png) | 1–11, 13 |
| Error: session expired | ![S-F04-01 session expired numbered](img/S-F04-01-error-session-expired-numbered.png) | 1–5, 7–11, 13, 16 |
 
The default state with "Bệnh viện" selected has the same elements as the NBC image, so it uses the
same numbering (open question 7).
 
| State | Image |
|---|---|
| Default, Hospital selected | `img/S-F04-01-default-hospital-selected.png` |
| Default, NBC filled | `img/S-F04-01-default-nbc-filled.png` |
| Empty | `img/S-F04-01-empty-no-account-selected.png` |
| Loading | `img/S-F04-01-loading-submitting.png` |
| Error: validation | `img/S-F04-01-error-validation.png` |
| Error: sign-in failed (FR-04-01, FR-04-02) | `img/S-F04-01-error-sign-in-failed.png` |
| Error: result unknown | `img/S-F04-01-error-connection-unknown.png` |
| Error: session expired | `img/S-F04-01-error-session-expired.png` |
| Success | no image: the screen is replaced by the destination screen (section 4) |
 
All colours, fonts and corners come from the design tokens in
[ui-conventions.md](../../ui-conventions.md#6-design-tokens-and-visual-conventions--proposed-for-figma),
except the borders listed in open questions 5 and 6.
 
## 3. Element inventory
 
Vietnamese texts are written as they appear in the mockup.
 
| # | Element | Type | Content / data source | Required | Validation |
|---|---|---|---|---|---|
| 1 | Brand | Logo and text | static: "NBSP", "Chuỗi cung ứng máu" | Yes | none |
| 2 | Headline | Header | static: "Nền tảng Chuỗi cung ứng Máu Quốc gia" | Yes | none |
| 3 | Introduction | Text | static: "Kết nối bệnh viện và Trung tâm Máu Quốc gia (NBC) trong yêu cầu cấp máu, theo dõi tồn kho và dự báo nhu cầu máu." | Yes | none |
| 4 | Card title | Header | static: "Đăng nhập" | Yes | none |
| 5 | Subtitle | Text | static: "Chọn loại tài khoản, sau đó nhập thông tin đăng nhập." | Yes | none |
| 6 | Status banner | Banner (`role="alert"`) with warning icon | two variants. A, sign-in failed: "Không thể đăng nhập" / "Vui lòng kiểm tra thông tin tài khoản và thử lại." (ui-conventions §4.2). B, result unknown: "Chưa rõ kết quả đăng nhập" / "Vui lòng tải lại trang để kiểm tra phiên rồi thử lại." (ui-conventions §4.1) | No | A only after the server rejects the sign-in; B only when no answer arrives. Never both; hidden when the user submits again |
| 7 | Account category | Radio group of two cards, label "Loại tài khoản *" | `signin.account_type`: "Bệnh viện" / "Nhân viên bệnh viện" (Hospital, UC-06) or "Trung tâm Máu QG" / "Trung tâm Máu Quốc gia: phân phối, dự báo, vận hành" (NBC, UC-12). Selected card: check mark, green border and light-green fill | Yes | exactly one selected; none selected when the screen opens. Not a role selector (SR-001) |
| 8 | Account name | Text input, label "Email hoặc tên đăng nhập *" | `signin.username`; placeholder "Nhập email hoặc tên đăng nhập"; kept after a rejected sign-in | Yes | not empty (spaces only count as empty), otherwise elements 14 and 15 |
| 9 | Password | Password input, label "Mật khẩu *" | `signin.password`; placeholder "Nhập mật khẩu"; masked | Yes | not empty, otherwise elements 14 and 15; sent exactly as typed, never trimmed; cleared after a rejected sign-in (SR-005) |
| 10 | Show / hide password | Icon button (eye) inside element 9 | static; accessible name "Hiện mật khẩu" / "Ẩn mật khẩu" | No | none; disabled while loading |
| 11 | Sign-in button | Primary button | label "Đăng nhập"; while loading "Đang đăng nhập…" with a spinner | Yes | disabled until a category is selected, and while loading. Enabled with empty fields, so that pressing it shows the field errors |
| 12 | Disabled-button hint | Helper text | static: "Chọn loại tài khoản để tiếp tục." | No | shown only while no category is selected |
| 13 | Role note | Helper text | static: "Sau khi đăng nhập, NBSP mở màn hình theo vai trò của tài khoản." | Yes | none |
| 14 | Field error message | Inline text with error icon, under the field | static: "Vui lòng nhập email hoặc tên đăng nhập." (element 8); "Vui lòng nhập mật khẩu." (element 9) | No | shown under each empty required field after a submit; removed when the field gets a value |
| 15 | Invalid field border | Field state | `color/error` border on element 8 or 9 | No | shown together with element 14, never alone |
| 16 | Session-expired banner | Banner (`role="status"`) with information icon | static: "Phiên làm việc đã hết hạn" / "Đăng nhập lại để tiếp tục tới nội dung bạn đã mở." | No | shown only when the user arrives here because their session expired; not on a first visit |
 
## 4. States
 
| State | What the user sees | Trigger |
|---|---|---|
| Default | Two images. Hospital: "Bệnh viện" selected, `benhvien@abc.com` entered, password being typed (focus border), Đăng nhập enabled. NBC: "Trung tâm Máu QG" selected, `tran.thi.b` and a masked password entered, Đăng nhập enabled. No banner | The user has selected an account category and is entering, or has entered, the credentials |
| Empty (no data) | No category selected; both fields empty with placeholders; Đăng nhập disabled (`color/disabled-bg`) with hint 12 under it | The screen opens without a session (first visit, after signing out, or from an email or alert link while signed out) |
| Loading | Category cards, fields and eye button disabled and dimmed, values kept; Đăng nhập shows a spinner and "Đang đăng nhập…"; a second submit is not possible | The user submitted with both fields filled and the server has not answered |
| Error | **Validation:** no banner; under each empty field, message 14 and border 15; the category and any typed value kept; nothing sent. **Sign-in failed:** banner 6 variant A; category and account name kept; password cleared; the user can try again; no session created. **Result unknown:** banner 6 variant B; values kept; neither success nor failure is claimed; the user reloads the page to check the session. **Session expired:** banner 16 (information, not an error); category and account name prefilled as in the mockup (open question 3); password empty; Đăng nhập enabled | Validation: submit with an empty required field. Failed: the server rejects (wrong credentials, account not Active, or account not of the selected category / no NBC role; FR-04-01, FR-04-02). Unknown: timeout or connection lost before the answer. Session expired: an open session ended, or the user opened a link with an expired session |
| Success / confirmation | No success state on this screen. The sign-in screen is replaced by the destination: the requested screen, or the home screen of the role (interactions 5 to 9). Nothing is shown as signed in before the server answers (SR-004) | The server accepted the credentials and created the session (FR-04-01, FR-04-02) |
 
## 5. Interactions and navigation
 
| # | Element | User action | System response | Goes to screen |
|---|---|---|---|---|
| 1 | Account category (7) | click a card, or arrow keys | Selects it and clears the other; enables Đăng nhập; hides hint 12 | stays |
| 2 | Account name (8), Password (9) | type | Updates the value; removes elements 14 and 15 of that field | stays |
| 3 | Show / hide password (10) | click | Shows or masks the password without changing it; the accessible name changes | stays |
| 4 | Đăng nhập (11), or Enter | press | An empty required field: elements 14 and 15, nothing sent (error state). Otherwise: loading state; sends `signin.account_type`, `signin.username`, `signin.password` | stays (error or loading state) |
| 5 | Đăng nhập (11) | — (server accepts; Hospital Staff; no requested screen) | Creates a session scoped to the user's hospital (BR-06); opens the home screen | S-F01-01 |
| 6 | Đăng nhập (11) | — (server accepts; NBC Blood Storage and Distribution Department; no requested screen) | Creates a session with role and department permissions; opens the home screen | S-F01-03 |
| 7 | Đăng nhập (11) | — (server accepts; NBC Forecasting Analyst; no requested screen) | As interaction 6 | S-F03-02 |
| 8 | Đăng nhập (11) | — (server accepts; NBC Operations; no requested screen) | As interaction 6 | S-F03-05 |
| 9 | Đăng nhập (11) | — (server accepts; the sign-in started from an email or alert link, or from an expired session) | Opens the requested screen instead of the home screen, if the role may open it (SR-008, SR-009): verification request email → S-F03-03 (Hospital Staff); verification result email → S-F03-02 with the record opened (Analyst); draft ready, draft could not be generated, or review reminder email → S-F03-04 (Analyst); forecast not published by the deadline → S-F03-05 (Operations); below-threshold alert → S-F02-02 (Dept, Operations); expired session → the screen the user was on | S-F03-03, S-F03-02, S-F03-04, S-F03-05 or S-F02-02 |
| 10 | Đăng nhập (11) | — (server rejects) | Banner 6 variant A; category and account name kept; password cleared; no session | stays (error state) |
| 11 | Đăng nhập (11) | — (no answer: timeout or connection lost) | Banner 6 variant B; nothing shown as signed in or as rejected | stays (error state) |
 
Leaving the page before submitting discards the typed values; no confirmation is asked.
 
## 6. Screen-level rules
 
| Rule ID | Rule | Source |
|---|---|---|
| SR-001 | The account category chooses the sign-in path: "Bệnh viện" → UC-06, "Trung tâm Máu QG" → UC-12. It does not choose an NBC role; the role comes from the account. | FR-04-01, FR-04-02 |
| SR-002 | A valid hospital sign-in creates a session scoped to that hospital; a valid NBC sign-in creates a session with the user's role and department permissions. | FR-04-01, FR-04-02, BR-06 |
| SR-003 | Wrong credentials, an account that is not Active (including a locked one), or an account that is not of the selected category or has no NBC role create no session and all show the same message (banner 6 variant A), which never says which cause applies. | FR-04-01, FR-04-02; SD-UC-06 v2.1, SD-UC-12 |
| SR-004 | Nothing is shown as signed in and no protected data is shown until the server confirms the session; controls are disabled while waiting; a missing answer is shown as unknown, not as a failure. | ui-conventions §3 (server confirmation), §4.1 |
| SR-005 | The password is masked by default, never trimmed, cleared after a rejected sign-in and never filled in again from an earlier attempt. | SD-UC-06 v2.1 |
| SR-006 | No registration, forgot-password or MFA control on this screen in release 1. The NBSP administrator creates accounts and resets passwords with the administrator script. | FR-04-02; W0 Table 3; ADR-002 |
| SR-007 | A state is never shown by colour alone: the selected card has a check mark; field errors have an icon and text; banners have an icon and a title. | ui-conventions §5 |
| SR-008 | A sign-in started by an email or alert link, or by an expired session, returns to the requested screen instead of the home screen. Only the NBSP screens of interaction 9 are accepted as a destination, never an external address. | FR-04-01, FR-04-02; screen-transition.md |
| SR-009 | The selected category grants nothing: after sign-in every screen and query checks the role and scope. A requested screen the role may not open shows "Tài khoản không có quyền truy cập nội dung này." and no data. | FR-04-03; ui-conventions §4.2 |
 
## 7. Linked requirements
 
| FR ID | What this screen does for it |
|---|---|
| FR-04-01 | Collects the credentials of a hospital account (category "Bệnh viện"), shows one failure message on rejection, and opens the screen requested by an email link, otherwise S-F01-01 |
| FR-04-02 | Collects the credentials of an NBC account (category "Trung tâm Máu QG"), shows one failure message on rejection, and opens the screen requested by an email link, otherwise the home screen of the role (S-F01-03, S-F03-02, S-F03-05). The administrator-script part of this FR has no screen |
| FR-04-03 | Related: the screen hands the role and scope over to the session and grants nothing by itself (SR-009) |
 
## 8. Responsive and accessibility notes
 
- Smallest supported width: 1440px (desktop only, `ui-conventions.md` §2.1); no mobile design in
  release 1. In a window lower than 1024px the page scrolls vertically; text is never shrunk.
- Every field has a visible label with * for required; placeholders never replace labels.
- The account category is one `radiogroup`: arrow keys move between the two cards. Tab order:
  account category → account name → password → show / hide → Đăng nhập. Enter submits. The focus
  ring uses `color/primary`.
- `autocomplete="username"` on element 8 and `autocomplete="current-password"` on element 9.
- Element 14 is linked to its field with `aria-describedby`, and the field gets `aria-invalid`.
  Banner 6 uses `role="alert"`; banner 16 and the loading text use `role="status"`.
- The show / hide button has `aria-pressed` and a name that changes with its state.
- Inputs and the primary button are 48px high (at least 44px, ui-conventions §5).
- Contrast measured on the mockups: secondary text `#566A60` on white 5.8:1; white on the primary
  button 7.3:1; error text on `color/error-bg` 8.2:1; unselected card border `#7A8C82` 3.6:1. The
  input border `#BCC5C0` is only 1.8:1 and must be fixed (open question 5).
 
## 9. Open questions
 
| # | Question | Blocking? | Status |
|---|---|---|---|
| 1 | RESOLVED: which screen opens after sign-in for each role: Hospital Staff S-F01-01, Dept S-F01-03, Forecasting Analyst S-F03-02, Operations S-F03-05 (`screen-transition.md`, 04/12/2026; interactions 5 to 8). | No | Closed |
| 2 | [NEEDS CLARIFICATION: does an account lock after repeated failed sign-ins, after how many attempts and for how long? ADR-002 r3 (Proposed) and NFR-05 say yes, with the limits as configuration values; no FR has it yet.] | No | Open. Default: a locked account gets the same message as any failure (SR-003); no attempt counter or timer on the screen. |
| 3 | [NEEDS CLARIFICATION: after a session expires, does the application still know the account category and account name, so that it can prefill them as the session-expired mockup shows ("Bệnh viện", `benhvien@abc.com`)?] | No | Open. Default: prefill only when the expired session still identifies the account; otherwise show the empty state with banner 16. |
| 4 | [NEEDS CLARIFICATION: add this screen's texts to the message library in ui-conventions §4.2: the two field errors (element 14), the result-unknown banner (6 variant B) and the session-expired banner (16). §4.2 has only "sign-in failed" and the general "Chưa xác định được kết quả thao tác…".] | No | Open. Default: use the texts of this spec. |
| 5 | Mockup correction: the input borders (elements 8 and 9) are `#BCC5C0`, which is `color/border-strong` at 50% opacity: 1.8:1 against white, below the 3:1 of ui-conventions §5. Use `color/border-strong` `#7A8C82` at full opacity (3.6:1), as the unselected category cards already do, in all eight frames. | Yes | Closed 06/12/2026: the Figma frames already use `color/border-strong` `#7A8C82` at full opacity. |
| 6 | Mockup correction: the banner borders are tokens at 50% opacity (`#C2858F` on banner 6, `#89B19F` on banner 16), and banner 16 uses `color/success-bg` for an information message. None of these is a token of ui-conventions §6. Either use full tokens, or add `color/error-border`, `color/info-bg` and `color/info-border` to §6 (OQ-08). | No | Closed 06/12/2026: banner 16 uses `color/background` with a `color/border-strong` border and `color/text-primary` text (ui-conventions §6 token rules, OQ-08); the error banners are bound to `color/error-bg`. |
| 7 | File: `img/S-F04-01-default-hospital-selected-numbered.png` is a byte-identical copy of `img/S-F04-01-default-nbc-filled-numbered.png` (it shows "Trung tâm Máu QG" and `tran.thi.b`). Delete it, or export a numbered version of frame 41:197. Until then this spec uses the NBC numbered image for the default state. | No | Open |
 
---
 
## Completion checklist
 
- [x] The mockup is a separate cropped image file, named with the Screen ID, at the frame width.
      *(eight state images at 1440 × 1024; one duplicate numbered file, open question 7)*
- [x] The numbered image exists, and its numbers match the # column of the element inventory.
      *(seven numbered images, 16 elements)*
- [x] Every visible element in the mockup appears in the element inventory.
- [x] Every colour in the mockup is a design token from ui-conventions.md.
- [x] Every input element has a validation rule or an explicit "none".
- [x] All five states are filled in. *(success has no image: the screen is replaced by the
      destination)*
- [x] Every navigation target is a Screen ID that exists in the Screen List.
- [x] Every element that displays data names the field it displays.
- [x] Every linked FR exists in the Function List. UC-06 and UC-12 have no activity diagram ("not
      needed"), so there is no action to cover.
 
