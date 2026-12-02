# MOVE-4021 · WLA: HR - Claims — Jira snapshot

Snapshot of epic MOVE-4021 and all child tickets, fetched 2026-11-26 for sessions without Jira access. Jira stays the source of truth; refresh with `tools/jira-snapshot.py` (see `JIRA_SNAPSHOT_README.md`).

- Epic status: To Do · last updated 2026-11-06
- Child tickets: 14

## Ticket list

| Key | Type | Status | Updated | Summary |
|---|---|---|---|---|
| MOVE-3731 | Story | Ready For QA Testing | 2026-11-20 | Cancel Submitted Claim |
| MOVE-3797 | Story | Ready For QA Testing | 2026-11-20 | Claims Highlight |
| MOVE-3798 | Story | Ready For QA Testing | 2026-11-20 | Claims Listing |
| MOVE-3799 | Story | Ready For QA Testing | 2026-11-20 | Submit Claim  |
| MOVE-3801 | Story | Ready For QA Testing | 2026-11-20 | Claim Details Drawer |
| MOVE-3920 | Story | Ready For QA Testing | 2026-11-20 | Approve/Reject Submitted Claim |
| MOVE-3957 | Story | Ready For QA Testing | 2026-11-20 | Mark Claim as Paid |
| MOVE-4722 | QA Task | Ready For Sprint | 2026-11-20 | [QA] Mark Claim as Paid |
| MOVE-4723 | QA Task | Ready For Sprint | 2026-11-20 | [QA] Claims Listing |
| MOVE-4724 | QA Task | Ready For Sprint | 2026-11-20 | [QA] Claims Highlight |
| MOVE-4725 | QA Task | Ready For Sprint | 2026-11-20 | [QA] Submit Claim  |
| MOVE-4726 | QA Task | Ready For Sprint | 2026-11-20 | [QA] Claim Details Drawer |
| MOVE-4727 | QA Task | Ready For Sprint | 2026-11-20 | [QA] Approve/Reject Submitted Claim |
| MOVE-4728 | QA Task | Ready For Sprint | 2026-11-20 | [QA] Cancel Submitted Claim |

## Epic description

