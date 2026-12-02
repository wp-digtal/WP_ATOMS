# MOVE-3429 · WLA: HR - Roster — Jira snapshot

Snapshot of epic MOVE-3429 and all child tickets, fetched 2026-11-26 for sessions without Jira access. Jira stays the source of truth; refresh with `tools/jira-snapshot.py` (see `JIRA_SNAPSHOT_README.md`).

- Epic status: To Do · last updated 2026-09-17
- Child tickets: 36

## Ticket list

| Key | Type | Status | Updated | Summary |
|---|---|---|---|---|
| MOVE-1607 | Story | Ready For QA Testing | 2026-10-09 | Sync Employee Status with Roster |
| MOVE-3607 | Story | Ready For QA Testing | 2026-09-30 | Roster Highlights |
| MOVE-3608 | Story | Ready For QA Testing | 2026-09-24 | Roster - Monthly Calendar |
| MOVE-3609 | Story | Ready For QA Testing | 2026-09-24 | Manage Shift Patterns Drawer |
| MOVE-3610 | Story | Ready For QA Testing | 2026-10-05 | Add Shift Pattern |
| MOVE-3611 | Story | Ready For QA Testing | 2026-10-05 | Edit Shift Pattern |
| MOVE-3658 | Story | To Define Tasks | 2026-09-14 | [x] Edit Roster Mode (Calendar View) |
| MOVE-3659 | Story | Ready For QA Testing | 2026-09-24 | Shift Details Card |
| MOVE-3660 | Story | To Define Tasks | 2026-09-29 | [Payroll] Standby Calculation |
| MOVE-3705 | Story | Ready For QA Testing | 2026-10-09 | Delete Shift Pattern |
| MOVE-3759 | Task | To Define Tasks | 2026-09-02 | Design - Roster |
| MOVE-3769 | Story | Ready For QA Testing | 2026-09-30 | Edit Roster - Individual Date (Drawer) |
| MOVE-3780 | Story | To Define Tasks | 2026-09-29 | [After Leave] Reflect Ops Employees on Approved Leave in Roster |
| MOVE-3967 | Story | Ready For QA Testing | 2026-09-28 | View Roster - Individual Date (Drawer) |
| MOVE-4208 | QA Task | Done | 2026-10-12 | [QA] Roster - Monthly Calendar |
| MOVE-4209 | QA Task | Done | 2026-10-23 | [QA] Shift Details Card |
| MOVE-4210 | QA Task | Done | 2026-10-13 | [QA] Manage Shift Patterns Drawer |
| MOVE-4211 | QA Task | Done | 2026-10-16 | [QA] View Roster - Individual Date (Drawer) |
| MOVE-4228 | QA Task | Done | 2026-10-23 | [QA] Edit Roster - Individual Date (Drawer) |
| MOVE-4229 | QA Task | Done | 2026-10-12 | [QA] Roster Highlights |
| MOVE-4292 | QA Task | Done | 2026-10-26 | [QA] Edit Shift Pattern |
| MOVE-4293 | QA Task | Done | 2026-11-06 | [QA] Add Shift Pattern |
| MOVE-4370 | QA Task | Done | 2026-11-10 | [QA] Sync Employee Status with Roster |
| MOVE-4371 | QA Task | Done | 2026-10-13 | [QA] Delete Shift Pattern |
| MOVE-4417 | UAT Deployment | Done | 2026-11-10 | [UAT Deploy] [QA] Roster - Monthly Calendar |
| MOVE-4419 | UAT Deployment | Done | 2026-11-10 | [UAT Deploy] [QA] Roster - Monthly Calendar |
| MOVE-4422 | UAT Deployment | Done | 2026-11-13 | [UAT Deploy] [QA] Roster Highlights |
| MOVE-4424 | UAT Deployment | Done | 2026-11-10 | [UAT Deploy] [QA] Manage Shift Patterns Drawer |
| MOVE-4428 | UAT Deployment | Done | 2026-11-10 | [UAT Deploy] [QA] Delete Shift Pattern |
| MOVE-4471 | UAT Deployment | Done | 2026-11-10 | [UAT Deploy] [QA] View Roster - Individual Date (Drawer) |
| MOVE-4507 | UAT Deployment | Done | 2026-11-10 | [UAT Deploy] [QA] Edit Roster - Individual Date (Drawer) |
| MOVE-4509 | UAT Deployment | Done | 2026-11-10 | [UAT Deploy] [QA] Shift Details Card |
| MOVE-4528 | UAT Deployment | Done | 2026-11-10 | [UAT Deploy] [QA] Edit Shift Pattern |
| MOVE-4618 | UAT Deployment | Done | 2026-11-10 | [UAT Deploy] [QA] Sync Employee Status with Roster |
| MOVE-4621 | UAT Deployment | Done | 2026-11-10 | [UAT Deploy] [QA] Add Shift Pattern |
| MOVE-4673 | UAT Deployment | Pending Deploy (UAT) | 2026-11-10 | [UAT Deploy] [QA] Sync Employee Status with Roster |

---

## MOVE-1607 · Sync Employee Status with Roster

*Story · Ready For QA Testing · updated 2026-10-09*

**User Story**  
As an ops user, I want the employees who are suspended or inactive to be reflected in the roster, so that I can manage the shift assignments more accurately.

**Business Requirements**

1. **Reflect employee’s suspended status in roster** 

