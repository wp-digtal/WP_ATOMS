# MOVE-3412 · WLA: HR - Personal Dashboard — Jira snapshot

Snapshot of epic MOVE-3412 and all child tickets, fetched 2026-11-26 for sessions without Jira access. Jira stays the source of truth; refresh with `tools/jira-snapshot.py` (see `JIRA_SNAPSHOT_README.md`).

- Epic status: To Do · last updated 2026-10-13
- Child tickets: 23

## Ticket list

| Key | Type | Status | Updated | Summary |
|---|---|---|---|---|
| MOVE-3776 | Story | To Define Tasks | 2026-11-06 | Submit Claim |
| MOVE-3943 | Story | To Define Tasks | 2026-11-06 | Claims Details Page  |
| MOVE-3944 | Story | To Define Tasks | 2026-09-14 | [x] Receive Submitted Claims (For Approvers) |
| MOVE-3945 | Story | To Define Tasks | 2026-11-06 | Approve/Reject Submitted Claim |
| MOVE-3946 | Story | To Define Tasks | 2026-11-06 | Apply Leave  |
| MOVE-3947 | Story | To Define Tasks | 2026-10-15 | [KIV] Leave Entitlement Change History |
| MOVE-3948 | Story | To Define Tasks | 2026-11-06 | Leave Details Page  |
| MOVE-3949 | Story | To Define Tasks | 2026-11-25 | Personal Dashboard Homepage |
| MOVE-3950 | Story | To Define Tasks | 2026-11-06 | Cancel Leave Application  |
| MOVE-3951 | Story | To Define Tasks | 2026-09-14 | [x] Receive Leave Applications (For Approvers) |
| MOVE-3952 | Story | To Define Tasks | 2026-11-06 | Approve/Reject Leave Application |
| MOVE-3953 | Story | To Define Tasks | 2026-11-19 | Pay Slip Details Page |
| MOVE-3954 | Story | To Define Tasks | 2026-11-06 | Download Pay Slip |
| MOVE-3956 | Story | To Define Tasks | 2026-11-25 | Personal Dashboard Highlights |
| MOVE-3958 | Story | To Define Tasks | 2026-11-06 | Cancel Submitted Claim |
| MOVE-3959 | Story | To Define Tasks | 2026-10-13 | [MVP2] Notify Employee of Leave Application Outcome |
| MOVE-3960 | Story | To Define Tasks | 2026-10-13 | [MVP2] Notify Employee of Claims Submission Outcome |
| MOVE-3961 | Story | To Define Tasks | 2026-10-13 | [MVP2] Notify Employee when Pay Slip Available |
| MOVE-3962 | Story | To Define Tasks | 2026-10-13 | [MVP2] Notify Approver when Leave Application Pending Approval |
| MOVE-3963 | Story | To Define Tasks | 2026-10-13 | [MVP2] Notify Approver when Claims Submission Pending Approval |
| MOVE-3964 | Story | To Define Tasks | 2026-11-06 | Claim Details Drawer |
| MOVE-3965 | Story | To Define Tasks | 2026-11-06 | Leave Application Details Drawer |
| MOVE-4351 | Story | To Define Tasks | 2026-11-10 | Leave Balance Details Drawer |

---

## MOVE-3776 · Submit Claim

*Story · To Define Tasks · updated 2026-11-06*

**User Story**  
As an employee, I want to create claims submission so that I can obtain the necessary approval for reimbursement.

**Business Requirements**

1. **Access ‘submit claims’ action** 

