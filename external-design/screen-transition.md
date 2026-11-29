# Screen Transition Diagram: NBSP (National Blood Supply Chain Platform)

> DBIZ2 Group C. Draft. Screen IDs follow `screen-list.md` (12 screens; Sign in is `S-F04-01`) and the merged `usage-flow.md` (v2.3: Hospital Staff Flow 2 "Record usage" and Flow 3 "Log surgical schedules" merged into Flow 2 "Record blood usage and planned blood demand"; the verification flow is now Hospital Staff Flow 3).

NBSP has no home screen in the screen list, so each diagram has a "Main menu" node. It stands for the navigation bar that is available on every screen of that actor, and each arrow from it is a menu item. This is an assumption to confirm with the team.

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
  S03_02["S-F03-02<br>Verification response"]
  entry --> S04_01
  S04_01 -->|"signed in (first screen)"| S01_01
  S01_01 -->|"[request submitted] View shipment"| S01_02
  S01_02 -->|"Request blood"| S01_01
  nav -->|"Request blood"| S01_01
  nav -->|"Shipments"| S01_02
  nav -->|"Usage & demand"| S02_01
  nav -->|"Inventory"| S02_02
  nav -->|"Verification requests"| S03_02
  S02_01 -->|"[usage saved] View inventory"| S02_02
  notif -->|"[signed in]"| S03_02
  notif -->|"[session expired]"| S04_01
  S04_01 -->|"[came from a verification email] signed in"| S03_02
```

Main task "order blood" (Flow 1): S-F01-01 → S-F01-02. One step from the start screen; confirming that the blood arrived is an action on S-F01-02. S-F01-02 lists the hospital's requests with their status, so a Not approved request and its reason are seen there through the menu "Shipments"; no message is sent to the hospital.

Task "record blood usage and planned blood demand" (Flow 2): the staff member opens S-F02-01 from the menu "Usage & demand" and chooses the tab for what there is to record ("Sử dụng máu" for UC-04, "Nhu cầu theo kế hoạch" for UC-05). The decision "What to record?" is the choice of tab and the "More to record?" loop stays on the same screen, so it needs no extra screen. former S-F03-01 "Blood demand log" no longer exists: it was merged into S-F02-01 (S-F02-01 v2.0).

## 2. NBC Blood Storage and Distribution Department

```mermaid
flowchart LR
  entry(["Opens NBSP"])
  alert(["Below-threshold alert email"])
  S04_01["S-F04-01<br>Sign in"]
  S01_03["S-F01-03<br>Request queue"]
  S01_04["S-F01-04<br>Order review and dispatch"]
  S02_02["S-F02-02<br>Inventory dashboard"]
  S02_03["S-F02-03<br>Near-expiry units"]
  entry --> S04_01
  S04_01 -->|"signed in, to fulfil requests"| S01_03
  S04_01 -->|"signed in, to check stock"| S02_02
  S01_03 -->|"opens a request"| S01_04
  S01_04 -->|"[dispatched, not approved, or left Pending with the reason] Back to queue"| S01_03
  S01_03 -->|"Check stock"| S02_02
  S02_02 -->|"Back to queue"| S01_03
  S02_02 -->|"Near-expiry units"| S02_03
  S02_03 -->|"back"| S02_02
  S02_03 -->|"Menu: Requests"| S01_03
  alert -->|"[signed in]"| S02_02
  alert -->|"[session expired]"| S04_01
  S04_01 -->|"[came from an alert] signed in"| S02_02
```

Main task "dispatch a blood order": S-F01-03 → S-F01-04. Two screens from the start screen.

## 3. NBC Forecasting Analyst

```mermaid
flowchart LR
    ENTRY(["Opens NBSP"])
    NOTICE(["Email: forecast draft ready"])

    S_F04_01["S-F04-01<br>Sign in"]
    S_F03_02["S-F03-01<br>Demand Data Review"]
    S_F03_04["S-F03-03<br>Forecast Review and Approval"]

    ENTRY -->|"No active session"| S_F04_01
    ENTRY -->|"Active session: Demand data"| S_F03_02
    ENTRY -->|"Active session: Forecast"| S_F03_04

    S_F04_01 -->|"Signed in: Select Demand data"| S_F03_02
    S_F04_01 -->|"Signed in: Select Forecast"| S_F03_04

    S_F03_02 -->|"Menu: Forecast"| S_F03_04
    S_F03_04 -->|"Menu: Demand data"| S_F03_02

    NOTICE -->|"Open with active session"| S_F03_04
    NOTICE -->|"Sign in required"| S_F04_01

```

On S-F03-01 the analyst records the validation decision or sends a data-verification request. The request leaves NBSP as an email to the hospital and enters the Hospital Staff diagram at S-F03-02 (see section 1, Hospital Staff Flow 3); it is not an arrow here.

## 4. NBC Operations

```mermaid
flowchart LR
  entry(["Opens NBSP"])
  alert(["Below-threshold alert email"])
  S04_01["S-F04-01<br>Sign in"]
  S03_04["S-F03-04<br>Validated forecast"]
  S02_02["S-F02-02<br>Inventory dashboard"]
  entry --> S04_01
  S04_01 -->|"signed in, to view the forecast"| S03_04
  S04_01 -->|"signed in, to check stock"| S02_02
  S03_04 -->|"Menu: Inventory"| S02_02
  S02_02 -->|"Menu: Forecast"| S03_04
  alert -->|"[signed in]"| S02_02
  alert -->|"[session expired]"| S04_01
  S04_01 -->|"[came from an alert] signed in"| S02_02