[https://www.figma.com/design/Gp7MfEP0XEv8YqZ9q474sj/%F0%9F%91%A9%F0%9F%8F%BB%E2%80%8D%F0%9F%9A%80-Claim--HR-Module-?node-id=23691-148675&t=3ZMZ7OQBAMOKCoT4-1](https://www.figma.com/design/Gp7MfEP0XEv8YqZ9q474sj/%F0%9F%91%A9%F0%9F%8F%BB%E2%80%8D%F0%9F%9A%80-Claim--HR-Module-?node-id=23691-148675&t=3ZMZ7OQBAMOKCoT4-1)

---

## MOVE-3731 · Cancel Submitted Claim

*Story · Ready For QA Testing · updated 2026-11-20*

**User Story**  
As an HR user, I want to cancel an employee's claim application, so that an existing claim application can be removed when it's no longer valid.

**Business Requirements**

1. **Access ‘cancel’ action**

* On [claim submission details drawer](https://westpoint.atlassian.net/browse/MOVE-3964) → click on actions dropdown → view button to ‘cancel’ claim

    * Enabled only if claim status = pending approval
    * Else, disable with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –– `Tooltip: disable cancel button`)
    

2. **Prompt user to confirm cancelling submitted claim**

* When user clicks on ‘cancel’ → open cancel claim modal (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –– `Modal: cancel claim`)

    * Required field: “reason for cancellation”, text input, max 120 characters
    

* Result of selecting ‘confirm’:

    * Cancel claim modal closes, remain on claim details drawer 
    * Display success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –– `Toaster: successfully cancel claim`)
    * Update claim status = cancelled 
    * Reflect ‘cancelled on' & ‘cancelled by' & “reason for cancellation” in additional information section on [claim details drawer](https://westpoint.atlassian.net/browse/MOVE-3964)
    

* Result of selecting ‘cancel’ (same as when user clicks on 'x' button or anywhere outside modal) : 

    * Cancel claim modal closes, user remains on claim details drawer 
    * No change to claim status (still pending approval) 
    

3. **Permissions allowed to cancel claim** 

* Master & Junior System Admin
* Any tenant staff with permission to “cancel any claim”

---

**Acceptance Criteria**

* Able to cancel claim submissions that are pending approval

    * Unable to cancel claim submissions that have been approved, rejected or already cancelled 
    
* Upon successfully cancelling a claim submission, claim status updated to ‘cancelled’

    * Able to view cancelled on, cancelled by, and reason for cancellation info in claim details drawer
    * Reason for cancellation is required for user to successfully cancel claim

---

## MOVE-3797 · Claims Highlight

*Story · Ready For QA Testing · updated 2026-11-20*

**User Story**  
As an HR user, I want to be reminded of important claims conditions, so that I can quickly identify claims that require attention.

**Business Requirements**

1. **View claims highlights** 

| **Highlight** | **Purpose** | **Remarks** |
| --- | --- | --- |
| Pending Approval | Quickly identify all claims awaiting a decision | Count all claims with status = pending approval |
| Pending Payment | Quickly identify all approved claims that have been approved but not yet paid out | Count claims with status = pending payment  |

2.  **Claims highlights as quick filters** 

* Clicking a highlight filters the listing page by its respective condition
* Highlight filter overrides any previously applied filters

3. **Permissions to view claims highlights** 

    * Master & Junior System Admin
    * Any tenant staff with permission to “view claims” 
    

---

**Acceptance Criteria**

* View claims highlights on the claims listing page
* Pending approval highlight shows a count of all claims with status = pending approval 
* Pending payment highlight shows a count of all claims with status = pending payment 
* Clicking a highlight filters the listing page by its respective condition and overrides any pre-applied search/filter/query before clicking

---

## MOVE-3798 · Claims Listing

*Story · Ready For QA Testing · updated 2026-11-20*

**User Story**  
As an HR/accounting user, I want to view records of all claims submitted in a single listing page, so that I can easily track, search, filter, and access claims details efficiently.

**Business Requirements**

1. **View claims listing table**

| **Label** | **Remarks** |
| --- | --- |
| Claim No. | Unique number auto-generated for each claim submitted  Format: CLYYYYXXXX Where YYYY = year  XXXX = number sequence, starting with 0001 → restart every calendar year  |
| Submission Date | Date that claim submission was created (i.e. the ‘created on’ date)  |
| Claim Type | If user selected others → display as “others (manual text input)” e.g. “others (air freshener)”  |
| Employee |  |
| Department  |  |
| Amount  | Display with unit $, and 2 decimal places (e.g. “$5.00”)  |
| Status | Pending approval / pending payment / paid / rejected / cancelled |
| Last Updated On |  |

Note \[after personal dashboard module\]: claims that are shown in the claims module should include claims created via the claims module **and** claims submitted by individual employees through the personal dashboard module 

2. **Sort claims listing**

* Default sort by last updated by – newest to oldest 
* Able to manually sort in alphabetical order by (1) Claim No. (2) Claim Type (3) Employee (4) Department (5) Status 
* Able to manually sort in chronological order by (1) Submission Date, (3) Last Updated On

3. **Apply search/filter/query to claims listing**

| **Query type** | **Label** | **Remarks** |
| --- | --- | --- |
| Search bar | “Search Claims” (as placeholder text) | Full-text search of Claim No. Claim Type Remarks Note: for full text search of claim type, it should include search of manual text input for claim type = others E.g. if claim A shows “others (air freshener)” → when user key in “air” into search bar, should show claim A in listing results |
| Filter | Employee | Multi-select dropdown Options: names of all employees regardless of status Note: within the claims listing, could have claims submitted by employees who are currently inactive – still able to view those claims (just unable to filter by those employee names) |
| Department  | Multi-select dropdown Options:  Digital Driver Facilities Finance Human Resources Operations Sales Workshop Not applicable (Future: to pull from tenant settings - hardcode for now) |
| Claim Type | Multi-select dropdown Options: Carpark Taxi Toll (ERP) Others |
| Status | Multi-select dropdown Options:  Pending Approval Pending Payment Paid Rejected Cancelled |
| Submitted On | Date range picker |
| Date range picker | Last Updated On | - |

4. **Access other claims actions/pages from listing page**

* [Submit Claim](https://westpoint.atlassian.net/browse/MOVE-3799) (primary CTA)
* [Claim Details Drawer](https://westpoint.atlassian.net/browse/MOVE-3801) (click on row in claims listing)

5. **Permissions allowed to view claims**

* Master & Junior System Admin
* Any tenant staff with permission to “view claims”

---

**Acceptance Criteria**

* Claims listing table implemented with the required columns as per biz req 1
* Default sorting by last updated on, newest first 
* Manual sorting enabled for columns as per biz req 2
* Search and filter options as per biz req 3
* Able to access submit claim drawer and claim details drawer from claims listing page

---

## MOVE-3799 · Submit Claim 

*Story · Ready For QA Testing · updated 2026-11-20*

**User Story**  
As an employee, I want to create a claims submission so that I can obtain the necessary approval for reimbursement.

**Business Requirements**

1. **Access ‘submit claim’ action**

* From [claims listing](https://westpoint.atlassian.net/browse/MOVE-3798) → select ‘submit claim’ (primary CTA) → open submit claim drawer 

2. **Input claim submission details**

* Drawer header = “Submit Claim”
* Primary CTA = “Send for Approval” (see biz req 3.1 & 3.2)
* Secondary CTA = “Cancel” (see biz req 3.3)

| **Label** | **Field Type** | **Required / Optional** | **Validation / Remarks** |
| --- | --- | --- | --- |
| Employee | Dropdown | Required  | Options: names of active employees I.e. employee status = active / suspended  |
| Claim Type | Dropdown | Required  | Options: Carpark Taxi Toll (ERP) Others → prompt manual text input (Max 80 characters) |
| Receipt Date | Date Picker | Required | Able to select only today or past dates |
| Receipt Time | Time Picker | Optional | If receipt date (row 2) = today → able to select only past time |
| Amount  | Number input | Required  | Display unit prefix $  2 decimal places Default input = 0 |
| Vehicle Licence Plate | Dropdown | Required (if shown) | Show field if claim type = carpark / toll (ERP) Options: vehicle licence plates of all tenant’s own vehicles |
| Trip | Text input | Required (if shown) | Show field if claim type = toll (ERP)  Max 120 characters  |
| Remarks | Text input | Optional | Max 240 characters |
| Attachments | File upload | Required  | Able to upload >1 attachment per claim submission Accepted file formats: .jpg / .jpeg / .png / .pdf Max file size: 2MB |

3. **Send claim submission for approval, or cancel**

* When user clicks ‘send for approval’:

    * Claim submission created for selected employee, with claim status = pending approval
    
        * Exception: if employee’s claims approver = not applicable → claim created with status = pending payment 
        
    * Created claim has unique auto-generated claim number (running sequence) 
    
        * Format of claim number = CLYYYYXXXX
        * Where YYYY = year, XXXX = number sequence (starting with 0001 - restart every year) 
        
    * Submit claim drawer closes, remain on claims listing page 
    
        * View success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –– `Toaster: submit claim successfully`)
        * Able to see saved claim in the claims listing
        
    * \[Implement after [personal dashboard](https://westpoint.atlassian.net/browse/MOVE-3412)\] auto-update the ‘claim submissions' tables in employee’s personal dashboard → should reflect same info as what is shown in the claims listing
    * \[Implement after [personal dashboard](https://westpoint.atlassian.net/browse/MOVE-3412)\] claim submission sent to employee’s claims approver (as indicated in employee profile, employees module) for approval/rejection
    

* If any required fields missing input

    * Display error toaster message (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Toaster: unable to submit claim`)
    * Required fields with missing input in error state (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Fields error state: submit claim`)
    

* When user clicks ‘cancel':

    * Claim submission is not created, no data saved
    * Submit claim drawer closes, remain on claims listing page 
    
* Note: similar outcome (claim submission not saved) when user closes browser, refreshes browser, or selects 'back' on browser

4. **Permissions allowed to submit claim on behalf**

* Master & Junior System Admin
* Any tenant staff with permission to “submit claim on behalf”

---

**Acceptance Criteria**

* Users with the right permission are able to create claim submission on behalf of any employee
* Able to successfully create and submit claims for approval when it meets all the requirements as per biz req 2

    * Created claim submission shown in claims listing 
    * Created claim submission has a unique claim number 
    
* Claim numbers are auto-generated in running sequence 
* Able to cancel submission of claim

---

## MOVE-3801 · Claim Details Drawer

*Story · Ready For QA Testing · updated 2026-11-20*

**User Story**  
As an HR/accounting user, I want to view the details of a specific claim siubmission, so that I can review it and take action (approve/reject/cancel) when needed.

**Business Requirements**

1. **View claim submission details**

* Click on row in claim listing table (see [3798](https://westpoint.atlassian.net/browse/MOVE-3798), biz req 4) → open claim details drawer
* Drawer header = claim number + status tag 

| **Label** | **Validation/ Remarks** |
| --- | --- |
| Employee | Main text = employee’s name Sub-text = employee’s department  |
| Claim Type | If user selected others → display as “others (manual text input)” e.g. “others (air freshener)” |
| Submission Date |  |
| Receipt Date & Time | Main text = receipt date  Sub-text = receipt time, if any If no input for receipt time --> display '-'  |
| Amount  | Display with unit $, and 2 decimal places (e.g. “$5.00”) |
| Attachments | Display file names of all attachments, if any Able to click on file name to preview and download  If multiple attachments for the claim → separate file names by ',' If no attachments --> display '-' |
| Vehicle Licence Plate | Display vehicle licence plate, if any  If no vehicle licence plate (as in, claim type = taxi / others) --> display '-'  |
| Trip | Display trip description, if any  If no trip (as in, claim type = carpark / taxi / others) --> display '-'  |
| Remarks | Display remarks, if any If no remarks --> display '-' 2 column layout for remarks field  |

* Display section only if claim status = paid 

    * Else, hide payment information section
    

| **Label** | **Validation/ Remarks** |
| --- | --- |
| Payment Date | As per user’s input when [mark claim as paid](https://westpoint.atlassian.net/browse/MOVE-3957) |
| Payment Reference No. |

| **Label** | **Validation/ Remarks** |
| --- | --- |
| Created On | Date & time that claim submission was created |
| Created By | User who created the claim subbmission |
| Approved On | Show field only if claim has been approved  I.e. claim status = pending payment / paid  Date & time that claim submission was approved |
| Approved By | Show field only if claim has been approved  I.e. claim status = pending payment / paid  User who approved the claim submission  |
| Rejected On | Show field only if claim status = rejected Date & time that claim submission was rejected |
| Rejected By | Show field only if claim status = rejected User who rejected the claim submission  |
| Reason for Rejection | Show field only if claim status = rejected Display user’s input for reason for rejection |
| Cancelled On | Show field only if claim status = cancelled Date & time that claim submission was cancelled |
| Cancelled By | Show field only if claim status = cancelled User who cancelled the claim submission  |
| Reason for Cancellation | Show field only if claim status = cancelled. Display user’s input for reason for cancellation |
| Mark as Paid On | Show field only if claim has been marked as paid  I.e. claim status = paid  Date & time that claim submission was marked as paid |
| Mark as Paid By | Show field only if claim has been marked as paid  I.e. claim status = paid  User who marked the claim as paid  |

2. **Access to other actions**

| **Action type** | **Result when action is selected** | **Allow action when** | **Access permissions** |
| --- | --- | --- | --- |
| Cancel   
_(under actions dropdown)_ | Open [cancel claim modal](https://westpoint.atlassian.net/browse/MOVE-3779) | Claim status = pending approval  | Master & Junior System Admin Any tenant staff with permission to “cancel any claim” |
| Approve   
_(under actions dropdown)_  | Open [approve claim modal](https://westpoint.atlassian.net/browse/MOVE-3893) | Claim status = pending approval | Master & Junior System Admin Any tenant staff with permission to “approve/reject any claim” |
| Reject   
_(under actions dropdown)_  | Open [reject claim modal](https://westpoint.atlassian.net/browse/MOVE-3893) | Claim status = pending approval | Master & Junior System Admin Any tenant staff with permission to “approve/reject any claim” |
| Mark as Paid   
_(under actions dropdown)_ | Open [mark as paid modal](https://westpoint.atlassian.net/browse/MOVE-3957) | Claim status = pending payment | Master & Junior System Admin Any tenant staff with permission to “mark claim as paid” |

Note: no primary CTA on claim details drawer

3. **Permissions allowed to view leave details drawer**

* Master & Junior System Admin
* Any tenant staff with permission to “view claims”

---

**Acceptance Criteria**

* Able to view claim submission details in a drawer as per biz req 1 
* Users with the right permissions are able to access other actions from the details drawer, as per biz req 2

---

## MOVE-3920 · Approve/Reject Submitted Claim

*Story · Ready For QA Testing · updated 2026-11-20*

**User Story**  
As an HR user, I want to approve/reject an employee's claim submission so that the status can be updated, in case the employee's usual claim approver is not around.

**Business Requirements**

1. **Access 'approve' / 'reject' actions**

* On [claim details drawer](https://westpoint.atlassian.net/browse/MOVE-3964) → click on actions dropdown → view actions to 'approve' / 'reject'

    * Enabled only if claim status = pending approval
    * Else, disable with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –– `Tooltip: disable approve/reject button`)
    

2. **Prompt user to confirm action**

* Open approve claim modal (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –– `Modal: approve claim`)
* Select primary CTA: ‘confirm’

    * Modal closes
    * User remains on claim details drawer 
    * Display success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –– `Toaster: successfully approve claim `)
    * Update claim status = pending payment 
    
        * Reflect ‘approved on' & ‘approved by' in additional information section on [claim details drawer](https://westpoint.atlassian.net/browse/MOVE-3964)
        
    
* Select secondary CTA: ‘cancel’ – see biz req 2.3

* Open reject claim modal (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –– `Modal: reject claim`)

    * Required field: “reason for rejection”, text input, max 120 characters
    
* Select primary CTA: ‘confirm’

    * Modal closes
    * User remains on claim details drawer 
    * Display success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –– `Toaster: successfully reject claim`)
    * Update claim status = rejected
    
        * Reflect ‘rejected on', 'rejected by', and 'reason for rejection’ in additional information section on [claim details drawer](https://westpoint.atlassian.net/browse/MOVE-3964)
        * Unable to cancel rejected claim 
        
    
* Select secondary CTA: ‘cancel’ – see biz req 2.3

* Result of selecting ‘cancel’ (same as when user clicks on 'x' button or anywhere outside modal):

    * Approve / reject claim modal closes 
    * User remains on [claim details drawer](https://westpoint.atlassian.net/browse/MOVE-3964)
    * No change to claim submission status (remains as pending approval)
    

3. **Permissions allowed to approve/reject claim** 

* Master & Junior System Admin
* Any tenant staff with permission to “approve/reject any claim”

---

**Acceptance Criteria**

* User with permission can see and access approve/reject actions when claim status = pending approval 
* Upon successfully approving the claim submission, claim status updated to ‘pending payment’

    * Able to view approved on & approved by info in claim details drawer
    * Reason for rejection is required for user to successfully reject claim 
    
* Upon successfully rejecting the claim submission, claim status updated to ‘rejected’

    * * Able to view rejected on, rejected by & reason for rejection info in claim details drawer 
      * Unable to cancel rejected claim
      
    
* Able to cancel approving/rejecting the claim submission

---

## MOVE-3957 · Mark Claim as Paid

*Story · Ready For QA Testing · updated 2026-11-20*

**User Story** 

As an accounting staff, I want to be able to mark claim as paid so I can keep track of which claims have been paid. 

**Business Requirement** 

1. **Access ‘mark as paid’ action**  

* On [claim submission details drawer](https://westpoint.atlassian.net/browse/MOVE-3964) → click on actions dropdown → view button to ‘mark as paid’ 

    * Enabled only if claim status = pending payment
    * Else, disable with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –– `Tooltip: disable mark as paid button`)
    

2. **Prompt user to confirm marking claim as paid** 

* When user clicks on ‘cancel’ → open mark as paid modal 

    * Modal header = “Mark Claim as Paid” 
    * Primary CTA: “Save”
    * Secondary CTA: “Cancel” 
    

| **Label** | **Field Type** | **Required / Optional** | **Remarks** |
| --- | --- | --- | --- |
| Payment Date | Date picker | Required | Can only select today or past date |
| Payment Reference No. | Text input | Required | Max 50 characters  |

3. **Save marking claim as paid, or cancel**

* Result of selecting ‘confirm’:

    * Mark as paid modal closes
    * User remains on claim details drawer
    * Display success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –– `Toaster: mark claim as paid successfully`)
    * Update claim status = paid
    
        * Able to see payment date & payment reference no. info in payment information section on [claim details drawer](https://westpoint.atlassian.net/browse/MOVE-3964)
        
    

* If any required fields missing input

    * Display error toaster message (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Toaster: unable to mark claim as paid`)
    * Required fields with missing input in error state (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Fields error state: mark claim as paid `)
    

* Result of selecting ‘cancel’ (same as when user clicks on 'x' button or anywhere outside modal) :

    * Mark as paid modal closes, user remains on claim details drawer
    * No change to claim status (still pending payment)
    

4. **Permissions allowed to mark as paid**

* Master & Junior System Admin
* Any tenant staff with permission to “mark claim as paid”

---

**Acceptance Criteria**

* Users with the right permission are able to mark claims as paid 
* Able to successfully mark claim as paid when input for payment and payment reference number provided 

    * Update claim status to ‘paid’ 
    * Able to view ‘payment information’ section in details drawer of paid claim 
    
* Able to cancel marking claim as paid

---

## MOVE-4722 · [QA] Mark Claim as Paid

*QA Task · Ready For Sprint · updated 2026-11-20*

_(no description)_

---

## MOVE-4723 · [QA] Claims Listing

*QA Task · Ready For Sprint · updated 2026-11-20*

_(no description)_

---

## MOVE-4724 · [QA] Claims Highlight

*QA Task · Ready For Sprint · updated 2026-11-20*

_(no description)_

---

## MOVE-4725 · [QA] Submit Claim 

*QA Task · Ready For Sprint · updated 2026-11-20*

_(no description)_

---

## MOVE-4726 · [QA] Claim Details Drawer

*QA Task · Ready For Sprint · updated 2026-11-20*

_(no description)_

---

## MOVE-4727 · [QA] Approve/Reject Submitted Claim

*QA Task · Ready For Sprint · updated 2026-11-20*

_(no description)_

---

## MOVE-4728 · [QA] Cancel Submitted Claim

*QA Task · Ready For Sprint · updated 2026-11-20*

_(no description)_