* On personal dashboard [homepage](https://westpoint.atlassian.net/browse/MOVE-3949) / [claims details page](https://westpoint.atlassian.net/browse/MOVE-3943) --> click on primary CTA ‘submit claim’ → open claim submission drawer

2. **Input claim submission details**

* Drawer header = “Submit Claim”
* Primary CTA = “Send for Approval” (see biz req 3.1 & 3.2)
* Secondary CTA = “Cancel” (see biz req 3.3)
* All fields and logic same as submit claim drawer in claims module (see [3799](https://westpoint.atlassian.net/browse/MOVE-3799), biz req 2)

    * Exception: employee field not required 
    

3. **Send claim submission for approval, or cancel**

* Behaviour same as submitting claim in claims module (see [3799](https://westpoint.atlassian.net/browse/MOVE-3799), biz req 3)

Note: successfully submitted claims should be sent to employee’s claims approver [for approval/rejection](https://westpoint.atlassian.net/browse/MOVE-3952)

4. **Permissions allowed to submit claim**

* Master & Junior System Admin
* Any tenant staff with permission to “manage own dashboard”

IMPORTANT NOTE: the permission to “manage own dashboard” should give user the access to manage only their **OWN** dashboard i.e. apply for their own leave, submit their own claims, view their own pay slip, etc. User should not have permission to access the personal dashboard of any other employee.

---

**Acceptance Criteria**

---

## MOVE-3943 · Claims Details Page 

*Story · To Define Tasks · updated 2026-11-06*

**User Story**  
As an employee, I want to view my claim submissions, so that I can keep track of my claim status.  
As an employee who is a claim approver for other employee(s), I want to view history of my claim approvals and claim submissions pending my approval.

**Business Requirements**

1. **Access claims details page** 

* Within personal dashboard, from side nav bar → select ‘claims’

2. **View own claim details**

* If user is not a claim approver → show own claims on claim details page, **no tabs**
* If user is a claim approver → show own claims on leave details page, **‘my claims' tab**

| **Label** | **Remarks** |
| --- | --- |
| Claim No. | Unique number auto-generated for each claim submitted  Format: CLYYYYXXXX Where YYYY = year  XXXX = number sequence, starting with 0001 → restart every calendar year  |
| Submission Date | Date that claim submission was created (i.e. the ‘created on’ date)  |
| Claim Type | If user selected others → display as “others (manual text input)” e.g. “others (air freshener)”  |
| Amount  | Display with unit $, and 2 decimal places (e.g. “$5.00”)  |
| Status | Pending approval / pending payment / paid / rejected / cancelled |
| Last Updated On |  |

* Pagination, max 10 records per page
* Default sort by last updated by – newest to oldest
* Able to manually sort in alphabetical order by (1) Claim No. (2) Claim Type (3) Status
* Able to manually sort in chronological order by (1) Submission Date, (3) Last Updated On

Note: claims that are shown on employee A’s personal dashboard (own claims) should include claims created by HR user via the claims module on behalf of employee A **and** claims submitted by employee A through the personal dashboard module

| **Query type** | **Label** | **Remarks** |
| --- | --- | --- |
| Search bar | “Search Claims” (as placeholder text) | Full-text search of Claim No. Claim Type Remarks Note: for full text search of claim type, it should include search of manual text input for claim type = others E.g. if claim A shows “others (air freshener)” → when user key in “air” into search bar, should show claim A in listing results |
| Filter | Claim Type | Multi-select dropdown Options: Carpark Taxi Toll (ERP) Others |
| Status | Multi-select dropdown Options:  Pending Approval Pending Payment Paid Rejected Cancelled |
| Submitted On | Date range picker |
| Date range picker | Last Updated On | - |

3. **View other employees' claim details \[for approvers\]**

* If user is not a claim approver → unable to access other employees' claim details
* If user is a claim approver → show other employees' claims on claim details page, ‘approvals’ tab

Note: approver should only be able to view the claim submissions of employees who have the user as their claims approver (in employees module, employee profile)

| **Label** | **Remarks** |
| --- | --- |
| Employee |  |
| Claim No. | Unique number auto-generated for each claim submitted  Format: CLYYYYXXXX Where YYYY = year  XXXX = number sequence, starting with 0001 → restart every calendar year  |
| Submission Date | Date that claim submission was created (i.e. the ‘created on’ date)  |
| Claim Type | If user selected others → display as “others (manual text input)” e.g. “others (air freshener)”  |
| Amount  | Display with unit $, and 2 decimal places (e.g. “$5.00”)  |
| Status | Pending approval / pending payment / paid / rejected / cancelled |
| Last Updated On |  |

* Pagination, max 10 records per page
* Default sort by last updated by – newest to oldest
* Able to manually sort in alphabetical order by (1) Employee (2) Claim No. (3) Claim Type (4) Status
* Able to manually sort in chronological order by (1) Submission Date, (3) Last Updated On

| **Query type** | **Label** | **Remarks** |
| --- | --- | --- |
| Search bar | “Search Claims” (as placeholder text) | Full-text search of Claim No. Claim Type Remarks Note: for full text search of claim type, it should include search of manual text input for claim type = others E.g. if claim A shows “others (air freshener)” → when user key in “air” into search bar, should show claim A in listing results |
| Filter | Employee | Multi-select dropdown Options: names of all active employees (i.e. employee status = active / inactive) Note: within the claims listing, could have claims submitted by employees who are currently inactive – still able to view those claims (just unable to filter by those employee names) |
| Claim Type | Multi-select dropdown Options: Carpark Taxi Toll (ERP) Others |
| Status | Multi-select dropdown Options:  Pending Approval Pending Payment Paid Rejected Cancelled |
| Submitted On | Date range picker |
| Date range picker | Last Updated On | - |

4. **Access to other actions**

| **Action type** | **Result when action is selected** | **Allow action when** | **Access permissions** |
| --- | --- | --- | --- |
| Submit Claim _(primary CTA)_ | Open [submit claim drawer](https://westpoint.atlassian.net/browse/MOVE-3776) | - | Master & Junior System Admin Any tenant staff with permission to “manage own dashboard” |
| Click on row in own claim submissions table (biz req 2.2) | Open [claim details drawer ](https://westpoint.atlassian.net/browse/MOVE-3964)(own) |
| Click on row in other employees' claim submissions table (biz req 3.2)  | Open [claim details drawer](https://westpoint.atlassian.net/browse/MOVE-3964) (others) | Master & Junior System Admin Any tenant staff with permission to “approve/reject claims” |

5. **Permissions allowed to view claims details page**

* Master & Junior System Admin
* Any tenant staff with permission to “manage own dashboard” - able to view own claims
* Any tenant staff with permission to “approve/reject claims” - able to view other employees' claim submissions

IMPORTANT NOTE: the permission to “manage own dashboard” should give user the access to manage only their **OWN** dashboard i.e. apply for their own leave, submit their own claims, view their own pay slip, etc. User should not have permission to access the personal dashboard of any other employee.

---

**Acceptance Criteria**

---

## MOVE-3944 · [x] Receive Submitted Claims (For Approvers)

*Story · To Define Tasks · updated 2026-09-14*

_(no description)_

---

## MOVE-3945 · Approve/Reject Submitted Claim

*Story · To Define Tasks · updated 2026-11-06*

**User Story**  
As a claims approver for other employees, I want to approve/reject an employee's claim submission so that the status can be updated.

**Business Requirements**

1. **Access 'approve' / 'reject' actions**

* From ‘approvals’ tab on claim details page (see [3943](https://westpoint.atlassian.net/browse/MOVE-3943), biz req 3.1) → click on any row in claim submissions table → open claim details drawer 
* On claim details drawer → click on actions dropdown → view button to ‘approve’ / ‘reject’

    * Enabled only if claim status = pending approval 
    * Else, disable with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable approve/reject button` )
    

2. **Prompt user to confirm action**

* Exact same details and logic as approving/rejecting claims in claims module (see [3920](https://westpoint.atlassian.net/browse/MOVE-3920), biz req 2)

3. **Permissions allowed to approve/reject claim** 

* Master & Junior System Admin
* Any tenant staff with permission to “approve/reject claims”

IMPORTANT NOTE: the permission to “approve/reject” should give user the access to approve/reject the claims only of employees who have user listed as their claims approver (in employees module) i.e. user should not have permission to approve/reject claims of any other employee who user is not the claims approver for.

---

**Acceptance Criteria**

---

## MOVE-3946 · Apply Leave 

*Story · To Define Tasks · updated 2026-11-06*

**User Story**

As an employee, I want to create leave applications so that I can obtain the necessary approval to go on leave. 

**Business Requirements**

1. **Access ‘apply for leave’ action** 

* On personal dashboard [homepage](https://westpoint.atlassian.net/browse/MOVE-3949) / [leave details page](https://westpoint.atlassian.net/browse/MOVE-3948) → click on primary CTA ‘apply leave’ → open apply leave drawer

2. **Input leave application details**

* Drawer header = “Apply Leave”
* Primary CTA = “Send for Approval” (see biz req 4.1 & 4.2)
* Secondary CTA = “Cancel” (see biz req 4.3)
* All fields and logic same as apply leave drawer in leave module (see [3777](https://westpoint.atlassian.net/browse/MOVE-3777), biz req 2 & see [4204](https://westpoint.atlassian.net/browse/MOVE-4204))

3. **Calculate & display leave balance**

* Logic same as apply leave drawer in leave module (see [3777](https://westpoint.atlassian.net/browse/MOVE-3777), biz req 3)

4. **Send leave application for approval, or cancel** 

* Behaviour same as applying leave in leave module (see [3777](https://westpoint.atlassian.net/browse/MOVE-3777), biz req 4)

Note: successful leave applications should be sent to employee’s leave approver [for approval/rejection](https://westpoint.atlassian.net/browse/MOVE-3952)

6. **Permissions allowed to apply for leave** 

* Master & Junior System Admin
* Any tenant staff with permission to “manage own dashboard”

IMPORTANT NOTE: the permission to “manage own dashboard” should give user the access to manage only their **OWN** dashboard i.e. apply for their own leave, submit their own claims, view their own pay slip, etc. User should not have permission to access the personal dashboard of any other employee.

---

**Acceptance Criteria**

---

## MOVE-3947 · [KIV] Leave Entitlement Change History

*Story · To Define Tasks · updated 2026-10-15*

_(no description)_

---

## MOVE-3948 · Leave Details Page 

*Story · To Define Tasks · updated 2026-11-06*

**User Story**

As an employee, I want to view my leave balances and applications, so that I can keep track of my leave entitlements and applications.|  
As an employee who is a leave approver for other employee(s), I want to view history of my leave approvals and leave applications pending my approval.

**Business Requirements**

1. **Access leave details page** 

* Within personal dashboard, from side nav bar → select ‘leave’ 

2. **View leave details page by year**

* Header = “Leave” 
* View info by year → toggle to change the viewing year 

    * Default = view this year 
    * KIV effort: limit first viewing year to the year employee profile was created, limit last viewing year to the year employee profile became inactive (else, no limit to viewing years)
    
* Logic for viewing leave balances & applications by year → same as employee leave profile details page in leave module (see [3494](https://westpoint.atlassian.net/browse/MOVE-3494), biz req 1)

3. **View own leave details**

* If user is not a leave approver → show own leave on leave details page, **no tabs** 
* If user is a leave approver → show own leave on leave details page, **‘my leave' tab**

* Table header = “leave applications” 
* 1 row = 1 leave application
* Pagination, max 5 records per page
* Data columns exactly same as leave applications table on employee leave profile details page in leave module (see [3494](https://westpoint.atlassian.net/browse/MOVE-3494), biz req 3.1)
* Can be filtered the same way as leave applications table on employee leave profile details page in leave module (see [3494](https://westpoint.atlassian.net/browse/MOVE-3494), biz req 3.2)
* Default sort by applied on – newest to oldest

* Table header = “leave balances” 
* 1 row = 1 eligible leave type

    * If leave type has >1 validity period within viewing year → 1 validity period = 1 sub-row
    
* No pagination, no manual sort, no search, no filter
* Data columns exact same as leave balances table on employee leave profile details page in leave module (see [3494](https://westpoint.atlassian.net/browse/MOVE-3494), biz req 2)
* Default sort by leave type – same sorting order/logic as leave balances table on employee leave profile details page in leave module (see [3494](https://westpoint.atlassian.net/browse/MOVE-3494), biz req 2)

* Data for both leave applications table (biz req 3.2) & leave balances table (biz req 3.3) should be synced with data on employee leave profile details page 
* E.g. if on employee A’s leave profile details page (leave applications table) → see application for leave type “annual leave” with dates “10 Oct 2026 - 20 Oct 2026”, status = pending approval

    * Then on employee A’s personal dashboard leave page (leave applications table) → should also see application for leave type “annual leave” with dates “10 Oct 2026 - 20 Oct 2026”, status = pending approval
    
* E.g. if on employee A’s leave profile details page (leave balances table) → see leave type “maternity leave” with validity period “10 Oct 2026 - 9 Oct 2027”, entitlement = 16 weeks / 80 days

    * Then on employee A’s personal dashboard leave page (leave balances table) → should also see leave type “maternity leave” with validity period “10 Oct 2026 - 9 Oct 2027”, entitlement = 16 weeks 
    

4. **View other employees' leave details \[for approvers\]** 

* If user is not a leave approver → unable to access other employees' leave details 
* If user is a leave approver → show other employees' leave on leave details page, ‘approvals’ tab 

Note: approver should only be able to view the leave application of employees who have the user as their leave approver (in employees module, employee profile)

* Table header = “pending approval”
* 1 row = 1 leave application with status ‘pending approval’ and leave application is for employee(s) who has user as their leave approver (see [3751](https://westpoint.atlassian.net/browse/MOVE-3751), biz req 1.5, row 3)

    * Should see leave application of relevant employee, regardless whether leave application created by employee (via their own personal dashboard) or by HR user (via leave module) 
    * Should not see leave application of employees who do not have user listed as their leave approver
    
* Default sort by applied on – newest to oldest
* Pagination, max 5 records per page
* If no leave pending user’s approval → display empty state message “There are currently no leave applications pending your approval” 

| **Column Header** | **Remarks** |
| --- | --- |
| Employee | Name of employee who this leave application is for  Note: this is not necessarily the same as employee who created the leave application (since HR user can apply on behalf of)  |
| Leave Type |  |
| Dates | Refers to leave application period  Main text: “start date - end date” E.g. “1 Aug 2026 - 10 Aug 2026”  Sub-text: “start time - end time”  E.g. “10:00 AM - 12:00 PM” Only if leave type = time off  |
| Used | Display no. of leave used for leave application As per calculated for “deduction” (see [apply leave](https://westpoint.atlassian.net/browse/MOVE-3777), biz req 3.2) If leave type = time off → display ‘used’ in hrs |
| Applied On | Date that leave application was created |
| Status | Status of all leave applications in pending approval table should = ‘pending approval’ Leave applications with other status (approved / rejected / cancelled) will be in history of leave approvals (see biz req 3) |

* Able to filter leave applications pending approval 

| **Filter Label** | **Filter Type** | **Remarks** |
| --- | --- | --- |
| Employee | Dropdown | Multi-select dropdown Options: names of all active employees I.e. employee status = active / suspended  |
| Leave Type | Dropdown | Multi-select dropdown with auto-complete search  Options:  All [system leave types](https://westpoint.atlassian.net/browse/MOVE-3900)  All [custom leave types](https://westpoint.atlassian.net/browse/MOVE-3221) |
| Leave Application Period | Date range picker | Filters ‘dates’ (biz req 2.1, row 3)  |
| Applied On | Date range picker  |  |

Notes:

* No need search bar or date range filter for ‘last updated on’ (no field ‘last updated on’)
* Any filter applied here affects only table of leave applications pending approval, does not affect history of leave approvals (biz req 3)

* Table header = “history”
* 1 row = 1 leave application with status NOT ‘pending approval’ and leave application is for employee(s) who has user as their leave approver (see [3751](https://westpoint.atlassian.net/browse/MOVE-3751), biz req 1.5, row 3)

    * Regardless whether leave application created by employee (via their own personal dashboard) or by HR user (via leave module) 
    
* Default sort by applied on – newest to oldest
* Pagination, max 5 records per page
* Data columns exactly same as pending approval table (see biz req 2.1)
* If user has no leave approval history → display empty state message “You have not rejected or approved any leave applications” 
* Able to filter history of leave approvals

| **Filter Label** | **Filter Type** | **Remarks** |
| --- | --- | --- |
| Employee | Dropdown | Multi-select dropdown Options: names of all active employees I.e. employee status = active / suspended  |
| Leave Type | Dropdown | Multi-select dropdown with auto-complete search  Options:  All [system leave types](https://westpoint.atlassian.net/browse/MOVE-3900)  All [custom leave types](https://westpoint.atlassian.net/browse/MOVE-3221) |
| Status | Dropdown | Multi-select dropdown with auto-complete search  Options:  Approved Rejected Cancelled |
| Leave Application Period | Date range picker | Filters ‘dates’ (biz req 2.1, row 3)  |
| Applied On | Date range picker  |  |

Notes regarding filter:

* No need search bar or date range filter for ‘last updated on’ (no field ‘last updated on’)
* Any filter applied here affects only history of leave approvals, does not affect table of leave applications pending approval (biz req 2)

For cancelled leave:

* If employee cancelled leave application that was **pending approval** → leave application that was previously in pending approval table (biz req 2) now displayed in history table instead (biz req 3), with leave status = ‘cancelled’
* If employee cancelled leave application that has been **approved** → leave application that is currently in history table (biz req 3) remains in history table, with leave status updated to ‘cancelled’

5. **Access to other actions** 

| **Action type** | **Result when action is selected** | **Allow action when** | **Access permissions** |
| --- | --- | --- | --- |
| Apply Leave _(primary CTA)_ | Open apply leave drawer | - | Master & Junior System Admin Any tenant staff with permission to “manage own dashboard” |
| Click on row in own leave applications table (biz req 3.2) | Open[ leave application details drawer](https://westpoint.atlassian.net/browse/MOVE-3965)  |
| Click on row in own leave balances table (biz req 3.3) | Open [leave balance details drawer](https://westpoint.atlassian.net/browse/MOVE-4351) |
| Click on row in table of leave applications pending approval (biz req 4.2) / history of leave approvals (biz req 4.3) | Open [leave application details drawer](https://westpoint.atlassian.net/browse/MOVE-3965) | Master & Junior System Admin Any tenant staff with permission to “approve/reject leave” |

6. **Permissions allowed to view leave details page**

* Master & Junior System Admin
* Any tenant staff with permission to “manage own dashboard” - able to view own leave 
* Any tenant staff with permission to “approve/reject leave” - able to view other employees' leave applications

IMPORTANT NOTE: the permission to “manage own dashboard” should give user the access to manage only their **OWN** dashboard i.e. apply for their own leave, submit their own claims, view their own pay slip, etc. User should not have permission to access the personal dashboard of any other employee.

---

**Acceptance Criteria**

---

## MOVE-3949 · Personal Dashboard Homepage

*Story · To Define Tasks · updated 2026-11-25*

**User Story**

As an employee, I want to be able to access my personal dashboard, so that I have an overview of personal matters such as my leave, claims, and pay slip. 

**Business Requirements**

1. **Access personal dashboard** 

* From user profile dropdown → select personal dashboard 

    * Default view → personal dashboard homepage 
    * Able to view leave / claims / pay slip page from side nav bar 
    

To access personal dashboard 

![](blob:https://media.staging.atl-paas.net/?type=file&localId=30dc608ad553&id=c7730835-bcb6-46f2-83b7-7a2aca425f38&&collection=&height=760&occurrenceKey=null&width=1124&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)
From side nav bar → able to navigate to leave / claims / pay slip pages within personal dashboard 

![](blob:https://media.staging.atl-paas.net/?type=file&localId=088e12f7a388&id=5458f91f-f993-4a9c-ad80-b64b8ba4cae9&&collection=&height=700&occurrenceKey=null&width=1039&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)
2. **View leave balances** **on home page**

* Display employee’s leave balance for (1) annual leave, and (2) medical leave 

    * For annual leave, refers to both drivers/ non-drivers 
    
* Option to “view more” → navigate to leave details page, auto-scroll to leave balances table 

3. **View ‘my next leave’ on home page**

* Display employee’s next leave application type + dates + status 

    * Display leave application as long as leave dates are in the future, regardless of leave status
    
* Display empty state message if employee does not have any upcoming leave application (see copy master list – ) 

4. **View recent activity on home page**

* Section header = “Recent Activity” 

    * Sub-header = “Last 7 days”
    

* Display any recent activity regarding employee’s leave, claims, and pay slip that happened in the last 7 days 

    * E.g. today is 7 Oct → display activity that happened from 1 Oct - 7 Oct
    
* Display activity for 7 days from date that it achieved the shown status (see table 1 below, row 3) 

| **Column header** | **Validation / Remarks** |
| --- | --- |
| Activity | Leave / claim / pay slip If activity type = leave / claim → open selected item’s details drawer when click on activity row If activity type = pay slip → open [pay slip details page](https://westpoint.atlassian.net/browse/MOVE-3953) when click on activity card  |
| Description | Format of description dependent on activity type (see table 2 below for details)  |
| Status | For activity type = leave / claim → status = status of the leave / claim  I.e. approved / rejected / cancelled  For activity type = pay slip → status = new  Activity type = pay slip only appears in recent activity for 7 days [from when it has been confirmed ](https://westpoint.atlassian.net/browse/MOVE-4486) |

| **Activity** | **Description** | **Status** |
| --- | --- | --- |
| Leave  | Format: “\[{Leave type}\] {leave application dates}” Example: “\[Annual Leave\] 1 Dec 2026 - 5 Dec 2026   | Approved |
| Rejected |
| Cancelled |
| Claim | Format: “\[{Claim type}\] {receipt date} - {amount}” Example: “\[Carpark\] 1 Dec 2026 - $5.60”  | Approved |
| Rejected |
| Cancelled |
| Pay Slip | Format: “{Pay slip period}” Example: “1 Dec 2026 - 31 Dec 2026”  | New |

5. **Access to other actions** 

| **Action type** | **Result when action is selected** | **Access permissions** |
| --- | --- | --- |
| Work space  
_(From user profile dropdown)_ | Return to main work space (i.e. view ops, sales, HR modules, etc.)  | Master & Junior System Admin Any tenant staff  |
| Apply Leave   
_(Primary CTA)_ | Open [apply leave drawer](https://westpoint.atlassian.net/browse/MOVE-3946)  | Master & Junior System Admin Any tenant staff with permission to “manage own dashboard”  |
| Submit Claim  
_(Primary CTA)_ | Open [submit claim drawer ](https://westpoint.atlassian.net/browse/MOVE-3776) | Master & Junior System Admin Any tenant staff with permission to “manage own dashboard” |

6. **Permissions able to view personal dashboard homepage** 

* Master & Junior System Admin 
* Any tenant staff with permission to “manage own dashboard”

IMPORTANT NOTE: the permission to “manage own dashboard” should give user the access to manage only their **OWN** dashboard i.e. apply for their own leave, submit their own claims, view their own pay slip, etc. User should not have permission to access the personal dashboard of any other employee.

---

**Acceptance Criteria**

*

---

## MOVE-3950 · Cancel Leave Application 

*Story · To Define Tasks · updated 2026-11-06*

**User Story**  
As an employee, I want to cancel my leave application if I no longer require it, so that my leave balance can be accurately updated.

**Business Requirements**

1. **Access ‘cancel' action**

* From [leave application details drawer](https://westpoint.atlassian.net/browse/MOVE-3965) of own leave → view ‘cancel’ button (secondary CTA) 

    * Enabled only if leave status = pending approval / approved **and** leave application dates have not started 
    * Else, disable with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable cancel button`)
    

* Employee applies for annual leave from 10 Oct - 12 Oct, leave is pending approval
* On 9 Oct → employee able to cancel leave 
* On 10 Oct → leave status remains = pending approval, but employee not able to cancel leave 

    * Note 1: approver can still approve/reject the leave
    * Note 2: HR user can still cancel employee’s leave for 10 Oct - 12 Oct from leave module
    

Note: \[for approvers\] on leave application details drawer of not their own leave → no ‘cancel' button

2. **Prompt user to confirm action**

* When user clicks on ‘cancel’ → open cancel leave modal (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Modal: cancel leave application`)

    * Optional field: “reason for cancellation”, text input, max 120 characters
    
* Primary CTA: “Confirm” --> same behaviour as in leave module (see [3779](https://westpoint.atlassian.net/browse/MOVE-3779), biz req 2.1)
* Secondary CTA: “Cancel” --> same behaviour as in leave module (see [3779](https://westpoint.atlassian.net/browse/MOVE-3779), biz req 2.2)

3. **Permissions allowed to view leave application details drawer**

* Master & Junior System Admin
* Any tenant staff with permission to “manage own dashboard”

IMPORTANT NOTE: the permission to “manage own dashboard” should give user the access to manage only their **OWN** dashboard i.e. apply for their own leave, submit their own claims, view their own pay slip, etc. User should not have permission to access the personal dashboard of any other employee.

---

**Acceptance Criteria**

---

## MOVE-3951 · [x] Receive Leave Applications (For Approvers)

*Story · To Define Tasks · updated 2026-09-14*

_(no description)_

---

## MOVE-3952 · Approve/Reject Leave Application

*Story · To Define Tasks · updated 2026-11-06*

**User Story**  
As a leave approver for other employees, I want to approve/reject an employee’s leave application so that the status can be updated.

**Business Requirements**

1. **Access ‘approve’ / ‘reject’ actions**

* From ‘approvals’ tab on leave details page (see [3948](https://westpoint.atlassian.net/browse/MOVE-3948), biz req 4.1) → click on any row in pending approvals/history table → open leave application details drawer
* On leave application details drawer → click on actions dropdown → view button to ‘approve’ / ‘reject’

    * Enabled only if leave status = pending approval
    * Else, disable with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable approve/reject button`)
    

2. **Prompt user to confirm action**

* Exact same details and logic as approving/rejecting leave in leave module (see [3893](https://westpoint.atlassian.net/browse/MOVE-3893), biz req 2)

3. **Permissions allowed to approve/reject leave** 

* Master & Junior System Admin
* Any tenant staff with permission to “approve/reject leave” 

IMPORTANT NOTE: the permission to “approve/reject” should give user the access to approve/reject the leave application only of employees who have user listed as their leave approver (in employees module) i.e. user should not have permission to approve/reject leave application of any other employee who user is not the leave approver for.

---

**Acceptance Criteria**

---

## MOVE-3953 · Pay Slip Details Page

*Story · To Define Tasks · updated 2026-11-19*

**User Story**  
As an employee, I want to view my confirmed pay slips, so that I can download and view my pay slips.

**Business Requirements**

1. **Access pay slip details page** 

* Within personal dashboard, from side nav bar → select ‘pay slips’

2. **View own pay slip details**

| **Label** | **Remarks** |
| --- | --- |
| Pay Slip Period | Date range for which pay slip is for → “first day of the month - last day of the month”  |
| Basic Salary | As per stated in pay slip (see [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.2, table 1, row 1) |
| Gross Salary | As per stated in pay slip (see [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.1, table 2, row 1) |
| Deductions | As per stated in pay slip (see [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.1, table 2, row 2) |
| Net Salary | As per stated in pay slip (see [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.1, table 2, row 3) |
| Confirmed On | Date that pay slip was confirmed, as per stated in pay slip details page in pay slip module (see [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.5, row 3) |
| - | Download icon → to trigger [download of selected pay slip](https://westpoint.atlassian.net/browse/MOVE-3954) |

* Pagination, max 10 records per page
* Default sort by pay slip period – newest to oldest
* No manual sorting of other columns 

* No search bar 
* No date range picker outside of filter 

| **Query type** | **Label** | **Remarks** |
| --- | --- | --- |
| Filter | Month | Multi-select dropdown Options: months of the year (Jan - Dec) Refers to month in pay slip period  E.g. if filter by Oct only → results would show pay slip for Oct 2026, Oct 2025, Oct 2024, etc.  |
| Year | Multi-select dropdown Options: years (e.g. 2026, 2025, etc.)  \[How does a year filter work? Indefinite options?\]  |

3. **Access to other actions**

* [Download pay slip](https://westpoint.atlassian.net/browse/MOVE-3954) – select download icon in pay slip row to trigger immediate download of selected pay slip 

4. **Permissions allowed to view pay slip details page** 

* Master & Junior System Admin
* Any tenant staff with permission to “manage own dashboard” - able to view own pay slips

IMPORTANT NOTE: the permission to “manage own dashboard” should give user the access to manage only their **OWN** dashboard i.e. apply for their own leave, submit their own claims, view their own pay slip, etc. User should not have permission to access the personal dashboard of any other employee.

---

**Acceptance Criteria**

---

## MOVE-3954 · Download Pay Slip

*Story · To Define Tasks · updated 2026-11-06*

_(no description)_

---

## MOVE-3956 · Personal Dashboard Highlights

*Story · To Define Tasks · updated 2026-11-25*

**User Story**

As an employee who is a leave/claims approver for other employees, I want to be able to have a quick view if there are any outstanding leave/claims pending my approval, so that I can take action in a timely manner.

**Business Requirements**

1. **View personal dashboard highlights**

* Highlights visible only if user is listed as a leave approver and/or claims approver for another employee 

    * If user is not a leave approver and/or claims approver for another employee → no highlights on personal dashboard
    * If user is only a leave approver, and not a claims approver → only 1 highlight on personal dashboard 
    

| **Highlight** | **Purpose** | **Remarks** |
| --- | --- | --- |
| Leave pending my approval | To view leave applications of employees who have me listed as their leave approver, with status = pending approval | Highlight visible only if user is a listed leave approver of another employee |
| Claims pending my approval | To view claim submissions of employees who have me listed as their claims approver, with status = pending approval | Highlight visible only if user is a listed claim approver of another employee |

2. **Personal dashboard highlights as quick links**

* Click on highlight ‘leave pending my approval’ → navigate to [leave details page](https://westpoint.atlassian.net/browse/MOVE-3948), approvals tab 
* Click on highlight ‘claims pending my approval’ → navigate to [claims details page](https://westpoint.atlassian.net/browse/MOVE-3943), approvals tab 

---

**Acceptance Criteria**

---

## MOVE-3958 · Cancel Submitted Claim

*Story · To Define Tasks · updated 2026-11-06*

**User Story**  
As an employee, I want to cancel my own claim submission if I no longer require it, so that accounting knows not to proceed with any reimbursement.

**Business Requirements**

1. **Access ‘cancel ’ action**

* On claim details drawer of own claims → view ‘cancel button’ (secondary CTA) 

    * Enabled only if claim status = pending approval
    * Else, disable with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable cancel button`)
    

Note: \[for approvers\] on claim details drawer of not their own claims → no ‘cancel’ button

2. **Prompt user to confirm cancelling submitted claim**

* When user clicks on ‘cancel claim’ → open cancel claim modal (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Modal: cancel claim` )

    * Required field: “reason for cancellation”, text input, max 120 characters
    
* Primary CTA: “Confirm” --> same behaviour as in claims module (see [3731](https://westpoint.atlassian.net/browse/MOVE-3731), biz req 2.1)
* Secondary CTA: “Cancel” --> same behaviour as in claims module (see [3731](https://westpoint.atlassian.net/browse/MOVE-3731), biz req 2.2)

3. **Permissions allowed to cancel claim** 

* Master & Junior System Admin
* Any tenant staff with permission to “manage own dashboard”

IMPORTANT NOTE: the permission to “manage own dashboard” should give user the access to manage only their **OWN** dashboard i.e. apply for their own leave, submit their own claims, view their own pay slip, etc. User should not have permission to access the personal dashboard of any other employee.

---

**Acceptance Criteria**

---

## MOVE-3959 · [MVP2] Notify Employee of Leave Application Outcome

*Story · To Define Tasks · updated 2026-10-13*

_(no description)_

---

## MOVE-3960 · [MVP2] Notify Employee of Claims Submission Outcome

*Story · To Define Tasks · updated 2026-10-13*

_(no description)_

---

## MOVE-3961 · [MVP2] Notify Employee when Pay Slip Available

*Story · To Define Tasks · updated 2026-10-13*

_(no description)_

---

## MOVE-3962 · [MVP2] Notify Approver when Leave Application Pending Approval

*Story · To Define Tasks · updated 2026-10-13*

_(no description)_

---

## MOVE-3963 · [MVP2] Notify Approver when Claims Submission Pending Approval

*Story · To Define Tasks · updated 2026-10-13*

_(no description)_

---

## MOVE-3964 · Claim Details Drawer

*Story · To Define Tasks · updated 2026-11-06*

**User Story**  
As an employee, I want to view the details of a specific claim submission, so that I can review it and take action (approve/reject/cancel) when needed.

**Business Requirements**

1. **View claim application details**

* If user is not a claims approver → 

    * From claims details page (which does not have any tabs) → click on any row in claim submissions table (see [3943](https://westpoint.atlassian.net/browse/MOVE-3943), biz req 2.2) → open claim details drawer 
    
* If user is someone’s claims approver → 

    * From ‘my claims’ tab  on claims details page (see [3943](https://westpoint.atlassian.net/browse/MOVE-3943), biz req 2.1) → click on any row in claim submissions table → open claim details drawer 
    
* Drawer header = claim number + status tag
* Same details and format as claim details drawer in claims module (see [3801](https://westpoint.atlassian.net/browse/MOVE-3801), biz req 1)

    * Exception: employee field not required
    

* Only applicable if user is someone’s claims approver
* From ‘approvals’ tab on claim details page (see [3943](https://westpoint.atlassian.net/browse/MOVE-3943), biz req 3.1) → click on any row in claim submissions table → open claim details drawer 
* Drawer header = claim number + status tag
* Same details and format as claim details drawer in claims module (see [3801](https://westpoint.atlassian.net/browse/MOVE-3801), biz req 1), including employee field

2. **Access to other actions**

| **Action type** | **Result when action is selected** | **Allow action when** | **Access permissions** |
| --- | --- | --- | --- |
| Cancel   
_(secondary CTA)_ | Open[ cancel claim modal](https://westpoint.atlassian.net/browse/MOVE-3958) | Claim status = pending approval | Master & Junior System Admin Any tenant staff with permission to “manage own dashboard” |

| **Action type** | **Result when action is selected** | **Allow action when** | **Access permissions** |
| --- | --- | --- | --- |
| Approve   
_(under actions dropdown)_  | Open [approve claim modal](https://westpoint.atlassian.net/browse/MOVE-3945) | Claim status = pending approval | Master & Junior System Admin Any tenant staff with permission to “approve/reject claims” |
| Reject   
_(under actions dropdown)_  | Open [reject claim modal](https://westpoint.atlassian.net/browse/MOVE-3945) |

Note: no primary CTA on claim details drawer for both own and other employees' claims

3. **Permissions allowed to view claim details drawer**

* Master & Junior System Admin
* View own claim details drawer → any tenant staff with permission to “manage own dashboard”
* View other employees' claim details drawer → any tenant staff with permission to “approve/reject claims” 

---

**Acceptance Criteria**

---

## MOVE-3965 · Leave Application Details Drawer

*Story · To Define Tasks · updated 2026-11-06*

**User Story**  
As an employee, I want to view the details of a specific leave application, so that I can review it and take action (approve/reject/cancel) when needed.

**Business Requirements**

1. **View leave application details**

* If user is not a leave approver → 

    * From leave details page (which does not have any tabs) → click on any row in leave applications table (see [3948](https://westpoint.atlassian.net/browse/MOVE-3948), biz req 3.2) → open leave application details drawer
    
* If user is someone’s leave approver → 

    * From ‘my leave’ tab on leave details page (see [3948](https://westpoint.atlassian.net/browse/MOVE-3948), biz req 3.1) → click on any row in leave applications table → open leave application details drawer
    
* Drawer header = leave type + status tag
* Exact same details and format as leave application details drawer in leave module (see [3889](https://westpoint.atlassian.net/browse/MOVE-3889), biz req 1)

* Only applicable if user is someone’s leave approver 
* From ‘approvals’ tab on leave details page (see [3948](https://westpoint.atlassian.net/browse/MOVE-3948), biz req 4.1) → click on any row in pending approvals/history table → open leave application details drawer 
* Drawer header = leave type + status tag
* Same details and format as own leave application details drawer (biz req 1.1) 

    * **With additional field: employee** → display name of employee who the leave application is for 
    

2. **Access to other actions** 

| **Action type** | **Result when action is selected** | **Allow action when** | **Access permissions** |
| --- | --- | --- | --- |
| Cancel   
_(secondary CTA)_ | Open [cancel leave modal](https://westpoint.atlassian.net/browse/MOVE-3950) | Leave status = pending approval / approved  
**and** leave application dates have not started | Master & Junior System Admin Any tenant staff with permission to “manage own dashboard” |

| **Action type** | **Result when action is selected** | **Allow action when** | **Access permissions** |
| --- | --- | --- | --- |
| Approve   
_(under actions dropdown)_  | Open [approve leave modal](https://westpoint.atlassian.net/browse/MOVE-3952) | Leave status = pending approval   
 | Master & Junior System Admin Any tenant staff with permission to “approve/reject leave” |
| Reject   
_(under actions dropdown)_  | Open [reject leave modal](https://westpoint.atlassian.net/browse/MOVE-3952) |

Note: no primary CTA on leave application details drawer for both own and other employees' leave 

3. **Permissions allowed to view leave application details drawer**

* Master & Junior System Admin
* View own leave application details drawer → any tenant staff with permission to “manage own dashboard”
* View other employees' leave application details drawer → any tenant staff with permission to “approve/reject leave” 

---

**Acceptance Criteria**

---

## MOVE-4351 · Leave Balance Details Drawer

*Story · To Define Tasks · updated 2026-11-10*

**User Story**  
As an employee, I want to view the details of a specific leave entitlement, so that I can check the leave balance details.

**Business Requirements**

1. **View leave balance details**

* If user is not a leave approver →

    * From leave details page (which does not have any tabs) → click on any row in leave balances table (see [3948](https://westpoint.atlassian.net/browse/MOVE-3948), biz req 3.3) → open leave balance details drawer
    
* If user is someone’s leave approver →

    * From ‘my leave’ tab on leave details page (see [3948](https://westpoint.atlassian.net/browse/MOVE-3948), biz req 3.1) → click on any row in leave balances table → open leave balance details drawer
    
* Exact same details and format as leave balance details drawer in leave module (see [4137](https://westpoint.atlassian.net/browse/MOVE-4137), biz req 1)

2. **Access to other actions**

| **Action type** | **Result when action is selected** | **Allow action when** | **Access permissions** |
| --- | --- | --- | --- |
| View change history  
_(secondary CTA)_ | Open leave entitlement change history drawer | All employee leave profiles | Master & Junior System Admin Any tenant staff with permission to “manage own dashboard” |

3. **Permissions allowed to view leave balance details drawer**

* Master & Junior System Admin
* Any tenant staff with permission to “manage own dashboard”

IMPORTANT NOTE: the permission to “manage own dashboard” should give user the access to manage only their **OWN** dashboard i.e. apply for their own leave, submit their own claims, view their own pay slip, etc. User should not have permission to access the personal dashboard of any other employee.

---

**Acceptance Criteria**
