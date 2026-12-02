# MOVE-4113 · WL Mobile Apps: Driver - Accounts Tab — Jira snapshot

Snapshot of epic MOVE-4113 and all child tickets, fetched 2026-11-26 for sessions without Jira access. Jira stays the source of truth; refresh with `tools/jira-snapshot.py` (see `JIRA_SNAPSHOT_README.md`).

- Epic status: To Do · last updated 2026-09-14
- Child tickets: 18

## Ticket list

| Key | Type | Status | Updated | Summary |
|---|---|---|---|---|
| MOVE-1838 | Story | Done | 2026-09-14 | [D] Contact Westpoint Hotline |
| MOVE-2280 | Story | Ready For QA Testing | 2026-09-14 | [D] Accounts Tab |
| MOVE-2480 | Story | Ready For QA Testing | 2026-09-14 | [D] Trip History |
| MOVE-2481 | Story | To Define Tasks | 2026-10-19 | [D] Manage Leave |
| MOVE-2482 | Story | To Define Tasks | 2026-09-14 | [D] Claims (KIV) |
| MOVE-2564 | Story | Ready For QA Testing | 2026-10-16 | [D] Account Information |
| MOVE-2847 | QA Task | Done | 2026-09-14 | [QA] [D] Accounts Tab |
| MOVE-2849 | QA Task | Done | 2026-09-14 | [QA] [D] Trip History |
| MOVE-2925 | QA Task | Done | 2026-09-14 | [QA] [D] Account Information |
| MOVE-4073 | Story | To Define Tasks | 2026-10-19 | [D] View Leave Application |
| MOVE-4074 | Story | To Define Tasks | 2026-10-19 | [D] Apply Leave |
| MOVE-4075 | Story | To Define Tasks | 2026-10-19 | [D] Cancel Leave |
| MOVE-4112 | Story | To Define Tasks | 2026-09-14 | [D] View Payslip  |
| MOVE-4431 | Story | To Define Tasks | 2026-10-19 | [D] Manage Claims |
| MOVE-4432 | Story | To Define Tasks | 2026-10-19 | [D] View Claims Submission |
| MOVE-4433 | Story | To Define Tasks | 2026-11-03 | [D] Submit Claims |
| MOVE-4434 | Story | To Define Tasks | 2026-10-19 | [D] Cancel Claims |
| MOVE-4781 | Story | To Define Tasks | 2026-11-25 | [D] My Updates |

---

## MOVE-1838 · [D] Contact Westpoint Hotline

*Story · Done · updated 2026-09-14*

**User Story**  
As a driver, I want to contact the Westpoint hotline directly via call or WhatsApp from the Account tab so that I can quickly get help regarding trips, app issues.

All content and layout to follow Figma design

**Business Requirements**

1. **Access**

    1. On Account Tab → user click on “Contact Us” options
    
2. **Details**

    1. When the user taps “Contact Us”, display a bottom sheet with two options:
    
        * Call → Opens the phone dialer with number prefilled: +65 9674 3144.
        * Message → Opens WhatsApp (or SMS if WhatsApp not installed) to message the hotline number.
        
    2. If multiple supported apps are available (e.g. WhatsApp, WhatsApp Business, Messages), Android’s native “Open With” chooser should appear as shown in sample screenshots.
    3. Add a subtle description under “Contact Us”:  
      _“Tap to reach our Opreation Team for assistance.”_
    

> Setting of the number should be part of a settings in ATOMS

**References:**

