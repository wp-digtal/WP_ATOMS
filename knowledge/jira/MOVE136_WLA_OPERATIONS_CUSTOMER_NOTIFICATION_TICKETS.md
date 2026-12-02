# MOVE-136 · WLA: Operations - Customer Notification — Jira snapshot

Snapshot of epic MOVE-136 and all child tickets, fetched 2026-11-26 for sessions without Jira access. Jira stays the source of truth; refresh with `tools/jira-snapshot.py` (see `JIRA_SNAPSHOT_README.md`).

- Epic status: To Do · last updated 2026-07-27
- Child tickets: 36

## Ticket list

| Key | Type | Status | Updated | Summary |
|---|---|---|---|---|
| MOVE-2197 | Story | Ready For QA Testing | 2026-08-12 | Customer Notification Highlights |
| MOVE-2198 | Story | Ready For QA Testing | 2026-09-07 | Auto-create Customer Notification |
| MOVE-3183 | Story | Ready For QA Testing | 2026-08-28 | Customer Notification Listing |
| MOVE-3184 | Story | Ready For QA Testing | 2026-08-25 | Customer Notification Details Page |
| MOVE-3185 | Story | Ready For QA Testing | 2026-08-28 | Send Customer Notification via Email |
| MOVE-3186 | Story | Ready For QA Testing | 2026-09-10 | Send Customer Notification via SMS |
| MOVE-3187 | Story | Ready For QA Testing | 2026-08-28 | Mark as Notification Not Required |
| MOVE-3188 | Story | Ready For QA Testing | 2026-08-28 | View Customer Notification Send History |
| MOVE-3217 | Story | To Define Tasks | 2026-07-31 | [good to have?] Auto-sent 'Trip start' notification  |
| MOVE-3218 | Story | Ready For QA Testing | 2026-08-28 | Edit Recipients of Customer Notification |
| MOVE-3219 | Story | Ready For QA Testing | 2026-08-26 | Auto-update Trip Notification Status Based on Driver Assignment and Send History |
| MOVE-3220 | Story | Ready For QA Testing | 2026-08-28 | Receive Feedback on SMS & Email Send Success/Failure |
| MOVE-3222 | Story | To Define Tasks | 2026-10-09 | [After Mobile UAT] Tracking Link  |
| MOVE-3282 | Task | Ready For Sprint | 2026-08-13 | Design - Customer Notification |
| MOVE-3677 | QA Task | Done | 2026-09-10 | [QA] Auto-create Customer Notification |
| MOVE-3770 | QA Task | Done | 2026-09-10 | [QA] Customer Notification Highlights |
| MOVE-3771 | QA Task | Done | 2026-09-10 | [QA] Customer Notification Listing |
| MOVE-3955 | QA Task | Done | 2026-09-10 | [QA] Customer Notification Details Page |
| MOVE-3968 | QA Task | Done | 2026-09-15 | [QA] Auto-update Trip Notification Status Based on Driver Assignment and Send History |
| MOVE-3992 | QA Task | Done | 2026-09-10 | [QA] Edit Recipients of Customer Notification |
| MOVE-3993 | QA Task | Done | 2026-09-15 | [QA] Send Customer Notification via Email |
| MOVE-3994 | QA Task | Done | 2026-09-17 | [QA] Send Customer Notification via SMS |
| MOVE-3998 | QA Task | Done | 2026-09-15 | [QA] Mark as Notification Not Required |
| MOVE-4003 | QA Task | Done | 2026-09-23 | [QA] View Customer Notification Send History |
| MOVE-4004 | QA Task | Done | 2026-09-17 | [QA] Receive Feedback on SMS & Email Send Success/Failure |
| MOVE-4061 | UAT Deployment | Done | 2026-10-12 | [UAT Deploy] [QA] Auto-create Customer Notification |
| MOVE-4063 | UAT Deployment | Done | 2026-10-12 | [UAT Deploy] [QA] Customer Notification Listing |
| MOVE-4065 | UAT Deployment | Done | 2026-10-12 | [UAT Deploy] [QA] Customer Notification Highlights |
| MOVE-4067 | UAT Deployment | Done | 2026-10-12 | [UAT Deploy] [QA] Edit Recipients of Customer Notification |
| MOVE-4069 | UAT Deployment | Done | 2026-10-12 | [UAT Deploy] [QA] Customer Notification Details Page |
| MOVE-4122 | UAT Deployment | Done | 2026-10-12 | [UAT Deploy] [QA] Send Customer Notification via Email |
| MOVE-4124 | UAT Deployment | Done | 2026-10-12 | [UAT Deploy] [QA] Mark as Notification Not Required |
| MOVE-4126 | UAT Deployment | Done | 2026-10-12 | [UAT Deploy] [QA] Auto-update Trip Notification Status Based on Driver Assignment and Send History |
| MOVE-4139 | UAT Deployment | Done | 2026-10-12 | [UAT Deploy] [QA] Send Customer Notification via SMS |
| MOVE-4141 | UAT Deployment | Done | 2026-10-12 | [UAT Deploy] [QA] Receive Feedback on SMS & Email Send Success/Failure |
| MOVE-4186 | UAT Deployment | Done | 2026-10-12 | [UAT Deploy] [QA] View Customer Notification Send History |

## Epic description

<custom data-type="smartlink" data-id="id-0">https://www.figma.com/design/6neoMJItp07fWYxOzcpf5w/%F0%9F%92%B0-Notification--Sales-Module-?node-id=23691-148675&t=Cbww9byatblaY8wM-1</custom> 

| **Level** | **Entitiy**  | **Description** |
| --- | --- | --- |
| 1 | Ad-hoc Contract | Top-level group, One row per contract on the listing page |
| 2 | Daily Schedule (Trip) | Each trip date under a contract. Show in the details page notification table. |
| 3 | Notification Record | Per-schedule notification wit its own status, history and actions |

---

