# Activity Diagram: AD-UC-14 Respond to Data Verification Request

| Field | Value |
|---|---|
| AD ID | `AD-UC-14` |
| Use case | `UC-14 Respond to Data Verification Request` (extends UC-13) |
| Feature | `F-03 Clinical Demand & Forecasting` (W0 Table 2) |
| Primary actor | Hospital Staff |
| Lanes | Hospital Staff · NBSP |
| Inputs | Use Case Diagram · Sequence: `SD-UC-14` v2 · `AD-UC-13` v0.9 · W1 rows FR-03-04, FR-04-04 · ADR-006 |
| Trigger | UC-13 creates a verification request (AD-UC-13 s5). The response deadline starts at the same moment. Hospital Staff opens the request from the link in the verification email, or from the menu (ADR-006). |
| Preconditions | The Analyst has requested verification (UC-13, FR-03-03) and the request is Open. To respond, Hospital Staff is signed in (UC-06) and the request belongs to that hospital (FR-04-03). |
| Success end state | The response and change history are saved, the request is Responded and the Analyst is notified of the result. |
| Failure end state(s) | (a) A correction or supplement has no value or note: nothing is saved, the entered data is kept on screen and the request stays Open. (b) The deadline passes without a response: the request is Overdue, the Analyst is notified that there is no response and the hospital can no longer respond. |
| FRs covered | `FR-03-04` · `FR-04-04` |
| Business rules applied | none with a BR ID (deadline is configuration, W0 Table 3) |
| Version / status | v1.1 · Draft (29/11/2026: one end node; Analyst lane removed (the Analyst's decision is drawn in AD-UC-13); Responded and Overdue paths merged into one notification; trigger moved to the creation of the request) |
| Author | Đào Bích Hằng (Project Brief) |

## 1. Diagram

```mermaid
swimlane-beta TB
  subgraph HS["Hospital Staff"]
    a1("Open the verification request")
    a2("Review the flagged record, reason and analyst note")
    d1{"Response type?"}
    a3("Confirm the data is correct")
    a4("Enter the corrected value and a note")
    a5("Enter additional information")
  end
  subgraph SYS["NBSP"]
    start@{ shape: sm-circ }
    s0("Show the flagged record, reason and analyst note (FR-03-04)")
    m1{" "}
    m3{" "}
    d2{"Required fields entered?"}
    s1("Show what is missing and keep the entered data; request stays Open (FR-03-04)")
    m2{" "}
    s2("Save the response and change history; set the request Responded (FR-03-04, FR-04-04)")
    t1@{ shape: hourglass }
    s4("Set the request Overdue (FR-03-04)")
    m4{" "}
    s3("Notify the Analyst of the result: response or no response (FR-03-04, ADR-006)")
    stop@{ shape: fr-circ }
  end
  start --> a1 --> s0 --> a2 --> m1 --> d1
  d1 -->|"[confirm]"| a3 --> m2
  d1 -->|"[correct]"| a4 --> m3
  d1 -->|"[supplement]"| a5 --> m3
  m3 --> d2
  d2 -->|"[missing value or note]"| s1 --> m1
  d2 -->|"[complete]"| m2
  m2 --> s2 --> m4
  t1 -->|"response deadline passed"| s4 --> m4
  m4 --> s3 --> stop
```

Reading notes:

- **Start.** The activity starts when AD-UC-13 s5 creates the request (signal "verification request"). The time event t1 has no incoming flow, so the deadline runs from that moment, whether or not Hospital Staff ever opens the request.
- **One end node.** The response path (s2) and the deadline path (s4) meet at merge m4, go through the single notification s3 and end at the activity final `stop`. There is no flow final.
- **Whichever comes first wins.** The activity final ends every branch still running. If the hospital responds first, the deadline is cancelled and the request never becomes Overdue. If the deadline passes first, the hospital branch is ended and the hospital can no longer respond (open question 2).
- **Overdue is a state of the request only.** The Analyst does not get a separate Overdue step: s3 sends one result, "response" or "no response", which AD-UC-13 receives at w1 or in the review list. The Analyst's accept or exclude decision is drawn in AD-UC-13.
- **UC-14 does not change the record status.** After a response, the record stays Pending Verification until the Analyst decides in UC-13.
- **s1 keeps the entered data**, so Hospital Staff only fills in what is missing and can still switch response type (back to merge m1).
- One request concerns one flagged record, and a record is sent for verification at most once (AD-UC-13, guard of d2).

## 2. Node trace

| Node | Kind | Text | Traces to |
|---|---|---|---|
| s0 | Action | Show the flagged record, reason and analyst note | FR-03-04 |
| d1 | Decision (hospital) | Response type? | FR-03-04 (confirm, correct, supplement) |
| m3 | Merge | Join correct and supplement before the check | (structure) |
| d2 | Decision | Required fields entered? | FR-03-04 |
| s1 | Action | Show what is missing and keep the entered data; request stays Open | FR-03-04 |
| m2 | Merge | Join confirm and complete responses | (structure) |
| s2 | Action | Save the response and change history; set Responded | FR-03-04, FR-04-04 |
| t1 | Time event | Response deadline passed | FR-03-04 (IF clause) |
| s4 | Action | Set the request Overdue | FR-03-04 |
| m4 | Merge | Join the response path and the deadline path | (structure) |
| s3 | Action | Notify the Analyst of the result (response or no response) | FR-03-04, ADR-006 |

## 3. Branches and acceptance tests

| Branch | Given | When | Then |
|---|---|---|---|
| d1 [confirm] | Request Open for the 04 Oct O+ record flagged "Spike" | Staff confirms the value is correct | Request Responded; history saved; Analyst notified of the response |
| d1 [correct] | Same request | Staff enters 14 instead of 40 with note "typing error" | Corrected value and history saved; request Responded; Analyst notified of the response |
| d1 [supplement] | Same request | Staff adds "mass-casualty case on 04 Oct" | Information saved; request Responded; Analyst notified of the response |
| d2 [missing value or note] | Same request | Staff chooses Correct, types the note but leaves the value empty | Missing value shown; the note stays on screen; nothing saved; request stays Open |
| s2 before t1 | Request sent 10 Oct, deadline 14 Oct | Staff confirms on 12 Oct | Request Responded; on 14 Oct nothing happens (no Overdue, no second notification) |
| t1 | Request sent 10 Oct, deadline 14 Oct, no response | 14 Oct passes | Request Overdue; Analyst notified that there is no response |
| t1 then hospital opens | Request Overdue since 14 Oct | Staff opens the request on 15 Oct | The request is shown read-only as Overdue; no response can be saved |

## 4. Object states used

| Object | States in this diagram | Full state list |
|---|---|---|
| Verification request | Open, Responded, Overdue (in the text of s1, s2, s4) | Open, Responded, Overdue (activity-index) |
| Demand record | Pending Verification (unchanged by this diagram) | Pending Verification, Accepted, Excluded (activity-index) |

## 5. Screens touched

| Actor action | Screen ID |
|---|---|
| Open, review and respond | S-F03-03 |
| Missing value or note (s1) | S-F03-03 (error state, entered data kept) |
| Open a request after it is Overdue | S-F03-03 (read-only Overdue state, described in S-F03-03 v2.0 section 4 and SR-003) |

## 6. Open questions

| # | Question | Blocking? | Default applied |
|---|---|---|---|
| 1 | [NEEDS CLARIFICATION: what response deadline does the hospital receive?] To: client | No (W5 Q2) | Configurable (W0 Table 3) |
| 2 | [NEEDS CLARIFICATION: can the hospital still respond after the request is Overdue?] To: client | No | No, as drawn: the activity final ends the hospital branch; the Analyst decides in UC-13 |
| 3 | [NEEDS CLARIFICATION: can "supplement" be merged into the other two types: confirm (with an optional explanation) and correct (value and reason required)? This makes the screen simpler but changes the wording of FR-03-04] To: client and integrator | No | Three types, as in FR-03-04 |
| 4 | [NEEDS CLARIFICATION: should NBSP remind Hospital Staff before the deadline (for example one day before) that a request is still Open?] To: client | No | No reminder |
| 5 | [NEEDS CLARIFICATION: when the Analyst accepts a record that the hospital corrected, is the corrected value the one used for forecasting? (same as AD-UC-13 question 14)] To: client | No | Yes; the prior value stays in the change history |
| 6 | [NEEDS CLARIFICATION: must the response deadline always end before the forecast cut-off? (same as AD-UC-13 question 15)] To: client and integrator | No | Deadline configured to end before the cut-off |

## 7. Verification log

| Check | Result | By | Date |
|---|---|---|---|
| Renders on GitHub / mermaid.live | To be confirmed by the author (swimlane-beta syntax, same as the other AD files) | | |
| Every decision has guards on all outgoing flows, no overlap, no gap | Pass on reading (d1: confirm, correct, supplement; d2: missing, complete) | | |
| No action has two incoming flows (merge used instead) | Pass on reading (m1 to m4) | | |
| Every fork has a matching join | Pass (no fork; t1 is a time event with no incoming flow) | | |
| Only one final node, placed at the end of the flow | Pass (stop, after s3; no flow final) | | |
| Every system action cites an FR | Pass on reading | | |
| Every FR of this use case appears in the diagram | 2 of 2 (FR-03-04, FR-04-04) | | |
| Lane names match the Context Diagram and the use case actors; no Web App, API or database lanes | Pass (Hospital Staff, NBSP; the Analyst only receives the notification of s3) | | |
| Related sequence diagram uses the same names and FR IDs; its alt fragments appear here as decisions | Pass on reading (SD-UC-14 v2: alt "opens the request before the deadline" / "deadline passes" = s2 path / t1 path; inner alt "missing value or note" / "complete" = d2; one result notification = s3) | | |
| AI critic prompt run, findings resolved or logged as open questions | To be run by the author | | |

---
