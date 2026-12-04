# Screen Transition Diagram: NBSP (National Blood Supply Chain Platform)

> DBIZ2 Group C. Draft. Screen IDs follow `screen-list.md` (12 screens; Sign in is `S-F04-01`; `S-F03-01` withdrawn and merged into `S-F02-01`) and `usage-flow.md` (v2.4: Hospital Staff Flow 2 "Record blood usage and planned blood demand" on one screen, `S-F02-01`; the verification flow is Hospital Staff Flow 3).

Each role has one home screen after sign-in (FR-04-01, FR-04-02; `screen-list.md`): Hospital Staff `S-F01-01`, NBC Blood Storage and Distribution Department `S-F01-03`, NBC Forecasting Analyst `S-F03-02`, NBC Operations `S-F03-05`. A sign-in started from an email link opens the screen of that link instead. The "Navigation bar" node stands for the menu that is available on every screen of that actor, and each arrow from it is a menu item. Hospital Staff menu labels follow the `S-F01-01` spec (element 2).

## 1. Hospital Staff

```mermaid
flowchart LR
  entry(["Opens NBSP"])
  notif(["Verification request email from NBC"])
  nav(["Navigation bar<br>on every screen"])
  S04_01["S-F04-01<br>Sign in"]
  S01_01["S-F01-01<br>Blood request form"]
  S01_02["S-F01-02<br>Shipment details"]
  S02_01["S-F02-01<br>Blood usage and demand record"]
  S02_02["S-F02-02<br>Inventory dashboard"]
  S03_03["S-F03-03<br>Verification response"]
  entry --> S04_01
  S04_01 -->|"signed in (home)"| S01_01
  S01_01 -->|"[request submitted] Xem chi tiết lô hàng"| S01_02
  S01_02 -->|"Request blood"| S01_01
  nav -->|"Yêu cầu cấp máu"| S01_01
  nav -->|"Chi tiết lô hàng"| S01_02
  nav -->|"Sử dụng & nhu cầu máu"| S02_01
  nav -->|"Tổng quan tồn kho"| S02_02
  nav -->|"Phản hồi xác minh"| S03_03
  S02_01 -->|"[saved] Xem tổng quan tồn kho"| S02_02
  notif -->|"[signed in]"| S03_03
  notif -->|"[session expired]"| S04_01
  S04_01 -->|"[came from a verification email] signed in"| S03_03
```

Main task "order blood" (Flow 1): S-F01-01 → S-F01-02. One step from the home screen; confirming that the blood arrived is an action on S-F01-02. S-F01-02 lists the hospital's requests with their status, so a Not approved request and its reason are seen there through the menu "Chi tiết lô hàng"; no message is sent to the hospital.

Task "record blood usage and planned blood demand" (Flow 2): the staff member opens S-F02-01 from the menu and chooses the tab: "Sử dụng máu" (UC-04), "Nhu cầu theo kế hoạch" (UC-05) or "Số dư đầu kỳ / Kiểm kê" (FR-02-07). The decision "What to record?" is the choice of tab and the loop "More to record?" stays on the same screen, so Flow 2 needs no arrow between screens.

Task "respond to a verification request" (Flow 3) exists only when FR-03-04 (Could) is delivered; otherwise the menu item "Phản hồi xác minh" is not shown.

## 2. NBC Blood Storage and Distribution Department

```mermaid
flowchart LR
  entry(["Opens NBSP"])
  alert(["Below-threshold alert email<br>(FR-02-04, Could)"])
  nav(["Navigation bar<br>on every screen"])
  S04_01["S-F04-01<br>Sign in"]
  S01_03["S-F01-03<br>Request queue"]
  S01_04["S-F01-04<br>Order review and dispatch"]
  S02_02["S-F02-02<br>Inventory dashboard"]
  S02_03["S-F02-03<br>Near-expiry units"]
  entry --> S04_01
  S04_01 -->|"signed in (home)"| S01_03
  S01_03 -->|"opens a request"| S01_04
  S01_04 -->|"[dispatched, not approved, or left Pending with the reason] Back to queue"| S01_03
  S01_03 -->|"Check stock"| S02_02
  S02_02 -->|"Back to queue"| S01_03
  S02_02 -->|"Near-expiry units"| S02_03
  S02_03 -->|"back"| S02_02
  nav -->|"Requests"| S01_03
  nav -->|"Inventory"| S02_02
  nav -->|"Near-expiry units"| S02_03
  alert -->|"[signed in]"| S02_02
  alert -->|"[session expired]"| S04_01
  S04_01 -->|"[came from an alert] signed in"| S02_02
```