\[KIV\[ webpage for tracking link - 

should include promp that trip is active and inactive

---

## MOVE-2197 · Customer Notification Highlights

*Story · Ready For QA Testing · updated 2026-08-12*

**User Story**

As an ops user, I want to see a summary of notification statuses at the top of the listing page, so that I can quickly identify and act on notifications that need attention.

**Business Requirements**

1. **View customer notification highlights** 

| **Highlight** | **Purpose** | **Remarks** |
| --- | --- | --- |
| Pending assignment | To view customer notifications that are not yet ready for sending (prompt ops team to assign driver) | Count no. of ad-hoc booking contracts with  Contract status = upcoming / active and Contract notification status = pending assignment |
| To send | To view customer notifications that require sending | Count no. of ad-hoc booking contracts with  Contract status = upcoming / active and Contract notification status = ready to send / resend required  |

2.  **Customer notification highlights as quick filters** 

* Clicking a highlight filters the listing page by its respective condition
* Highlight filter overrides any previously applied filters

3. **Permissions to view customer notification highlights** 

* Master & Junior System Admin
* Any tenant staff with permission to “view customer notification” 

---

**Acceptance Criteria**

* Highlight cards shown on the listing page with correct counts
* Clicking a highlight as a quick filter that overrides any pre-applied search/filter/query before clicking on the highlights

---

## MOVE-2198 · Auto-create Customer Notification

*Story · Ready For QA Testing · updated 2026-09-07*

**User Story**

As an ops user, I want customer notifications to be automatically created when quotations for ad-hoc bookings are confirmed, so that customers can receive updates of the relevant trips.

Overview of info architecture: 

* One ad-hoc booking contract = one row in customer notifications listing → has a contract notification status 
* Under each contract → able to send one notification per trip in daily schedule → has a trip notification status 

**Business Requirement**

1. **Auto-create customer notification**

* When quotation with booking type = ad-hoc is confirmed (i.e. becomes a contract) 

    * One contract = one record/row in customer notifications listing
    
        * Each record/row has a contract notification status
        
    * Within each contract → for every trip in daily schedule = able to send one notification 
    
        * Each trip has a trip notification status 
        
    

* Quotation has 2 trips – A & B, with contract period = 1 Jul 2026 - 5 Jul 2026 
* Trip A details – everyday, start time 7:00 AM 

    * 1 trip in trips module → 5 trips in daily schedule 
    
* Trip B details – everyday, start time 5:00 PM

    * 1 trip in trips module → 5 trips in daily schedule 
    
* When quotation is confirmed 

    * Auto-create **1 record/row** in customer notifications listing → click row to view details page → view table of trip details with **10 rows** --> able to send customer notifications for each trip
    

2. **Information in auto-created customer notification**

| **Label** | **Validation / Remarks** |
| --- | --- |
| Contract No. | As per source customer contract  |
| Notification Status | Refers to ‘contract notification status’ Dependent on trip notification status (see biz req 2.2, row 5)   ‘**Pending assignment**’ = all trips have notification status ‘pending assignment’  ‘**Ready to send**’ = >0 trips have notification status ‘ready to send’ / ‘resend required’ and 0 have status ‘sent’  I.e. at least 1 can be sent, but none have been sent yet  ‘**Partially sent**’ = >0 but not all trips have notification status ‘sent’ / ‘not required’ I.e. some sent, some not sent ‘**Completed**’ = all trips have notification status ‘sent’ / ‘not required’ |
| Customer Code | As per source customer contract  |
| Contract Period | As per source customer contract  |
| Contract Title | As per source customer contract  |
| Mobile Number | Default display PIC contact number as per source customer contract, if it is a mobile number  If PIC contact number is not a mobile number, display '-' Can be edited later |
| Email | Default display PIC email as per source customer contract  Can be edited later |
| Email Cc | Default blank Can be edited later  |

* Table of trips linked to the contract

    * One trip in daily schedule = one row
    

| **Column in Trips Table** | **Validation / Remarks** |
| --- | --- |
| Trip Date | Format: DD MMM YYYY (e.g. 1 Mar 2026) |
| Start Time | As per source trip in daily schedule |
| Driver | As per source trip in daily schedule Display '-' if no driver assigned yet  |
| Vehicle | As per source trip in daily schedule Display '-' if no vehicle assigned yet  |
| Notification Status | Refers to ‘trip notification status’ ‘**Pending assignment**’ = no driver and/or vehicle assigned to the trip in daily schedule Default status when customer notification first created  ‘**Ready to send**' = driver and vehicle assigned to the trip in daily schedule ‘**Sent**’ = user has sent email and/or SMS notification to customer  ‘**Resend required**’ = driver and/or vehicle assigned is changed and existing notification status is ‘sent’  ‘**Not required**’ = when user indicates that notification not required for that trip |
| Actions | View trip details  Open in new tab the trip details page in daily schedule  Track trip Open in new tab the web browser tracking link |

| **Label** | **Remarks** |
| --- | --- |
| Created On | Date & time the notification was auto-created |
| Created By | 'System' |
| Last Updated On |  |
| Last Updated By |  |

---

**Acceptance Criteria**

* Auto-create customer notification when quotation with booking type = ad-hoc is confirmed
* Default trip notification status = pending assignment, when customer notification first created

---

## MOVE-3183 · Customer Notification Listing

*Story · Ready For QA Testing · updated 2026-08-28*

**User Story**

As an ops user, I want to view the list of customer notifications by ad-hoc booking contracts, so that I can manage and review whether the customer for each ad-hoc booking has been notified of driver assignments.

**Business Requirements**

1. **View customer notification listing table**

| **Label** | **Remarks** |
| --- | --- |
| Contract No. | Format: CC-YYYY-DDDHHMMSS |
| Customer Code |  |
| Contract Period | “\[Contract start date\] - \[contract end date\]” E.g. “1 Jan 2026 - 31 Dec 2026” |
| Contract Title | Do not truncate - use multiple rows if required |
| Contract Status | Status of the ad-hoc booking contract (upcoming / active / ended / voided) |
| Notification Status | Refers to ‘contract notification status’ Dependent on trip notification status (see [auto-create notification](https://westpoint.atlassian.net/browse/MOVE-2198), biz req 2.2, row 5) ‘**Pending assignment**’ = all trips have notification status ‘pending assignment’ ‘**Ready to send**’ = >0 trips have notification status ‘ready to send’ / ‘resend required’ and 0 have status ‘sent’ I.e. at least 1 can be sent, but none have been sent yet ‘**Partially sent**’ = >0 but not all trips have notification status ‘sent’ / ‘not required’ I.e. some sent, some not sent ‘**Completed**’ = all trips have notification status ‘sent’ / ‘not required’ |
| Progress | Format: “X/Y” (e.g. 2/8) X = no. of trips (in daily schedule) under the contract that have trip notification status ‘sent’ Y = total no. of trips (in daily schedule) under the contract |
| Last Updated On |  |

2. **Sort customer notification listing**

* Default sort by last updated on – newest to oldest
* Able to manually sort in alphabetical / numerical order by (1) contract no., (2) customer code, (3) contract title (4) contract status (5) notification status

3. **Apply search/filter/query to customer notification listing**

| **Query type** | **Label** | **Remarks** |
| --- | --- | --- |
| Search bar | “Search customer notifications” (as placeholder text) | Full-text search of Contract No. Contract Title |
| Filter | Customer Code | Multi-select dropdown With auto-complete search |
| Contract Period | Date range picker |
| Contract Status | Multi-select dropdown Options:  Upcoming Active  Ended  Voided |
| Notification Status | Multi-select dropdown Options:  Pending Assignment Ready to Send Partially Sent Completed |
| Date range picker | Last Updated On | - |

4. **Access other customer notification actions/pages from listing page**

* [Customer notification details page](https://westpoint.atlassian.net/browse/MOVE-2589) - when click on listing row

5. **Permissions allowed to view customer notification listing**

* Master & Junior System Admin
* Any tenant staff with permission to “view customer notification”

---

**Acceptance Criteria**

* Customer notification listing table implemented with the data columns as per biz req 1 

    * 1 row in listing table = 1 ad-hoc booking contract 
    
* Customer notification listing table default sorted by last updated by (newest to oldest)
* Customer notification listing table can be manually sorted by selected columns as per biz req 2
* Apply search/filter/query to the list of customer notifications for each criteria as per biz req 3
* Able to access customer notification details page from listing

---

## MOVE-3184 · Customer Notification Details Page

*Story · Ready For QA Testing · updated 2026-08-25*

**User Story**

As an ops user, I want to view the details of all customer notifications under each contract for ad-hoc bookings, so that I can check and send the customer notifications where required.

**Business Requirements**

1. **View notification details for each ad-hoc booking contract**

* Header = contract number, with contract notification status tag (see biz req 1.1)
* Tabs to quick jump to each section of the details page

* Dependent on trip notification status (see biz req 1.3, row 5) 
* Contract notification statuses: 

    * ‘**Pending assignment**’ = all trips have notification status ‘pending assignment’ 
    * ‘**Ready to send**’ = >0 trips have notification status ‘ready to send’ / ‘resend required’ and 0 have status ‘sent’ 
    
        * I.e. at least 1 can be sent, but none have been sent yet 
        
    * ‘**Partially sent**’ = >0 but not all trips have notification status ‘sent’ / ‘not required’
    
        * I.e. some sent, some not sent
        
    * ‘**Completed**’ = all trips have notification status ‘sent’ / ‘not required’
    

* All info from customer contract

| **Label** | **Validation / Remarks** |
| --- | --- |
| Customer Code | As per source customer contract |
| Contract Period | As per source customer contract |
| Contract Title | As per source customer contract Do not truncate  |
| Mobile Number | Default display PIC contact number as per source customer contract ~~If PIC contact number is not a mobile number, display '-'~~ [Can be edited later](https://westpoint.atlassian.net/browse/MOVE-3218) |
| Email | Default display PIC email as per source customer contract [Can be edited later](https://westpoint.atlassian.net/browse/MOVE-3218) |
| Email Cc | Default blank [Can be edited later](https://westpoint.atlassian.net/browse/MOVE-3218) |

* Table of trips linked to the contract

    * One trip in daily schedule = one row
    * E.g. if contract has one trip, ADR everyday, contract period 1 - 3 Jul 2026 → 3 trips in daily schedule → 3 rows in table 
    
* Show “X/Y Sent” beside section sub-header 

    * X = no. of trips that have notification status ‘sent’ 
    * Y = total no. of trips (rows) in the table  
    
* No pagination → show full table data
* Able to sort manually by (1) trip date (2) notification status
* On click of the row → open ‘[view send history](https://westpoint.atlassian.net/browse/MOVE-3188)’ drawer

| **Column in Trips Table** | **Validation / Remarks** |
| --- | --- |
| Date | Format: DD MMM YYYY (e.g. 1 Mar 2026) |
| Start Time | As per source trip in daily schedule |
| Driver | As per source trip in daily schedule Display '-' if no driver assigned yet  |
| Vehicle | As per source trip in daily schedule Display '-' if no vehicle assigned yet  |
| Notification Status | Refers to ‘trip notification status’ Pending assignment / ready to send / sent / resend required / not required |
| Actions | View trip details  Open in new tab the trip details page in daily schedule  [Track trip](https://westpoint.atlassian.net/browse/MOVE-3222) Open in new tab the web browser tracking link [View send history](https://westpoint.atlassian.net/browse/MOVE-3188) Open notification send history for that trip  |

| **Label** | **Remarks** |
| --- | --- |
| Created On | Date & time the notification was auto-created |
| Created By | 'System' |
| Last Updated On |  |
| Last Updated By |  |

2. **Access to other actions**

* Primary CTA on details page: “Send”
* Secondary CTA on details page: “Actions”

| **Action type** | **Result when action is selected** | **Allow action when**  | **Access permissions** |
| --- | --- | --- | --- |
| Return to listing | Navigate back to [customer notification listing page](https://westpoint.atlassian.net/browse/MOVE-3183), with previously applied filters (if any)  | Any customer notification  | Master & Junior System Admin Any tenant staff with permission to “view customer notification ”  |
| [Edit recipients](https://westpoint.atlassian.net/browse/MOVE-3218)  
(under actions dropdown) | Open edit recipients modal | Any customer notification | Master & Junior System Admin Any tenant staff with permission to “edit customer notification ”  |
| [Mark as not required](https://westpoint.atlassian.net/browse/MOVE-3187)   
(under actions dropdown) | Enter multi-select mode on customer notification details page | - | Master & Junior System Admin Any tenant staff with permission to “send customer notification ”  |
| [Email](https://westpoint.atlassian.net/browse/MOVE-3185)   
(under send dropdown) | Enter multi-select mode on customer notification details page | - | Master & Junior System Admin Any tenant staff with permission to “send customer notification”  |
| [SMS](https://westpoint.atlassian.net/browse/MOVE-3186)  
(under send dropdown) | Enter single-select mode on customer notification details page | - | Master & Junior System Admin Any tenant staff with permission to “send customer notification”  |

3. **Permissions allowed to view customer notification details page**

* Master & Junior System Admin
* Any tenant staff with permission to “view customer notification”

---

**Acceptance Criteria**

* Able to view customer notification details page with the right sections and fields as per biz req 1
* For users with the right permissions, they can have access to the respective actions for each customer notification as per biz req 2

---

## MOVE-3185 · Send Customer Notification via Email

*Story · Ready For QA Testing · updated 2026-08-28*

**User Story**

As an ops user, I want to send an email to a customer, so that they can be informed of the confirmed driver/vehicle assignment for one or more trips.

**Business Requirements**

1. **Access ‘email' action**

* Option to select ‘email’ under the ‘send’ button on [customer notification details page](https://westpoint.atlassian.net/browse/MOVE-3184)
* Action enabled when contract notification status (see [details page](https://westpoint.atlassian.net/browse/MOVE-3184), biz req 1.1) =/= pending assignment 

    * Else, disable ‘email’ button with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable send email button`)
    * I.e. user can only send email notification after at least one trip has a confirmed driver and vehicle assignment
    

2. **Multi-select mode to select trip(s) for sending email notification**

* When user clicks on ‘email’ button → table of trips in daily schedule (see [details page](https://westpoint.atlassian.net/browse/MOVE-3184), biz req 1.3) enters multi-select mode

* Checkbox appear on each row in the trips table except trips with notification status = pending assignment

    * I.e. unable to select trips with notification status = pending assignment
    * Able to select >1 trip → send one email notification for selected trip(s) 
    
* Hide ‘return to listing’ button
* Hide ‘actions’ button
* Hide ‘send’ button
* Primary CTA: 'preview email'

    * Only able to proceed if selected trips meet the validation in biz req 2.2
    * When click on ‘preview email’ → open preview email modal (see biz req 3) 
    
* Secondary CTA: ‘cancel’ 

    * When click on ‘cancel’ → exit multi-select mode, return to normal details page 
    

* Able to select trip(s) with mix of notification status = ready to send / sent / not required 

    * I.e. if select trip(s) with notification status = resend required → **all** selected trip(s) must have have the  notification status = resend required
    
* Selected trip(s) must meet validation to proceed to preview email modal

    * Else, when user clicks on ‘preview email’ → prompt user with error toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Toaster: unable to preview email`)
    

3. **Preview email to send** 

* If meet validations in biz req 2.2, when user clicks on ‘preview email’ while in multi-select mode → open preview email modal 
* Modal header = “Send Email Notification” 
* Primary CTA: ‘Send’ (see biz req 4.1) 
* Secondary CTA: ‘Cancel’ (see biz req 4.2) 

| **Label** | **Field Type** | **Required / Optional** | **Remarks** |
| --- | --- | --- | --- |
| Email | Dropdown / text input | Required | Default include all emails as per ‘email’ field on customer notification [details page](https://westpoint.atlassian.net/browse/MOVE-3184) (see biz req 1.2, row 5)  User can remove / add more emails  Does not affect emails displayed in customer notification basic information |
| Email Cc | Dropdown / text  input | Optional | Default include all emails as per ‘email cc’ field on customer notification [details page](https://westpoint.atlassian.net/browse/MOVE-3184) (see biz req 1.2, row 6)  User can remove / add more emails  Does not affect contact email ccs displayed in customer notification basic information |
| Subject | Text input | Required | Auto-fill with default subject Default format dependent on whether selected trip(s) have notification status ‘resend required’ or not (see biz req 3.2 for details)  User can edit default email subject |
| Content | Rich text editor | Required | Auto-fill with default template Default format dependent on whether selected trip(s) have notification status ‘resend required’ or not (see biz req 3.3 for details)  User can edit default email content Does not affect default template Supports formatting: bold, italic, underline, bullet/ numbered lists Supports hyperlinks  Supports inline images |
| Assigned Trips | Read only | - | Table of trips that were selected, with the following columns  Date = date of trip Start Time = start time of trip Driver= first name (given name) of driver assigned to trip (e.g. “John”)  Vehicle = vehicle licence plate (e.g. PD123X)  Trip Details / Track Driver = “tiny URL” (i.e. short) version of browser-based tracking link  Use dummy link for now until implement [3222](https://westpoint.atlassian.net/browse/MOVE-3222) after mobile UAT  One row per trip  Table should be appended to bottom of email notification that is sent, after “content”  |

* If notification status of selected trip(s) = ready to send / sent / not required

    * Format: \[Contract No.\] Driver Assigned for Trip(s) on (Date 1), (Date 2), (Date 3), (etc.)
    
* If notification status of selected trip(s) = resend required

    * Format: \[Contract No.\] Amendment: Driver Assigned for Trip(s) on (Date 1), (Date 2), (Date 3), (etc.)
    

* Select only one trip on one date: 

    * \[CC-2026-3651010\] Driver Assigned for Trip(s) on 1 Jan 2027 
    
* Select >1 trip on >1 date and trips' notification status = resend required:  

    * \[CC-2026-3651010\] Amendment: Driver Assigned for Trip(s) on 1 Jan 2027, 2 Jan 2026, 3 Jan 2027 
    

\-Start-

Dear Customer,

Driver assignment for the following trip(s) have been confirmed.

Should you require any assistance, please contact us at +65 68611187 (ext 0). Thank you!

_Please do not reply to this automated message._

\-End-

4. **Send email notification, or cancel** 

* Preview email modal closes → remain on details page
* Email is sent to the address in email / email cc fields from tenant’s registered email address 

    * Tenant’s email ideally defined in tenant settings module; can use any dummy email for current implementation
    
* ~~Display success toaster (see~~ [~~copy master list~~](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) ~~– )~~
* View [feedback on send success/failure](https://westpoint.atlassian.net/browse/MOVE-3220)
* View updated notification status in trips table (see [details page](https://westpoint.atlassian.net/browse/MOVE-3184), biz req 1.3, row 5)

    * Notification status for selected trip(s) should = ‘sent’ 
    
        * Even if previous trip notification status = ‘not required’
        
    * Contract notification status (in status tag, see [details page](https://westpoint.atlassian.net/browse/MOVE-3184), biz req 1.1) should also be updated based on notification status of trips
    
* Capture action in [send history](https://westpoint.atlassian.net/browse/MOVE-3188)

* Unable to send email if any required fields missing input

    * Display error toaster message (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink&sheet=3k1yt2) – `Toaster: unable to send email notification`)
    * Fields with missing input in error state (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink&sheet=3k1yt2) – `Fields error state: unable to send email notification`)
    

* Preview email modal closes → remain on details page
* No email sent
* No change to notification status of selected trip(s)

5. **Permissions allowed to send email notification**

* Master & Junior System Admin
* Any tenant staff with permission to “send customer notification”

---

**Acceptance Criteria**

* Users with permission can access send email action for any customer notification 
* Able to send single email notification for multiple trips 

    * Unable to select trip(s) with notification status = pending assignment
    
* Unable to send email notification if selected trip(s) do not meet validations as per biz req 2.2 
* Able to preview and edit email recipients, email cc, subject, content, and assigned trips table before sending email 
* Default email subject and content as per biz req 3.2 & 3.3 
* After sending email, notification status of selected trip(s) is ‘sent’ 
* Able to cancel sending of email notification

---

## MOVE-3186 · Send Customer Notification via SMS

*Story · Ready For QA Testing · updated 2026-09-10*

**User Story**

As an ops user, I want to send an SMS to a customer, so that they can be informed of the confirmed driver/vehicle assignment for a single trip.

**Business Requirements**

1. **Access ‘SMS' action**

* Option to select ‘SMS’ under the ‘send’ button on [customer notification details page](https://westpoint.atlassian.net/browse/MOVE-3184)
* Action enabled when contract notification status (see [details page](https://westpoint.atlassian.net/browse/MOVE-3184), biz req 1.1) =/= pending assignment 

    * Else, disable ‘SMS’ button with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable send SMS button`)
    * I.e. user can only send SMS notification after at least one trip has a confirmed driver and vehicle assignment
    

2. **Single-select mode to select trip(s) for sending email notification**

* When user clicks on ‘SMS’ button → table of trips in daily schedule (see [details page](https://westpoint.atlassian.net/browse/MOVE-3184), biz req 1.3) enters single-select mode 

* Checkbox appear on each row in the trips table except trips with notification status = pending assignment display checkbox as disabled

    * I.e. unable to select trips with notification status = pending assignment
    * Able to select only one trip → send one SMS notification 
    
* Hide ‘return to listing’ button
* Hide ‘actions’ button
* Hide ‘send’ button
* Primary CTA: 'preview SMS'

    * When click on ‘preview SMS’ → open preview SMS modal (see biz req 3) 
    
* Secondary CTA: ‘cancel’ 

    * When click on ‘cancel’ → exit single-select mode, return to normal details page 
    

3. **Preview SMS to send** 

* Modal header = “Send SMS Notification” 
* Primary CTA: ‘Send’ (see biz req 4.1) 
* Secondary CTA: ‘Cancel’ (see biz req 4.2) 

| **Label** | **Field Type** | **Required / Optional** | **Remarks** |
| --- | --- | --- | --- |
| Mobile Number | Dropdown / number input with country code | Required | Default include all numbers as per ‘contact number’ field on customer notification [details page](https://westpoint.atlassian.net/browse/MOVE-3184) (see biz req 1.2, row 4)  User can remove / add more numbers  Does not affect contact numbers displayed in customer notification basic information |
| Content | Text area | Required | Auto-fill with default template Default format dependent on whether selected trip has notification status ‘resend required’ or not (see biz req 3.2 & 3.3 for details)  Contains browser-based tracking link for viewing trip details / tracking driver  Link should be a “tiny URL” (i.e. short)  Use dummy link for now until implement [3222](https://westpoint.atlassian.net/browse/MOVE-3222) after mobile UAT User can edit default SMS content Does not affect default template Max 160 characters  If default template exceeds 160 characters (e.g. due to long driver name) → display content field in error state (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink&sheet=3k1yt2) – `Fields error state: exceed max SMS characters`) I.e. able to type >160 characters, but unable to send with >160 characters (see biz req 4.2) |

\-Start-

Driver \[driver first/given name\] \[vehicle licence plate\] assigned for trip on \[trip date\] \[trip start time\].

View trip details/track driver \[“tiny URL” of browser-based tracking link\]

Call +6568611187 (ext 0) for assistance.

\-End-

\-Start-

Amendment: Driver \[driver first/given name\] \[vehicle licence plate\] assigned for trip on \[trip date\] \[trip start time\].

View trip details/track driver \[“tiny URL” of browser-based tracking link\]

Call +6568611187 (ext 0) for assistance.

\-End-

4. **Send SMS notification, or cancel** 

* Preview SMS modal closes → remain on details page
* SMS is sent to the numbers in contact number field from tenant’s registered mobile number 

    * Tenant’s mobile number ideally defined in tenant settings module; can use any dummy number for current implementation
    
* ~~Display success toaster (see~~ [~~copy master list~~](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) ~~– )~~
* View [feedback on send success/failure](https://westpoint.atlassian.net/browse/MOVE-3220)
* View updated notification status in trips table (see [details page](https://westpoint.atlassian.net/browse/MOVE-3184), biz req 1.3, row 5)

    * Notification status for selected trip should = ‘sent’ 
    
        * Even if previous trip notification status = ‘not required’
        
    * Contract notification status (in status tag, see [details page](https://westpoint.atlassian.net/browse/MOVE-3184), biz req 1.1) should also be updated based on notification status of trips
    
* Capture action in [send history](https://westpoint.atlassian.net/browse/MOVE-3188)

* Unable to send SMS if any required fields missing input

    * Display error toaster message (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink&sheet=3k1yt2) – `Toaster: unable to send SMS notification`)
    * Fields with missing input in error state (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink&sheet=3k1yt2) – `Fields error state: unable to send SMS notification`)
    
* Unable to send SMS if content >160 characters

    * Display error toaster message (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink&sheet=3k1yt2) – `Toaster: exceed max SMS characters`)
    * Content field in error state (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink&sheet=3k1yt2) – `Fields error state: exceed max SMS characters`)
    

* Preview SMS modal closes → remain on details page
* No SMS sent
* No change to notification status of selected trip

5. **Permissions allowed to send SMS notification**

* Master & Junior System Admin
* Any tenant staff with permission to “send customer notification”

---

**Acceptance Criteria**

* Users with permission can access send SMS action for any customer notification 
* Able to send single SMS notification for single trip

    * Unable to select trip with notification status = pending assignment
    
* Able to preview and edit recipients and content before sending SMS 
* Default SMS content as per biz req 3.2 & 3.3 
* After sending SMS, notification status of selected trip is ‘sent’ 
* Able to cancel sending of SMS notification

---

## MOVE-3187 · Mark as Notification Not Required

*Story · Ready For QA Testing · updated 2026-08-28*

**User Story**

As a sales user, I want to mark a trip as notification ‘not required’, so that ops users know not to send a notification for that trip.

**Business Requirements**

1. **Access ‘mark as not required’ action** 

* Option to select ‘mark as not required’ under the ‘actions’ button on [customer notification details page](https://westpoint.atlassian.net/browse/MOVE-3184)
* Action enabled when contract notification status (see [details page](https://westpoint.atlassian.net/browse/MOVE-3184), biz req 1.1) =/= completed

    * Else, disable ‘mark as not required’ button with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Tooltip: disable mark as not required button`)
    

2. **Multi-select mode to select trip(s) for which notification not required**

* When user clicks on ‘mark as not required’ button → table of trips in daily schedule (see [details page](https://westpoint.atlassian.net/browse/MOVE-3184), biz req 1.3) enters multi-select mode

* Checkbox appear on each row in the trips table for trips with notification status = pending assignment / ready to send 

    * I.e. unable to select trips with notification status = resend required / sent / not required 
    * Able to select >1 trip 
    
* Hide ‘return to listing’ button
* Hide ‘actions’ button
* Hide ‘send’ button
* Primary CTA: 'notification not required'

    * When click on ‘notification not required’ → open confirmation modal (see biz req 3) 
    
* Secondary CTA: ‘cancel’ 

    * When click on ‘cancel’ → exit multi-select mode, return to normal details page 
    

3. **Confirm notification not required via modal**

* When user clicks on ‘notification not required’ while in multi-select mode → open confirmation modal 
* Modal header & body: see  [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Modal: confirm mark as not required`
* Primary CTA: ‘Confirm’ (see biz req 4.1) 
* Secondary CTA: ‘Cancel’ (see biz req 4.2) 

4. **Mark trip(s) as notification not required, or cancel** 

* Confirmation modal closes → remain on details page
* Display success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – `Toaster: successfully marked as not required`)
* View updated notification status in trips table (see [details page](https://westpoint.atlassian.net/browse/MOVE-3184), biz req 1.3, row 5)

    * Notification status for selected trip(s) should = ‘not required’ 
    * Contract notification status (in status tag, see [details page](https://westpoint.atlassian.net/browse/MOVE-3184), biz req 1.1) should also be updated based on notification status of trips
    
* Capture action in [send history](https://westpoint.atlassian.net/browse/MOVE-3188)

* Confirmation modal closes → remain on details page
* No change to notification status of selected trip(s)

5. **Permissions allowed to mark as notification not required**

* Master & Junior System Admin
* Any tenant staff with permission to “send customer notification ”

---

**Acceptance Criteria**

* Users with permission can access mark as not required action for customer notifications with contract notification status = pending assignment / ready to send / partially sent 
* Able to select multiple trips at once to mark as notification not required 

    * Unable to select trip(s) with notification status = resend required / sent / not required                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 
    
* Prompt user to confirm marking selected trip(s) as notification not required 
* After marking as not required, notification status of selected trip(s) is ‘not required’ 
* Able to cancel marking trip as notification not required

---

## MOVE-3188 · View Customer Notification Send History

*Story · Ready For QA Testing · updated 2026-08-28*

**User Story**

As an ops user, I want to view the notification send history for a specific trip, so that I can track when and how notifications were sent.

**Business Requirements**

1. **Access ‘view send history’ action** 

* Option to select ‘view send history’ under the ‘actions’ column of trips table (see [details page](https://westpoint.atlassian.net/browse/MOVE-3184), biz req 1.3, row 6)
* Action enabled for all trips

2. **View send history in drawer**

* When user clicks on ‘view send history’ button → open drawer showing send history of the selected trip
* Drawer header = “Notification Send History” 
* Similar format to change history in other modules 

1. Date/Time = Updated on
2. Username = Updated by
3. Send type = Send email / send SMS / marked as not required
4. Message = content of the notification that was sent 

    1. If send type = send email → display email content (excluding subject & trips table) within send history drawer
    2. If send type = send SMS → display SMS content in full within send history drawer 
    3. If send type = marked as not required → display '-' 
    
5. Sent status =[feedback on SMS & Email Send Success/Failure](https://westpoint.atlassian.net/browse/MOVE-3220) (Biz req #3)

    1. Display which SMS/Email was sent successfully or failed to send
    
        1. If the notification was sent successfully, display a Success tag
        2. If the notification failed to send, display a Failed tag
        
    

3. **Permissions to view notification sent history**

* Master & Junior System Admin
* Any tenant staff with permission to “view customer notification”

---

**Acceptance Criteria**

* For each trip row in table on customer notification details page, able to view send history capturing all send/actions made

---

## MOVE-3217 · [good to have?] Auto-sent 'Trip start' notification 

*Story · To Define Tasks · updated 2026-07-31*

**User Story**

As a customer, I want to receive a notification when my trip starts, so that I can prepare accordingly.

**Business Requirements**

1. **Notification Triggers**

    1. Notification is triggered when the driver clicks 'Start Trip' for the trip on the driver app.
    2. Both an Email and an SMS notification are sent for schedule notification status =/= ‘Not Required’
    
2. **Notification content**

\[CC-2026-3001010\] Trip Status Update: Driver John PD1551X is En-route for Pick Up at 1:00 PM

Subject:

Dear Customer,

Your trip on \[Date\] at \[Start Time\] trip has started. 

| Driver | Vehicle | Track trips |

Should you require any assistance, please contact us at +65 68611187 (ext 0). Thank you!  

Trip on \[Date\] \[Start Time\] has started  
\[Vehicle \] \[Driver\]  
View trips:  \[Tracking link\]

Contact +65 68611187 for assistance.

3. **Logic**

    * Trip start notifications should not sent for trip notitifcation that status = ‘Not Required’
    * Notifications must respect the system time zone.
    

---

**Acceptance Criteria**

* Customer receives a Trip Start notification (email and SMS) when driver clicks 'Start Trip'
* Notitication content to be as per biz req #2
* No notifications sent for those trip status as per biz req #3

---

## MOVE-3218 · Edit Recipients of Customer Notification

*Story · Ready For QA Testing · updated 2026-08-28*

**User Story**

As a sales user, I want to edit the contact basic information of a customer notification, so that notifications can be sent to the correct recipients.

**Business Requirements**

1. **Access ‘edit recipients’ action**

* Option to ‘edit recipients’ under the ‘actions’ button on [customer notification details page](https://westpoint.atlassian.net/browse/MOVE-3184)
* Action enabled for any customer notification

2. **Edit recipients via modal** 

* When user click on ‘edit recipients’ button → open edit recipients modal
* Modal header = “Edit Recipients” 
* Primary CTA: ‘Save’ (see biz req 3.1 & 3.2)
* Secondary CTA: ‘Cancel’ (see biz req 3.3)

| **Label** | **Field Type** | **Required / Optional** | **Condition / Remarks** |
| --- | --- | --- | --- |
| Mobile Number | Dropdown | Optional  | Options = all PIC contact numbers from customers module  Able to select >1 number  |
| Number input with country code dropdown | Optional | For user to manually input additional mobile numbers Default input for country code = Singapore (+65)  ~~Mobile number should be a valid format, depending on selected country code; for SG:~~  ~~Exactly 8 digits~~ ~~First digit must be either 8 or 9~~  |
| Email | Dropdown | Optional | Options = all PIC emails from customers module  Able to select >1 email  |
| Open text input | Optional | Option to manually input other email that are not found in the email dropdown  Able to input >1 email  |
| Email Cc | Dropdown | Optional | Options = all PIC emails from customers module  Able to select >1 email  |
| Open text input | Optional | Option to manually input other email that are not found in the email dropdown  Able to input >1 email  |

3. **Save edits, or cancel**

* After user clicks ‘save’:

    * Edit recipient modal closes
    * User remains on customer notification details page → display updated recipient info on details page 
    

* After user clicks ‘cancel’

    * Edit recipient modal closes
    * User remains on customer notification details page → no change to recipient info on details page
    

3. **Permissions allowed to edit recipients**

* Master & Junior System Admin
* Any tenant staff with permission to “edit notification recipients”

---

**Acceptance Criteria**

* Users with permission can edit recipients for all customer notifications
* Able to edit mobile number, email, and email cc fields via the edit recipients modal as per biz req 2 
* After saving editing of recipients, able to view updated mobile number / email / email cc info in the customer notification details page 
* Able to cancel saving the editing of recipients

---

## MOVE-3219 · Auto-update Trip Notification Status Based on Driver Assignment and Send History

*Story · Ready For QA Testing · updated 2026-08-26*

**User Story**

As a sales user, I want the trip notification status to be automatically updated to 'resend required' when driver or vehicle assignments for the trip on daily schedule are edited after initial notification has already been sent, so that ops users know they need to resend updated assignment info to the customer.

**Business Requirements**

1. **Auto-update trip notification status to ‘ready to send’** 

* When driver and vehicle is first assigned, and current trip notification status = ‘pending assignment’ 

| **Triggers** | **Current trip notification status**  | **Updated trip notification status** |
| --- | --- | --- |
| No assignment in trips module → assign driver and vehicle in trips module, that covers daily schedule date  No assignment in daily schedule → edit trip in daily schedule to assign own driver and vehicle No assignment in daily schedule → use replace fleet owner function to assign to sub-con driver and vehicle | Pending assignment  | Ready to send  |
| Not required | Not required (no change)  |

* Note: no scenario for current trip notification status = ‘sent’ / ‘resend required’ as scenario assumes that there was no existing driver and vehicle assigned i.e. current status would never be ‘sent’ / ‘resend required’ 

2. **Auto-update trip notification status to ‘resend required’**

* Only when any changes to existing driver/vehicle assignment, and current trip notification status = ‘sent’

| **Triggers** | **Current trip notification status**  | **Updated trip notification status** |
| --- | --- | --- |
| Existing assignment in trips module → edit assignment in trips module to different driver and/or vehicle, that covers daily schedule date Existing assignment in daily schedule → edit trip in daily schedule to assign to different own driver and/or vehicle Existing assignment in daily schedule → use replace fleet owner function to assign to different driver and/or vehicle | Ready to send  | Ready to send (no change) |
| Sent | Resend required |
| Not required | Not required (no change)  |

* Note: no scenario for current trip notification status = ‘pending assignment’ as scenario assumes that there was an existing driver and vehicle already assigned previously i.e. current status would never be ‘pending assignment’ 

3. **Auto-revert trip notification status to ‘pending assignment’** 

* Only when any existing driver/vehicle assignment removed, and current trip notification status =/= ‘not required’ 

| **Triggers** | **Current trip notification status**  | **Updated trip notification status** |
| --- | --- | --- |
| Existing assignment in trips module → edit driver and/or vehicle assignment in trips module to unassigned, that covers daily schedule date Existing assignment to own driver and vehicle in daily schedule → edit trip in daily schedule to unassign driver and/or vehicle Existing assignment to sub-con driver and vehicle in daily schedule → use replace fleet owner function to unassign driver and/or vehicle | Sent | Pending assignment |
| Resend required | Pending assignment |
| Not required | Not required (no change)  |

* Note: no scenario for current trip notification status = ‘pending assignment’ as scenario assumes that there was an existing driver and vehicle already assigned previously i.e. current status would never be ‘pending assignment’ 

Notes:

1. For trip notification status = **pending assignment** → default status when customer notification is first [auto-created](https://westpoint.atlassian.net/browse/MOVE-2198)
2. For auto-update trip notification status = **sent** → every time [send email](https://westpoint.atlassian.net/browse/MOVE-3185) / [SMS](https://westpoint.atlassian.net/browse/MOVE-3186) action is done for that trip, even if current status = ‘not required’
3. For auto-update trip notification status = **not required** → when user marks as [notification not required](https://westpoint.atlassian.net/browse/MOVE-3187)

---

**Acceptance Criteria**

* Trip notification status auto-updates to ‘ready to send’ when driver/vehicle is first assigned, and current trip notification status = ‘pending assignment’
* Trip notification status auto-updates to ‘resend required’ when any changes to existing driver/vehicle assignment, and current trip notification status = ‘sent’
* Trip notification status auto-reverts to ‘pending assignment’ when any existing driver/vehicle assignment removed, and current trip notification status =/= ‘not required’

---

## MOVE-3220 · Receive Feedback on SMS & Email Send Success/Failure

*Story · Ready For QA Testing · updated 2026-08-28*

**User Story**

As a sales/ops user, I want to be notified of the SMS/email send status, so that I will know when an SMS/email has failed to send to the customer.

**Business Requirements**

1. **After sending SMS/email, receive feedback on send status**

* User clicks send on [preview email modal](https://westpoint.atlassian.net/browse/MOVE-3185) / [preview SMS modal](https://westpoint.atlassian.net/browse/MOVE-3186)
* User sees loading screen while waiting for response from Postman / Twilio 
* Modal pops up to inform user of send status to each email address / phone number (see biz req 2) 

    * User dismiss modal pop up 
    * Remain on details page 
    
* Information also captured in [send history](https://westpoint.atlassian.net/browse/MOVE-3188)

2. **Display send status to each email address / phone number** 

* Header: Notification Send Status
* Body: Customer notification has been sent successfully to all recipients.
* Modal options: “Return to Details Page” (primary CTA) 

    * No secondary CTA 
    

* Header: Notification Send Status
* Body: Customer notification has been sent successfully, except to the following recipients: 

    * \[Email address / phone number 1\]
    * \[Email address / phone number 2\]
    * Etc. 
    
* Modal options: “Return to Details Page” (primary CTA) 

    * No secondary CTA 
    

3. **Time out if response from Postman / Twilio takes > 10 seconds** 

* User clicks send on [preview email modal](https://westpoint.atlassian.net/browse/MOVE-3185) / [preview SMS modal](https://westpoint.atlassian.net/browse/MOVE-3186)
* User sees loading screen while waiting for response from Postman / Twilio 

    * Loading for > 10 seconds 
    
* Modal pops up to inform user that response not available at this time, check again later

    * User dismiss modal pop up 
    * Remain on details page
    
* When available, the send status is updated in [send history](https://westpoint.atlassian.net/browse/MOVE-3188)

* Header: Notification Send Status 
* Body: The notification send status is currently not available. Please check the send history for updates at a later time. 
* Modal options: “Return to Details Page” (primary CTA) 

    * No secondary CTA 
    

---

**Acceptance Criteria**

* User able to view send status of email/SMS notification almost immediately after sending 

    * User informed of which recipients failed to receive the notification, if any 
    
* Time out prompting user to check the send history for updates on the send status, if response takes >10 seconds

---

## MOVE-3222 · [After Mobile UAT] Tracking Link 

*Story · To Define Tasks · updated 2026-10-09*

_(no description)_

---

## MOVE-3282 · Design - Customer Notification

*Task · Ready For Sprint · updated 2026-08-13*

Figma Layout

![](blob:https://media.staging.atl-paas.net/?type=file&localId=6a400d65cb81&id=a0a53817-6c9b-4ed4-9a7e-b08b596ab511&&collection=&height=918&occurrenceKey=null&width=1435&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)

---

## MOVE-3677 · [QA] Auto-create Customer Notification

*QA Task · Done · updated 2026-09-10*

_(no description)_

---

## MOVE-3770 · [QA] Customer Notification Highlights

*QA Task · Done · updated 2026-09-10*

_(no description)_

---

## MOVE-3771 · [QA] Customer Notification Listing

*QA Task · Done · updated 2026-09-10*

_(no description)_

---

## MOVE-3955 · [QA] Customer Notification Details Page

*QA Task · Done · updated 2026-09-10*

_(no description)_

---

## MOVE-3968 · [QA] Auto-update Trip Notification Status Based on Driver Assignment and Send History

*QA Task · Done · updated 2026-09-15*

_(no description)_

---

## MOVE-3992 · [QA] Edit Recipients of Customer Notification

*QA Task · Done · updated 2026-09-10*

_(no description)_

---

## MOVE-3993 · [QA] Send Customer Notification via Email

*QA Task · Done · updated 2026-09-15*

_(no description)_

---

## MOVE-3994 · [QA] Send Customer Notification via SMS

*QA Task · Done · updated 2026-09-17*

_(no description)_

---

## MOVE-3998 · [QA] Mark as Notification Not Required

*QA Task · Done · updated 2026-09-15*

_(no description)_

---

## MOVE-4003 · [QA] View Customer Notification Send History

*QA Task · Done · updated 2026-09-23*

_(no description)_

---

## MOVE-4004 · [QA] Receive Feedback on SMS & Email Send Success/Failure

*QA Task · Done · updated 2026-09-17*

_(no description)_

---

## MOVE-4061 · [UAT Deploy] [QA] Auto-create Customer Notification

*UAT Deployment · Done · updated 2026-10-12*

_(no description)_

---

## MOVE-4063 · [UAT Deploy] [QA] Customer Notification Listing

*UAT Deployment · Done · updated 2026-10-12*

_(no description)_

---

## MOVE-4065 · [UAT Deploy] [QA] Customer Notification Highlights

*UAT Deployment · Done · updated 2026-10-12*

_(no description)_

---

## MOVE-4067 · [UAT Deploy] [QA] Edit Recipients of Customer Notification

*UAT Deployment · Done · updated 2026-10-12*

_(no description)_

---

## MOVE-4069 · [UAT Deploy] [QA] Customer Notification Details Page

*UAT Deployment · Done · updated 2026-10-12*

_(no description)_

---

## MOVE-4122 · [UAT Deploy] [QA] Send Customer Notification via Email

*UAT Deployment · Done · updated 2026-10-12*

_(no description)_

---

## MOVE-4124 · [UAT Deploy] [QA] Mark as Notification Not Required

*UAT Deployment · Done · updated 2026-10-12*

_(no description)_

---

## MOVE-4126 · [UAT Deploy] [QA] Auto-update Trip Notification Status Based on Driver Assignment and Send History

*UAT Deployment · Done · updated 2026-10-12*

_(no description)_

---

## MOVE-4139 · [UAT Deploy] [QA] Send Customer Notification via SMS

*UAT Deployment · Done · updated 2026-10-12*

_(no description)_

---

## MOVE-4141 · [UAT Deploy] [QA] Receive Feedback on SMS & Email Send Success/Failure

*UAT Deployment · Done · updated 2026-10-12*

_(no description)_

---

## MOVE-4186 · [UAT Deploy] [QA] View Customer Notification Send History

*UAT Deployment · Done · updated 2026-10-12*

_(no description)_
