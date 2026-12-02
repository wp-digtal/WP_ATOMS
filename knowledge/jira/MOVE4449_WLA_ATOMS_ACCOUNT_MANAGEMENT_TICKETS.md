# MOVE-4449 · WLA: ATOMS Account Management — Jira snapshot

Snapshot of epic MOVE-4449 and all child tickets, fetched 2026-11-26 for sessions without Jira access. Jira stays the source of truth; refresh with `tools/jira-snapshot.py` (see `JIRA_SNAPSHOT_README.md`).

- Epic status: To Do · last updated 2026-11-23
- Child tickets: 14

## Ticket list

| Key | Type | Status | Updated | Summary |
|---|---|---|---|---|
| MOVE-4450 | Story | In Development | 2026-11-23 | (Manual) Create ATOMS Account |
| MOVE-4451 | Story | To Define Tasks | 2026-11-23 | Auto-create ATOMS Account |
| MOVE-4452 | Story | In Development | 2026-11-24 | ATOMS Account Listing  |
| MOVE-4453 | Story | To Define Tasks | 2026-11-25 | Suspend ATOMS Account |
| MOVE-4454 | Story | To Define Tasks | 2026-11-25 | Auto-deactivate ATOMS Account |
| MOVE-4455 | Story | In Development | 2026-11-25 | ATOMS Account Details Drawer |
| MOVE-4456 | Story | To Define Tasks | 2026-11-17 | Edit ATOMS Account |
| MOVE-4457 | Story | To Define Tasks | 2026-11-25 | Unsuspend ATOMS Account |
| MOVE-4458 | Story | To Define Tasks | 2026-11-25 | ATOMS Account Activity |
| MOVE-4459 | Story | To Define Tasks | 2026-11-25 | Auto-reactivate ATOMS Account |
| MOVE-4460 | Story | To Define Tasks | 2026-10-15 | [KIV 5] Reset Password for ATOMS Account |
| MOVE-4463 | Story | In Development | 2026-11-25 | Verify ATOMS Account & Set Password (Email) |
| MOVE-4465 | Story | To Define Tasks | 2026-10-15 | [KIV 2] ATOMS Account Change History |
| MOVE-4466 | Story | To Define Tasks | 2026-11-10 | Verify ATOMS Account & Set Password (SMS) |

## Epic description

Replace current ‘staff’ module on ATOMS 

Figma link [https://www.figma.com/design/kI1rSu1FAsPpV5K1EI2HvM/👩🏻‍🚀-Account-Management---HR-Module-?node-id=41137-17061&t=HPE3Pqi4Oq3FR6Le-1](https://www.figma.com/design/kI1rSu1FAsPpV5K1EI2HvM/%F0%9F%91%A9%F0%9F%8F%BB%E2%80%8D%F0%9F%9A%80-Account-Management---HR-Module-?node-id=41137-17061&t=HPE3Pqi4Oq3FR6Le-1)

---

## MOVE-4450 · (Manual) Create ATOMS Account

*Story · In Development · updated 2026-11-23*

**User Story**

As a user managing ATOMS accounts, I want to be able to manually create accounts where needed, so that employees/app users will be able to log into ATOMS/mobile apps. 

**Business Requirements**

1. **Access ‘create account’ action** 

* From accounts listing → select ‘create account’ (primary CTA) → open create account drawer

2. **Input account details** 

* Drawer header = ‘Create ATOMS Account’ 
* Primary CTA = ‘Create' (see biz req 3.1 & 3.2)
* Secondary CTA = ‘Cancel’ (see biz req 3.3) 

| **Field Label** | **Field Type** | **Required / Optional** | **Validation / Remarks** |
| --- | --- | --- | --- |
| Account Type | Dropdown | Required | Options: Employee Sub-contractor Driver |
| Given Name | Text input | Required | Max 50 characters |
| Family Name | Text input | Required | Max 50 characters |
| Username | Text input | Required | Auto-populate “given name+family name” User able to manually edit text input Max 50 characters  Check for duplicate username? If username is duplicate of existing account → username field in error state (see biz req 3.2) |
| Mobile Number  | Dropdown (country code) | Required | Default input for country code = Singapore (+65) |
| Number input |  |
| Work Email | Text input | Optional (if shown) | Field shown if account type = employee Field hidden if account type = sub-contractor driver  |
| Access Roles | Dropdown | Required (if shown) | Field shown if account type = employee Dropdown with auto-complete search and multi-select Dropdown options = all role titles created in roles and permissions module  Field hidden if account type = sub-contractor driver  |

3. **Create new ATOMS account, or cancel** 

* When user clicks on ‘create’ (primary CTA)

    * Create ATOMS account drawer closes, remain on accounts listing
    * View success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – Toaster: create account successfully)
    * ATOMS account created with the status = active
    * Able to see newly created ATOMS account in the accounts listing table 
    