```

NBC Operations shares S-F02-02 with the Dept (decided 2026-11-06); the screen is owned in section 2. The alert (UC-11) is a notification with no screen of its own, so the entry point "Below-threshold alert received" leads to S-F02-02.

## Checks

- Every screen in the Screen List appears: yes (13 of 13).
- Every screen reachable from an entry point: yes (menu items and email or alert links count as entry points).
- No dead ends: yes. Every screen has the main menu; the screens with no other arrow out (S-F01-04 returns to the queue, S-F03-02 and S-F03-04 end their task) are left through the menu.
- Usage-flow paths: every arrow of the flows of the four actors in [usage-flow.md](usage-flow.md) (v2.3, Hospital Staff has 3 flows) has a path (table below).
- Sign in is shared by all actors; signed-out users who open an email or alert link see S-F04-01 first and then return to the screen they asked for (screen-level rule in S-F04-01).
- Screens shared by several actors (S-F04-01, S-F02-02) appear in each actor's diagram.

## Usage-flow paths

| Actor | Flow | Usage-flow arrow | Path on this diagram |
|---|---|---|---|
| Hospital Staff | Flow 1 | UC-06 to UC-01 | S-F04-01 Sign in → S-F01-01 Blood request form ("signed in") |
| Hospital Staff | Flow 1 | UC-01 to UC-02 | S-F01-01 → S-F01-02 Shipment details ("[request submitted] View shipment") |
| Hospital Staff | Flow 1 | UC-02 to UC-03 | Same screen: S-F01-02 Shipment details (confirm blood received) |
| Hospital Staff | Flow 2 | UC-06 to UC-04 ("usage") | S-F04-01 → S-F01-01, then menu "Usage & demand" → S-F02-01, tab "Sử dụng máu" |
| Hospital Staff | Flow 2 | UC-06 to UC-05 ("planned demand") | S-F04-01 → S-F01-01, then menu "Usage & demand" → S-F02-01, tab "Nhu cầu theo kế hoạch" |
| Hospital Staff | Flow 2 | UC-04 to UC-05 ("More to record?" yes) | Same screen S-F02-01: tab "Nhu cầu theo kế hoạch", or the button "Ghi nhận nhu cầu theo kế hoạch" after a usage save |
| Hospital Staff | Flow 2 | UC-05 to UC-04 ("More to record?" yes) | Same screen S-F02-01: tab "Sử dụng máu" |
| Hospital Staff | Flow 3 | UC-06 to UC-14 | Entry point "Verification request email from NBC" → S-F03-02 Verification response (after S-F04-01 when signed out) |
| NBC Dept | Flow 1 | UC-12 to UC-07 | S-F04-01 Sign in → S-F01-03 Request queue ("signed in, to fulfil requests") |
| NBC Dept | Flow 1 | UC-07 to UC-08 | S-F01-03 → S-F01-04 Order review and dispatch ("opens a request") |
| NBC Dept | Flow 1 | UC-07 to UC-09 | S-F01-03 → S-F02-02 Inventory dashboard ("Check stock") |
| NBC Dept | Flow 1 | UC-09 to UC-08 | S-F02-02 → S-F01-03 ("Back to queue") → S-F01-04 |
| NBC Dept | Flow 1 | UC-08 to UC-07 | S-F01-04 → S-F01-03 ("Back to queue") |
| NBC Dept | Flow 2 | UC-12 to UC-09 | S-F04-01 → S-F02-02 ("signed in, to check stock") |
| NBC Dept | Flow 2 | UC-09 to UC-10 | S-F02-02 → S-F02-03 Near-expiry units ("Near-expiry units") |
| NBC Dept | Flow 2 | UC-09 or UC-10 to Flow 1 | S-F02-02 → S-F01-03 ("Back to queue"), or S-F02-03 → menu "Requests" |
| NBC Dept | Flow 2 | alert (UC-11) to UC-09 | Entry point "Below-threshold alert received" (a notification, no screen) → S-F02-02 Inventory dashboard |
| NBC Forecasting Analyst | Flow 1 | UC-12 to UC-13 | S-F04-01 Sign in → S-F03-01 Demand data review ("Signed in: Select Demand data") |
| NBC Forecasting Analyst | Flow 2 | UC-12 to UC-15 | S-F04-01 → S-F03-03 Forecast review and approval ("Signed in: Select Forecast"); or entry point "Email: forecast draft ready" → S-F03-03 (after S-F04-01 when signed out) |
| NBC Forecasting Analyst | — | UC-13 and UC-15 | Not joined by an arrow in the usage flow (asynchronous handoff); on the diagram the menu arrows between S-F03-01 and S-F03-03 are only navigation |
| NBC Operations | Flow 1 | UC-12 to UC-16 | S-F04-01 → S-F03-04 Validated forecast ("signed in, to view the forecast") |
| NBC Operations | Flow 2 | UC-12 to UC-09 | S-F04-01 → S-F02-02 Inventory dashboard ("signed in, to check stock") |
| NBC Operations | Flow 2 | alert (UC-11) to UC-09 | Entry point "Below-threshold alert received" (a notification, no screen) → S-F02-02 |

The Hospital Staff diagram has 7 screens and the Dept diagram has 5, so one diagram per actor stays readable; the actors share Sign in and the dashboard.
