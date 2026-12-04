# Screen Spec: S-F04-01 — Đăng nhập

| Field | Value |
|---|---|
| Screen ID | S-F04-01 |
| Screen name | Đăng nhập (Sign in) |
| Actors | Hospital Staff; NBC Blood Storage and Distribution Department; NBC Forecasting Analyst; NBC Operations |
| Priority | Must |
| Feature | F-04 — Access & Authorization |
| Use cases / requirements | UC-06, UC-12 · FR-04-01, FR-04-02; related FR-04-03 and BR-06 |
| Sequence diagrams | SD-UC-06 v2.1; SD-UC-12 (reconstructed draft — confirm against the original if it is recovered) |
| Activity diagrams | Not needed for UC-06 and UC-12: sign-in is the same shared step in every usage flow and contains no business decision (`activity-index.md`) |
| Usage flow | First authentication step for the four actors; UC-06 for Hospital Staff and UC-12 for NBC users (`usage-flow.md` v2.3) |
| Figma file | [NBSP — Hospital Staff screens](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=41-168) |
| Figma frames | 8 states: `41:168`, `41:197`, `41:225`, `41:253`, `41:281`, `41:310`, `41:338`, `141:252`; numbered references: `141:320`, `141:402`, `141:486`, `141:571`, `141:667`, `141:759`, `141:851` |
| Frame size | 1440 × 1024 px, desktop, 1× (`ui-conventions.md` §2.1) |
| Version | v1.1 — 05/12/2026 |
| Status | Revised draft — business-flow alignment complete; design-token and copy decisions remain open |

## 1. Purpose and entry conditions

**Purpose.** Authenticate a Hospital Staff or NBC user and establish a session with the correct organisation, role and data scope. This is one shared screen for all four actors; the account category determines which sign-in use case is invoked.

**Shown when:**
- A user opens NBSP without an authenticated session.
- An existing session has expired.
- A signed-out user follows an email or alert link to a protected NBSP screen.

**Account categories:**
- **Bệnh viện** — invokes UC-06 / FR-04-01.
- **Trung tâm Máu QG** — invokes UC-12 / FR-04-02. This is the NBC organisation category, not a separate role selector. The authenticated account determines whether the user is in the NBC Blood Storage and Distribution Department, NBC Forecasting Analyst or NBC Operations.

**Exit condition.** Leave this screen only after the backend confirms authentication and creates the session. Open the requested internal screen when the sign-in originated from a supported email/alert link; otherwise open the home screen assigned to the authenticated role (section 5). Never display protected workspace data before authentication.

**Out of scope for release 1.** No self-registration or self-service password-recovery screen. Accounts and password resets are administered by the NBSP administrator through the administrator script (ADR-002 r3 is Proposed; W1 FR-04-02-BE). No MFA flow is specified in the current release-1 requirements. Do not add controls for these flows to this screen.

## 2. Figma mockup and states

The current Figma file contains eight S-F04-01 state frames. All eight are 1440 × 1024 px. The Figma frame IDs below are the current design references; the older PNGs in the repository represent the earlier five-state draft and must be re-exported before handover.

