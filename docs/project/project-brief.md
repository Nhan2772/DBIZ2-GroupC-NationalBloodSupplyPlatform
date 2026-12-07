# Project brief: NBSP

Lessons 1 and 2 (kick-off, project management, handover from the client). Every later document
refers back to the names fixed here.

| Field | Value |
|---|---|
| Product | NBSP (National Blood Supply Chain Platform), a platform that connects hospitals and the National Blood Center to order, track and use blood, and to forecast blood demand |
| Client | National Blood Center (Trung tâm Máu Quốc gia), under the National Institute of Hematology and Blood Transfusion (NIHBT) |
| Client contact | Director of the National Blood Center |
| Team | Five members (see Team and roles) |
| Course | DBIZ2 Digital Business Project II (Group C), followed by DBIZ3 (build) |

## Problem

The National Blood Center has digitised mainly the donor side; distribution is almost not
digitised. Once blood is dispatched, the Center loses sight of it: 180+ hospitals do not
report stock in real time, and they call only when they have already run out. Rare types (O-,
AB-) have no early warning. With no demand forecast, blood is over-ordered and expires unused.

## Goal of the project

Hospitals request and receive blood in the system instead of by phone, and confirm and record
what they receive and use. The Center sees hospital stock and near-expiry units and is warned
when its own stock of a blood group falls below threshold (FR-02-04, the first Could item of
release 1, W4); warnings on hospital stock follow once
hospital inventory data is reliable (W0 Table 3). Hospitals' demand data feeds a validated blood forecast that the
Center uses to plan its supply, so less blood expires unused. Release 1 covers red blood cells in
every bag volume; platelets and other products follow in a later release (W0 Table 3), so in
release 1 the reduction of expired blood applies to red blood cells. The stakeholder requirements are in
[Architecture §1](../architecture/architecture.md), derived from [the CVCA](../context/cvca.md); the
money view is in [W6 cash flow](../function-list/w6-cashflow.md), whose benefit side is still the v1
estimate and must be recalculated with measures agreed with the client.

Business decisions are recorded where they apply: business rules in W0, acceptance criteria in W1, technical decisions in the ADRs, and resolved questions in each document's open questions.

## Team and roles

| Member | Role | Owns |
|---|---|---|
| Vu Thanh Nhan | Project manager | Sequence Diagram for UC-01, UC-03, UC-04; Check UC Lists: UC-01 to UC-12; AD for UC-01, UC-03; Check Function List & Costs: FR-01-01 to FR-01-03-FE, FR-04-01; (w0-scope.md) & (w4-priority.md);  Project Brief; Screens: S-F01-01 (Blood Request), S-F01-02 (Details), S-F04-01 (Sign-in). |
| Nguyen Minh Anh | Quality manager | Check UC Lists: UC-01 to UC-12; Check Function List & Costs: FR-01-03-BE to FR-01-05, FR-04-03; Sequence Diagrams for UC-04, UC-05, UC-07; Screen S-F02-01(blood and usage record) S-F03-03(confirm); W1-function list; screenlist; screen transformation; usage-flow; AD-UC-04, AD-UC-05; Rule Check |
| Dao Bich Hang | Schedule manager | CVCA/ Context diagram; Sequence UC08, UC-09, UC-10; Check Function List & Cost: FR-02-01 to FR-02-05, FR-04-04; AD for UC-08; Check capital calculations; Screens: S-F02-02 (Inventory Dashboard),S-F02-03 (Near Expiry Units), architecture; activity index; w5-handover |
| Phung Duc Minh | Cost Manager | Sequence Diagrams for UC-11, UC-13, UC-14; Function List FR-03-01 to FR-03-03, FR-04-05; Cost & Budgeting; Check UC-List: UC-13 to UC-16; AD-UC-11, AD-UC-13; Screens: S-F03-02 (Demand Data Review), S-F03-04 (Forecast Review and Approval), ui-conventions, w6-cash-flow, README |
| Le Thanh Nga | Communication Manager | Use Case Diagram; check UC list 13 to 17; Sequence Diagram for UC-12, UC-15, UC-16, UC-17; Context Diagram; w2.cost; Function List & Cost: FR-03-04 to FR-03-07, FR-04-02, FR-02-07; Activity Diagram: AD-UC-14, AD-UC-15, AD-UC-17; Screen Spec: S-F01-03 (Request queue), S-F01-04 (Order review & Dispatch), S-F03-05 (Validate forecast); usage flow for NBC Blood Storage and Distribution Department  |