![](blob:https://media.staging.atl-paas.net/?type=file&localId=1e70b05ba878&id=67f64e5a-ff73-4a5c-aec1-cfc290345952&&collection=&height=744&occurrenceKey=null&width=698&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)
---

**Acceptance Criteria**

* Call: opens dialer with +65 9674 3144.
* Message: opens WhatsApp or fallback to SMS if not available.
* Shows app chooser if multiple messaging apps available.
* Hotline number hardcoded to +65 9674 3144.
* Visual style consistent with Driver App UI standards.

---

## MOVE-2280 · [D] Accounts Tab

*Story · Ready For QA Testing · updated 2026-09-14*

**User Story**

As a driver, I want to access my Account page from the navigation bar, so that I can view my profile details and quickly access account-related features.

All content and layout to follow Figma design

**Business Requirements**

1. **Access**

    * User can access the Account page by selecting the Account icon in the navigation bar.
    
2. **Account page header**

    1. Tab header: Account
    2. Sub-header: User’s Full Name
    
        * Pulled from the login profile
        
    
3. **View account tab details**

    1. Tapping on any options should navigates the user to its respective page (to be done when the ticket is ready)
    

| **Field/ Label** | **Remarks** |
| --- | --- |
| Sub-header = Overview | - |
| Today’s Trips  | Display as a card the total number of trip assigned to driver as such: ‘number of completed trip’ of ‘number of trips today’ completed |
| Sub-header = Quick Access | - |
| Trip History | refer to <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-2480</custom>  |
| Manage Leave | refer to <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-2481</custom>  |
| Manage Claims \[CR - 11 Seo\] | refer to <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-2482?referrer=quick-find&search_id=ad7390fb-1bf1-4a69-b8ec-b84dbed5b07b</custom>  |
| View Payslip  \[CR - 11 Seo\] | refer to <custom data-type="smartlink" data-id="id-3">https://westpoint.atlassian.net/browse/MOVE-4112</custom>  |
| Contact Us | refer to <custom data-type="smartlink" data-id="id-4">https://westpoint.atlassian.net/browse/MOVE-1838</custom>  |
| Sub-header = Profile | - |
| Account Information | refer to <custom data-type="smartlink" data-id="id-5">https://westpoint.atlassian.net/browse/MOVE-2564</custom>  |
| Password |
| Log Out |
| App Version | sub-text to indicate the app version |

4. **Navigation Bar**

1. **Active Tab UI Styling**

    1. The active tab (i.e. the page the user is currently on) should be clearly highlighted:
    
        * Filled/bold icon
        
    2. Inactive tab should display 
    
        * Outlined icon
        
    

5. **Offline Status Banner**

1. All screens must display a clear offline status alert when the app is not connected to the internet.
2. The offline alert must:

    1. Be a **fixed banner**.
    2. Display the message: **"**_You are currently offline_**"**.
    3. **Automatically disappear** once the user reconnects to the internet.
    4. When the user reconnects, display pop-up: "_You are back online_”
    
3. If a user attempts acess any other page while offline, display a pop-up message:   
  "_Unable to access due to no internet connection_"

---

**Acceptance Criteria**

* User can access the Account page via the Account icon in the navigation bar biz req #1
* Account page displays the correct tab header and user’s full name biz req #2
* Section displays all doptions correctly as per biz req #3
* Interactive features function as per biz req #4
* Offline banner and pop-ups behave as described in biz req #5
* All above features are bug-free
* All test cases pass successfully

---

## MOVE-2480 · [D] Trip History

*Story · Ready For QA Testing · updated 2026-09-14*

**User Story**

As a driver, I want to view my passed trips easily through the trip history page, so that I can access my completed trips conveniently.

All content and layout to follow Figma design

**Business Requirements**

1. **Access**

    * The page can be accessed by tapping the “Trip History” options on the Account Tab.
    
2. **Page Title**

    1. “Trip History”
    
3. **Trip Cards**

* Display only:

    * Trips with **Status = Confirmed** in Daily Schedule and trip is Completed = trip has ended 
    
        * i.e. driver has registered last point or 60 min has passed after trip planned end time, if last point not registered (same logic as when trip status in driver app becomes “completed”)
        
    * Events assigned to the driver
    * Trips and events within the last 7 days (today + 6 past days)
    * Display trips as cards in **chronological order**:
    
        1. By trip date
        2. Then by trip start time
        
    

1. **Completed Trip Cards** (refer to <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-1644</custom> )

    * Display all trips that are “Completed”
    
2. **Event Cards** (refer to <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-1644</custom> )

    1. Display event that are “Completed” 
    

1. Completed Trips Cards

    1. Card→ On Click →  Open [Trip Feedback Page](https://westpoint.atlassian.net/browse/MOVE-1729) 
    

4. **Info Cards**

1. When There is No Past Trip

    1. Display the message:  
      “You have no past trips for now. Please check again later.”
    
2. Click “->” to return back to account tab main page

5. **Refresh Logic**

Users can **pull down to refresh** the trip list at any time from the top of the page (standard pull-to-refresh gesture).

* While pulling:

    * Display the message: **"Pull down to refresh"**
    * Once the user has pulled far enough to trigger a refresh, update the message to: **"Release to refresh"**
    
* On release:

    * Refresh **only the trip card content** on the page
    

6. **Navigation Bar**

1. **Active Tab UI Styling**

    1. The active tab (i.e. the page the user is currently on) should be clearly highlighted:
    
        * Filled/bold icon
        
    2. Inactive tab should display 
    
        * Outlined icon
        
    

7. **Offline Status Banner**

1. All screens must display a clear offline status alert when the app is not connected to the internet.
2. The offline alert must:

    1. Be a **fixed banner**.
    2. Display the message: **"**_You are currently offline_**"**.
    3. **Automatically disappear** once the user reconnects to the internet.
    4. When the user reconnects, display pop-up: "_You are back online_”
    
3. If a user attempts acess any other page while offline, display a pop-up message:   
  "_Unable to access due to no internet connection_"

---

**Acceptance Criteria**

* Access page as per biz req #1
* Trip Cards display and navigation behave as per biz req #2 & 3
* Info card displays correctly biz req #4
* Interactive features function as per biz req #5 & 6
* Offline banner and pop-ups behave as described in biz req #7
* All above features are bug-free
* All test cases pass successfully

---

## MOVE-2481 · [D] Manage Leave

*Story · To Define Tasks · updated 2026-10-19*

**User Story**  
User Story As a driver, I want to view a list of my leave applications from the Manage Leave page, so that I can track my leave requests and navigate to apply for or view leave.

All content and layout to follow Figma design

**Business Requirements**

1. **Access**

    * Users can access the Manage Leave page by tapping 'Manage Leave' from the Account tab.
    * Only accessible to drivers where tenant type = own tenant. Subcontractor drivers should not have access to this page.
    
2. **Year filter (dropdown)**

* * Limit first viewing year to the year the employee profile was created. Limit last viewing year to the year the employee profile became inactive (else, no limit to viewing years).
  * Logic for viewing leave balances & applications by year → same as employee leave profile details page in leave module (see [3494](https://westpoint.atlassian.net/browse/MOVE-3494), biz req 1)
  * Default = this year.
  

3. **Display**

* Display each leave application as a Leave Application Card (1 card = 1 leave application).
* Clicking on the card navigates to the [View Leave Application](https://westpoint.atlassian.net/browse/MOVE-4073).
* Sort: by dates, latest to oldest.
* Empty state: if the driver has no leave applications, display message “No leave applications.”

**Display card info:**

| **Field** | **Validation/ Remarks** |
| --- | --- |
| Leave Type |   |
| Dates | Refers to leave application period Main text: “start date - end date” E.g. “1 Aug 2026 - 10 Aug 2026” Sub-text: “start time - end time” E.g. “10:00 AM - 12:00 PM” Only if leave type = time off |
| Days Used | Display no. of leave days used for leave application As per calculated for “deduction” (see [apply leave](https://westpoint.atlassian.net/browse/MOVE-3777), biz req 3.2) If leave type = time off → display '-' |
| Submitted On | Date that leave application was submitted |
| Status | Pending approval (default when first created) / approved / rejected / cancelled |

* 1 card = 1 leave type 
* Balances are shown for the year selected in the Year filter.
* Default sort by leave type

    * First level sort: [system leave types](https://westpoint.atlassian.net/browse/MOVE-3900), then [custom leave types](https://westpoint.atlassian.net/browse/MOVE-3221)
    
        * Sort system leave types: fixed order as per [manage leave type details page](https://westpoint.atlassian.net/browse/MOVE-1977) (see biz req 1.2)
        * Sort custom leave types: by effective date (of validity period) – most recent to oldest
        
    

**Display card info:**

| **Field** | **Validation/ Remarks** |
| --- | --- |
| Leave Icon |  |
| Leave Type |  |
| Validity Period | Display “\[leave type effective date\] - \[leave type end date\]” (e.g. “1 Jan 2026 - 31 Dec 2026”) |
| Balance | Balance = entitlement, in days  - days used - days pending approval If entitlement = not applicable → display '-', regardless of no. of days used / pending approval |

1. On click of a leave balance card, open overlay showing the following for leave balances: refer to <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-3494</custom>  biz req #2 ‘sub-header’ = ‘leave balances’

    1. Leave type’s validity period and entitlement in employee’s leave balances table should be auto-updated if it was [edited on manage leave type page](https://westpoint.atlassian.net/browse/MOVE-3559)
    
2. Only for “annual leave” and “annual leave (drivers)” display:

    1. Carried Forward, Entitlement This Year and Total Entitlement This Year
    2. Refer to <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-4137</custom> biz req  1.2
    

4. **Actions Button**

| **Field** | **Field Type** | **Expected Outcome / Validation** |
| --- | --- | --- |
| Apply New Leave | Button | Navigates to the [Apply Leave form](https://westpoint.atlassian.net/browse/MOVE-4074)  |

5. **Offline Status Banner**

1. All screens must display a clear offline status alert when the app is not connected to the internet.
2. The offline alert must:

    1. Be a **fixed banner**.
    2. Display the message: **"**_You are currently offline_**"**.
    3. **Automatically disappear** once the user reconnects to the internet.
    4. When the user reconnects, display pop-up: "_You are back online_”
    
3. If a user attempts access any other page while offline, display a pop-up message:   
  "_Unable to access due to no internet connection_"

---

**Acceptance Criteria**

* Only own-tenant drivers can view and access Manage Leave; subcontractor drivers cannot. 
* The year filter defaults to this year and is limited as per biz req #2.
*  Leave applications show as cards, sorted and with the empty state as per biz req #3.1. 
* Leave balances show as cards per biz req #3.2, and tapping a balance card opens the overlay per biz req #3.2.1. 
* Tapping 'Apply New Leave' opens the Apply Leave form. 
* Offline banner and pop-ups behave as described in biz req #5.

---

## MOVE-2482 · [D] Claims (KIV)

*Story · To Define Tasks · updated 2026-09-14*

driver can submit claims for ERP/enter fees (e.g sentosa)? Or for taxi if they do morning trip and needs to reach the carpark  
\- need to check if the user case is still vaild

---

## MOVE-2564 · [D] Account Information

*Story · Ready For QA Testing · updated 2026-10-16*

**User Story**

As a driver, I want to access my account sub-pages and feature pages from the Account tab, so that I can view my profile details and manage my account.

All content and layout to follow Figma design

**Business Requirements**

1. **Access**

    * Users can access sub-pages by selecting options under the Profile sections.
    
2. **Sub-Pages**

| **Field** | **Field Type** | **Required/ Optional** | **Expected Outcome / Validation** |
| --- | --- | --- | --- |
| Sub-header = Account Information |  |  |  |
| Company | Disabled Field | - | Display the Fleet Owner associated with the driver. |
| Name | Disabled Field | Required | Display full name associated with the driver. |
| License Plate | Disabled Field | - | Display the license plate associated with the driver. |
| Country Code + Phone Number | Disabled Field | Required | Display the Phone Number associated with the driver. |
| Delete Account | Disabled Button | - | Button is disabled.   
On click display message: “To delete your account, please contact the administrator.” Delete account button disabled to prevent drivers from deleting their own account Account deletion will be performed via ATOMS by tenant users when required If the account is deleted, when the user opens the app, they should be redirected to the login page |

| **Features** | **Field Type** | **Expected Outcome / Validation** |
| --- | --- | --- |
| Sub-header = Password |  |  |
| Current Password | Password Field | User must input current password. |
| New Password  | Password Field | Must meet password strength validation requirements. `min=8, max=25, contains alphabet, num contains symbol.` show error if did not meet the strength validation requirements |
| Confirm New Password | Password Field | Must match the New Password. |
| Update Password | Button | Triggers password update process.  |

**Successful Password Update Requirements:**

* The Current Password must match the existing password.
* The New Password must be different from the Current Password.
* The New Password and Confirm New Password must match.

**Redirect After Success:**

If the password change is successful:

* Redirect the user to the User Information Page.
* Display a confirmation message: “Password Updated”.

**Error Handling:**

If the password change is unsuccessful, stay and dispaly error message on the Password Page based on update password requirements:

* “Incorrect Current Password”
* “New Password Does Not Match”
* “New Password Same As Current Password”

3. **Logout**

| **Field** | **Field Type** | **Expected Outcome / Validation** |
| --- | --- | --- |
| Logout | Button | Logs the user out and redirects to the login page. |

4. **Copy Modals/Toasters/Error States**

| **Description** | **User Action** | **Condition/ Validation** | **Result of Action** | **Prompt Type** | **Icon State** | **Message** |
| --- | --- | --- | --- | --- | --- | --- |
| Toaster: unable to Update Password | Select button: 'Update Password' button | All/some required fields do not have input | Remain on current screen | Toaster | Error | "Some required fields are missing. Please check and try again." |
| Toaster: unable to Update Password | Select button:  'Update Password' button | All/some required fields do not have input | Remain on current screen | Error state | Error | "\[Field label\] is required." |

5. **Offline Status Banner**

1. All screens must display a clear offline status alert when the app is not connected to the internet.
2. The offline alert must:

    1. Be a **fixed banner**.
    2. Display the message: **"**_You are currently offline_**"**.
    3. **Automatically disappear** once the user reconnects to the internet.
    4. When the user reconnects, display pop-up: "_You are back online_”
    
3. If a user attempts acess any other page while offline, display a pop-up message:   
  "_Unable to access due to no internet connection_"

---

**Acceptance Criteria**

* Users can access all sub-pages under the Profile section biz req #1
* Users can successfully update their password based on validation rules.
* Users can log out and are redirected to the login page as per biz req #3
* Offline banner and pop-ups behave as described in biz req #5
* All above features are bug-free
* All test cases pass successfully

---

## MOVE-2847 · [QA] [D] Accounts Tab

*QA Task · Done · updated 2026-09-14*

_(no description)_

---

## MOVE-2849 · [QA] [D] Trip History

*QA Task · Done · updated 2026-09-14*

_(no description)_

---

## MOVE-2925 · [QA] [D] Account Information

*QA Task · Done · updated 2026-09-14*

_(no description)_

---

## MOVE-4073 · [D] View Leave Application

*Story · To Define Tasks · updated 2026-10-19*

**User Story**  
As a driver, I want to view the details of my leave applications so that I can review the details.

All content and layout to follow Figma design

**Business Requirements**

1. **Access**

    * User can access by clicking the leave card on the [Manage Leave page](https://westpoint.atlassian.net/browse/MOVE-2481) under leave application tab.
    
2. **Page header = Leave Details**

| **Field** | **Validation/ Remarks** |
| --- | --- |
| Leave Type |  |
| Leave Status | Pending approval  / approved / rejected / cancelled  |
| Dates | Refers to leave application period  Main text: “start date - end date” E.g. “1 Aug 2026 - 10 Aug 2026”  Sub-text: “start time - end time”  E.g. “10:00 AM - 12:00 PM” Only if leave type = time off  |
| Days Used | Display no. of leave days used for leave application  As per calculated for “deduction” (see [apply leave](https://westpoint.atlassian.net/browse/MOVE-3777), biz req 3.2) If leave type = time off → display '-'  |
| Remarks | Display remarks, if any  If no remarks → hide fields |
| Supporting Document | Display file name of supporting document Able to click on file name to preview and download  If no supporting document -->  hide fields |

| **Label** | **Validation/ Remarks** |
| --- | --- |
| Submitted On | Date & time that leave application was submitted |
| Approved On | Show field only if leave status = approved Date & time that leave application was approved |
| Approved By | Show field only if leave status = approved User who approved the leave application |
| Cancelled On | Show field only if leave status = cancelled Date & time that leave application was cancelled |
| Cancelled By | Show field only if leave status = cancelled User who cancelled the leave application |
| Reason for Cancellation | Show field only if leave status = cancelled. Display reason entered by user  Display '-' if no reason inputted |
| Rejected On | Show field only if leave status = rejected Date & time that leave application was rejected |
| Rejected By | Show field only if leave status = rejected User who rejected the leave application |
| Reason for rejection | Show field only if leave status = rejected. Display reason entered by rejector |

3. **Actions Button**

| **Field** | **Field Type** | **Result when action is selected** | **Allow action when** |
| --- | --- | --- | --- |
| Cancel  | Button | Open [cancel leave ](https://westpoint.atlassian.net/browse/MOVE-4075)overlay.  | Only display if leave status = pending approval / approved + leave application dates have not passed.  Hide (no action) if leave status = rejected / cancelled, or leave application dates have passed |

4. **Data sync** 

    1. refer to <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-3948</custom>  biz req #3.4
    
5. **Offline Status Banner**

1. All screens must display a clear offline status alert when the app is not connected to the internet.
2. The offline alert must:

    1. Be a **fixed banner**.
    2. Display the message: **"**_You are currently offline_**"**.
    3. **Automatically disappear** once the user reconnects to the internet.
    4. When the user reconnects, display pop-up: "_You are back online_”
    
3. If a user attempts acess any other page while offline, display a pop-up message:   
  "_Unable to access due to no internet connection_"

---

**Acceptance Criteria**

* Driver can view all leave application information as per biz req #2
* Days Used displays correctly per leave type, including the '-' state for time-off. 
* The Cancel button shows only for pending approval / approved leave whose dates have not passed, as per biz req #3. 
* Status changes sync as per biz req #4. 
* Offline banner and pop-ups behave as described in biz req #5.

---

## MOVE-4074 · [D] Apply Leave

*Story · To Define Tasks · updated 2026-10-19*

**User Story**  
As a driver, I want to be able to apply for leave so that the team can be aware of my plan in advance.

All content and layout to follow Figma design

**Business Requirements**

1. **Access**

    * Users can access by clicking 'Apply New Leave' on the [Manage Leave page](https://westpoint.atlassian.net/browse/MOVE-2481).
    
2. **Input apply leave details**

    1. Page header = Apply Leave
    

| **Field** | **Field Type** | **Required/ Optional** | **Expected Outcome / Validation** |
| --- | --- | --- | --- |
| Leave Type | Dropdown | Required | Options = leave types that employee is eligible for, as indicated in the leave profile details page, leave balance table (see [3494](https://westpoint.atlassian.net/browse/MOVE-3494), biz req 2) I.e. should not see leave types in dropdown that employee is not eligible for Auto-update options as per employee’s eligible leave types  Options not dependent on leave validity period  |
| Start Date | Date picker | Required | Able to select any date within leave validity period, including past dates  Disable dates outside of leave validity period Select AM/PM |
| End Date | Date picker | Required | Able to select any date within leave validity period that is ≥ start date, including past dates  Disable dates outside of leave validity period, If leave type = time-off → disable end date Auto-populate end date = start date Select AM/PM Disable “AM” if leave type (row 1) = off-in-lieu (not allowed to apply in half-day blocks)  |
| Time  | Time range picker | Required (if shown) | Display field only if leave type = time-off  Else, hide field 2 time pickers (like date range picker, but for time)  Start time & end time  If both input blank → able to select any start/end time  If start time already has input → limit end time to 2 hrs after start time If end time already has input → limit start time to 2 hrs before end time  Able to clear input  |
| Leave Balance | Display only | - | Display number of days of leave  “Available” “Deduction” “Balance” See (<custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-3777?search_id=e6606df4-b391-4970-9eef-6e0346332e06</custom>  biz req 3 for details ) Default hide leave balance until user input all required fields  Show ‘loading UI’ under leave balance, if takes awhile to calculate & display numbers  If leave type = time off / unpaid leave / compassionate leave / NS leave (i.e. leave entitlement = not applicable) → don’t show leave balance |
| Remarks | Text input | Optional | Max 120 characters |
| Supporting Document | File upload | Depends on leave type | Supporting document required for leave type =  Medical leave Hospitalisation leave  Maternity leave Paternity leave NS leave Optional for all other leave types  Accepts PDF, JPG and PNG  Maximum file size: 5MB Allow only one file upload per leave application |

3. **Submit, or cancel** 

* When user clicks ‘Submit’:

    * Leave application created for driver, with leave status = pending approval 
    
        * View success toaster (see biz req #4 \~ Toaster: Leave submitted successfully)
        * Able to see applied leave application in the ‘leave applications’ tab
        * Driver’s ‘leave balances’ tab is also updated accordingly
        
            * If leave created with status = pending approval → deduction count added to “pending approval” count
            * If leave created with status = approved → deduction count added to “used” count 
            * “Balance” count to be auto-updated as per calculation formula (“entitlement” - “used” - “pending approval”)
            
                * Exception: if “entitlement” = not applicable → “balance” remains = not applicable
                
            
        
    * \[Related to [personal dashboard](https://westpoint.atlassian.net/browse/MOVE-3412)\] auto-update the ‘leave applications' and ‘leave balances’ tables in employee’s personal dashboard, leave tab → should reflect same info as what is shown in the [employee leave profile details page](https://westpoint.atlassian.net/browse/MOVE-3494)
    * \[Related to [personal dashboard](https://westpoint.atlassian.net/browse/MOVE-3412)\] leave application sent to employee’s leave approver (as indicated in employee profile, employees module) [for approval/rejection](https://westpoint.atlassian.net/browse/MOVE-3952) 
    

* If any required fields missing input

    * Display error toaster message (see biz req #4 \~ Toaster: unable to Apply Leave)
    * Required fields with missing input in error state (see biz req #4 \~ Field Error: unable to Apply Leave)
    

* When user clicks ‘cancel':

    * Leave application is not created, no data saved
    * Leave application page closed, return back to [manage leave page](https://westpoint.atlassian.net/browse/MOVE-2481)
    * Existing leave balance remains unchanged
    

4. **Copy Modals/Toasters/Error States**

| **Description** | **User Action** | **Condition/ Validation** | **Result of Action** | **Prompt Type** | **Icon State** | **Message** |
| --- | --- | --- | --- | --- | --- | --- |
| Toaster: Leave submitted successfully | Select button: ‘Submit’ | All/some required field are inputted | Navigate to Manage Leave Page | Toaster | Success  | ‘Leave submitted successfully.’ |
| Toaster: unable to Apply Leave | Select button: ‘Submit’ | All/some required fields do not have input | Remain on current screen | Toaster | Error | "Some required fields are missing. Please check and try again." |
| Field Error: unable to Apply Leave | Select button: ‘Submit’ | All/some required fields do not have input | Remain on current screen | Error state | Error | "\[Field label\] is required." |

5. **Offline Status Banner**

1. All screens must display a clear offline status alert when the app is not connected to the internet.
2. The offline alert must:

    1. Be a **fixed banner**.
    2. Display the message: **"**_You are currently offline_**"**.
    3. **Automatically disappear** once the user reconnects to the internet.
    4. When the user reconnects, display pop-up: "_You are back online_”
    
3. If a user attempts access any other page while offline, display a pop-up message:   
  "_Unable to access due to no internet connection_"

---

**Acceptance Criteria**

* Driver can access Apply Leave by tapping 'Apply New Leave' on Manage Leave as per biz req #1. 
* All fields show and validate as per biz req #2. 
* Leave balance calculates and displays as per biz req #2 (Leave Balance), and is hidden for leave types without entitlement. 
* On successful submit, the leave is created as pending approval, appears in Leave Applications and Leave Balances, and syncs to the personal dashboard and the approver as per biz req #3.1. 
* Missing required fields show the error toaster and field errors as per biz req #3.2. 
* Cancel discards the application with no change to balance as per biz req #3.3. 
* Offline banner and pop-ups behave as described in biz req #5.

---

## MOVE-4075 · [D] Cancel Leave

*Story · To Define Tasks · updated 2026-10-19*

**User Story**  
As a driver, I want to cancel a pending or approved leave application, so that I can free up my leave balance if my plans change.

All content and layout to follow Figma design

**Business Requirements**

1. **Cancel Leave Button**

    * Button located on the [View Leave Application page](https://westpoint.atlassian.net/browse/MOVE-4073)
    * Only display if leave status = pending approval / approved + leave application dates have not passed.
    * Hide (no action) if leave status = rejected / cancelled, or leave application dates have passed.
    
2. **Prompt user to confirm cancelling leave application**

    * On click of 'Cancel Leave' button → open confirmation overlay
    
        * Modal message: "Are you sure you want to cancel this leave? You will not be able to revert this action."
        
    

* When user clicks ‘Confirm’:

    * Modal closes, user remains on View Leave Application page
    * Update leave status = cancelled 
    * Reflect ‘cancelled on' & ‘cancelled by' in additional information section on [View Leave Application](https://westpoint.atlassian.net/browse/MOVE-4073)
    
        * ‘Reason for Cancellation’ display as '-' treat as no reason inputted
        
    * Balance of selected leave type is recalculated accordingly:
    
        * Cancelling a Pending Approval leave removes its days from the Pending Approval count
        * Cancelling an Approved leave removes its days from the Used count
        
    

* When user clicks ‘cancel':

    * Modal closes, user remains on View Leave Application page
    * Existing leave balance remains unchanged
    * No change to leave application status
    

3. **Data sync** 

    * When a driver cancels a leave on the mobile app, the cancelled status should sync to the employee’s personal dashboard, the approver’s view, and the Leave module.
    

---

**Acceptance Criteria**

* Cancel Leave button shows only for pending approval / approved leave whose dates have not passed, and is hidden otherwise, as per biz req #1. 
* Tapping it opens the confirmation modal as per biz req #2.1. 
* Cancel in the modal closes it with no change to status or balance as per biz req #2.2. 
* The cancelled status syncs to the employee’s personal dashboard, the approver’s view and the Leave module as per biz req #3. 
* Offline banner and pop-ups behave as described in biz req #4.

---

## MOVE-4112 · [D] View Payslip 

*Story · To Define Tasks · updated 2026-09-14*

_(no description)_

---

## MOVE-4431 · [D] Manage Claims

*Story · To Define Tasks · updated 2026-10-19*

**User Story**  
As a driver, I want to view a list of my claim submissions on the Manage Claims page, so that I can track my claims and navigate to submit a new claim or view a claim’s details.

All content and layout to follow Figma design

**Business Requirements**

1. **Access**

    * Users can access the Manage Claims page by tapping 'Manage Claims' from the Account tab.
    * Only accessible to drivers where tenant type = own tenant. Subcontractor drivers should not have access to this page, including via direct link.
    
2. **Year filter (dropdown)**

    1. Options: this year and any year before. Latest year shown first.
    2. Default = this year.
    
3. **Display**

* Display each claims submission as a submission Card

    * Clicking on the card Navigates to the [View Claims Submission](https://westpoint.atlassian.net/browse/MOVE-4432)
    
* 1 card = 1 claims submission 
* Claims are shown by the year of their submission date.
* Sort: submission date, latest to oldest.
* Empty state: if the driver has no leave applications, display message “No claims submission.”

**Display card info:**

| **Field** | **Validation/ Remarks** |
| --- | --- |
| Claim No. |  Pulled from ATOMS |
| Claim Type | If user selected others → display as “others (manual text input)” e.g. “others (air freshener)” |
| Amount | Display with unit $, and 2 decimal places (e.g. “$5.00”) |
| Submission Date | Date that claim submission was created (i.e. the ‘created on’ date)  |
| Status | Pending approval / pending payment / paid / rejected / cancelled |

2. **Actions Button**

| **Field** | **Field Type** | **Expected Outcome / Validation** |
| --- | --- | --- |
| Submit Claims | Button | Navigates to the [submit claims form](https://westpoint.atlassian.net/browse/MOVE-4433)  |

3. **Offline Status Banner**

1. All screens must display a clear offline status alert when the app is not connected to the internet.
2. The offline alert must:

    1. Be a **fixed banner**.
    2. Display the message: **"**_You are currently offline_**"**.
    3. **Automatically disappear** once the user reconnects to the internet.
    4. When the user reconnects, display pop-up: "_You are back online_”
    
3. If a user attempts access any other page while offline, display a pop-up message:   
  "_Unable to access due to no internet connection_"

---

**Acceptance Criteria**

* Only own-tenant drivers can access Manage Claims, and subcontractor drivers are blocked including via direct link. 
* Claims are listed as cards sorted latest to oldest, filtered by the selected year (default this year), with all card fields shown as per biz req #3. 
* Tapping a card opens View Claims Submission, and the Submit Claims button opens the submit form. 
* Empty state shows “No claims submission.” Offline banner and pop-ups behave as per biz req #5.

---

## MOVE-4432 · [D] View Claims Submission

*Story · To Define Tasks · updated 2026-10-19*

**User Story**  
As a driver, I want to view the details of a specific claim submission, so that I can review it and take action.

All content and layout to follow Figma design

**Business Requirements**

1. **Access**

    * Users can view a claim by tapping its card on [Manage Claims Page](https://westpoint.atlassian.net/browse/MOVE-4431).
    
2. **Page header = Claims Details**

| **Label** | **Validation/ Remarks** |
| --- | --- |
| Claim Number | Claim number |
| Status  | Status tag  |
| Claim Type | If user selected others → display as “others (manual text input)” e.g. “others (air freshener)” |
| Submission Date |  |
| Receipt Date & Time | Main text = receipt date  Sub-text = receipt time, if any If no input for receipt time --> display '-'  |
| Amount  | Display with unit $, and 2 decimal places (e.g. “$5.00”) |
| Attachments | Display file names of all attachments, if any Able to click on file name to preview and download  If multiple attachments for the claim → separate file names by ',' If no attachments --> display '-' |
| Vehicle Licence Plate | Display vehicle licence plate, if any  If no vehicle licence plate (as in, claim type = taxi / others) --> display '-'  |
| Trip | Display trip description, if any  Format of trip description = “route code (start time)” e.g. “WP 1 (3:00 PM)”  If no trip (as in, claim type = carpark / taxi / others) --> display '-'  |
| Remarks | Display remarks, if any Should include appended vehicle licence plate and/or trip details, if any (see [3799](https://westpoint.atlassian.net/browse/MOVE-3799), biz req 3) If no remarks --> display '-' 2 column layout for remarks field  |

* Display section only if claim status = paid.

    * Else, hide payment information section.
    

| **Label** | **Validation/ Remarks** |
| --- | --- |
| Payment Date | Payment date entered when the claim was [marked as paid](https://westpoint.atlassian.net/browse/MOVE-3957), pulled from ATOMS |

| **Label** | **Validation/ Remarks** |
| --- | --- |
| Submitted On | Date & time that claim submission was created |
| Approved On | Show field only if claim has been approved  I.e. claim status = pending payment / paid  Date & time that claim submission was approved |
| Approved By | Show field only if claim has been approved  I.e. claim status = pending payment / paid  User who approved the claim submission  |
| Rejected On | Show field only if claim status = rejected Date & time that claim submission was rejected |
| Rejected By | Show field only if claim status = rejected User who rejected the claim submission  |
| Reason for Rejection | Show field only if claim status = rejected Display user’s input for reason for rejection |
| Cancelled On | Show field only if claim status = cancelled Date & time that claim submission was cancelled |
| Cancelled By | Show field only if claim status = cancelled User who cancelled the claim submission  |
| Reason for Cancellation | Show field only if claim status = cancelled. Display user’s input for reason for cancellation, if any  |
| Mark as Paid On | Show field only if claim has been marked as paid  I.e. claim status = paid  Date & time that claim submission was marked as paid |
| Mark as Paid By | Show field only if claim has been marked as paid  I.e. claim status = paid  User who marked the claim as paid  |

2. **Actions Button**

| **Action type** | **Field Type** | **Result when action is selected** | **Allow action when** |
| --- | --- | --- | --- |
| Cancel  | Button | Open [cancel claim moda](https://westpoint.atlassian.net/browse/MOVE-4434) | Claim status = pending approval  |

3. **Offline Status Banner**

1. All screens must display a clear offline status alert when the app is not connected to the internet.
2. The offline alert must:

    1. Be a **fixed banner**.
    2. Display the message: **"**_You are currently offline_**"**.
    3. **Automatically disappear** once the user reconnects to the internet.
    4. When the user reconnects, display pop-up: "_You are back online_”
    
3. If a user attempts access any other page while offline, display a pop-up message:   
  "_Unable to access due to no internet connection_"

---

**Acceptance Criteria**

* All information shown as per biz req #2, with sections and fields shown or hidden based on claim status. 
* Cancel action is only available for claims with status pending approval, as per biz req #3. 
* Offline banner and pop-ups behave as per biz req #4.

---

## MOVE-4433 · [D] Submit Claims

*Story · To Define Tasks · updated 2026-11-03*

**User Story**  
As a driver, I want to submit a claim so that I can obtain the necessary approval for reimbursement.

All content and layout to follow Figma design

**Business Requirements**

1. **Access ‘submit claim’ action**

    * Users can access by tapping ‘Submit Claims’ on the Manage Claims page.
    
2. **Input claim submission details**

    * Header = “Submit Claim”
    

| **Label** | **Field Type** | **Required / Optional** | **Validation / Remarks** |
| --- | --- | --- | --- |
| Claim Type | Dropdown | Required  | Options: Carpark Taxi Toll (ERP) Others → prompt manual text input |
| Receipt Date | Date Picker | Required | Able to select only today or past dates |
| Receipt Time | Time Picker | Optional | If receipt date (row 2) = today → able to select only past time |
| Amount  | Number input | Required  | Display unit prefix $  2 decimal places Default input = 0 |
| Vehicle Licence Plate | Dropdown | Required (if shown) | Show field if claim type = carpark / toll (ERP) Options: vehicle licence plates of all tenant’s own vehicles |
| Trip | Text input | Required (if shown) | Show field if claim type = toll (ERP)  Max 120 characters  |
| Remarks | Text input | Optional | Max 240 characters |
| Attachments | File upload | Required  | Able to upload >1 attachment per claim submission Accepted file formats: .jpg / .jpeg / .png / .pdf Max file size: 2MB |

3. **Submit, or cancel** 

* When user clicks ‘Submit’:

    * Claim submission created for selected employee, with claim status = pending approval
    
        * Exception: if employee’s claims approver = not applicable → claim created with status = pending payment 
        
    * Behaviour same as submitting claim in claims module (see [3799](https://westpoint.atlassian.net/browse/MOVE-3799), biz req 3)
    * Submit claim page closes, return back to Manage Claims
    
        * View success toaster (see biz req #4 \~ Toaster: claims submitted successfully)
        * Able to see saved claim in the claims listing
        
    * \[Implement after [personal dashboard](https://westpoint.atlassian.net/browse/MOVE-3412)\] auto-update the ‘claim submissions' tables in employee’s personal dashboard → should reflect same info as what is shown in the claims listing
    * \[Implement after [personal dashboard](https://westpoint.atlassian.net/browse/MOVE-3412)\] claim submission sent to employee’s claims approver (as indicated in employee profile, employees module) for approval/rejection
    

* If any required fields missing input

    * Display error toaster message (see biz req #4 \~ Toaster: unable to submit claims)
    * Required fields with missing input in error state (see biz req #4 \~ Field Error: unable to submit claims)
    

* When user clicks ‘cancel':

    * Claim submission is not created, no data saved
    * Submit claims page closed, return back to [mange claims page](https://westpoint.atlassian.net/browse/MOVE-4431)
    

4. **Copy Modals/Toasters/Error States**

| **Description** | **User Action** | **Condition/ Validation** | **Result of Action** | **Prompt Type** | **Icon State** | **Message** |
| --- | --- | --- | --- | --- | --- | --- |
| Toaster: claims submitted successfully | Select button: ‘Submit’ | All/some required field sare inputted | Navigate to Manage Leave Page | Toaster | Success  | ‘Claims submitted successfully.’ |
| Toaster: unable to submit claims | Select button: ‘Submit’ | All/some required fields do not have input | Remain on current screen | Toaster | Error | "Some required fields are missing. Please check and try again." |
| Field Error: unable to submit claims | Select button: ‘Submit’ | All/some required fields do not have input | Remain on current screen | Error state | Error | "\[Field label\] is required." |

5. **Offline Status Banner**

1. All screens must display a clear offline status alert when the app is not connected to the internet.
2. The offline alert must:

    1. Be a **fixed banner**.
    2. Display the message: **"**_You are currently offline_**"**.
    3. **Automatically disappear** once the user reconnects to the internet.
    4. When the user reconnects, display pop-up: "_You are back online_”
    
3. If a user attempts access any other page while offline, display a pop-up message:   
  "_Unable to access due to no internet connection_"

---

**Acceptance Criteria**

* Driver can submit a claim when all requirements in biz req #2 are met. 
* Conditional fields (vehicle licence plate, trip) show per claim type in biz req #2.
* Submitted claim appears in the claims listing with a unique, auto-generated claim number in running sequence, and has the correct initial status. 
* Missing or invalid required fields block submission and show the toaster and field errors.
* Cancel exits without saving. 
* Offline banner and pop-ups behave as per biz req #5.

---

## MOVE-4434 · [D] Cancel Claims

*Story · To Define Tasks · updated 2026-10-19*

**User Story**  
As a driver, I want to cancel a claim submission so that I can remove claims that were submitted with the wrong details.

All content and layout to follow Figma design

**Business Requirements**

1. **Access ‘cancel’ action**

    * Button located on the [View Claims Submission page](https://westpoint.atlassian.net/browse/MOVE-4432)
    * Only display if claims status = pending approval.
    * Hide (no action) if leave status =/= pending approval.
    

2. **Prompt user to confirm cancelling submitted claim**

* When user clicks on ‘cancel’ → open confirmation overlay

    * Modal message: "Are you sure you want to cancel this claim? You will not be able to revert this action."
    * Required field: “reason for cancellation”, text input, max 120 characters
    
        * If empty on Confirm → display Required fields with missing input in error state (see biz req #3 \~ Field Error: unable to cancel claims)
        
    

* When user clicks ‘Confirm’:

    * Cancel claim modal closes, remain on claim details drawer 
    * Update claim status = cancelled 
    * Reflect ‘cancelled on' & ‘cancelled by' & “reason for cancellation” in additional information section on [View Claims Submission](https://westpoint.atlassian.net/browse/MOVE-4432)
    

* Result of selecting ‘cancel’ (same as when user clicks on 'x' button or anywhere outside modal) : 

    * Cancel claim modal closes, user remains on claim details drawer 
    * No change to claim status (still pending approval) 
    

3. **Copy Modals/Toasters/Error States**

| **Description** | **User Action** | **Condition/ Validation** | **Result of Action** | **Prompt Type** | **Icon State** | **Message** |
| --- | --- | --- | --- | --- | --- | --- |
| Field Error: unable to cancel claims | Select button: ‘Submit’ | All/some required fields do not have input | Remain on cancel overlay | Error state | Error | "\[Field label\] is required." |

4. **Data sync**

* * When a driver cancels a claims on the mobile app, the cancelled status should sync to the employee’s personal dashboard, the approver’s view, and the Claims module.
  

---

**Acceptance Criteria**

* Driver can cancel claims that are pending approval as per biz req #1
* Reason for cancellation is required to confirm. 
* After cancelling, status updates to cancelled and cancelled on, cancelled by and reason are visible in claim details. 
* Dismissing the modal leaves the claim unchanged. 
* The cancelled status syncs to the employee’s personal dashboard, the approver’s view and the Leave module as per biz req #3.

---

## MOVE-4781 · [D] My Updates

*Story · To Define Tasks · updated 2026-11-25*

_(no description)_