| # | State | Figma frame | Numbered reference | Description |
|---|---|---|---|---|
| 1 | Empty — no account category selected | [41:168](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=41-168) | [141:402](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=141-402) | Both categories unselected; fields empty; submit disabled with the hint "Chọn loại tài khoản để tiếp tục." |
| 2 | Hospital selected — entering credentials | [41:197](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=41-197) | Reuse inventory numbering in 141:320 | Hospital category selected; hospital-style username shown; password partially entered/masked. |
| 3 | NBC selected — credentials filled | [41:225](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=41-225) | [141:320](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=141-320) | NBC category selected; NBC-style username and masked password filled; submit enabled. |
| 4 | Validation error — required fields missing | [41:253](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=41-253) | [141:571](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=141-571) | Hospital selected; both required fields empty; inline field errors and invalid borders. |
| 5 | Sign-in failed | [41:281](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=41-281) | [141:667](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=141-667) | Generic authentication-failure banner; category and username retained; password cleared. |
| 6 | Loading | [41:310](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=41-310) | [141:486](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=141-486) | Controls disabled while the backend verifies credentials; submit shows "Đang đăng nhập…". |
| 7 | Session expired — verification email deep link | [41:338](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=41-338) | [141:759](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=141-759) | Context banner says the session expired and explains that re-authentication will reopen the NBC verification request. |
| 8 | Connection unavailable | [141:252](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=141-252) | [141:851](https://www.figma.com/design/oR1xULg2oLdGezDpqdwhdz/NBSP-Hospital-Staff-screens?node-id=141-851) | Connection/status banner; do not claim that sign-in succeeded or failed until the server result is known. The current Figma copy needs revision (section 9). |

**Layout.** Two-part composition: a dark-green brand panel on the left and a white sign-in card on the right over the page background. No sidebar or top bar. Use the project font, colour, input and message conventions. The brand subtitle in the current Figma is "Chuỗi cung ứng máu", consistent with `ui-conventions.md` §1.1.

**Numbering.** The numbered Figma references map to the element inventory in section 3. The Hospital-selected entry state (frame `41:197`) has the same element structure as the data-filled numbered reference `141:320`; reuse that numbering rather than creating a different inventory. The status banner uses element 6 for its authentication-failure and connection-error variants; the session-expired context banner is element 16.

## 3. Element inventory

Vietnamese copy is written as it appears in the current Figma unless a correction is explicitly proposed in section 9.

### 3.1 Brand panel

| # | Element | Type | Content / data source | Required | Validation / behaviour |
|---|---|---|---|---|---|
| 1 | Brand | Logo and text | Static: "NBSP"; subtitle "Chuỗi cung ứng máu" | Yes | No input |
| 2 | Headline | Header | Static: "Nền tảng Chuỗi cung ứng Máu Quốc gia" | Yes | No input |
| 3 | Introduction | Text | Static: "Kết nối bệnh viện và Trung tâm Máu Quốc gia (NBC) trong yêu cầu cấp máu, theo dõi tồn kho và dự báo nhu cầu máu." | Yes | No input |

### 3.2 Sign-in card

| # | Element | Type | Content / data source | Required | Validation / behaviour |
|---|---|---|---|---|---|
| 4 | Card title | Header | "Đăng nhập" | Yes | No input |
| 5 | Subtitle | Text | "Chọn loại tài khoản, sau đó nhập thông tin đăng nhập." | Yes | No input |
| 6 | Status banner | Banner with icon; `role="alert"` | Variant A: title "Không thể đăng nhập"; body "Vui lòng kiểm tra thông tin tài khoản và thử lại." Variant B: connection-status copy (replace current Figma wording per section 9). | Conditional | Show after an authentication rejection or a connection outcome that cannot be confirmed. The connection variant must not imply authentication failure. |
| 7 | Account category | Label and two-card radio group | Label "Loại tài khoản *"; options: "Bệnh viện" / "Nhân viên bệnh viện" and "Trung tâm Máu QG" / "Trung tâm Máu Quốc gia: phân phối, dự báo, vận hành". Selected card has a check mark, stronger border and light-green background. | Yes | Exactly one selection. This selects UC-06 or UC-12; it does not select an individual NBC role. |
| 8 | Account name | Label and text input | Label "Email hoặc tên đăng nhập *"; field `signin.username`; placeholder "Nhập email hoặc tên đăng nhập". | Yes | Must not be empty. Trimming surrounding whitespace before validation is a proposed input rule; confirm consistently with the authentication implementation. |
| 9 | Password | Label and masked input | Label "Mật khẩu *"; field `signin.password`; placeholder "Nhập mật khẩu". | Yes | Must not be empty. Preserve the entered password exactly; do not trim or otherwise transform it. |
| 10 | Show / hide password | Icon button inside password field | Eye control; accessible name "Hiện mật khẩu" / "Ẩn mật khẩu"; `aria-pressed`. | No | Toggles masking. Disabled while sign-in is in progress. |
| 11 | Sign-in button | Primary button | "Đăng nhập"; loading label "Đang đăng nhập…" with spinner. | Yes | Disabled until an account category is selected and while a request is in progress. It remains actionable when a category is selected but required fields are empty, so the user can receive inline validation. |
| 12 | Disabled-button hint | Helper text | "Chọn loại tài khoản để tiếp tục." | Conditional | Show only while no account category is selected and the button is disabled for that reason. |
| 13 | Role note | Helper text | "Sau khi đăng nhập, NBSP mở màn hình theo vai trò của tài khoản." | Yes | Static |
| 14 | Field error messages | Inline text with error icon | Username: "Vui lòng nhập email hoặc tên đăng nhập." Password: "Vui lòng nhập mật khẩu." | Conditional | Show under the corresponding empty field after the user submits the form. Link each message to its field. |
| 15 | Invalid field marker | Input border / invalid state | Error border on the corresponding empty required field. | Conditional | Shown together with element 14; never rely on red colour alone. |
| 16 | Session-expired context banner | Informational banner with icon | Current Figma: title "Phiên làm việc đã hết hạn"; body "Đăng nhập lại để mở yêu cầu xác minh dữ liệu từ NBC." | Conditional | Show only when an existing session expired while the user was following a protected deep link. Keep the requested internal destination through re-authentication. Do not show this banner merely because a user is opening NBSP for the first time. |

## 4. States and triggers

| State | What the user sees | Trigger and system behaviour |
|---|---|---|
| Empty | No category selected; username and password empty; button disabled; element 12 visible. | Initial entry with no category selected. |
| Hospital selected / entering credentials | Hospital category selected; username/password can be entered; button enabled once a category is selected. | User selects "Bệnh viện". |
| NBC selected / credentials filled | NBC category selected; username and masked password filled; button enabled. | User selects "Trung tâm Máu QG" and enters credentials. The backend determines the specific NBC role from the account. |
| Validation error | No failure banner. Each empty required field has its own message and invalid border; selected category and non-empty field values are retained. | User submits after selecting a category but leaving username or password empty. No authentication request is sent. |
| Loading | Category cards, fields and eye control disabled; values retained; button shows spinner and "Đang đăng nhập…". | Client sends the credentials and waits for the backend. Prevent duplicate submissions. Announce the change to assistive technology. |
| Sign-in failed | Element 6 authentication variant; category and username retained; password cleared; user can retry. | Backend rejects invalid credentials, an account that is not Active, or an account that does not belong to the selected category / has no required NBC role. No session is created. |
| Connection unavailable / unknown result | Element 6 connection variant; do not show a success state or an authentication-failure state. | The client cannot determine the result because the connection fails or times out. Follow `ui-conventions.md` §4.1: ask the user to reload/check the current session state before trying again. |
| Session expired with deep link | Element 16 explains the expired session and the target task; account category/username may be prefilled as shown in Figma; password is blank. | User follows a protected link with an expired session. After successful authentication, return to the requested internal screen. The current prefilled username is a Figma example; confirm whether the application will reliably have this value. |
| Success | No separate success screen. Replace the sign-in screen with the appropriate home screen or the requested deep-link destination. | Only after the backend confirms the session and its role/scope. |

## 5. Interactions and navigation

### 5.1 Form interactions

| # | Element | User action | System response |
|---|---|---|---|
| 1 | Account category (7) | Click a card, or use radio-group keyboard controls. | Select exactly one category; clear the other selection; show the check mark and selected styling; enable the button; hide hint 12. |
| 2 | Account name (8) / password (9) | Enter text. | Update the corresponding field. Clear that field's validation message and invalid border when corrected. |
| 3 | Show / hide password (10) | Click. | Toggle masking without changing the password value. |
| 4 | Sign-in button (11) / Enter | Submit the form. | If username or password is empty, show elements 14–15 and send nothing. Otherwise enter Loading and send the credentials with the selected category / sign-in route. |
| 5 | Backend accepts credentials | Automatic. | Establish authenticated session with organisation, role and permitted data scope; open the requested internal destination if present, otherwise the role home screen in §5.2. |
| 6 | Backend rejects credentials | Automatic. | Create no session; show the generic authentication-failure banner; retain category and username; clear password; allow retry. |
| 7 | Connection result is unknown | Automatic. | Do not assume success or failure. Show the connection-status variant and instruct the user to reload/check the current session before retrying. |

### 5.2 Default home screen after successful sign-in

The role home screens below follow FR-04-01, FR-04-02 and the 04/12/2026 update in `screen-transition.md` (one home screen per role).

| Authenticated actor / role | Default destination | Reason |
|---|---|---|
| Hospital Staff | `S-F01-01` — Yêu cầu cấp máu | FR-04-01 explicitly names the blood request form as the default when no email link destination is present. |
| NBC Blood Storage and Distribution Department | `S-F01-03` — Hàng đợi yêu cầu | Dept home screen in `screen-transition.md`; inventory is reached through the menu or an alert link. |
| NBC Forecasting Analyst | `S-F03-02` — Rà soát dữ liệu nhu cầu | Analyst home screen in `screen-transition.md`. |
| NBC Operations | `S-F03-05` — Dự báo đã duyệt | Operations home screen in `screen-transition.md`. |

### 5.3 Return to a screen requested by an email / alert link

A valid internal destination takes precedence over the role home screen. The destination is retained through sign-in and opened only after the session is confirmed.

| Entry point | Actor / role | Destination after successful sign-in | Source |
|---|---|---|---|
| Verification request email from NBC | Hospital Staff | `S-F03-03` — Phản hồi yêu cầu xác minh | `usage-flow.md`; `screen-transition.md` |
| Verification result email (response or overdue result) | NBC Forecasting Analyst | `S-F03-02` — Rà soát dữ liệu nhu cầu, with the relevant record opened | `screen-transition.md`; AD-UC-14 |
| Draft-ready, draft-generation-failed or review-deadline reminder email | NBC Forecasting Analyst | `S-F03-04` — Xem xét & duyệt dự báo | `screen-transition.md`; FR-03-05, FR-03-06 |
| Forecast not published by review deadline email | NBC Operations | `S-F03-05` — Dự báo đã duyệt | `screen-transition.md`; FR-03-06, FR-03-07 |
| Below-threshold alert email | NBC Blood Storage and Distribution Department or NBC Operations | `S-F02-02` — Tổng quan tồn kho | `screen-transition.md`; FR-02-04 (Could) |

**Deep-link handling.** The destination must be a supported internal screen associated with the email/alert type and must still be authorised for the authenticated role. If the user is not authorised for that destination, do not expose its data; apply the role-authorisation behaviour in FR-04-03. Do not treat an arbitrary external URL as a post-login destination. This is an implementation safeguard, not a new business requirement.

Leaving the screen before submitting discards the locally entered values. No confirmation dialog is specified for this screen.

## 6. Screen-level rules

| Rule ID | Rule | Trace |
|---|---|---|
| SR-001 | Account category selects the authentication path: Hospital → UC-06 / FR-04-01; NBC → UC-12 / FR-04-02. | UC-06, UC-12; FR-04-01, FR-04-02 |
| SR-002 | A valid hospital sign-in creates a session scoped to that hospital. A valid NBC sign-in creates a session carrying the user's NBC role and department permissions. | FR-04-01, FR-04-02, FR-04-03, BR-06 |
| SR-003 | Invalid credentials, a non-Active account, or a mismatch between account category and account type / NBC role must not create a session. Show the same generic sign-in failure message for all these causes. | FR-04-01, FR-04-02; SD-UC-06 v2.1; SD-UC-12 |
| SR-004 | Do not show a signed-in state or protected data until the backend confirms the session. Disable controls during the pending request to prevent duplicate submissions. | FR-04-01, FR-04-02; UI conventions §4.1 |
| SR-005 | Password is masked by default. The password is cleared after a rejected sign-in; it is never repopulated from a previous attempt. | SD-UC-06; shared-screen behaviour |
| SR-006 | Release 1 has no self-registration or self-service password reset screen. Account creation, deactivation and password reset are performed by the NBSP administrator script. MFA is not specified by the current release-1 sources. | ADR-002 r3 (Proposed); W1 FR-04-02-BE; W0 Table 3 |
| SR-007 | Never communicate a state by colour alone. A selected category has a check mark and border; field errors have text and an icon; status banners have text and an icon. | UI conventions §5 |
| SR-008 | After authentication initiated by a supported email/alert link, return to that internal destination rather than the role home screen. | FR-04-01, FR-04-02; `screen-transition.md` |
| SR-009 | Enforce role and organisation scope on every protected screen and data request after sign-in; the sign-in screen itself does not grant permissions based solely on the selected category. | FR-04-03 |

## 7. Linked requirements

| Requirement | Responsibility of S-F04-01 |
|---|---|
| FR-04-01 | Collect hospital credentials; authenticate only an Active hospital account; create a hospital-scoped session; show one generic failure message on rejection; open the requested email destination or default `S-F01-01`. |
| FR-04-02 | Collect NBC credentials; authenticate only an Active account with an NBC role; create a session with role and department permissions; show one generic failure message on rejection; open the requested email destination or the role home screen. The administrator script has no screen in release 1. |
| FR-04-03 | Related enforcement requirement: after sign-in, permit only actions and data scopes authorised for the user's role and organisation. This is enforced across protected functions, not by the sign-in UI alone. |
| BR-06 | Hospital data is scoped to the authenticated hospital; the session must carry the correct hospital identity. |

## 8. Responsive and accessibility notes

- Standard frame: 1440 × 1024 px desktop. Mobile/narrow layouts are outside release 1 (`ui-conventions.md` §2.1).
- Every field has a persistent visible label; placeholders do not replace labels. Required fields use `*`.
- Account category is a single `radiogroup`; keyboard users can move between the two options with arrow keys. Use native radio semantics where possible.
- Tab order: account category → account name → password → show/hide password → sign-in button.
- Enter submits the form. Space/Enter activate the focused radio/button as appropriate. Show a visible focus indicator.
- Use `autocomplete="username"` and `autocomplete="current-password"`.
- Associate inline errors with their inputs (`aria-invalid`, `aria-describedby`). The status banner uses `role="alert"`; loading updates are announced with `aria-live="polite"`.
- The password toggle has a changing accessible name ("Hiện mật khẩu" / "Ẩn mật khẩu") and `aria-pressed`.
- Do not rely on colour alone for selected, disabled, error or status states.
- Contrast: normal text ≥ 4.5:1; icons and component boundaries ≥ 3:1 against adjacent backgrounds (`ui-conventions.md` §5). Current `color/border-strong` is not yet defined, so the final input/card border values cannot be approved until OQ-08 is resolved.
- Body text should remain approximately 14–16 px; helper text may use 12–13 px (`ui-conventions.md` §6). Do not shrink text to force content into the frame.

## 9. Corrections required in Figma / design system

| Priority | Figma item | Finding | Required correction |
|---|---|---|---|
| High | State 08 — connection unavailable (`141:252`) | Current copy "Chưa thể kết nối tới hệ thống / Vui lòng thử lại sau." does not follow the unknown-result rule in `ui-conventions.md` §4.1, which says not to claim success/failure and to reload/check current status before retrying. | Replace with: **"Chưa thể xác định kết quả đăng nhập. Vui lòng tải lại trang để kiểm tra trạng thái phiên trước khi thử lại."** Keep it distinct from the authentication-failure copy. |
| High | Element numbering in state 08 (`141:851`) | The banner is numbered 6, which is also used for authentication failure. | This is acceptable only if inventory element 6 is explicitly a shared status-banner component with separate variants, as defined in this revision. Keep the same number only if the Figma component is genuinely shared; otherwise introduce a separate number and renumber all affected references. |
| High | Session-expired state (`41:338`, `141:759`) | This state is absent from the old Markdown spec. The current banner names a verification request from NBC. | Keep element 16 in the inventory and specify that the return destination survives re-authentication. Show the banner only for an actually expired session, not every first-time signed-out visit. Confirm whether pre-filling the username is supported by the application. |
| High | Numbered references and exported PNGs | The repository still has the previous five-state image set. It does not represent all eight current Figma states. | Re-export all eight current states and their numbered references. Ensure state 02 is covered by the common inventory numbering or add a numbered variant if the reviewer requires one per state. Update the `img/` links only after the files are committed. |
| High | Input and unselected-category borders | `color/border` (`#DCE5DE`) is too light for a component boundary under the 3:1 requirement in `ui-conventions.md` §5. `color/border-strong` remains undefined. | Use a measured ≥3:1 border colour for input and unselected-card boundaries, then approve it as `color/border-strong` in the shared UI conventions. Do not silently treat the proposed `#7F9387` as an approved token. |
| Medium | Disabled button and disabled controls | `color/disabled-bg` remains undefined in `ui-conventions.md` §6. | Agree and define the disabled-state token centrally; apply it consistently to the button and loading/disabled controls. |
| Medium | Error message library | `ui-conventions.md` §4.2 contains the generic failed-sign-in copy but not the two inline required-field messages or the connection-unknown message. | Add the two inline validation strings and the revised connection-unknown string to the shared message library. |
| Resolved | Brand subtitle | Earlier PNGs showed "National Blood Supply Chain Platform"; current Figma uses "Chuỗi cung ứng máu", matching `ui-conventions.md` §1.1. | No change required in current Figma. |
| Resolved | Example credentials | The old spec mixed the NBC category with a hospital-looking email. Current Figma separates a hospital example (`benhvien@abc.com`) and an NBC example (`tran.thi.b`). | Keep the two examples in their corresponding states. Use obviously fictitious demo values only. |

## 10. Open questions and decisions

| # | Question / issue | Status | Required owner / next step |
|---|---|---|---|
| 1 | Which home screen opens after sign-in for each NBC role? | **Resolved 04/12/2026** in `screen-transition.md`: Dept → `S-F01-03`; Forecasting Analyst → `S-F03-02`; NBC Operations → `S-F03-05`. Hospital Staff → `S-F01-01` under FR-04-01. | No longer an open question in this spec. Keep the role-home table in §5.2 aligned with `screen-transition.md`. |
| 2 | Does the account lock after repeated failures, and what are the limits? | **Partially open.** ADR-002 r3 proposes account locking after repeated failures, with limits as configuration values (NFR-05); r3 is marked Proposed. `activity-index.md` lists Locked as Proposed. FR-04-01/02 require the account to be Active. | Do not invent a retry count, duration or lockout UI. Confirm the ADR/NFR decision with the architecture owner. Until then, a non-Active/Locked account receives the same generic failure message. |
| 3 | Which messages are missing from the shared message library? | **Open.** Inline required-field messages and the connection-unknown message are not in `ui-conventions.md` §4.2. | Add and approve the copy in the shared UI conventions, then keep this screen spec consistent with it. |
| 4 | What are the approved values for `color/border-strong` and `color/disabled-bg`? | **Open — OQ-08** in `ui-conventions.md`. | Approve measured values centrally before visual handover. |

## 11. Completion checklist

- [x] Screen ID, actor list, use cases and linked FRs match the current project sources.
- [x] The shared screen distinguishes the Hospital and NBC authentication paths without asking NBC users to select an individual role.
- [x] Eight current Figma states are identified and linked.
- [x] Every current visible state has a corresponding behaviour description; success has no separate screen.
- [x] Role-home destinations follow the 04/12/2026 `screen-transition.md` update.
- [x] Email/alert deep-link destinations are listed and return after successful authentication.
- [x] Active-account requirements and generic failure behaviour are aligned with FR-04-01, FR-04-02 and the sequence diagrams.
- [x] Each input has a validation rule; the submit-button behaviour distinguishes category selection from required-field validation.
- [ ] All eight state images and numbered references are exported from current Figma and committed to the repository.
- [ ] `color/border-strong` and `color/disabled-bg` are approved and applied consistently.
- [ ] Inline validation and connection-unknown messages are added to `ui-conventions.md` §4.2.
- [ ] The account-locking proposal in ADR-002 r3 / NFR-05 is confirmed by the architecture owner.
- [ ] Contrast, focus, keyboard interaction and assistive-technology announcements are checked against the final Figma export.
