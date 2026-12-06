# Use Case Diagram: NBSP (National Blood Supply Chain Platform)

Lesson 4 (Prof. Seki). Who wants NBSP to do what. Mermaid has no use case diagram type, so the
diagram below is drawn as a flowchart: people and external systems on the outside, use cases
(rounded) inside the system boundary. In a drawing tool use the UML notation (stick figures, ovals).

| Field | Value |
|---|---|
| Version | v1 |
| Actors | Hospital Staff, NBC Blood Storage and Distribution Department, NBC Forecasting Analyst, NBC Operations (primary); Time (starts UC-17); Blood Management Software (secondary, external system) |

## Diagram

```mermaid
flowchart LR
  HS["Hospital Staff"]
  DEP["NBC Blood Storage and<br>Distribution Department"]
  ANA["NBC Forecasting Analyst"]
  OPS["NBC Operations"]
  TIME["Time"]
  subgraph NBSP["NBSP"]
    UC06(["UC-06 Sign in with Hospital account"])
    UC01(["UC-01 Request Blood Provision"])
    UC02(["UC-02 View Shipment Details"])
    UC03(["UC-03 Confirm Blood Received"])
    UC04(["UC-04 Record Blood Usage"])
    UC05(["UC-05 Log Surgical Schedules with Blood Demand"])
    UC14(["UC-14 Respond to Data Verification Request"])
    UC12(["UC-12 Sign in with NBC account"])
    UC07(["UC-07 View Request Queue"])
    UC08(["UC-08 Approve & Dispatch Blood Order"])
    UC09(["UC-09 View Inventory Dashboard"])
    UC10(["UC-10 View Near-Expiry Blood Units"])
    UC11(["UC-11 Receive Below-Threshold Alert"])
    UC17(["UC-17 Synchronise NBC Inventory"])
    UC13(["UC-13 Validate Clinical Demand Data"])
    UC15(["UC-15 Review and Approve Blood Forecast"])
    UC16(["UC-16 View Validated Blood Forecast"])
  end
  BMS["Blood Management Software"]

  HS --- UC06
  HS --- UC01
  HS --- UC02
  HS --- UC03
  HS --- UC04
  HS --- UC05
  HS --- UC09
  HS --- UC14

  DEP --- UC12
  DEP --- UC07
  DEP --- UC08
  DEP --- UC09
  DEP --- UC10
  DEP --- UC11

  ANA --- UC12
  ANA --- UC13
  ANA --- UC15

  OPS --- UC12
  OPS --- UC09
  OPS --- UC11
  OPS --- UC16

  TIME --- UC17
  UC17 -.->|"calls after a valid sync"| UC11
  UC14 -.->|"«extend»"| UC13
  UC08 --- BMS
  UC17 --- BMS
```

Reading notes:

- Solid line = the actor takes part in the use case. Dashed line = relationship between use cases.
- **UC-17** is started by time (a scheduler), not by a person. The Blood Management Software (BMS) answers the request. NBSP only reads inventory (FR-02-05).
- **UC-08** reads the available units from BMS (FR-01-03). NBSP never writes to BMS.
- **UC-11** has no actor trigger: it is called at the end of UC-17 after each valid synchronisation. The recipients are the Dept and NBC Operations (FR-02-04).
- **UC-14** extends UC-13: it only happens when the Analyst requests verification of a flagged record.
- **UC-15** is preceded by an automatic background step (FR-03-05, generate draft forecast), which is not a use case and has no actor. The Analyst only reviews and approves the result.
- Sign in: UC-06 (Hospital Staff) and UC-12 (NBC actors) are needed before every other use case. «include» lines are not drawn to keep the diagram readable, as on the Context Diagram.
- NBC Forecasting Analyst does not use UC-09 (Context Diagram, actor mapping).

The full use case inventory, with features and login rules, is W0 Table 1 in
[w0-scope.md](../function-list/w0-scope.md).

## Sequence diagrams

One sequence diagram per use case, at analysis level: the lifelines are the elements of the
[physical design](../architecture/architecture.md).

| Use case | Sequence diagram | Status |
|---|---|---|
| UC-01 Request Blood Provision | [SD-UC-01](SD-UC-01.md) | Done (v2.1 04/12: bag volume in the payload, BR-01) |
| UC-02 View Shipment Details | [SD-UC-02](SD-UC-02.md) | Done (v1.1 02/12: Request ID; AD link removed) |
| UC-03 Confirm Blood Received | [SD-UC-03](SD-UC-03.md) | Done (v1.1 02/12: BR-03, BR-06 and screen in the header) |
| UC-04 Record Blood Usage | [SD-UC-04](SD-UC-04.md) | Done (v2 18/11: lifelines aligned) |
| UC-05 Log Surgical Schedules with Blood Demand | [SD-UC-05](SD-UC-05.md) | Done (v3.1 04/12: plan deadline of BR-11; v3 29/11: daily total and date window) |
| UC-06 Sign in with Hospital account | [SD-UC-06](SD-UC-06.md) | Done (v2.1 02/12: Active hospital account; email-link landing as in SD-UC-12) |
| UC-07 View Request Queue | [SD-UC-07](SD-UC-07.md) | Done (v2 18/11: actor renamed, backend lifeline added) |
| UC-08 Approve & Dispatch Blood Order | [SD-UC-08](SD-UC-08.md) | Done (v4.2 04/12: shortage branch Not approved with the number of eligible units, FR-01-08; other reasons, FR-01-09, are a separate action not drawn; v4.1 02/12: no message to the hospital) |
| UC-09 View Inventory Dashboard | [SD-UC-09](SD-UC-09.md) | Done (header fixed; actor renamed) |
| UC-10 View Near-Expiry Blood Units | [SD-UC-10](SD-UC-10.md) | Done (header and FR fixed; actor renamed) |
| UC-11 Receive Below-Threshold Alert | [SD-UC-11](SD-UC-11.md) | Done (v2.2 02/12: loop over blood types, resolve branch; called from SD-UC-17; aligned with AD-UC-11 v1.1) |
| UC-12 Sign in with NBC account | [SD-UC-12](SD-UC-12.md) | Reconstructed draft, review |
| UC-13 Validate Clinical Demand Data | [SD-UC-13](SD-UC-13.md) | Done (v2.1 04/12: flags of the whole period at the plan deadline; v2 02/12: redrawn to match AD-UC-13 v0.9) |
| UC-14 Respond to Data Verification Request | [SD-UC-14](SD-UC-14.md) | Done (v2 02/12: input check, one result notification; aligned with AD-UC-14 v1.1) |
| UC-15 Review and Approve Blood Forecast | [SD-UC-15](SD-UC-15.md) | Done (v2.2 02/12: trigger = period Finalised by FR-03-08, early or at cut-off) |
| UC-16 View Validated Blood Forecast | [SD-UC-16](SD-UC-16.md) | Done |
| UC-17 Synchronise NBC Inventory | [SD-UC-17](SD-UC-17.md) | Done (new use case, approved 01/11/2026) |