* When [employee is suspended](https://westpoint.atlassian.net/browse/MOVE-3423) (i.e. status = suspended) → auto-update roster to reflect suspension

    * Even if suspension is backdated, reflect update in roster for all dates within the suspension period
    * Suspended employee should remain reflected as suspended for all dates within the suspension period, even if suspension period has passed 
    

* If employee status = suspended → in monthly calendar, do not include employee in count displayed on each date for all dates within the suspension period (see [3608](https://westpoint.atlassian.net/browse/MOVE-3608), biz req 2.2, validation/remarks for rows 1-4)

Today = 11 Aug

* Default: view on monthly calendar that 10 Aug shows the count for PM shift = 3
* Then, employee A currently assigned to PM shift for Aug, has been suspended, with suspension period 10-20 Aug 

    * Employee A excluded from PM count from 10-20 Aug
    * View 10 Aug (past date) count for PM shift = 2 
    * View 12 Aug (future date) count for PM shift = 2 
    

Today = 21 Aug (after suspension period) 

* When view monthly calendar, info group bars for 10-20 Aug (past dates) → count for PM shift still show = 2

* If employee status = suspended → in shift details card, include the name of employee assigned to standby/AM/PM/N.A. for that date 

    * Display “suspended” tag beside employees name (see [3659](https://westpoint.atlassian.net/browse/MOVE-3659), biz req 2, validation/remarks for rows 1-4) 
    

* Continuing example scenario from 1.1 
* Before employee A was suspended

    * When click on “PM” for 10 Aug, view the list of employee names as follows
    
        * Employee A
        * Employee B
        * Employee C
        
    
* After employee A was suspended, with suspension period 10-20 Aug

    * When click on “PM” for 10 Aug, view the list of employee names as follows
    
        * Employee A \[suspended\]
        * Employee B
        * Employee C
        
    * View 3 names in shift details card even though count displayed in info group bar = 2 (biz req 1.1) 
    

* If employee status = suspended → in view & edit roster drawer for individual date, include the name of employee in the list of employees shown for that date (see [3967](https://westpoint.atlassian.net/browse/MOVE-3967) & [3769](https://westpoint.atlassian.net/browse/MOVE-3769), biz req 2) 

    * Display “suspended” tag beside employees name + disable all fields in suspended employee’s row when edit roster
    

* Continuing example scenario from 1.1 / 1.2 
* Before employee A was suspended

    * When view/edit roster for 10 Aug, view the list of employee names as follows
    
        * Employee A
        * Employee B
        * Employee C
        
    
* After employee A is suspended, with suspension period 10-20 Aug

    * When view/edit roster for 10 Aug, view the list of employee names as follows
    
        * Employee A \[suspended\] → all fields disabled when edit roster
        * Employee B
        * Employee C
        
    

* Employees' suspended status **does not** impact assignment when view / add / edit shift patterns 

    * Shift pattern like the “master pattern” that is not affected by employee suspension
    * In shift pattern drawer → still show count / name of suspended employee (see [3609](https://westpoint.atlassian.net/browse/MOVE-3609), biz req 4, row 3 & 4)
    * When [add](https://westpoint.atlassian.net/browse/MOVE-3610) / [edit](https://westpoint.atlassian.net/browse/MOVE-3611) shift pattern → still show employee’s name for selection (see [add shift pattern](https://westpoint.atlassian.net/browse/MOVE-3610), biz req 2.4, row 4) 
    

2. **Reflect employee’s inactive status in roster** 

* When employee has no active contract (i.e. employee status = contract expired / terminated / resigned / retired) → auto-update daily roster & upcoming shift patterns to remove inactive employee 

    * If contract end date is backdated, reflect update in roster from the date that employee became inactive
    * Should still be able to see inactive employee in current shift pattern → with indication that employee is inactive
    * Inactive employee should remain reflected as inactive for all dates that employee did not have any active contracts, even if employee is later re-hired and becomes active again
    

* If [adding new shift pattern](https://westpoint.atlassian.net/browse/MOVE-3610) & employee is inactive→ employee’s name not available for selection
* If shift pattern effective date **has not passed** (upcoming shift pattern) & employee becomes inactive

    * Employee’s name not visible for selection when [edit shift pattern](https://westpoint.atlassian.net/browse/MOVE-3611)
    * If employee was previously selected → employee’s name auto-removed when [viewing](https://westpoint.atlassian.net/browse/MOVE-3609) / [editing](https://westpoint.atlassian.net/browse/MOVE-3611) shift pattern 
    

\[Employee contract end date before upcoming shift pattern’s effective date\]

Today = 9 Aug 

* Previously added a shift pattern effective **12 Aug**, assigned employee A to Mon AM shift 

    * From monthly calendar → click ‘manage shift patterns’ 
    
        * View upcoming shift pattern, effective 12 Aug → Mon AM shift count = 4 
        * Edit that shift pattern → view employee A’s name under Mon AM shift 
        
    
* Then, end employee A’s contract → contract end date = 11 Aug i.e. employee becomes inactive on 12 Aug

    * From monthly calendar → click ‘manage shift patterns’ 
    
        * View upcoming shift pattern, effective 12 Aug → Mon AM shift count = **3** 
        * Edit that shift pattern → don’t see employee A’s name under Mon AM shift, unable to find employee A in selection dropdown
        
    

* If shift pattern effective date **has passed** (current shift pattern) & inactive employee was previously selected

    * Employee’s name still visible when [edit](https://westpoint.atlassian.net/browse/MOVE-3611) shift pattern, with employee’s name in inactive state 
    
        * Note: employee selection cannot be edited since effective date has passed 
        
    * In [shift pattern drawer](https://westpoint.atlassian.net/browse/MOVE-3609)
    
        * Employee’s name still visible under standby duty, “inactive” status tag 
        * Employee still counted in AM/PM shift
        
    

Today = 11 Aug 

* Previously added a shift pattern effective 10 Aug, assigned employee B to standby (Mon-Fri) 

    * From monthly calendar → click ‘manage shift patterns’ 
    
        * View current shift pattern → view under standby “Employee B (Mon-Fri)”
        * Edit that shift pattern → view under standby Mon-Fri “Employee B”
        
    
* Then, end employee B's contract → contract end date = 11 Aug  i.e. employee becomes inactive on 12 Aug 

Today = 12 Aug

* * From monthly calendar → click ‘manage shift patterns’ 
  
      * View current shift pattern → view under standby “Employee B (Mon-Fri) \[Inactive\]”
      * Edit that shift pattern → view under standby Mon-Fri “Employee B \[Inactive\]”
      
  

\[Add employee contract end date before upcoming shift pattern’s effective date, but employee contract end date is after upcoming shift pattern’s effective date\]

Today = 11 Aug 

* Previously added a shift pattern effective 12 Aug, assigned employee C to Mon AM shift

    * From monthly calendar → click ‘manage shift patterns’ 
    
        * View upcoming shift pattern, effective 12 Aug → Mon AM shift count = 4 
        * Edit that shift pattern → view employee C's name under Mon AM shift 
        
    
* Then, end employee C’s contract → contract end date = 23 Aug **i.e. employee becomes inactive on 24 Aug**

    * From monthly calendar →click ‘manage shift patterns’ 
    
        * View upcoming shift pattern, effective 12 Aug → Mon AM shift count = 4 \[same as before employee C becomes inactive\] 
        * Edit that shift pattern → view employee C’s name under Mon AM shift \[same as before employee C becomes inactive\] 
        
    

Today = 12 Aug 

* Upcoming pattern effective 12 Aug now becomes a current pattern 
* Still count and see employee C in the shift pattern (since employee C still active) 

**Today = 24 Aug (when employee C becomes inactive)**

* Similar behaviour to example scenario B 

    * View current shift pattern effective 12 Aug → Mon AM shift count = **4 (still count employee C)**
    * Edit that shift pattern → still see employee C’s name under Mon AM shift, **in inactive state (greyed out)** 
    

* If employee is inactive → in monthly calendar, do not include employee in count displayed on each date from the date that employee becomes inactive (see [3608](https://westpoint.atlassian.net/browse/MOVE-3608), biz req 2.2)

Today = 11 Aug

* View on monthly calendar that 12 Aug shows the count for PM shift = 3
* Then, employee A currently assigned to PM shift for Aug, contract has expired, with contract end date 11 Aug

    * Employee A excluded from PM count for from 12 Aug onwards 
    * View on monthly calendar that 12 Aug shows the count for PM shift = 2
    
* Re-hire employee A again, contract start date 1 Sep 
* * View on monthly calendar that 1 Sep shows the count for PM shift = 3 \[includes employee A again – assumption: no change to shift pattern\] 
  * When check 12 Aug → PM count still shows **2** (because employee A remains excluded from 12-31 Aug)
  

* If employee is inactive → in shift details card, auto-remove the name of employee assigned to standby/AM/PM/N.A. from the date that employee becomes inactive (see [3659](https://westpoint.atlassian.net/browse/MOVE-3659), biz req 2)

* Continuing example scenario from 2.2
* Before employee A was inactive

    * When click on “PM” for 12 Aug, view the list of employee names as follows
    
        * Employee A
        * Employee B
        * Employee C
        
    
* After employee A contract expired on 11 Aug (i.e. employee inactive on 12 Aug)

    * When click on “PM” for 12 Aug, view the list of employee names as follows
    
        * Employee B
        * Employee C
        
    

* If employee is inactive → in view/edit roster drawer for individual date, auto-remove the name of employee in the list of employees shown for that date (see [3769](https://westpoint.atlassian.net/browse/MOVE-3769), biz req 2.1, row 1) 

* Continuing example scenario from 2.2 / 2.3 
* Before employee A was inactive

    * When view/edit roster for 12 Aug, view the list of employee names as follows
    
        * Employee A
        * Employee B
        * Employee C
        
    
* After employee A contract expired on 11 Aug (i.e. employee inactive on 12 Aug)

    * When view/edit roster for 12 Aug, view the list of employee names as follows
    
        * Employee B
        * Employee C
        
    

---

**Acceptance Criteria**

* Employees that are suspended are not reflected in the shift count on monthly calendar, for each date within the employee’s suspension period 

    * The exclusion of suspended employee from the count will reflect as such, for as long as the suspension record exists i.e. even after suspension period has passed  
    * The exclusion of suspended employee from the count will apply even if suspension effective date is back-dated 
    
* Names of employees that are suspended are still included in the shift details card, and view/edit roster drawer (for individual date)

    * “Suspended” status tag should be displayed beside employee’s name 
    * Unable to edit suspended employee’s assignment on the edit roster drawer (for individual date) 
    
* Suspension of employee does not affect management of shift patterns – able to still view / add / edit as per normal 
* Employees that are inactive (i.e. no active contract i.e. employee status = contract expired / terminated / resigned / retired) are auto-removed from the shift count on monthly calendar, names in shift details card, and names on the view/edit roster drawer (for individual date) 
* Employees that are inactive are auto-removed from shift patterns if the shift pattern effective date has not passed
* Employees that are inactive are still included in the shift patterns if the shift pattern effective date has passed 

    * Inactive employee included in AM/PM count when view shift pattern 
    * Inactive employee displayed in standby duty when view shift pattern, with “inactive” status tag beside employee’s name 
    * Inactive employee displayed in list UI when editing shift pattern, in inactive state

---

## MOVE-3607 · Roster Highlights

*Story · Ready For QA Testing · updated 2026-09-30*

**User Story**  
As an ops user, I want to view summary indicators of upcoming roster coverage gaps, so that I can quickly identify days requiring attention without manually reviewing the roster day by day.

**Business Requirements**

1. **View ops roster highlights** 

| **Highlight Label** | **Description** |
| --- | --- |
| Unassigned standby in next 60 days | Count no. of days where no employees assigned to standby duty  |
| Unassigned AM/PM shift in next 60 days | Count no. of days where no employees assigned to the AM and/or PM shift  Ignore Sat & Sun PM shift → should be 0, since disabled when add / edit shift pattern (see [3610](https://westpoint.atlassian.net/browse/MOVE-3610), biz req 2.4, row 4)  |

2. **Highlights as quick filters** 

* When select highlight 

    * Auto-navigate to month with earliest date that meets highlight criteria
    * All dates in the next 60 days that meet highlight criteria --> display in selected state  
    
        * All other days greyed out 
        
    
* Select highlight again / select other highlight to remove filter

2. **Permissions to view ops roster highlights** 

* Master & Junior System Admin
* Any tenant staff with permission to “view ops roster”

---

**Acceptance Criteria**

* Display number of days, within the next 60 days, that have no employees assigned to standby duty
* Display number of days, within the next 60 days, that have no employees assigned to AM and/or PM shift 
* When select a highlight, able to view applicable dates in selected state on the monthly calendar

---

## MOVE-3608 · Roster - Monthly Calendar

*Story · Ready For QA Testing · updated 2026-09-24*

**User Story**  
As an ops user, I want to view the ops roster in a monthly calendar view, so that I can easily have an overview of the shift assignments each day and ensure there are no gaps in assignments.

**Business Requirements**

1. **Access roster monthly calendar view**

    1. Navigation bar = ‘Roster’
    

* Page header = “Operations Roster” 

2. **View ops roster as monthly calendar** 

* Default view = current month

    * Highlight today’s date 
    * Indicate which dates are public holidays 
    
* Month picker to switch between months 

    * Navigate up to past 12 months
    * Navigate up to next 12 months 
    
* Same layout as operations calendar 

    * Monday to Sunday 
    * Leading/trailing dates from adjacent months in a greyed-out state
    
* On each individual date, display roster information as grouped bars (see biz req 2.2 for details)

    * Standby / AM / PM / Not Assigned / On Leave
    

* Each info group (“bar” within a date “cell”) = one colour 
* Display count of employees in each info group
* To be displayed in the order as per the table below 

| **Info Group Label** | **Description** | **Validation / Remarks** |
| --- | --- | --- |
| Standby | Display count of employees assigned to standby duty for that date If count = 0 → **highlight in red**  | Even if assigned, don’t include employee in Standby/AM/PM/N.A. count for that date if Employee on approved leave, and/or Employee status = suspended for that date, and/or Employee has been [marked as absent](https://westpoint.atlassian.net/browse/MOVE-3769)  Employee [becomes inactive](https://westpoint.atlassian.net/browse/MOVE-1607) E.g. for suspended employees → if employee A has been suspended from 10-20 Aug Currently viewing calendar for Aug  On 9 Aug → count includes employee A For 10-20 Aug → count excludes employee A On 21 Aug → count includes employee A again |
| AM | Display count of employees assigned to AM shift for that date  If count = 0 → **hid**e info group for that date |
| PM | Display count of employees assigned to PM shift for that date  If count = 0 → **hide** info group for that date |
| Not Assigned | Display count of employees not assigned to AM or PM shift for that date (i.e. shift selection in [edit roster drawer](https://westpoint.atlassian.net/browse/MOVE-3769) = “N.A.”)  If count = 0 → **hide** info group for that date |
| On Leave | Display count of employees who are on approved leave on that date (i.e. leave status = approved, any leave type) If count = 0 → **hide** info group for that date | \[[Implement after leave module](https://westpoint.atlassian.net/browse/MOVE-3780)\] pull info from leave module  For current implementation, always assume on leave count = 0 |

3. **Access to other actions**

| **Action type** | **Result when action is selected** | **Allow action when**  | **Access permissions** |
| --- | --- | --- | --- |
| [Manage Shift Patterns](https://westpoint.atlassian.net/browse/MOVE-3609) (secondary CTA) | Opens the shift patterns drawer  | When viewing any month  | Master & Junior System Admin Any tenant staff with permission to “view ops roster”  |
| Click on a single date cell  (e.g. select “18” on the monthly calendar)  | Open drawer to [view roster for individual date](https://westpoint.atlassian.net/browse/MOVE-3967) | When viewing any month | Master & Junior System Admin Any tenant staff with permission to “view ops roster”  |
| Click individual info group on specific date  (e.g. select “AM” info group on 10 Aug) | Opens [shift details card](https://westpoint.atlassian.net/browse/MOVE-3659) | When viewing any month, select any info group on any date  | Master & Junior System Admin Any tenant staff with permission to “view ops roster”  |

4. **Permissions allowed to view ops roster monthly calendar**

* Master & Junior System Admin
* Any tenant staff with permission to “view ops roster”

---

**Acceptance Criteria**

* Able to view the ops roster as a monthly calendar for up to 12 months ago and next 12 months 

    * Default display current month, with today’s date highlighted
    
* Count of employees in each info group Standby/AM/PM/Not Assigned is accurate as per the [shift pattern](https://westpoint.atlassian.net/browse/MOVE-3610) / [edited roster](https://westpoint.atlassian.net/browse/MOVE-3769) for that date

    * Exclude employees who are inactive / on approved leave / suspended / marked as absent for that date 
    * If count for Standby = 0, Standby info group is highlighted in red
    * If count for AM/PM/Not Assigned = 0, hide info groups for that date 
    
* Able to access 

    * Shift pattern drawer
    * Roster drawer for individual date 
    * Shift details card for each displayed info group on each date

---

## MOVE-3609 · Manage Shift Patterns Drawer

*Story · Ready For QA Testing · updated 2026-09-24*

**User Story**

As an ops user, I want to create, edit and delete shift patterns, so that I can easily manage the roster without navigating the calendar day-by-day.

**Business Requirements**

1. **Access shift patterns drawer**

* From monthly calendar → secondary CTA to ‘manage shift patterns'

2. **Shift patterns drawer info**

* Drawer header = “Manage Shift Patterns”
* Tabs to view existing shift patterns (see biz req 3)
* In each tab → view shift pattern card (see biz req 4) 

    * If no shift pattern in that tab --> display empty-state message
    * “No shift pattern has been added for this period”  
    

3. **View existing shift patterns in tabs within drawer** 

* Display shift pattern with

    * Effective date = today or earlier, and 
    * End date = today or later 
    

* Display shift pattern with effective date = after today 

Note: no need to display ended patterns in drawer, but still able to view past shift assignments in calendar (when toggle to previous months) 

4. **View each shift pattern as a card** 

| **“Shift Pattern Card” Info** | **Description / Example** |
| --- | --- |
| Shift pattern effective period | “Effective date - end date” Date format: DD MMM YYYY |
| Repeat every x week(s) | E.g. “Repeat every 2 week(s)” |
| Weekly grid for AM/PM shift  | “Columns” → days of the week (“M”, “T”, “W”, “T”, “F”, “S”, “S”)  “Rows” → 1 row per AM/PM per week, display “Week x - AM/PM” E.g. if pattern repeat every 2 weeks → display 4 “rows” “Row” 1 = “Week 1 - AM” “Row” 2 = “Week 1 - PM” “Row” 3 = “Week 2 - AM” “Row” 4 = “Week 2 - PM”  Each grid “cell” → display count of employees assigned to that shift on that day  Employee leave and [absence](https://westpoint.atlassian.net/browse/MOVE-3769) does not affect count (since shift pattern is like the “master” pattern)  Include employees with status = suspended in the count  Include/exclude employees that become inactive, [depending on date they become inactive vs shift pattern effective date](https://westpoint.atlassian.net/browse/MOVE-1607) If no employees assigned to that shift → display '-'  |
| Assignment for standby duty  | Separate from weekly grid for AM/PM shift  Label = “Week x Standby”  1 row per week I.e. if shift pattern is for “repeat every 2 weeks” → 2 rows  Row 1 = “Week 1 Standby” Row 2 = “Week 2 Standby” In each row, display name(s) of employees assigned to standby for that week + day(s) that employee is assigned to  E.g. “John Tan (Mon-Thu) \| Jane Lee (Fri, Sun) \| David Ho (Sat)  Arrange employees in order of days assigned (starting with Monday)  |

5. **Access to other actions**

| **Action type** | **Result when action is selected** | **Allow action when** | **Access permissions** |
| --- | --- | --- | --- |
| [Add Shift Pattern](https://westpoint.atlassian.net/browse/MOVE-3610) (Primary CTA in drawer) | Open add shift pattern modal | All the time | Master & Junior System Admin Any tenant staff with permission to “add shift pattern” |
| [Edit Shift Pattern](https://westpoint.atlassian.net/browse/MOVE-3611) (Action in shift pattern card) | Open edit shift pattern modal | All the time   
(but limitation on fields that can be edited dependent on whether effective date has passed or not) | Master & Junior System Admin Any tenant staff with permission to “edit shift pattern” |
| [Delete Shift Pattern](https://westpoint.atlassian.net/browse/MOVE-3705) (Action in shift pattern card) | Open delete shift pattern confirmation modal  | Shift pattern effective date has not passed (i.e. upcoming shift pattern) | Master & Junior System Admin Any tenant staff with permission to “delete shift pattern” |

6. **Permissions allowed to view shift patterns drawer**

* Master & Junior System Admin
* Any tenant staff with permission to “view ops roster”

---

**Acceptance Criteria**

* Able to view existing shift patterns in the shift patterns drawer - split into ‘current’ and ‘upcoming’ tabs depending on the shift pattern’s effective/end dates
* Able to view each shift pattern as a card, displaying the required info as per biz req 4
* Able to access actions to add, edit, and delete shift patterns within the drawer

---

## MOVE-3610 · Add Shift Pattern

*Story · Ready For QA Testing · updated 2026-10-05*

**User Story**

As an ops user, I want to create a repeating shift pattern to assign to employees, so that I employees can be assigned to their shift on a recurring basis without having to configure each employee’s work arrangement individually/daily.

**Business Requirements**

1. **Access ‘add shift pattern’ action**

* From [shift patterns drawer](https://westpoint.atlassian.net/browse/MOVE-3609) → primary CTA to ‘add shift pattern’

2. **Input shift pattern**

* When user click on ‘add shift pattern’ button → open add shift pattern modal

    * Modal header = “Add Shift Pattern” 
    * Primary CTA = “Add”
    * Secondary CTA = “Cancel”
    

| **Label** | **Field Type** | **Required / Optional** | **Validation** | **Remarks** |
| --- | --- | --- | --- | --- |
| Effective Date | Date picker  | Required | See 2.2 & 2.3 for validation details | Key concept: only one active shift pattern can exist for any given period |
| End Date | Date picker | Required |
| Repeat Every {{x}} Week(s) | x = number input | Required | Default input = 1 Accept only positive integers | Defines the repeating cycle for the shift pattern being created  Number of weeks for user to input shift assignment dependent on x (see biz req 2.4)  E.g. if x = 1 → see 1 week of shift pattern to input  E.g. if x = 2 → see 2 weeks of shift pattern to input |

* E.g. payroll generation date is 28th of the month → today is 20 Aug

| **Field** | **Validation / Remarks** |
| --- | --- |
| Effective date  | Able to select any future date, today, or past date within the current month **AND** date does not overlap with effective period of an existing shift pattern  Disable invalid dates on date picker, with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable invalid effective/end date`) If have existing shift pattern and existing shift pattern end date = within current/future months Default effective date = day after previous shift pattern end date  Else → default effective date = today’s date  |
| End date | Able to select any date that is > effective date  **AND** date does not overlap with effective period of an existing shift pattern  Disable invalid dates on date picker, with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable invalid effective/end date`) |

* E.g. payroll generation date is 28th of the month → today is 29 Aug

| **Field** | **Validation / Remarks** |
| --- | --- |
| Effective date  | Able to select any date from next month onwards  **AND** date does not overlap with effective period of an existing shift pattern  Disable invalid dates on date picker, with tooltip If have existing shift pattern and existing shift pattern end date = within next month onwards Default effective date = day after previous shift pattern end date  Else → default effective date = 1st of next month  |
| End date | Able to select any date that is > effective date  **AND** date does not overlap with effective period of an existing shift pattern  Disable invalid dates on date picker, with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable invalid effective/end date`) |

* For each week, display the below components 

    * No. of weeks as indicated by x – see biz req 2.1, row 3
    * E.g. if x=2, then will see 2 sets of the components (1 set of components is for 1 week) 
    

| **Component** | **Description** | **Validation / Remarks** |
| --- | --- | --- |
| Header | “Week x” | Where x = 1, 2, 3 etc.  |
| Columns | Days of the week  | Display as “Mon” “Tue” “Wed” “Thu” “Fri” Sat” Sun”  |
| Rows | Row 1 = “AM” → refers to morning shift Row 2 = “PM” → refers to afternoon shift Row 3 = “Standby” → refers to standby duty  |  |
| Dropdown for each “cell” in the “table” | To select employee(s) to assign to the selected shift for that day  E.g. assign employee John Tan to AM shift on Monday Dropdown options → list of employees with  Active contracts (employee status = active / suspended) as at today. **and** Department = operations Group dropdown options: **Selected** (i.e. selected for the current shift)  **Available** (i.e. not yet selected for that day’s AM/PM shift) **Unavailable** (i.e. already selected for that day’s AM/PM shift) In AM dropdown → unavailable = employees already selected for PM shift In PM dropdown → unavailable = employees already selected for AM shift  Within each group → sort employees by alphabetical order | Allow multi-select for each dropdown → i.e. can assign multiple employees to the same shift on the same day  No minimum input for each dropdown → i.e. can select 0 employees = no one required for that shift  **For AM & PM & standby**: when make first input for that row (i.e. all other cells in that row is blank) → auto-populate all blank cells in that row   Once there is input in the cell → cell not affected by any manual adjustment of other cells in that row  **For Sat & Sun PM only**: disable + don’t auto-populate any input  No shift assignment required for Sat & Sun PM **For AM & PM only**: able to select the same employee only once per day  E.g. select John Tan under Monday AM shift → unable to select John Tan under Monday PM shift (John Tan in ‘unavailable’ group in PM dropdown) **For standby only**: able to select any name, regardless of AM/PM assignment  E.g. select John Tan under Monday AM shift → still able to select John Tan for standby After select assignment  Able to see total number selected for that shift (e.g. “4 selected”)  Also able to see names of selected staff for that shift (e.g. “John Tan, Jane Lee, David Ho, Joel Goh”)  |
| ‘Clear’ button | Clears all input for that week  | Applies only to selected week  E.g. if pattern is repeat every 2 weeks → see 2 weeks of shift pattern to input Click ‘clear’ in week 1 → remove all week 1 input, any week 2 input remains/ |

For current implementation – assume no payroll generation date for now i.e. all edits are considered before payroll generation date for the month (biz req 2.2). Will implement logic for biz req 2.3 after payroll module implemented. 

3. **Add shift pattern, or cancel**

* When user clicks ‘add’:

    * Add shift pattern modal closes → remain on the shift patterns drawer
    * View success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Toaster: add shift pattern successfully`)
    * The new shift pattern is visible in calendar on dates within the effective period
    * The new shift pattern is displayed under the appropriate tab in [shift patterns drawer](https://westpoint.atlassian.net/browse/MOVE-3609) based on effective & end date:
    
        * Display under ‘current' tab if 
        
            * Effective date = today/past date, and 
            * End date = today/future date 
            
        * Display under ‘upcoming’ tab if 
        
            * Effective date = future date 
            
        
    * If effective & end date = past date → not shown in shift pattern drawer (but visible on calendar) 
    

* When any required fields are missing input → unable to add shift pattern

    * Display error toaster message (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Toaster: unable to add/save shift pattern`)
    * Required fields with missing input in error state (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Fields error state: add/save shift pattern`)
    

* When user clicks ‘cancel':

    * Shift pattern not added, no data saved
    * Add shift pattern modal closes, remain on shift patterns drawer
    
* Note: similar outcome (shift pattern not added, no data saved) when user close browser, refresh browser, or select ‘back’ on browser

4. **Permissions allowed to add shift pattern**

* Master & Junior System Admin
* Any tenant staff with permission to “add shift pattern”

---

**Acceptance Criteria**

* Able to add weekly shift patterns, repeating every x weeks 

    * X = number of weeks' assignment that user has to input when creating shift pattern
    
* Unable to create shift pattern with effective period overlapping with another existing shift pattern 

    * Invalid dates are disabled with tooltip on date pickers for effective date and end date 
    
* Able to assign employees to AM, PM, and standby shift for each day 

    * Employees cannot be assigned to both AM & PM shift on the same day 
    
* View shift assignment dropdown options grouped by selected, availalbe, and unavailable
* On save, the shift pattern appears in the correct tab (current/upcoming) in manage shift patterns drawer, based on its effective date
* Unable to add shift pattern if any required fields missing input
* Able to cancel adding new shift pattern

---

## MOVE-3611 · Edit Shift Pattern

*Story · Ready For QA Testing · updated 2026-10-05*

**User Story**

As an ops user, I want to edit an existing shift pattern, so that any changes to effective period and/or shift assignments can be accurately reflected.

Note: unable to edit if end date = past date, as shift pattern would have ended → no longer visible in drawer, unable to access shift pattern to edit 

**Business Requirements**

1. **Access ‘edit’ action**

* From [shift patterns drawer](https://westpoint.atlassian.net/browse/MOVE-3609) → within each shift pattern card → button (icon) to edit shift pattern 

* Enable edit for all shift patterns except 

    * If today’s date > payroll generation date for this month AND effective date & end date = past date / any date within current month (see biz req 2.2, row 1)
    * Disable with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –`Tooltip: disable edit button` )
    

Note 1: for current implementation – assume no payroll generation date i.e. enable edits for all shift patterns for now. Will implement disable logic after payroll module implemented. 

Note 2: if end date has passed, would not be able to view shift pattern in shift patterns drawer anymore → i.e. unable to edit shift pattern if end date has passed 

2. **Edit shift pattern**

* When user click on edit button in shift pattern card → open edit shift pattern modal

    * Modal header = “Edit Shift Pattern” 
    * Primary CTA = “Save”
    * Secondary CTA = “Cancel”
    * Pre-fill modal fields and pattern options based on the selected shift pattern being edited 
    

* E.g. payroll generation date is 28th of the month → today is 20 Aug

| **Pattern** | **Effective Date** | **End Date** | **Editable Fields** | **Remarks** |
| --- | --- | --- | --- | --- |
| Current | Effective date = today/past date | End date = future date  | End date only  | End date should be > effective date  Able to select past date within current month (e.g. today is 20 Aug → able to select end date = 15 Aug, not able to select end date = 15 Jul)  Disable invalid dates on date picker, with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable invalid effective/end date`) AM/PM/standby assignments in display-only list UI (refer to Figma)  |
| Upcoming | Effective date = future date  | End date = future date | All fields  | Validation of all fields same as when [adding shift pattern](https://westpoint.atlassian.net/browse/MOVE-3610) (see biz req 2.1, 2.2, 2.4)  |

* E.g. payroll generation date is 28th of the month → today is 29 Aug

| **Pattern** | **Effective Date** | **End Date** | **Editable Fields** | **Remarks** |
| --- | --- | --- | --- | --- |
| Current / upcoming | Effective date = past date or any date within current month (E.g. today is 29 Aug, effective date = 30 Aug) | End date = past date or any date within current month (E.g. today is 29 Aug, end date = 30 Aug) | None | Disable ‘edit' button with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable edit button`) |
| Current / upcoming  | Effective date = past date or any date within current month (E.g. today is 29 Aug, effective date = 30 Aug) | End date = future date in next month or beyond  (E.g. today is 28 Aug, end date = 1 Sep) | End date only | End date should be > effective date **and** in next month or beyond  Unable to select any date within current month (e.g. today is 29 Aug → able to select end date = 15 Sep, not able to select end date = 30 Aug)  Disable invalid dates on date picker, with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable invalid effective/end date`) AM/PM/standby assignments in display-only list UI (refer to Figma)  |
| Upcoming | Effective date = future date in next month or beyond  (E.g. today is 28 Aug , effective date = 1 Sep 2026)  | End date = future date in next month or beyond  (E.g. today is 28 Aug, end date = 1 Sep) | All fields  | Effective date should be in the next month or beyond E.g. today is 29 Aug → unable to select effective date = any date in Aug 2026  End date should be > effective date Disable invalid dates on effective/end date picker, with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable invalid effective/end date`) Validation of shift pattern options same as when [adding shift pattern](https://westpoint.atlassian.net/browse/MOVE-3610) (see biz req 2.4) |

For current implementation – assume no payroll generation date for now i.e. all edits are considered before payroll generation date for the month (biz req 2.1). Will implement logic for biz req 2.2 after payroll module implemented. 

3. **Save edits, or cancel**

* When user clicks ‘save’:

    * Edit shift pattern modal closes, remain on shift patterns drawer
    * View success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Toaster: save shift pattern edits successfully`)
    * The updated shift pattern is displayed in the shift patterns drawer, under the current/upcoming tab (depending on effective/end date)
    
        * Unless end date = past date → no longer able to view shift pattern in shift patterns drawer 
        
    

* When any required fields are missing input → unable to save shift pattern

    * Display error toaster message (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Toaster: unable to add/save shift pattern`)
    * Required fields with missing input in error state (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Fields error state: add/save shift pattern`)
    

* When user clicks ‘cancel:

    * Shift pattern is not updated, no data saved
    * Edit shift pattern modal closes, remain on shift patterns drawer
    
* Note: similar outcome (shift pattern not updated, no data saved) when user close browser, refresh browser, or select ‘back’ on browser

4. **Permissions allowed to edit shift pattern**

* Master & Junior System Admin
* Any tenant staff with permission to “edit shift pattern”

---

**Acceptance Criteria**

* Able to edit all existing shift patterns \[for current implementation, before develop payroll module\] 
* Edit shift pattern modal opens pre-filled with existing info 
* Able to edit only end date, if effective date is today/has passed \[for current implementation, before develop payroll module\] 
* Able to edit all fields, if effective date is future date \[for current implementation, before develop payroll module\] 
* Successfully save shift pattern edits
* Cancel saving of shift pattern edits

---

## MOVE-3658 · [x] Edit Roster Mode (Calendar View)

*Story · To Define Tasks · updated 2026-09-14*

**User Story**  
As an ops user, I want to edit the shift assignments for a single date at a time, so that I can reflect any ad-hoc roster changes accurately.

**Business Requirements**

1. **Access ‘edit roster’ action**

* From monthly calendar → primary CTA to ‘edit roster'

* If future month (next month & beyond) → **always** **enable** edit roster
* If past month (previous month & earlier) → **always disable** edit roster with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – )
* If current month and today’s date < payroll generation date for this month → **enable** edit roster 
* If current month and today’s date > payroll generation date for this month → **disable** edit roster with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – )

For current implementation – assume no payroll generation date for now i.e. always enable edit roster for current month for now. Will implement disable logic after payroll module implemented. 

2. **Edit roster mode** 

* When user click on ‘edit roster' button → monthly calendar view enters edit roster mode 

* Month navigation is disabled 
* All events in calendar greyed out 
* Able to select individual date → cell will be in selected state (cell is highlighted + that day's events shown in colour) + [edit roster drawer](https://westpoint.atlassian.net/browse/MOVE-3769) opens

    * As long as edit roster enabled → able to select any date within that month (even if past date)
    
* Remove buttons to ‘manage shift patterns’ and ‘edit roster’

    * Instead, show buttons: ‘Save All Edits’ (primary CTA) and ‘Cancel’ (secondary CTA)
    

3. **Save all roster edits, or cancel** 

* When user clicks ‘save all edits’ on monthly calendar while in edit roster mode :

    * All [roster edits made to individual dates](https://westpoint.atlassian.net/browse/MOVE-3769) within that session are saved successfully 
    
        * Only the roster for individual date is updated → underlying [shift pattern](https://westpoint.atlassian.net/browse/MOVE-3610) not affected by edits to individual date
        
    * Remain on monthly calendar view, exit edit roster mode (revert to default non-editing view) 
    * View success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – )
    

* When user clicks ‘cancel:

    * All roster edits made to individual dates within that session are not saved
    * Remain on monthly calendar view, exit edit roster mode (revert to default non-editing view) 
    
* Note: similar outcome (edits not saved) when user close browser, refresh browser, or select ‘back’ on browser

4. **Permissions allowed to access edit roster mode**

* Master & Junior System Admin
* Any tenant staff with permission to “edit ops roster”

---

**Acceptance Criteria**

* Always able to edit roster for future months 
* Always not allowed to edit roster for past months
* Allowed to edit roster for current month only if current month’s payroll generation date has not passed 
* Not allowed to edit roster for current month if current month’s payroll generation date has passed 
* In edit roster mode, able to select any date within that month and open the edit roster drawer 
* Any changes saved while in edit roster drawer are reflected immediately in the calendar, while still in edit roster mode.
* Users can edit multiple days within the same edit roster session
* Successfully save all edits made during the edit roster session 
* Cancel saving all edits made during the edit roster session

---

## MOVE-3659 · Shift Details Card

*Story · Ready For QA Testing · updated 2026-09-24*

**User Story**  
As an ops user, I want to view the names of employees within a roster info group (standby/AM/PM/not assigned/on leave) for each date in the monthly calendar, so that I can have a quick view of shift assignments for that date without having to open edit roster drawer or view shift pattern details.

**Business Requirements**

1. **Access shift details card**

* From monthly calendar → click on any info group bar on a specific date → open shift details card for that specific info group on that specific date

Note: info in shift details card is for view only; unable to access any edit actions

2. **View assigned employees in shift details card** 

* Card header = “Info group label - selected date” 

    * E.g. “Standby - 20 Aug 2026” 
    
* Display names of assigned employees in alphabetical order – see details in table below

| **Info Group Label** | **Description** | **Validation / Remarks** |
| --- | --- | --- |
| Standby | Display full names of employees assigned to standby duty for that date Under each employee’s name, display reason for standby (e.g. “Assigned in pattern”, or whatever user manually input – see [3769](https://westpoint.atlassian.net/browse/MOVE-3769), biz req 2.1, row 3) If 0 employee assigned for that date → display “No employee assigned”  | **List of names should include all assigned employees,** regardless of suspension, absence, or leave  If employee status for that date = suspended → display “suspended” tag beside employee’s name  If employee marked as absent for that date (see [3769](https://westpoint.atlassian.net/browse/MOVE-3769), biz req 2.1, row 5) → display “absent” tag beside employee’s name  \[Implement after leave module\] if employee on approved leave for that date → display “on leave” tag beside employee’s name  List of names should exclude [employees that become inactive](https://westpoint.atlassian.net/browse/MOVE-1607) |
| AM | Display full names of employees assigned to AM shift for that date |
| PM | Display full names of employees assigned to PM shift for that date |
| Not Assigned | Display full names of employees not assigned to AM or PM shift for that date (i.e. shift selection in [edit roster drawer](https://westpoint.atlassian.net/browse/MOVE-3769) = “N.A.”) |
| On Leave | Display full names of employees who are on approved leave on that date (i.e. leave status = approved, any leave type) | \[[Implement after leave module\]](https://westpoint.atlassian.net/browse/MOVE-3780) pull info from leave module For current implementation, assume on leave count = 0 |

Note: employee count shown in the info group “bar” in date “cell” on monthly calendar does not necessarily match the number of employee names displayed in the card

3. **Shift details card interactions** 

* Able to open only one shift details card at once 

    * Clicking on another info group opens that group’s card → replaces view of the current card 
    
* Card closes when (1) click anywhere outside it, (2) select 'x' on the card, (3) change viewing month, (4) select any CTAs on monthly calendar view

4. **Permissions allowed to view shift details cards**

* Master & Junior System Admin
* Any tenant staff with permission to “view ops roster”

---

**Acceptance Criteria**

* Click on an info group “bar” within a date “cell” on the roster monthly calendar opens a shift details card with names of the employees that fall under that info group (as per details in biz req 2)

    * View respective status tags for employees on leave / absent / suspended in the shift details card for standby/AM/PM/not assigned
    * Exclude inactive employees from all shift details cards
    
* Able to open only one shift details card at a time 
* Shift details card info is view only

---

## MOVE-3660 · [Payroll] Standby Calculation

*Story · To Define Tasks · updated 2026-09-29*

**User Story**  
As an HR user, I want the system to automatically calculate standby allowance based on the employee's standby assignment, so that the correct standby allowance is included in the employee's payroll without requiring manual calculation.

**Business Requirements**

1. **Check standby assignment for the current month** 

* On payroll generation date for non-driver employees → check standby assignment for all dates in the current month 

    * Based on [actual roster for each date](https://westpoint.atlassian.net/browse/MOVE-3769), **not** the shift pattern 
    
* Identify the total number of days of standby assignment for each employee 
* Differentiate between weekdays (Mon-Fri), Saturdays, Sundays, and public holidays 

    * Do not double count public holidays i.e. a PH on Monday should be counted as a PH, and excluded from the weekday count
    

| **Employee Name** | **Day Type** | **Count** |
| --- | --- | --- |
| Employee A | Weekday | 20 |
| Employee A | Saturday | 4 |
| Employee B | Weekday | 20 |
| Employee B | Sunday / Public Holiday | 3 |
| Employee C | Weekday | 15 |
| Employee C | Sunday / Public Holiday | 1 |
|  etc. |  |  |

2. **Store standby allowance rate card** 

* For now, can hard code it in backend 
* Future: configurable by user in frontend (tenant settings module) 

| **Day Type** | **Standby Allowance Amount**  | **Standby Allowance Unit** |
| --- | --- | --- |
| Weekday (Monday - Friday) | $15.00 | Per day |
| Saturday | $40.00  | Per day |
| Sunday / Public Holiday | $70.00  | Per day |

3. **Calculate standby allowance for all eligible employees** 

* If employee’s active contract indicates standby allowance eligible = yes (see [3420](https://westpoint.atlassian.net/browse/MOVE-3420), biz req 2.2, row 6)

    * Based on employee’s standby assignment for the current month (biz req 1), using the standby allowance rate card (biz req 2)
    * See example calculation below 
    
* If employee’s active contract indicates standby allowance eligible = no 

    * Even if employee was assigned to any standby duty that month, no calculation for standby allowance required for that employee 
    

| **Employee Name** | **Day Type** | **Count** | **Standby Allowance Payable per Day Type** | **Standby Allowance Payable per Employee** |
| --- | --- | --- | --- | --- |
| Employee A | Weekday | 20 | 20 \* $15.00 = $300.00 | **Employee A = $460.00**  
($300.00 + $160.00) |
| Employee A | Saturday | 4 | 4 \* $40.00 = $160.00 |
| Employee B | Weekday | 20 | 20 \* $15.00 = $300.00 | **Employee B = $510.00**  
($300.00 + $210.00) |
| Employee B | Sunday / Public Holiday | 3 | 3 \* $70.00 = $210.00 |
| Employee C | Weekday | 15 | 15 \* $15.00 = $225.00 | **Employee C = $295.00**  
($225.00 + $70.00)  |
| Employee C | Sunday / Public Holiday | 1 | 1 \* $70.00 = $70.00 |

4. **Display standby allowance in pay slip** 

* For employees with standby allowance, display calculated allowance in their pay slip for that month 
* Line item label: “Standby Allowance” 

---

**Acceptance Criteria**

* Standby allowance is calculated for eligible employees, based on the days they are assigned to standby duty, as per indicated in the roster 
* The right rate for standby allowance calculation is applied based on the day type
* The calculated standby allowance is reflected in the employee's payroll

---

## MOVE-3705 · Delete Shift Pattern

*Story · Ready For QA Testing · updated 2026-10-09*

**User Story**

As an ops user, I want to delete an upcoming shift pattern when it is no longer required/if there any changes for that effective period, so that I can extend a previous shift pattern, or create a new pattern, for that period.

**Business Requirements**

1. **Access ‘delete’ action**

* From [shift patterns drawer](https://westpoint.atlassian.net/browse/MOVE-3609) → within each shift pattern card → button (icon) to delete shift pattern

* If effective date has passed → hide delete button 
* If effective date is in current month and has not passed

    * If effective date in future month → enable delete button 
    * If effective date in current month
    
        * If today < payroll generation date for current month → enable delete button
        * If today > payroll generation date for current month → hide delete button  
        
    

For current implementation – assume no payroll generation date i.e. always enable delete as long as effective date has not passed. Will implement logic to hide delete button if effective date is in current month, after payroll module implemented.

2. **Prompt user to confirm deletion of shift pattern**

* When user click on ‘delete button → open delete shift pattern modal (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Modal: delete shift pattern`)

* Result of selecting ‘confirm’:

    * Delete shift pattern modal closes
    * Display success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Toaster: successfully delete shift pattern`)
    * User remains on shift patterns drawer – deleted shift pattern not visible 
    * Monthly calendar view also updated – deleted shift pattern not visible 
    

* Result of selecting ‘cancel’ (same as when user clicks on 'x' button or anywhere outside modal) :

    * Delete shift pattern modal closes
    * User remains on shift patterns drawer 
    * Shift pattern still exists/still visible in drawer & monthly calendar 
    

3. **Permissions allowed to delete shift pattern** 

* Master & Junior System Admin
* Any tenant staff with permission to “delete shift pattern”

---

**Acceptance Criteria**

* User with permission can see and access ‘delete’ action when the shift pattern effective date has not passed (for current implementation, before payroll module)
* Deletion action has to be confirmed by user before the shift pattern can be successfully deleted
* Deleted shift pattern is no longer visible in shift patterns drawer or monthly calendar 
* Able to cancel deletion of the shift pattern

---

## MOVE-3759 · Design - Roster

*Task · To Define Tasks · updated 2026-09-02*

_(no description)_

---

## MOVE-3769 · Edit Roster - Individual Date (Drawer)

*Story · Ready For QA Testing · updated 2026-09-30*

**User Story**  
As an ops user, I want to edit the shift assignments for a single date at a time, so that I can reflect any ad-hoc roster changes accurately.

**Business Requirements**

1. **Access edit roster for individual date**  

* Click ‘edit’ from [view roster drawer](https://westpoint.atlassian.net/browse/MOVE-3967)

* If selected date in future month (next month & beyond) → **always** **enable** edit 
* If selected date in past month (previous month & earlier) → **always disable** edit with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable edit button for past month`)
* If selected date in  current month and today’s date < payroll generation date for this month → **enable** edit 
* If selected date in current month and today’s date > payroll generation date for this month → **disable** edit with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable edit button`)

For current implementation – assume no payroll generation date for now i.e. always enable edit for current month for now. Will implement disable logic after payroll module implemented. 

2. **Edit roster drawer info** 

* Drawer header = “Edit Roster - \[selected day\], \[selected date\]” 

    * E.g. “Edit Roster - Friday, 21 Aug 2026” 
    
* Primary CTA = “Save” (see biz req 4.1)
* Secondary CTA = “Cancel” (see biz req 4.2) 
* View table of roster for selected date (see biz req 2.1)

| **Column Header** | **Field Type** | **Required / Optional** | **Validation / Remarks** |
| --- | --- | --- | --- |
| Employee | Display only | - | Each row= one employee  Display all employees with active contracts (employee status = active / suspended) as at selected date **and** department = operations  I.e. if employee’s contract end date = 10 Aug → will still see employee in drawer if select 9 Aug; will not see employee in drawer if select 11 Aug (see [1607](https://westpoint.atlassian.net/browse/MOVE-1607) for details) Display employees in alphabetical order  If employee status = suspended on selected date → display “suspended” tag beside employee’s name + disable all fields in employee’s row  If employee indicated as absent → display “absent” tag beside employee’s name + disable all fields in employee’s row (see row 5)  \[[Implement after leave module](https://westpoint.atlassian.net/browse/MOVE-3780)\] if employee is on leave (approved) on selected date → display “on leave” tag beside employee’s name + disable all fields in employee’s row  |
| Shift | Radio variant | Required | Options: AM / PM / NA Disable “PM” if selected date is a Saturday / Sunday  Able to select only one option  Default input = as per the shift pattern for selected date  If employee is not assigned to AM/PM for that date → default input “NA” Exception: public holidays → default input for all employees = “NA” (see biz req 3)  |
| Standby | Checkbox | Optional | Default checkbox selection = as per shift pattern for selected date  Display sub-text under checkbox --> “Assigned in pattern”  If uncheck default selection → sub-text should remain displayed If check = employee assigned to standby duty for selected date  Prompt user to input reason for standby, if not “assigned in pattern” (see biz req 2.2)  Display sub-text under checkbox → reason for standby  If uncheck (non-default selection) → remove sub-text  Standby assignment is independent of (does not affect) AM/PM shift assignment  |
| Extend | Checkbox | Optional | Default checkbox selection = not selected for all employees If check = employee extended working hours for selected date  Prompt user to input number of hours extended + reason for extension (see biz req 2.3)  Display sub-text under checkbox → no. of hours extended - reason for extension (e.g. “4hr - reason”) If uncheck → remove sub-text  Extension is independent of (does not affect) AM/PM/standby assignment  |
| Absent | Toggle | Optional | Default not selected for all employees If check = employee not on leave, but was absent on selected date Display “absent” tag beside employee’s name (column 1) Disable all fields in employee’s row If uncheck → remove “absent” tag  Enable all fields in employee’s row  Absence is independent of (does not affect) AM/PM/standby assignment  |

* When user checks “standby” for any employee who was not already default assigned to standby based on shift pattern (i.e. employee’s reason for standby =/= “assigned in pattern”) → open assign standby modal
* Modal header = “Assign Standby: \[employee’s name\]” 

1. Reason for Standby → required, text input, max 120 characters 

* Result of selecting ‘save’:

    * Assign standby modal closes
    * User remains on edit roster drawer
    * Standby for selected employee checked 
    
        * Display sub-text under checkbox → reason for standby
        
    

* Result of selecting ‘cancel’ (same as when user clicks on 'x' button or anywhere outside modal) :

    * Assign standby modal closes
    * User remains on edit roster drawer
    * Standby for selected employee remains not checked
    

* When user checks “extend” for any employee → open extend shift modal
* Modal header = “Extend Shift: \[employee’s name\]” 

1. Number of hours extended → required, number input, 1 decimal place, allow increments of 0.5

    1. Round up input, where applicable (e.g. user input 0.25 → round up to 0.5) 
    
2. Reason for Extension → required, text input, max 120 characters

* Result of selecting ‘save’:

    * Extend shift modal closes
    * User remains on edit roster drawer
    * Extend for selected employee checked 
    
        * Display sub-text under checkbox → no. of hours extended • reason for extension (e.g. 4 hr • reason)
        
    

* Result of selecting ‘cancel’ (same as when user clicks on 'x' button or anywhere outside modal) :

    * Extend shift modal closes
    * User remains on edit roster drawer
    * Extend for selected employee remains not checked
    

3. **Exception case: public holidays**

| **Column Header** | **Enable / Disable** | **Valdiation / Remarks** |
| --- | --- | --- |
| Employee | - | Still a display only field Same behaviour as non-PH, for suspended employees / employees on leave (see biz req 2.1, row 2)  |
| Shift | Disable | Default input for all employees (regardless of shift pattern) = NA |
| Standby | Enable | Same behaviour as non-public holiday → see biz req 2.1 (row 3) & biz req 2.2 |
| Extend | Disable | Unable to extend |
| Absent | Enable | Same behaviour as non-public holiday → see biz req 2.1 (row 5) |

4. **Save edits, or cancel**

* When user clicks ‘save’:

    * Changes are saved and take effect immediately reflected in calendar.
    * Edit roster drawer closes, view returns to monthly calendar
    * View success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Toaster: save roster edits successfully`)
    

* When any required fields are missing input → unable to save edits

    * Display error toaster message (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Toaster: unable to save roster`)
    * Required fields with missing input in error state (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Fields error state: save roster`)
    

* When user clicks ‘cancel':

    * Changes are not saved
    * Redirect to monthly calendar view
    
* Note: similar outcome (profile not updated, no data saved) when user close browser, refresh browser, or select ‘back’ on browser

5. **Permissions allowed to edit ops roster on individual dates**

* Master & Junior System Admin
* Any tenant staff with permission to “edit ops roster”

---

**Acceptance Criteria**

* While in edit roster mode, able to select an individual date to edit the roster for that date within a drawer
* Within edit roster drawer - view all ops employees with active contracts (as at selected date), and their assigned AM/PM/standby shift as defined in the shift pattern (for default view) 

    * If employee is suspended or on approved leave on selected date → disable all fields in employee’s row 
    
* Able to manually edit AM/PM shift for each employee on the selected date 
* Able to manually edit standby shift for each employee on the selected date, with reason for standby 
* Able to extend shift for each employee on the selected date, with the no. of hours extended and reason for extension
* Able to indicate each employee as absent on the selected date 
* If selected date is a public holiday, all employees default assigned to NA shift, with shift selection and extend selection disabled
* Edits to the individual date are only saved within the session when the drawer closes

    * Able to immediately view updated roster for that date in the calendar, while still in edit roster mode
    * Edits to the individual date are saved permanently only when user selects ‘save all edits’ in calendar view, while in edit roster mode 
    
* Cancel roster edits made to the individual date in the drawer, without exiting edit roster mode

---

## MOVE-3780 · [After Leave] Reflect Ops Employees on Approved Leave in Roster

*Story · To Define Tasks · updated 2026-09-29*

**User Story**

As an ops user, I want to view when any ops employees are on leave, so that I can ensure sufficient resources are assigned to each shift, and also avoid assigning the employee who is on leave to any shift. 

**Business Requirements**

1. **Identify ops employees on approved leave** 

* Consider employees with at least 1 active contract (i.e. employee status = active / suspended) and department = operations 

    * If employee has applied for leave (leave type = any), and leave status = approved 
    

2. **Display count of ops employees on approved leave in roster monthly calendar**

* See [3608](https://westpoint.atlassian.net/browse/MOVE-3608), biz req 2.2

| **Info Group in Monthly Calendar** | **Count Ops Employees on Approved Leave** | **Remarks** |
| --- | --- | --- |
| Standby | Exclude | Applies to all dates during approved leave application period |
| AM | Exclude |
| PM | Exclude |
| Not Assigned | Exclude |
| On Leave | Include | Applies to all dates during approved leave application period If count = 0 → hide “on leave” info group from that date’s cell on monthly calendar  |

3. **Display names of ops employees on approved leave in shift details card**

* See [3659](https://westpoint.atlassian.net/browse/MOVE-3659), biz req 2

| **Shift Details Card of Each Info Group** | **Name of Ops Employees on Approved Leave** | **Remarks** |
| --- | --- | --- |
| Standby | Include | Applies to all dates during approved leave application period Names should be accompanied by “on leave” status tag beside it |
| AM | Include |
| PM | Include |
| Not Assigned | Include |
| On Leave | Include | Applies to all dates during approved leave application period No need “on leave” status tag (since the info group label is already “on leave”)  |

4. **Display names of ops employees on approved leave in edit roster drawer (for individual date)**

* When user opens edit roster drawer for an individual date, names of ops employees on approved leave should be displayed in the list of employees (see [3769](https://westpoint.atlassian.net/browse/MOVE-3769), biz req 2.1, row 1) 

    * Display “on leave” tag beside employee’s name
    * Disable all fields for employee on leave (view only, cannot be edited) 
    * Applies to all dates during approved leave application period 
    

---

**Acceptance Criteria**

* Identify ops employees who are on approved leave as per biz req 1 
* Exclude ops employees who are on approved leave from the count of standby/AM/PM/not assigned info groups on roster monthly calendar view 
* Count ops employees who are on approved leave under the on leave info group on roster monthly calendar view 
* Include names of ops employees who are on approved leave in the shift details cards for all info groups 

    * For dates during employee’s leave application period, display employee’s name with “on leave” status tag for the standby/AM/PM/not assigned info groups
    * No “on leave” status tag for the on leave info group 
    
* Include names of ops employees who are on approved leave in the edit roster drawer for all dates 

    * For dates during employee’s leave application period, display employee’s name with “on leave” status tag & disable all fields

---

## MOVE-3967 · View Roster - Individual Date (Drawer)

*Story · Ready For QA Testing · updated 2026-09-28*

**User Story**  
As an ops user, I want to view the shift assignments for a single date at a time, so that I can view the details and access edit action if required.

**Business Requirements**

1. **Access view roster for individual date**  

* On [monthly calendar](https://westpoint.atlassian.net/browse/MOVE-3608) view → click on a date (“cell”) in the viewing month 

    * Able to select and view roster for any date, including past dates
    

2. **View roster drawer info** 

* Drawer header = “View Roster - \[selected day\], \[selected date\]” 

    * E.g. “View Roster - Friday, 21 Aug 2026” 
    
* Primary CTA = “[Edit](https://westpoint.atlassian.net/browse/MOVE-3769)”
* View table of roster for selected date (see details below) 

* 3 sections in the table: “AM”, “PM”, “Not Assigned”

    * Display count of employee in that section beside section header (e.g. “AM (4)” )
    
* For each section, display the following information: 

| **Column Header** | **Validation / Remarks** |
| --- | --- |
| Employee | In each section, display employees assigned to that shift (AM/PM/not assigned)  As per defined in the shift pattern for specified date, or as per [saved edits](https://westpoint.atlassian.net/browse/MOVE-3769) for individual date If employee is not assigned to AM/PM for that date → i.e. appear under “not assigned” **Exception: public holidays** → default assignment for all employees (assuming no [edits](https://westpoint.atlassian.net/browse/MOVE-3769) made) = “not assigned”  Any [edits made](https://westpoint.atlassian.net/browse/MOVE-3769) overrides default defined in shift pattern One row= one employee  Display employees in alphabetical order  If employee status = suspended on selected date → display “suspended” tag beside employee’s name If employee marked as absent [via edit](https://westpoint.atlassian.net/browse/MOVE-3769) → display “absent” tag beside employee’s name \[[Implement after leave module](https://westpoint.atlassian.net/browse/MOVE-3780)\] if employee is on leave (approved) on selected date → display “on leave” tag beside employee’s name  Note: if employee is inactive, should no longer see employee in the view roster drawer (see [1607](https://westpoint.atlassian.net/browse/MOVE-1607), biz req 2.4) |
| Standby | Checked/unchecked as per defined in the shift pattern for specified date, or as per [saved edits](https://westpoint.atlassian.net/browse/MOVE-3769) for individual date Any [edits made](https://westpoint.atlassian.net/browse/MOVE-3769) overrides shift pattern If employee assigned to standby that date via shift pattern (checked) → display sub-text under checkbox → “Assigned in pattern” Even if uncheck standby assignment manually [via edit](https://westpoint.atlassian.net/browse/MOVE-3769) → sub-text should remain displayed If employee assigned to standby that date manually [via edit](https://westpoint.atlassian.net/browse/MOVE-3769) (checked) → display reason for standby as sub-text under checkbox (see [3769](https://westpoint.atlassian.net/browse/MOVE-3769), biz req 2.21)  If uncheck standby assignment that was manually added → remove sub-text  |
| Extend | Default unchecked for all employees, unless shift was extended when editing roster for that date (see [3769](https://westpoint.atlassian.net/browse/MOVE-3769), biz req 2.3)  If extend shift option was checked → display extended working hours + reason for extension as sub-text under checkbox  |
| Absent | Default unchecked for all employees, unless indicated as absent when editing roster for that date (see [3769](https://westpoint.atlassian.net/browse/MOVE-3769), biz req 2.1, row 5)  If absent option was checked → display “absent” tag beside employee’s name (column 1) |

3. **Access to other actions**

* Primary CTA: “[Edit](https://westpoint.atlassian.net/browse/MOVE-3769)” –> drawer for individual date enters edit mode

4. **Permissions allowed to view ops roster on individual dates**

* Master & Junior System Admin
* Any tenant staff with permission to “view ops roster”

---

**Acceptance Criteria**

* Able to select an individual date on monthly calendar to view the roster details for that date within a drawer
* Within view roster drawer - view all ops employees with active contracts (as at selected date), and their assigned AM/PM/standby shift as defined in the shift pattern, or as per saved edits for individual date

    * View respective status tag if employee is suspended / marked as absent / on approved leave 
    
* If selected date is a public holiday, all employees default assigned to “not assigned” 
* Able to view which employee was assigned to standby duty, with reason for standby 

    * For employee that was assigned to standby in shift pattern, always view reason for standby “assigned in pattern”, even if employee no longer assigned to standby after roster for individual date was edited
    
* Able to view which employee extended shift, and why 
* Able to view which employee was absent on specified date

---

## MOVE-4208 · [QA] Roster - Monthly Calendar

*QA Task · Done · updated 2026-10-12*

_(no description)_

---

## MOVE-4209 · [QA] Shift Details Card

*QA Task · Done · updated 2026-10-23*

_(no description)_

---

## MOVE-4210 · [QA] Manage Shift Patterns Drawer

*QA Task · Done · updated 2026-10-13*

_(no description)_

---

## MOVE-4211 · [QA] View Roster - Individual Date (Drawer)

*QA Task · Done · updated 2026-10-16*

_(no description)_

---

## MOVE-4228 · [QA] Edit Roster - Individual Date (Drawer)

*QA Task · Done · updated 2026-10-23*

_(no description)_

---

## MOVE-4229 · [QA] Roster Highlights

*QA Task · Done · updated 2026-10-12*

_(no description)_

---

## MOVE-4292 · [QA] Edit Shift Pattern

*QA Task · Done · updated 2026-10-26*

_(no description)_

---

## MOVE-4293 · [QA] Add Shift Pattern

*QA Task · Done · updated 2026-11-06*

_(no description)_

---

## MOVE-4370 · [QA] Sync Employee Status with Roster

*QA Task · Done · updated 2026-11-10*

_(no description)_

---

## MOVE-4371 · [QA] Delete Shift Pattern

*QA Task · Done · updated 2026-10-13*

_(no description)_

---

## MOVE-4417 · [UAT Deploy] [QA] Roster - Monthly Calendar

*UAT Deployment · Done · updated 2026-11-10*

_(no description)_

---

## MOVE-4419 · [UAT Deploy] [QA] Roster - Monthly Calendar

*UAT Deployment · Done · updated 2026-11-10*

_(no description)_

---

## MOVE-4422 · [UAT Deploy] [QA] Roster Highlights

*UAT Deployment · Done · updated 2026-11-13*

_(no description)_

---

## MOVE-4424 · [UAT Deploy] [QA] Manage Shift Patterns Drawer

*UAT Deployment · Done · updated 2026-11-10*

_(no description)_

---

## MOVE-4428 · [UAT Deploy] [QA] Delete Shift Pattern

*UAT Deployment · Done · updated 2026-11-10*

_(no description)_

---

## MOVE-4471 · [UAT Deploy] [QA] View Roster - Individual Date (Drawer)

*UAT Deployment · Done · updated 2026-11-10*

_(no description)_

---

## MOVE-4507 · [UAT Deploy] [QA] Edit Roster - Individual Date (Drawer)

*UAT Deployment · Done · updated 2026-11-10*

_(no description)_

---

## MOVE-4509 · [UAT Deploy] [QA] Shift Details Card

*UAT Deployment · Done · updated 2026-11-10*

_(no description)_

---

## MOVE-4528 · [UAT Deploy] [QA] Edit Shift Pattern

*UAT Deployment · Done · updated 2026-11-10*

_(no description)_

---

## MOVE-4618 · [UAT Deploy] [QA] Sync Employee Status with Roster

*UAT Deployment · Done · updated 2026-11-10*

_(no description)_

---

## MOVE-4621 · [UAT Deploy] [QA] Add Shift Pattern

*UAT Deployment · Done · updated 2026-11-10*

_(no description)_

---

## MOVE-4673 · [UAT Deploy] [QA] Sync Employee Status with Roster

*UAT Deployment · Pending Deploy (UAT) · updated 2026-11-10*

_(no description)_