* If any required fields missing input

    * Display error toaster message (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – Toaster: unable to create/save account)
    * Required fields with missing input in error state (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – Fields error state: create/save account)
    
* If username field in error state (see biz req 2, row 4)

    * Display error fields state (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – Fields error state: duplicate username)
    

* When user clicks ‘cancel':

    * ATOMS account is not created, no data saved
    * Create ATOMS account drawer closes, remain on accounts listing page
    
* Note: similar outcome (ATOMS account not saved) when user close browser, refresh browser, or select ‘back’ on browser

4. **Permissions allowed to create ATOMS account**

* Master & junior system admin
* Any tenant staff with the permission ‘create ATOMS account’ 

---

**Acceptance Criteria**

---

## MOVE-4451 · Auto-create ATOMS Account

*Story · To Define Tasks · updated 2026-11-23*

**User Story**

As a user managing ATOMS accounts, I want ATOMS accounts to be auto-created for employees & sub-con drivers, so that I do not need to manually create accounts for users who require it.

**Business Requirements**

1. **Auto-create ATOMS accounts for employees**

* Auto-create ATOMS account for employee when employee status change from ‘future employee’ → ‘active’ 

    * I.e. ATOMS account auto-created for employee on their first contract start date 
    
* ATOMS account status = active 

| **Field Label** | **Auto-populated Input** |
| --- | --- |
| Account Type | Employee |
| Given Name | As per employee profile in employees module |
| Family Name |
| Username | “Given name+family name”  |
| Mobile Number  | As per employee profile in employees module (see [3416](https://westpoint.atlassian.net/browse/MOVE-3416), biz req 1.1, table 2, row 1) |
| Work Email | If employee profile has work email → auto-populate work email (see [3416](https://westpoint.atlassian.net/browse/MOVE-3416), biz req 1.6, row 6) Else, leave email field blank  |
| Access Roles | As per employee profile in employees module (see [3416](https://westpoint.atlassian.net/browse/MOVE-3416), biz req 1.6, row 5)  
(Should field be disabled in employees module \[display only\] ?? Solely managed in account mgt module) |

2. **Auto-create ATOMS accounts for sub-con drivers** 

* Auto-create ATOMS account for sub-con driver when sub-con driver is created, regardless of driver status / approval status 
* ATOMS account status = active

| **Field Label** | **Auto-populated Input** |
| --- | --- |
| Account Type | Sub-contractor Driver |
| Given Name | As per sub-con driver’s profile in sub-con drivers module |
| Family Name |
| Username | “Given name+family name”  |
| Mobile Number  | As per sub-con driver’s profile in sub-con drivers module |

---

**Acceptance Criteria**

---

## MOVE-4452 · ATOMS Account Listing 

*Story · In Development · updated 2026-11-24*

**User Story**

As a user managing ATOMS accounts, I want to view a list of all ATOMS accounts so that I can easily find and manage the accounts.

**Business Requirements**

1. **View accounts listing table**

* On ATOMS Account Management module home page → select tab ‘accounts’ → view accounts listing 

| **Column Label** | **Remarks** |
| --- | --- |
| Full Name | “Given name + last name”  |
| Account Type | Employee / sub-contractor driver  |
| Access Roles | If >1 access roles, list out all with ',' separator  Use multiple rows if required If no access role (i.e. sub-con driver) → display '-' |
| Last Login | Date & time that user last logged into the ATOMS site / mobile app  |
| Account Status | (Active, Suspended, Deactivated) |
| Last Updated | Date & time that account was last updated  |

2. **Sort accounts listing** 

* Default sort by last updated - newest to oldest 
* Able to manually sort in alphabetical order by (1) full name (2) account type
* Able to manually sort in chronological order by (1) last updated 

3. **Apply search/filter/query to accounts listing**

| **Query type** | **Label** | **Remarks** |
| --- | --- | --- |
| Search bar | “Search Accounts” (as placeholder text) | Full-text search of the following fields: Full Name Access Roles |
| Filter | Full Name | Multi-select dropdown with auto-complete search Options: full names of all employees + sub-contractor drivers  |
| Access Roles | Multi-select dropdown with auto-complete search Options: all role titles created in roles and permissions module |
| Account Type | Single-select dropdown Options: Employee Sub-contractor Driver  |
| Account Status | Multi-select dropdown  Options: Active Suspended Deactivated |
| Last Login | Date range picker  |
| Date range picker | Last Updated On | - |

4. **Access other account actions from listing page**

* [Create account](https://westpoint.atlassian.net/browse/MOVE-4450) - via ‘create account’ button (primary CTA)
* [Account details drawer](https://westpoint.atlassian.net/browse/MOVE-4455) - via click on row in listing table

5. **Permissions allowed to view ATOMS accounts listing**

* Master & junior system admin
* Any tenant staff with permission to “view ATOMS account”

---

**Acceptance Criteria**

---

## MOVE-4453 · Suspend ATOMS Account

*Story · To Define Tasks · updated 2026-11-25*

**User Story**  
As a user managing ATOMS accounts, I want to suspend an account, so that they temporarily lose access to ATOMS.

**Business Requirements**

1. **Manually suspend ATOMS account** 

* From [ATOMS account details drawer](https://westpoint.atlassian.net/browse/MOVE-4455) → option to ‘suspend’ under the actions dropdown 

    * Enabled when account status = active
    * Else, disable ‘suspend’ button with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – Tooltip: disable unsuspend button)
    

* When user click on ‘suspend’ button → open suspend account modal (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – Modal: suspend account)

    * Required field: reason for suspension → text input, max 120 characters
    
* Primary CTA: ‘Confirm’ (see biz req 1.3)
* Secondary CTA: ‘Cancel’ (see biz req 1.4)

* Result of selecting ‘confirm’ (primary CTA): 

    * Suspend account modal closes, remain on account details drawer 
    * Account status change to = suspended 
    * Display success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – Toaster: successfully suspend account)
    * Reflect suspension details in additional details section of account details drawer (see [4455](https://westpoint.atlassian.net/browse/MOVE-4455), biz req 1.2, rows 5-7) 
    
        * (1) ‘Suspended on’ (2) ‘suspended by’ (3) ‘reason for suspension’
        
    
* When reason for suspension missing input → unable to save suspension

    * Display error toaster message while modal remains open (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – Toaster: unable to suspend account)
    * Reason for suspension field in error state (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – Fields error state: suspend account)
    

* Result of selecting ‘cancel’ (same as when user clicks on 'x' button or anywhere outside modal) :

    * Suspend account modal closes, remain on account details drawer
    * No change to account status (remains as ‘active’) 
    
* Note: similar outcome (suspension not saved) when user close browser, refresh browser, or select ‘back’ on browser

2. **Auto-suspend ATOMS account**

* When employee/sub-con driver status change from ‘active’ to = ‘suspended’
* If account status = ‘suspended’ when employee/sub-con driver status change to ‘suspended’ (i.e. user manually suspended ATOMS account before employee/sub-con driver was suspended - biz req 1)

    * No change to account status (remains as ‘suspended’) 
    

* Reflect suspension details in additional details section of account details drawer (see [4455](https://westpoint.atlassian.net/browse/MOVE-4455), biz req 1.2, rows 5-7) 

    * Suspended on = date that employee/sub-con driver status change to 'suspended
    * Suspended by = user who suspended the employee/sub-con driver 
    * Reason for suspension = as per user’s input when suspending the employee/sub-con driver on the employees/sub-con drivers module 
    

3. **Suspended account unable to log into ATOMS site & mobile apps** 

* For accounts with status = ‘suspended’ → automatically logged out of ATOMS site/mobile apps, unable to log in again

4. **Permissions allowed to suspend ATOMS account**

* Master & junior system admin 
* Any tenant staff with permission to “suspend ATOMS account” 

---

**Acceptance Criteria**

---

## MOVE-4454 · Auto-deactivate ATOMS Account

*Story · To Define Tasks · updated 2026-11-25*

**User Story** 

As a user managing ATOMS accounts, I want the ATOMS account of an inactive employee/sub-con driver to be automatically deactivated, so that they permanently lose access to ATOMS without manual intervention. 

Note: deactivated accounts should not be deleted, as they might need to be [reactivated](https://westpoint.atlassian.net/browse/MOVE-4459) 

**Business Requirements**

1. **Auto-deactivate ATOMS accounts of inactive profiles** 

| **Account Type** | **Condition** | **Result** |
| --- | --- | --- |
| Employee | Employee’s status in employee module change from ‘active’/'suspended' → 'contract expired’/'terminated'/'retired'/'resigned' | ATOMS account status becomes ‘deactivated’ |
| Sub-contractor Driver | Sub-con driver’s status in sub-con driver module change from ‘active’/'suspended' → ‘deactivated’ |

2. **Unable to log in to deactivated account** 

* Users should not be able to access ATOMS accounts that have been deactivated using the account’s credentials

---

**Acceptance Criteria**

---

## MOVE-4455 · ATOMS Account Details Drawer

*Story · In Development · updated 2026-11-25*

**User Story**

As a user managing ATOMS accounts, I want to view an account’s full details and be able to access actions to manage that account. 

**Business Requirement** 

1. **View ATOMS account details drawer**

* Drawer header = full name + account status tag

| **Label** | **Remarks** |
| --- | --- |
| Account Type | Employee / sub-contractor driver  |
| Username |  |
| Access Roles | If >1 access roles, list out all with ',' separator Use multiple rows if required If account type = sub-contractor driver → display '-' |
| Mobile Number |  |
| Work Email | If no work email, display '-' |

| **Field/ Label** | **Remarks** |
| --- | --- |
| Created On | Date & time that system created account, if account was auto-created |
| Created By | Display ‘system’, if account was auto-created |
| Last Updated On | - |
| Last Updated By | - |
| Suspended On | Display only if employee profile status = suspended Display date that user performed suspend action |
| Suspended By | Display only if employee profile status = suspended Display user that performed suspend action |
| Reason for Suspension | Display only if employee profile status = suspended Display reason for suspension as per user’s input when suspended account/employee  |

2. **Access to other actions**

| **Action type** | **Result when action is selected** | **Allow action when**  | **Access permissions** |
| --- | --- | --- | --- |
| Edit  
(primary CTA)  | Open edit account drawer | Account status =/= deactivated | Master & Junior System Admin Any tenant staff with permission to “edit ATOMS account”  |
| Reset Password  
_(under actions dropdown)_ |  | Account status =/= deactivated | Master & Junior System Admin Any tenant staff with permission to “reset ATOMS account password”  |
| Suspend  
_(under actions dropdown)_ | Open suspend account modal | Account status = active | Master & Junior System Admin Any tenant staff with permission to “suspend ATOMS account”  |
| Unsuspend   
_(under actions dropdown)_ | Open unsuspend account modal | Account status = suspended | Master & Junior System Admin Any tenant staff with permission to “unsuspend ATOMS acccount”  |
| View Change History  
_(under actions dropdown)_ | Open change history drawer | Any account | Master & Junior System Admin Any tenant staff with permission to “view ATOMS account”  |

3. **Data relationship between accounts module & employees/sub-con drivers module** 

* Edits in employees/sub-con modules should be reflected in accounts module

    * Applicable fields: (1) given name, (2) family name, (3) mobile number, (4) work email
    

4. **Permissions for viewing ATOM account details drawer** 

* Master & junior system admin
* Any tenant staff with permission to “view ATOMS account”

---

**Acceptance Criteria**

---

## MOVE-4456 · Edit ATOMS Account

*Story · To Define Tasks · updated 2026-11-17*

**User Story**  
As a user managing ATOMS accounts, I want to edit an existing account so that I can keep the information up to date.

**Business Requirements**

1. **Access ‘edit’ action** 

* On [ATOMS account details drawer](https://westpoint.atlassian.net/browse/MOVE-4455) → click on ‘edit’ button (primary CTA) → open edit account drawer 

    * Enabled only if account status = active / suspended 
    * Else, deactivate edit button with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – Tooltip: disable edit button)
    

2. **Edit account details**

* Edit account drawer has same fields and validation as [create ATOMS account](https://westpoint.atlassian.net/browse/MOVE-4450)

    * Exception: unable to edit account type (see [4550](https://westpoint.atlassian.net/browse/MOVE-4450), biz req 2, row 1) → **disable field** 
    
* Drawer header = ‘Edit \[account full name\]’
* Primary CTA: ‘Save’ (see biz req 3.1 & 3.2)
* Secondary CTA: ‘Cancel’ (see biz req 3.3) 

3. **Save edits, or cancel**

* When user clicks ‘save’:

    * Account edits saved successfully
    * No change to account status (if it was active, remains active; if suspended, remains suspended, etc.) 
    * Edit drawer close, view listing page 
    * View success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – Toaster: save account edits successfully)
    

* If any required fields missing input

    * Display error toaster message (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – Toaster: unable to create/save account)
    * Required fields with missing input in error state (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – Fields error state: create/save account)
    
* If username field in error state (due to duplicate username)

    * Display error fields state (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – Fields error state: duplicate username)
    

* When user clicks ‘cancel:

    * Account edits not saved, no data saved
    * Redirect to listing page
    
* Note: similar outcome (edits not save) when user close browser, refresh browser, or select ‘back’ on browser

4. **Data relationship between accounts module & employees/sub-con drivers module** 

* Edits in accounts module has no impact on data in employees/sub-con drivers modules, even if account is associated with an employee/sub-con driver 

    * Exception: access role → defined in ATOMS accounts management module, reflect updated data on employee profile in employees module
    
* Edits in employees/sub-con modules should be reflected in accounts module

    * Applicable fields: (1) given name, (2) family name, (3) mobile number, (4) work email
    

5. **Permissions allowed to edit ATOMS account**

* Master & Junior System Admin
* Any tenant staff with permission to “edit ATOMS account”

---

**Acceptance Criteria**

---

## MOVE-4457 · Unsuspend ATOMS Account

*Story · To Define Tasks · updated 2026-11-25*

**User Story**  
As a user managing ATOMS accounts, I want to unsuspend an account, so that user can regain access to ATOMS.

**Business Requirements**

1. **Manually unsuspend ATOMS account** 

* From [ATOMS account details drawer](https://westpoint.atlassian.net/browse/MOVE-4455) → option to ‘unsuspend’ under the actions dropdown 

    * Enabled when account status = suspended
    * Else, disable ‘unsuspend’ button with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –  Tooltip: disable unsuspend button)
    

* When user click on ‘unsuspend’ button → open unsuspend account modal (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –  Modal: unsuspend account)
* Primary CTA: ‘Confirm’ (see biz req 1.3)
* Secondary CTA: ‘Cancel’ (see biz req 1.4)

* Result of selecting ‘confirm’ (primary CTA): 

    * Unsuspend account modal closes, remain on account details drawer
    * Account status change to = active
    * Display success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – Toaster: successfully unsuspend account)
    * Suspension details (suspended on / suspended by / reason for suspension) no longer reflected in additional details section of account details drawer
    

* Result of selecting ‘cancel’ (same as when user clicks on 'x' button or anywhere outside modal) :

    * Unsuspend account modal closes, remain on account details drawer
    * No change to account status (remains as ‘suspended’) 
    
* Note: similar outcome (unsuspension not saved) when user close browser, refresh browser, or select ‘back’ on browser

2. **Auto-unsuspend ATOMS account**

* When employee/sub-con driver status change from ‘suspended’ to = ‘active’
* If account status = ‘active’ when employee/sub-con driver status change to ‘active’ (i.e. user manually unsuspended ATOMS account before employee/sub-con driver was suspended - biz req 1)

    * No change to account status (remains as ‘active’) 
    

* Suspension details (suspended on / suspended by / reason for suspension) no longer reflected in additional details section of account details drawer

3. **Unsuspended account able to log into ATOMS site & mobile apps** 

* For accounts with status = ‘active’ → able to log into ATOMS & mobile apps again

4. **Permissions allowed to unsuspend ATOMS account**

* Master & junior system admin 
* Any tenant staff with permission to “unsuspend ATOMS account” 

---

**Acceptance Criteria**

---

## MOVE-4458 · ATOMS Account Activity

*Story · To Define Tasks · updated 2026-11-25*

**User Story**

As an admin, I want to filter the account activity listing by employee so that I can easily view account activities performed by a specific employee.

**Business Requirements**

1. **View accounts listing table**

* On ATOMS account management [listing page](https://westpoint.atlassian.net/browse/MOVE-4452) → select tab ‘activity’ → view activity listing 

| **Column Label** | **Remarks** |
| --- | --- |
| Module | The module where the action took place |
| Event Type | The type of action performed, e.g. create, update, delete, etc. \[as per what BE is currently returning in staff module\] |
| Before | The record details before the action was performed |
| After | The record details after the action was performed |
| Date & Time | The date and time the activity was recorded |

2. **Default empty state**

* By default, no data displayed in activity listing

    * Display empty state message: “Please select an account to view the account activity”
    
* Only after an account is selected (see biz req 4, row 1), the table displays the activities associated with the selected account

    * When the selected account is changed, the table updates to display the activities of the newly selected account
    
        * I.e. able to view the activity listing for one account at once 
        
    * When the account selection is cleared, no data displayed in table 
    

3. **Sort activity listing** 

* Default sort by last updated - newest to oldest 
* No manual sort required 

4. **Apply search/filter/query to accounts listing**

| **Query type** | **Label** | **Remarks** |
| --- | --- | --- |
| Filter (outside of filter component) | \[Placeholder text\] “Select account”  | Single-select dropdown with auto-complete search Options: names of all employees & sub-con drivers  |
| Filter (within filter component) | Module | Multi-select dropdown with auto-complete search Options: all ATOMS modules  |
| Event Type | Multi-select dropdown with auto-complete search Options: create, update, delete, etc.\[as per what BE is currently returning in staff module\] |
| Date | Date range picker |

5. **Permissions allowed to view ATOMS accounts listing**

* Master & junior system admin
* Any tenant staff with permission to “view ATOMS account”

---

**Acceptance Criteria**

---

## MOVE-4459 · Auto-reactivate ATOMS Account

*Story · To Define Tasks · updated 2026-11-25*

**User Story** 

As a user managing ATOMS accounts, I want the ATOMS account of an previously-inactive employee/sub-con driver to be automatically reactivated when they become active again, so that they can regain access to ATOMS. 

**Business Requirements**

1. **Auto-activate ATOMS accounts of active profiles that were previously inactive**

| **Account Type** | **Condition** | **Result** |
| --- | --- | --- |
| Employee | Employee’s status in employee module change from ‘contract expired’/'terminated'/'retired'/'resigned' → 'active’ | ATOMS account status change from ‘deactivated’ → ‘active’ |
| Sub-contractor Driver | Sub-con driver’s status in sub-con driver module change from ‘deactivated’ → ‘active’ |

2. **Able to log in to reactivated account** 

* Users should not be able to access ATOMS accounts that have been reactivated using the account’s credentials

---

**Acceptance Criteria**

---

## MOVE-4460 · [KIV 5] Reset Password for ATOMS Account

*Story · To Define Tasks · updated 2026-10-15*

Same as current ATOMS staff module → send password reset link via email/sms to user 

Allow user to set new password

(Very low priority since there is a ‘forgot password’ function on ATOMS site & mobile apps)

---

## MOVE-4463 · Verify ATOMS Account & Set Password (Email)

*Story · In Development · updated 2026-11-25*

**User Story**

As a user managing ATOMS accounts, I want employees (non-drivers) to be able to verify their ATOMS account & set their passwords via email, so that they will be able to log into ATOMS with their credentials. 

Note: employees without work emails likely to be drivers → able to access personal dashboard via driver app, don’t necessarily need to log into ATOMS

**Business Requirements** 

1. **Send account verification to user’s work email** 

* Upon ATOMS account creation (whether [auto](https://westpoint.atlassian.net/browse/MOVE-4451)/[manual](https://westpoint.atlassian.net/browse/MOVE-4450)) → send email to work email associated with the account
* If account does not have any associated work email → don’t send any email 

2. **Allow user to verify account + set password** 

* Email should contain a link that user can click on to verify ATOMS account + set password to log into ATOMS account 

---

 **Acceptance Criteria**

---

## MOVE-4465 · [KIV 2] ATOMS Account Change History

*Story · To Define Tasks · updated 2026-10-15*

_(no description)_

---

## MOVE-4466 · Verify ATOMS Account & Set Password (SMS)

*Story · To Define Tasks · updated 2026-11-10*

**User Story**

As a user managing ATOMS accounts, I want employees without work emails to be able to verify their ATOMS account & set their passwords via SMS, so that they will be able to log into ATOMS with their credentials.

**Business Requirements**

1. **Send account verification to user’s mobile number** 

* Upon ATOMS account creation (whether [auto](https://westpoint.atlassian.net/browse/MOVE-4451)/[manual](https://westpoint.atlassian.net/browse/MOVE-4450)) → send SMS to mobile number associated with the account if account type = employee 

    * If account type = sub-contractor driver → don’t send SMS  
    

2. **Allow user to verify account + set password**

* SMS should contain a link that user can click on to verify ATOMS account + set password to log into ATOMS account
* Same link as per what is contained in the [verification email](https://westpoint.atlassian.net/browse/MOVE-4463)

Note: for users whose accounts have an associated mobile number and work email → they will receive both the verification SMS and email. But they should only be able to verify account + set password once, since it is the same link within the SMS & email.

---

 **Acceptance Criteria**