Main task "dispatch a blood order": S-F01-03 → S-F01-04. One step from the home screen. After the dispatch the Dept issues the units in the Blood Management Software, outside NBSP (ADR-003); that step has no screen.

## 3. NBC Forecasting Analyst

```mermaid
flowchart LR
    ENTRY(["Opens NBSP"])
    NOTICE(["Email: draft ready, draft could not be generated,<br>or review-deadline reminder"])
    VERIFY(["Email: verification result (response or no response)"])

    S_F04_01["S-F04-01<br>Sign in"]
    S_F03_02["S-F03-02<br>Demand Data Review"]
    S_F03_04["S-F03-04<br>Forecast Review and Approval"]

    ENTRY -->|"No active session"| S_F04_01
    ENTRY -->|"Active session (home)"| S_F03_02

    S_F04_01 -->|"Signed in (home)"| S_F03_02

    S_F03_02 -->|"Menu: Forecast"| S_F03_04
    S_F03_04 -->|"Menu: Demand data"| S_F03_02

    NOTICE -->|"Open with active session"| S_F03_04
    NOTICE -->|"Sign in required"| S_F04_01
    VERIFY -->|"Open with active session"| S_F03_02
    VERIFY -->|"Sign in required"| S_F04_01

```

On S-F03-02 the analyst records the validation decision or sends a data-verification request (only when FR-03-04 is delivered). The request leaves NBSP as an email to the hospital and enters the Hospital Staff diagram at S-F03-03 (see section 1, Hospital Staff Flow 3); it is not an arrow here. A sign-in started from an email opens the screen of that email, not the home screen.

## 4. NBC Operations

```mermaid
flowchart LR
  entry(["Opens NBSP"])
  alert(["Below-threshold alert email<br>(FR-02-04, Could)"])
  late(["Email: forecast not published<br>by the review deadline"])
  S04_01["S-F04-01<br>Sign in"]
  S03_05["S-F03-05<br>Validated forecast"]
  S02_02["S-F02-02<br>Inventory dashboard"]
  entry --> S04_01
  S04_01 -->|"signed in (home)"| S03_05
  S03_05 -->|"Menu: Inventory"| S02_02
  S02_02 -->|"Menu: Forecast"| S03_05
  alert -->|"[signed in]"| S02_02
  alert -->|"[session expired]"| S04_01
  S04_01 -->|"[came from an alert] signed in"| S02_02
  late -->|"[signed in]"| S03_05
  late -->|"[session expired]"| S04_01
```

NBC Operations shares S-F02-02 with the Dept (decided 2026-11-06); the screen is owned in section 2. The alert (UC-11) is a notification with no screen of its own, so the entry point "Below-threshold alert received" leads to S-F02-02. The review-deadline notice (FR-03-06) leads to S-F03-05, which shows the last approved forecast of an earlier period, labelled as such, while the new one is not published (FR-03-07).

## Checks

- Every screen in the Screen List appears: yes (12 of 12; S-F03-01 is withdrawn).
- Every screen reachable from an entry point: yes (menu items and email or alert links count as entry points).
- No dead ends: yes. Every screen has the main menu; the screens with no other arrow out (S-F01-04 returns to the queue, S-F03-03 and S-F03-05 end their task) are left through the menu.
- One home screen per role, as in `screen-list.md` and the S-F04-01 spec (interactions 5 to 8).
- Usage-flow paths: every arrow of the flows of the four actors in [usage-flow.md](usage-flow.md) (v2.4, Hospital Staff has 3 flows) has a path (table below).
- Sign in is shared by all actors; signed-out users who open an email or alert link see S-F04-01 first and then return to the screen they asked for (screen-level rule in S-F04-01).
- Screens shared by several actors (S-F04-01, S-F02-02) appear in each actor's diagram.

## Usage-flow paths

| Actor | Flow | Usage-flow arrow | Path on this diagram |
|---|---|---|---|
| Hospital Staff | Flow 1 | UC-06 to UC-01 | S-F04-01 Sign in → S-F01-01 Blood request form ("signed in (home)") |
| Hospital Staff | Flow 1 | UC-01 to UC-02 | S-F01-01 → S-F01-02 Shipment details ("[request submitted] Xem chi tiết lô hàng") |
| Hospital Staff | Flow 1 | UC-02 to UC-03 | Same screen: S-F01-02 Shipment details (confirm blood received) |
| Hospital Staff | Flow 2 | UC-06 to UC-04 ("usage") | S-F04-01 → S-F01-01, then menu "Sử dụng & nhu cầu máu" → S-F02-01, tab "Sử dụng máu" |
| Hospital Staff | Flow 2 | UC-06 to UC-05 ("planned demand") | S-F04-01 → S-F01-01, then menu "Sử dụng & nhu cầu máu" → S-F02-01, tab "Nhu cầu theo kế hoạch" |
| Hospital Staff | Flow 2 | UC-04 to UC-05 and UC-05 to UC-04 ("More to record?" yes) | Same screen S-F02-01: change of tab |
| Hospital Staff | Flow 3 | UC-06 to UC-14 | Entry point "Verification request email from NBC" → S-F03-03 Verification response (after S-F04-01 when signed out) |
| NBC Dept | Flow 1 | UC-12 to UC-07 | S-F04-01 Sign in → S-F01-03 Request queue ("signed in (home)") |
| NBC Dept | Flow 1 | UC-07 to UC-08 | S-F01-03 → S-F01-04 Order review and dispatch ("opens a request") |
| NBC Dept | Flow 1 | UC-07 to UC-09 | S-F01-03 → S-F02-02 Inventory dashboard ("Check stock") |
| NBC Dept | Flow 1 | UC-09 to UC-08 | S-F02-02 → S-F01-03 ("Back to queue") → S-F01-04 |
| NBC Dept | Flow 1 | UC-08 to UC-07 | S-F01-04 → S-F01-03 ("Back to queue") |
| NBC Dept | Flow 2 | UC-12 to UC-09 | S-F04-01 → S-F01-03 (home), then menu "Inventory" → S-F02-02 |
| NBC Dept | Flow 2 | UC-09 to UC-10 | S-F02-02 → S-F02-03 Near-expiry units ("Near-expiry units") |
| NBC Dept | Flow 2 | UC-09 or UC-10 to Flow 1 | S-F02-02 → S-F01-03 ("Back to queue"), or S-F02-03 → menu "Requests" |
| NBC Dept | Flow 2 | alert (UC-11) to UC-09 | Entry point "Below-threshold alert received" (a notification, no screen; FR-02-04, Could) → S-F02-02 Inventory dashboard |
| NBC Forecasting Analyst | Flow 1 | UC-12 to UC-13 | S-F04-01 Sign in → S-F03-02 Demand data review ("Signed in (home)") |
| NBC Forecasting Analyst | Flow 1 | UC-14 result to UC-13 | Entry point "Email: verification result" (response or no response, AD-UC-14 s3, ADR-006) → S-F03-02 with the record opened (after S-F04-01 when signed out) |
| NBC Forecasting Analyst | Flow 2 | UC-12 to UC-15 | S-F04-01 → S-F03-02 (home), then menu "Forecast" → S-F03-04; or entry point "Email: draft ready, draft could not be generated, or review-deadline reminder" → S-F03-04 (after S-F04-01 when signed out) |
| NBC Forecasting Analyst | — | UC-13 and UC-15 | Not joined by an arrow in the usage flow (asynchronous handoff); on the diagram the menu arrows between S-F03-02 and S-F03-04 are only navigation |
| NBC Operations | Flow 1 | UC-12 to UC-16 | S-F04-01 → S-F03-05 Validated forecast ("signed in (home)"); or entry point "Email: forecast not published by the review deadline" → S-F03-05 |
| NBC Operations | Flow 2 | UC-12 to UC-09 | S-F04-01 → S-F03-05 (home), then menu "Inventory" → S-F02-02 |
| NBC Operations | Flow 2 | alert (UC-11) to UC-09 | Entry point "Below-threshold alert received" (a notification, no screen; FR-02-04, Could) → S-F02-02 |

The Hospital Staff diagram has 6 screens and the Dept diagram has 5, so one diagram per actor stays readable; the actors share Sign in and the dashboard.

## Change log

| Date | Change | Why |
|---|---|---|
| 04/12/2026 | S-F03-01 and its two arrows removed; S-F02-01 covers usage, planned demand and opening balance / stock count as tabs; Hospital Staff menu labels from the S-F01-01 spec | Team decision of 21/11/2026, S-F02-01 spec v2.0 open question 12 |
| 04/12/2026 | One home screen per role; the "no home screen" assumption and the choice of screen after sign-in removed; Dept diagram gets a navigation bar node | FR-04-01, FR-04-02; S-F04-01 spec interactions 5 to 8 |
| 04/12/2026 | New email entry points: draft could not be generated and review-deadline reminder (Analyst, S-F03-04); forecast not published by the review deadline (NBC Operations, S-F03-05); alert emails marked Could | W1 FR-03-05, FR-03-06; Context Diagram v4.2; W4 FR-02-04 |
