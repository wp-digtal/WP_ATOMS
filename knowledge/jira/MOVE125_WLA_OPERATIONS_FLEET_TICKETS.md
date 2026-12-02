# MOVE-125 · WLA: Operations - Fleet — Jira snapshot

Snapshot of epic MOVE-125 and all child tickets, fetched 2026-11-26 for sessions without Jira access. Jira stays the source of truth; refresh with `tools/jira-snapshot.py` (see `JIRA_SNAPSHOT_README.md`).

- Epic status: To Do · last updated 2026-03-10
- Child tickets: 40

## Ticket list

| Key | Type | Status | Updated | Summary |
|---|---|---|---|---|
| MOVE-600 | Story | Done | 2026-03-18 | Create Vehicle |
| MOVE-601 | Story | Done | 2026-03-18 | Edit Vehicle |
| MOVE-602 | Story | Done | 2025-03-12 | Suspend Vehicle |
| MOVE-603 | Story | Done | 2025-03-06 | Unsuspend Vehicle |
| MOVE-604 | Story | Done | 2025-03-06 | Deactivate Vehicle |
| MOVE-605 | Story | Done | 2025-12-24 | View Fleet Listing |
| MOVE-606 | Story | Done | 2025-03-12 | View Vehicle Details |
| MOVE-607 | Story | Done | 2025-03-12 | Fleet Highlights |
| MOVE-649 | Story | To Define Tasks | 2026-06-09 | [x] Vehicle Change History  |
| MOVE-665 | Story | Done | 2025-02-06 | Vehicle Fields: Basic Information  |
| MOVE-666 | Story | Done | 2025-01-24 | Vehicle Fields: In-vehicle Equipment |
| MOVE-667 | Story | Done | 2025-02-27 | Vehicle Fields: Certificates & Permits (show only if Fleet Owner = tenant) |
| MOVE-668 | Story | Done | 2025-02-17 | Vehicle Fields: Specifications (show only if Fleet Owner = tenant) |
| MOVE-669 | Story | Done | 2025-01-24 | Vehicle Fields: Financial Data (show only if Fleet Owner = tenant) |
| MOVE-670 | Story | Done | 2025-03-12 | Approve or Reject Vehicle |
| MOVE-726 | Story | To Define Tasks | 2025-01-24 | [Add. Req] Allow User to Customise and Save View of Listing Table |
| MOVE-727 | Story | To Define Tasks | 2025-01-24 | [Add. Req] Fleet details Type-to-search fields |
| MOVE-750 | Story | To Define Tasks | 2025-01-24 | [Add. Req] Fleet Hightlight Cards - Customise Cards to Display/Hide/Prioritise |
| MOVE-751 | Story | To Define Tasks | 2025-01-24 | [Add. Req] Create Vehicle Page - Currency Dropdown |
| MOVE-779 | Story | To Define Tasks | 2025-01-24 | [Add. Req] Diesel Tag Dependency on Fuel Type |
| MOVE-780 | Story | Done | 2026-03-18 | [Add. Req] New Basic Information Field: Road Tax Expiry Date |
| MOVE-781 | Story | Done | 2025-03-12 | [Add. Req] New Basic Information Field: Bus Check Completion |
| MOVE-782 | Story | Done | 2026-03-18 | [Add. Req] Adjust Field: Fire Extinguisher Expiry Date |
| MOVE-783 | Story | Done | 2025-03-12 | [Add. Req] Adjust Field: First Aid Kit |
| MOVE-784 | Story | To Define Tasks | 2025-01-24 | [Add. Req] Fire Extinguisher Expiry Date Dependency on Passenger Capacity |
| MOVE-786 | Story | To Define Tasks | 2025-02-06 | [KIV] [Add. Req] Auto-unassign Driver from Vehicle when Assigned to Multiple Vehicles  |
| MOVE-787 | Story | To Define Tasks | 2025-01-24 | [Add. Req] New Basic Information Field: Nearest Carpark of Selected Driver |
| MOVE-788 | Story | To Define Tasks | 2025-01-24 | [Add. Req] Adjust Dropdown Options: Driver |
| MOVE-789 | Story | Done | 2025-03-12 | [Add. Req] New Fleet Highlight: Expiring Road Tax  |
| MOVE-790 | Story | Done | 2025-03-12 | [Add. Req] Status Tags for Expiry Date-type Fields  |
| MOVE-792 | Story | Done | 2025-03-12 | [Add. Req] Changes to Vehicle Status Logic based on Status of Expiry Date-type Field |
| MOVE-797 | Story | Done | 2025-03-12 | [Feedback CR] Update Fleet Listing Columns & Search/Filter/Query |
| MOVE-798 | Story | Icebox | 2025-02-05 | [To Remove Ticket] [Feedback CR] Use only Vehicle Code for Prevent Duplicate Check  |
| MOVE-799 | Story | Done | 2025-02-04 | [Feedback CR] Changes to Vehicle Fields |
| MOVE-800 | Story | Done | 2025-02-04 | [Feedback CR] Only One View Permission for All Vehicle Details |
| MOVE-828 | Story | Done | 2025-03-12 | [Add. Req] Allow Selection of >1 Fleet Owner per Sub-contractor Vehicle |
| MOVE-978 | Story | Done | 2025-07-14 | Create Vehicle - In-flow assign sub-con driver |
| MOVE-1146 | Story | Done | 2026-03-15 | [Fleet] UAT Bugs |
| MOVE-1700 | Story | Done | 2026-03-15 | Fleet Change History |
| MOVE-2096 | Task | Done | 2026-04-10 | [QA-Fleet] Re-Testing |

---

## MOVE-600 · Create Vehicle

*Story · Done · updated 2026-03-18*

**User Story**

As an Operations staff, I want to create a vehicle so that I can

* Keep track of our fleet;
* Keep track of the fleet belonging to each sub-contractor; and
* Assign a driver to each vehicle  

**Business Requirements**

1. **Create vehicle with the following fields and validations**

* Refer to other tickets for details:

    * <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-665</custom>
    * <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-666</custom>
    * <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-667</custom> 
    * <custom data-type="smartlink" data-id="id-3">https://westpoint.atlassian.net/browse/MOVE-668</custom> 
    * <custom data-type="smartlink" data-id="id-4">https://westpoint.atlassian.net/browse/MOVE-669</custom> 
    
* _\[Was unable to save ticket with each table as an expand on this ticket (JIRA limitation)\]_

2. **~~Option to create sub-contractor driver~~**

* ~~Allow user to create new sub-contractor driver if it does not exist in sub-contractor driver database~~ 

    * ~~Prompt user to enter driver’s Full Name and Mobile Number~~
    * ~~Save info of newly created sub-contractor driver to sub-contractor drivers sub-module, default status = “active”~~ 
    * ~~Logic and interactions to prevent duplicate sub-contractor driver should also apply (see~~ <custom data-type="smartlink" data-id="id-5">https://westpoint.atlassian.net/browse/MOVE-641</custom>~~)~~
    
* ~~See note 2 at bottom of ticket on design considerations~~

3. **Upload vehicle documents**

* Format: PDF
* Limit file size: up to 1 (or 2?) MB 

|  | **Document Type** | **Fleet Owner = tenant** | **Fleet Owner =/= tenant** | **Remarks** |
| --- | --- | --- | --- | --- |
| **Create Flow** | **Approve Flow** | **Create Flow** | **Approve Flow** |
| --- | --- | --- | --- |
| 1 | Log Card  | Required | Required | Optional | Required | - |
| --- | --- | --- | --- | --- | --- | --- |
| 2 | Inspection Certificate | Required | Required | Optional | Required | - |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | Road Tax | ~~Required~~  
Optional | ~~Required~~  
Optional | Optional | ~~Required~~  
Optional | - |
| --- | --- | --- | --- | --- | --- | --- |
| 4 | Others | Optional | Optional | Optional | Optional | Prompt user to manually input name of document type  |
| --- | --- | --- | --- | --- | --- | --- |

4. **Auto-populated fields from Log Card document** (stretch goal?) 

* After user uploads Log Card, ideal if can auto-populate certain fields based on the uploaded document 
* If able to auto-populate fields from Log Card

    * To also allow manual edit of the input for each of these fields 
    * Also consider prompting user to upload the Log Card up front, before they manually provide input for any of the other fields 
    
*  

| **Section/Tab** | **Label** | **Field Name in Log Card** |
| --- | --- | --- |
| Basic information | Chassis Number | Chassis Number |
| Basic information | Vehicle Licence Plate | Vehicle No. |
| Basic information | Passenger Capacity | Passenger Capacity |
| Specifications | Manufacturing Year | Manufacturing Year |
| Specifications | Vehicle Make | Vehicle Make |
| Specifications | Vehicle Model | Vehicle Model |
| Specifications | Fuel Type | Propellant |
| Specifications | Unladen Weight | Unladen Weight |
| Specifications | Maximum Laden Weight | Maximum Laden Weight |
| Certificates & permits | Certificate of Entitlement (COE) Number | COE No./Expiry Date (first line only) |
| Certificates & permits | Certificate of Entitlement (COE) Expiry Date | COE No./Expiry Date (second line only) |
| Financial data | Open Market Value | OMV |
| Financial data | Quota Premium Price | QP Price |
| Financial data | Vehicle Tax | Actual ARF Paid |
| Financial data | Registration Date | First Registration Date |

5. **Upload vehicle images**

* Able to upload and store multiple images for each vehicle 
* Impose file limit? (2 MB per photo?) 
* Image upload optional for both create and approve flow 

6. **Prevent creation of duplicate vehicle**

* Whenever complete (17 characters) Chassis Number is input, to check for unique Chassis Number against all existing vehicles in tenant’s database

    * I.e. all vehicles in the vehicles table (regardless of whether owned by tenant or sub-contractor) 
    
* **When Fleet Owner = tenant** 

    * After user selects Fleet Owner, only Chassis Number is enabled for input
    
        * User required to provide unique Chassis Number before other fields will be enabled for input 
        
    * If Chassis Number is a duplicate
    
        * System prompt to user should include 
        
            * Inform user of duplicate error
            * Ask user to check that Chassis Number has been input correctly 
            * Link to access existing vehicle with the same Chassis Number
            
        * Other fields will remain disabled, save vehicle button should also be disabled 
        
            * I.e. unable to save vehicle
            
        
    
* **When Fleet Owner =/= tenant** 

    * After user selects Fleet Owner, all fields are enabled for input, including Chassis Number  
    * If user does not provide input for Chassis Number
    
        * User able to provide input for any other field 
        * Check for uniqueness will be based only on Vehicle Code (see next expand)
        
    * If user provides input for Chassis Number, and it is a duplicate
    
        * User receive same system prompt as above (when Fleet Owner = tenant) 
        
            * Unable to save vehicle 
            
        * Or, user can completely remove all input in Chassis Number field to save vehicle (i.e. return Chassis Number to empty state) 
        
    

* To check for unique Vehicle Code against all existing vehicles in tenant’s database

    * I.e. all vehicles in the vehicles table (regardless of whether owned by tenant or sub-contractor) 
    
* If Vehicle Code is a duplicate, system prompt to user should include: 

1. Ask user to confirm whether an existing Vehicle Licence Plate is being re-used for this vehicle 
2. Inform user that to proceed with creating new vehicle, the existing vehicle has to be deactivated first

    1. Link to access existing vehicle with same Vehicle Code
    
3. Ask user to check that Fleet Owner, Vehicle Licence Plate and Country of Registration have been input correctly 
4. Unable to proceed with creation of new vehicle with duplicate Vehicle Code

6. **Save vehicle without approval, send for approval, or cancel** 

* Note: user does not need to save without approval before sending for approval

    * If all fields required for approve flow are provided up front, user can straightaway send for approval (and skip the save without approval step) 
    

* When all fields required for create flow have input, user can select save without approval
* Capture creation of new vehicle in change history (see <custom data-type="smartlink" data-id="id-6">https://westpoint.atlassian.net/browse/MOVE-649</custom> )

| **Field Edited** | **Previous Input** | **New input** |
| --- | --- | --- |
| Vehicle Status | - | Active |
| Approval Status | - | Pending information |

* When any fields required for create flow is missing input or does not meet the validation, unable to save vehicle

    * Show error message for required fields that are missing input/ does not meet validation
    

* When all fields required for approve flow have input, user can select send for approval (or, save without approval) 
* Capture creation of new vehicle in change history (see <custom data-type="smartlink" data-id="id-7">https://westpoint.atlassian.net/browse/MOVE-649</custom> ) 

| **Field Edited** | **Previous Input** | **New input** | **Remarks** |
| --- | --- | --- | --- |
| Vehicle Status | - | Active | If user sent for approval straightaway (“skip” the save without approval step)  |
| Approval Status | - | Pending approval |
| Pending information | Pending approval | If user saved without approval first, before sending for approval |

* When any of the fields required for create or approve flow have missing input, user can only select cancel
* No record is saved

1. Master & Junior System Admin
2. Any tenant staff with permission to “create own vehicle” can create vehicle for Fleet Owner = tenant 

    1. Note: at least in WP’s context, it is likely that HR/accounting staff will be the one with the permission to “create own vehicle”, and not ops 
    
3. Any tenant staff with permission to “create sub-contractor vehicle” can create vehicle for Fleet Owner =/= tenant 

    1. Note: any staff with permission to “create sub-contractor vehicle” should also have the permission to “create sub-contractor driver”
    

---

**Acceptance Criteria**

* Able to create new own vehicle (Fleet Owner = tenant) if user is given permission to “create own vehicle”
* Able to create new sub-contractor vehicle (Fleet Owner =/= tenant) if user is given permission to “create sub-contractor vehicle”  
* All vehicle information fields as per business requirement #1 are implemented with the right validations 
* Upload and remove vehicle documents
* Auto-populate selected fields based on Log Card document (stretch goal?) 
* Upload and remove vehicle images
* Duplicate vehicle cannot be saved 
* ~~From the create vehicle page, able to create new active sub-contractor driver that is saved to the sub-contractor driver sub-module~~
* For new vehicle to be saved without approval, all fields required for create flow need to be completed
* For new vehicle to be sent for approval, all fields required for approve flow need to be completed 
* When creating new vehicle, it can be cancelled any time 
* Vehicle Status is assigned as “active” when new vehicle is saved with/without approval 
* Approval Status is assigned as “pending information” when new vehicle is saved without approval
* Approval Status is assigned as “pending approval” when new vehicle is sent for approval
* Creation of new vehicle is captured in that vehicle’s change history
* All above features are bug-free 
* All below test cases pass 

| **S/N** | **Condition** | **Action** | **Expected Outcome** | **Permission Required** |
| --- | --- | --- | --- | --- |
| 1.0 | - | First open create fleet page | Able to select only Fleet Owner; all other fields disabled for input | Master System Admin Junior System Admin Any tenant staff with permission to “create vehicle” & “sub-contractor driver” (including Tenant Super Admin)  |
| 2.0 | Fleet Owner = tenant | - | Able to only provide input for VIN; all other fields disabled for input View basic information and vehicle details fields |
| 2.1 | Fleet Owner =/= tenant | - | All other fields enabled for input View only basic information fields; unable to view vehicle details fields |
| 2.2 | Create new sub-contractor driver, select save | New sub-contractor driver saved to sub-contractor drivers sub-module with status = “active” |
| 3.0 | VIN =/= 17 digits | - | Receive error message; all other fields disabled for input, able to only select cancel |
| 3.1 | VIN = 17 digits and is not unique | - |
| 3.2 | VIN = 17 digits and is unique | - | All other fields enabled for input |
| 4.0 | Vehicle Code is not unique | Input none or some required fields | Receive error message for Vehicle Code not unique Unable to save vehicle |
| 4.1 | Input all required fields, select save |
| 4.2 | Input all required fields, select cancel | No new vehicle record created |
| 4.3 | Vehicle Code is unique | Input none or some required fields  | Unable to save vehicle  Display error message(s) for required field(s) with missing input |
| 4.4 | Input all required fields, select save | New vehicle record with status = “active” created |
| 4.5 | Input all required fields, select cancel | No new vehicle record created |
| 5.0 | - | Conduct test cases 1.0 - 4.5 | Fail all test cases  | Any tenant staff without permission to create vehicle and sub-contractor driver |

---

**Note 1**: for design consideration regarding selecting Fleet Owner

* If the layout/validations for each form, depending on Fleet Owner (whether = tenant, or not), is quite different because of the different fields required, perhaps can consider prompting user to choose upfront whether they are creating own vehicle or sub-contractor’s vehicle

    * Example: “create vehicle” is an expandable button on the fleet listing page; after clicking on it, two other buttons revealed “own vehicle” and “sub-contractor vehicle”, and the create page (2 different pages) that user is directed to depends on which button they select 
    
        * If select “own vehicle”
        
            * On create vehicle page: Fleet Owner = tenant, field not editable 
            * Display all fields for basic information +  in-vehicle equipment + certificates & permits + specifications + financial data  
            
        * If select “other vehicle”
        
            * On create vehicle page: Fleet Owner = dropdown list with options from sub-contractors sub-module  
            * Display only fields for basic information + in-vehicle equipment 
            
        
    

‌

**Note 2**: for design consideration regarding creating new sub-contractor driver 

* Suggestion: option to create new sub-contractor driver within the dropdown list, almost like an “others” option
* Reason: ideally, user should only create new sub-contractor driver only if they are unable to find the driver in the system 

    * I.e. they should by right search through the dropdown list first, before deciding whether need to create a new sub-contractor driver or not 
    * I.e. “create new driver” ideally not too easily accessible  
    

‌

**Note 3:** for backend - limit access by other tenants to own vehicle information 

* ![](blob:https://media.staging.atl-paas.net/?type=file&localId=null&id=701858d3-d21c-4088-8886-93519a0d751f&&collection=&height=427&occurrenceKey=null&width=1152&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)
* In the above, where tenant A becomes a sub-contractor of tenant B

    * Instead of tenant B having to get tenant A’s vehicle details from tenant A, then creating tenants' A vehicle as a sub-contractor vehicle
    * Want to allow tenant B to obtain/access tenant A’s vehicle details from tenant A’s list of own vehicles 
    

1. **Basic information**

    1. Fleet Owner
    2. Chassis Number
    3. Vehicle Licence Plate
    4. Country of Registration
    5. Vehicle Code
    6. Vehicle Type
    7. Passenger Capacity 
    8. Driver 
    
2. **In-vehicle Equipment**

    1. CCTV (radio yes/no only; exclude SIM Card Number)
    2. GPS
    3. Safety Belt Check
    4. Fire Extinguisher Expiry Date
    5. First Aid Kit Expiry Date
    6. Electronic Display System
    7. Speaker System 
    

* Pending further discussion: how to limit which rows in tenant A’s table: own vehicles, that tenant B can view (tenant B should not be able to default view all of tenant A’s own vehicles) 

    * Likely will have to introduce some function/logic where tenant A is able to define which rows in the own vehicle table that tenant B can see, but KIV how/where this function will be implemented 
    * Possible example: tenant B does not have any of tenant A’s vehicles in its sub-contractor vehicles table; tenant B assigns trip X to tenant A
    
        * Tenant A is able to see trip X in their own daily trips roster sub-module 
        * Tenant A, who has 10 vehicles, assigns own vehicle PC1234X to trip X 
        * Then, vehicle PC1234X belonging to tenant A, appears in tenant B’s sub-contractor vehicles table (show only PC1234X’s fields as detailed in the expand above)
        * Tenant B’s sub-contractor vehicles table does not contain any of tenant A’s other 9 vehicles

---

## MOVE-601 · Edit Vehicle

*Story · Done · updated 2026-03-18*

**User Story**

As an Operations staff, I want to edit a vehicle so that I can update the information when there are any changes  

**Business Requirements**

1. **Edit each active/suspended vehicle**

* Unable to edit all vehicle information if 

    * Vehicle Status = “deactivated” (can only view details - see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-604</custom> ), or 
    * Approval Status = “pending approval” 
    

* Approval Status = “pending information” or “rejected” 

    * When editing, able to save without approval – fields that require input are as per create flow 
    * Or, able to send for approval – fields that require input are as per approve flow 
    
* Approval Status = “approved” 

    * When editing, able to save – fields that require input are as per approve flow 
    * No need to send for approval again (see <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-670</custom> )
    

See <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-600</custom> for details on fields required for create flow and approve flow 

| **Field/Label** | **Conditions** | **Can be Edited** | **Remarks** |
| --- | --- | --- | --- |
| Fleet Owner | Fleet Owner = tenant | No | Only able to edit Fleet Owner if it is a sub-contractor (=/= tenant)  |
| Chassis Number  | Approval Status =“Approved” | No | If Approval Status = “approved”, not able to edit Chassis Number |
| Vehicle Code | All Approval Statuses | No | Auto-populated |
| Default Driver | - | Yes | Display Driver Status (“active”, “suspended”, “deactivated”) if there is a driver assigned If Driver Status = “suspended” or “deactivated” Unable to save vehicle System prompt to user that need to change or remove assigned driver |
| All other fields | - | Yes  | Able to view and edit all fields as per  <custom data-type="smartlink" data-id="id-3">https://westpoint.atlassian.net/browse/MOVE-665</custom>  <custom data-type="smartlink" data-id="id-4">https://westpoint.atlassian.net/browse/MOVE-666</custom> <custom data-type="smartlink" data-id="id-5">https://westpoint.atlassian.net/browse/MOVE-667</custom>  <custom data-type="smartlink" data-id="id-6">https://westpoint.atlassian.net/browse/MOVE-668</custom> <custom data-type="smartlink" data-id="id-7">https://westpoint.atlassian.net/browse/MOVE-669</custom>  |

* Options and validation (if any) for each field should be the same as when creating new vehicle (see <custom data-type="smartlink" data-id="id-8">https://westpoint.atlassian.net/browse/MOVE-600</custom>)
* \[Link to other sub-modules\] when vehicle details are edited and saved, the updated details should automatically reflect wherever vehicle details appear in other sub-modules

2. **~~Option to create new sub-contractor driver~~**

* ~~Allow user to create new sub-contractor driver if it does not exist in sub-contractor driver database~~ 

    * ~~Prompt user to enter driver’s Full Name and Mobile Number~~
    * ~~Save info of newly created sub-contractor driver to sub-contractor drivers sub-module, default status = “active”~~ 
    * ~~Logic and interactions to prevent duplicate sub-contractor driver should also apply (see~~ <custom data-type="smartlink" data-id="id-9">https://westpoint.atlassian.net/browse/MOVE-641</custom>~~)~~
    

3. **Upload vehicle documents**

| **Document Type** | **Approval Status** | **Remarks** |
| --- | --- | --- |
| Log Card | Approval Status = “pending information”, “rejected” | Unable to remove document Able to replace document (upload another Log Card)  If able to achieve stretch goal of auto-populating fields from Log Card document (see <custom data-type="smartlink" data-id="id-10">https://westpoint.atlassian.net/browse/MOVE-600</custom>, BR #4), to auto-update fields based on replacement document  |
| Approval Status = “approved” | Unable to remove or replace document |
| Inspection Certificate | Approval Status = “pending information”, “rejected”, “approved”  | Unable to remove document Able to replace document |
| Road Tax |
| Others | Approval Status = “pending information”, “rejected”, “approved”  | Able to remove any document  Able to upload additional document |

4. **Upload vehicle images**

* Able to upload more images to add on to existing vehicle images 
* Able to remove selected existing vehicle images 

5. **Prevent duplicate vehicle**

* When Chassis Number is edited (when Approval Status = “pending information” or “rejected”), need to check for unique Chassis Number again all existing vehicles in tenant’s database 
* Same behaviour as when creating vehicle ( <custom data-type="smartlink" data-id="id-11">https://westpoint.atlassian.net/browse/MOVE-600</custom> )

    * If Chassis Number is a duplicate, system prompt to user should include 
    
        * Inform user of duplicate error
        * Ask user to check that Chassis Number has been input correctly 
        * Link to access existing vehicle with the same Chassis Number
        * Unable to proceed with saving edits made to vehicle 
        
    * Able to leave Chassis Number blank and save vehicle edits, if Fleet Owner =/= tenant 
    

* To check for unique Vehicle Code against all existing vehicles in tenant’s database
* If Vehicle Code is a duplicate, system prompt to user should include: 

1. Ask user to confirm whether an existing Vehicle Licence Plate is being re-used for this vehicle 
2. Inform user that to proceed with creating new vehicle, the existing vehicle has to be deactivated first

    1. Link to access existing vehicle with same Vehicle Code
    
3. Ask user to check that Fleet Owner, Vehicle Licence Plate and Country of Registration have been input correctly 
4. Unable to proceed with creation of new vehicle with duplicate Vehicle Code

6. **Save edits to vehicle, or cancel**

* User can select save without approval if all fields required for create/approve flow have input 
* User unable to save without approval if any fields required for create flow missing input 

    * Show error message for fields missing input 
    
* When user save without approval

    * Capture edits in vehicle change history (see <custom data-type="smartlink" data-id="id-12">https://westpoint.atlassian.net/browse/MOVE-649</custom> )
    * No change to Approval Status (remains as “pending information”) 
    * No change to Vehicle Status (remains as “active”) 
    * If any expiry date-type fields have status = “expired”, to prompt user for confirmation (see <custom data-type="smartlink" data-id="id-13">https://westpoint.atlassian.net/browse/MOVE-792</custom> , BR #2) 
    

* User can select send for approval if all fields required for approve flow have input 
* User unable to send for approval if any fields required for approve flow missing input

    * Show error message for fields missing input 
    
* When user send for approval

    * Capture edits in Vehicle change history (see <custom data-type="smartlink" data-id="id-14">https://westpoint.atlassian.net/browse/MOVE-649</custom> ) 
    * Change Approval Status from “pending information” → “pending approval” 
    * No change to Vehicle Status (remains as “active”) 
    * If any expiry date-type fields have status = “expired”, to prompt user for confirmation (see <custom data-type="smartlink" data-id="id-15">https://westpoint.atlassian.net/browse/MOVE-792</custom> , BR #2) 
    

* User able to select cancel edits at any time 
* No record is saved

1. Master & Junior System Admin 
2. Any tenant staff with permission to “edit vehicle” 

    1. Any tenant staff with permission to “create vehicle” should also have permission to “edit vehicle” 
    


**~~KIV~~** ~~\[pending discussion with Lionel, but putting it here as FYI for now\]~~

* ~~2 separate edit vehicle permissions:~~ 

    * ~~“Edit vehicle (HR)” - able to edit own vehicle fields that are required for create flow + specifications tab~~  
    * ~~“Edit vehicle (Ops)” - able to edit own vehicle fields that are optional for create flow, minus the specifications tab + all subcon vehicle fields~~ 
    
* ~~If implement above edit permissions, will also need to implement 2 separate create vehicle permissions:~~

    * ~~“Create vehicle (own)”~~
    * ~~“Create vehicle (subcon)”~~ 
    

---

**Acceptance Criteria**

* Only vehicles with Vehicle Status = “active” or “suspended” and Approval Status =/= “pending approval” can be edited
* All vehicle information fields can be edited as per the validations in business requirement #1  
* ~~From the edit vehicle page, able to create new active sub-contractor driver that is saved to sub-contractor driver sub-module~~
* Vehicle documents can be replaced or removed as per the validations in business requirement #3 
* Auto-populate selected fields based on replacement Log Card document (stretch goal?) 
* Upload or remove vehicle images 
* Duplicate vehicle cannot be saved 
* Edits made can be saved without approval only if all fields required for create flow are filled
* Edits made can be sent for approval only if all fields required for approve flow are filled
* All edits can be cancelled at any time 
* All above features are bug-free 
* All below test cases pass 

| **S/N** | **Condition** | **Action** | **Expected Outcome** | **Permission Required** |
| --- | --- | --- | --- | --- |
| 1.0 | Fleet Owner = tenant | - | Unable to edit VIN and Vehicle Code; can edit all other fields Able to view and edit basic information and vehicle details fields | Master System Admin Junior System Admin Any tenant staff with permission to “edit vehicle” and “create sub-contractor driver” (including Tenant Super Admin) |
| 1.1 | Fleet Owner =/= tenant | - | Unable to edit VIN and Vehicle Code; can edit all other fields Able to view only basic information fields; unable to view vehicle details fields |
| 1.2 | Create new sub-contractor driver, select save | New sub-contractor driver saved to sub-contractor drivers sub-module with status = “active” |
| 2.0 | Vehicle Code is not unique | Input none or some required fields  | Receive error message for duplicate Vehicle Code; unable to save fleet, able to only select cancel |
| 2.1 | Input all required fields, select save |
| 2.2 | Input all required fields, select cancel | No new vehicle record created |
| 2.3 | Vehicle Code is unique | Input none or some required fields  | Unable to save edits Display error message(s) for required field(s) with missing input |
| 2.4 | Input all required fields, select save | Vehicle info updated with the edits made See edits captured in vehicle change history |
| 2.5 | Input all required fields, select cancel | Vehicle info remain unchanged, edits not saved |
| 3.0 | Driver status =/= “active” | - | Prompt user to edit Driver assigned to vehicle |
| 4.0 | - | Conduct test cases 1.0 - 3.0 | Fail all test cases  | Any tenant staff without permission to create vehicle and sub-contractor driver |

---

## MOVE-602 · Suspend Vehicle

*Story · Done · updated 2025-03-12*

**User Story**

As an Operations staff, I want to be able to suspend a vehicle when it needs to be temporarily blacklisted or need to be investigated, so that it can be excluded from active operations.  

**Business Requirements**

1. **Suspend vehicle**

* Able to access suspend action from

    * Vehicle details drawer
    * Vehicle details page 
    

| **Action** | **Allow action when** | **Confirmation** | **Remarks** |
| --- | --- | --- | --- |
| Automatic Suspension | All of vehicle’s Fleet Owner (sub-contractor) is suspended  Existing Vehicle Status = “active”  | - | No automatic suspension in this scenario if existing Vehicle Status is already “suspended” or “deactivated” For vehicles with >1 Fleet Owners, if at least one Fleet Owner is still active (not suspended), then vehicle should not be automatically suspended  Note additional requirement for automatic suspension added in <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-792</custom>  |
| Manual Suspension | Existing Vehicle Status = “active”  | System to check if any active trips assigned to vehicle  **If yes**, user must reassign trips; unable to confirm suspension Link user to daily trips roster sub-module, with filtered results showing active trips that are assigned to the vehicle Header: “Unable to Suspend \[vehicle code\]  Body:   
”\[Vehicle code\] is currently assigned to active trips, which you can view here. To suspend vehicle, please reassign the trips first.”  **If no**, user must provide Reason for Suspension before able to confirm suspension Header: “Suspend \[vehicle code\]”  Body:   
”There are currently no active trips assigned to \[vehicle code\].  
Once suspended, you will no longer be able to assign trips to \[vehicle code\], until the vehicle is unsuspended.   
To proceed, please provide the reason for suspension below.” User also able to select cancel | After confirming suspension, the Reason for Suspension field should be shown on the vehicle details page & drawer as long as Vehicle Status = “suspended” Vehicle suspension should not affect status of Fleet Owner or driver assigned to vehicle  E.g. Fleet Owner’s Sub-contractor Status = “active”, assigned driver’s status = “active”  User suspends vehicle Sub-contractor Status and Driver Status both remain as “active”  |

2. **Vehicle Status change to “suspended”**

1. When a vehicle is suspended, their Vehicle Status should be changed to “suspended” 
2. For vehicles with status = “suspended”

    1. Its details still can be edited (see <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-601</custom> )
    2. It can still be approved, if Approval Status =/= “approved” (see <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-670</custom> ) 
    3. \[Link to daily trip roster sub-module\] it cannot be assigned any new active trips  
    

3. **Capture vehicle suspension in vehicle change history**

* See <custom data-type="smartlink" data-id="id-3">https://westpoint.atlassian.net/browse/MOVE-649</custom>

| **Field edited** | **Previous input** | **New input** | **Remarks** |
| --- | --- | --- | --- |
| Vehicle Status | Active | Suspended | - |
| Reason for Suspension | - | _Whatever user inputs in Reason for Suspension_ | Only for manual suspension |

4. **Permissions allowed to manually suspend vehicle**

1. Master & Junior System Admin
2. Any tenant staff with permission to “suspend vehicle” 

    1. Note that all staff with permission to “suspend vehicle” should also have edit permission (either “edit vehicle - all details” or “edit vehicle - except cost”, but not all staff with edit permission have permission to “suspend vehicle”
    

---

**Acceptance Criteria**

* Vehicles automatically suspended when all of vehicle’s Fleet Owner (sub-contractor) is suspended, and existing Vehicle Status = “active”, or
* Vehicles with Vehicle Status = “active”, and not assigned to any active trips, can be manually suspended
* Require user to provide Reason for Suspension before user is allowed to confirm manual suspension
* Manual suspension of vehicle should not affect the status of its Fleet Owner (sub-contractor) or assigned Driver
* Suspended vehicles have the Vehicle Status = “suspended”
* View Reason for Suspension on vehicle details drawer/page when Vehicle Status = “suspended”
* View suspension record in vehicle’s change history
* Able to manually suspend vehicle if user given permission to “suspend vehicle”
* All above features are bug-free 
* All below test cases pass 

| **S/N** | **Condition** | **Action** | **Expected Outcome** | **Permission Required** |
| --- | --- | --- | --- | --- |
| 1.0 | Sub-contractor Status = “active” Vehicle Status = “active”  | Able to select suspend on vehicle details drawer | View prompt to confirm suspension  | Master System Admin Junior System Admin Any tenant staff with permission to “suspend vehicle” (including Tenant Super Admin) |
| 1.1 | Able to select suspend on vehicle details page  |
| 2.0 | Sub-contractor Status = “suspended” Vehicle Status = “active” | - | Vehicle automatically suspended; Vehicle Status changed to “suspended” |
| 2.1 | Sub-contractor Status = “suspended” Vehicle Status =/= “active” | - | No change to Vehicle Status Unable to select suspend on vehicle details drawer or page  |
| 3.0 | Receive prompt to confirm suspension, vehicle not assigned to any active trips | Input reason for suspension, confirm suspension | Vehicle Status changed to “suspended” Able to view suspension in change history Able to view Reason for Suspension field on vehicle details drawer/page |
| 3.1 | Select cancel to exit suspension process | Fleet not suspended; no change to Fleet Status |
| 4.0 | Receive prompt to confirm suspension, vehicle assigned to at least 1 active trip | View link to trips that vehicle is still assigned to | Unable to confirm suspension  |
| 4.1 | Select cancel to exit suspension process | Vehicle not suspended; no change to Vehicle Status |
| 5.0 | - | Conduct test cases 1.0 - 4.1 | Fail all test cases | Any tenant staff without permission to suspend vehicle  |

‌

_Note: outcome and impact of “suspend” action is relatively similar to “deactivate” action, except that “suspended” vehicle can be “unsuspended” (see_ <custom data-type="smartlink" data-id="id-4">https://westpoint.atlassian.net/browse/MOVE-603</custom> _) , but “deactivated” vehicle cannot be “reactivated”_

---

## MOVE-603 · Unsuspend Vehicle

*Story · Done · updated 2025-03-06*

**User Story**

As an Operations staff, I want to be able to unsuspend vehicles when they need to be included back to active operations. I also want vehicles that were previously automatically suspended to now be automatically unsuspended when they meet the conditions.   

**Business Requirements**

* Able to access unsuspend action from

    * Vehicle details drawer
    * Vehicle details page 
    

| **Action** | **Allow Action When** | **Confirmation** | **Remarks** |
| --- | --- | --- | --- |
| Automatic unsuspension  | Suspended Fleet Owner is unsuspended (i.e. Sub-contractor Status changed to “active”), and following conditions are met:  Sub-contractor Status of all other Fleet Owners (if vehicle has >1 Fleet Owner) = “active”  Existing Vehicle Status = “suspended”  Status of all expiry date-type fields are valid  Vehicle was previously automatically suspended when Fleet Owner was suspended (i.e. no Reason for Suspension)  | - | No automatic unsuspension for vehicles that were previously manually suspended (i.e. there is a Reason for Suspension =/= “expired \[xx\]”) I.e. Vehicle Status should remain as as “suspended” even when Fleet Owner is unsuspended  No automatic unsuspension if Vehicle has another Fleet Owner with Sub-contractor Status = “suspended”  No automatic unsuspension if Vehicle Status = “deactivated”  |
| Status of expiry date-type field is changed to from expired to valid **on edit vehicle page**, and all following conditions are met: All of vehicle’s Fleet Owner(s) have Sub-contractor Status = “active”  Existing Vehicle Status = “suspended”  Status of all other expiry-date type fields are valid Existing Reason for Suspension = “expired \[xx\]” (and not something else)  (Note: vehicle should be unsuspended whether user selects to save or send for approval)  | - | If at least one expiry date-type field still has expired status, then Vehicle Status should remain as “suspended”, even when one of the expiry date-type fields is changed from expired to valid |
| Manual unsuspension | All of vehicle’s Fleet Owner(s) have Sub-contractor Status = “active”  Vehicle Status = “suspended”  Status of all expiry date-type fields are valid  | Prompt user to confirm manual unsuspension Header: “Unsuspend \[vehicle code\]”  Body:   
”Once unsuspended, you will be able to assign trips to \[vehicle code\] again.   
To proceed, please select \[action\].” User able to select cancel | Vehicle unsuspension should not affect status of Fleet Owner or driver assigned to vehicle  E.g. Fleet Owner’s Sub-contractor Status = “active”, assigned driver’s status = “suspended”  User unsuspends vehicle Sub-contractor Status remains “active” and Driver Status remains “suspended”   Not allowed to manually unsuspend vehicles if  Fleet Owner’s Sub-contractor Status =/= “active”  There is any expiry date-type field with status = “expired”  |

* Unsuspended vehicles can be suspended again 
* Expiry date-type fields refers to fields requesting for an expiry date 

    * In the fleet sub-module, this includes the following: road tax, fire extinguisher, COE, VPC, insurance policy, and any vehicle permits
    * See <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-790</custom> for details on status of expiry date-type fields 
    

2. **Vehicle Status change to “active”**

1. When a vehicle is unsuspended, their Vehicle Status should be changed to “active” 
2. \[Just FYI, for now\] for vehicle with Vehicle Status = “active”, they should be included in the Vehicle dropdown list on daily trip roster sub-modules 

3. **Capture unsuspension in vehicle change history** 

* Field edited = Vehicle Status
* Previous input = “suspended”
* New input = “active”
* See <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-649</custom> 

4. **Permissions allowed to manually unsuspend vehicle**

1. Master & Junior System Admin
2. Any tenant staff with permission to “unsuspend vehicle” 

    1. Note that all staff with permission to “unsuspend vehicle” should also have edit permission, but not all staff with edit permission have permission to “unsuspend vehicle”
    

---

**Acceptance Criteria**

* For vehicles under Fleet Owners whose Sub-contractor Status change from “suspended” to “active”

    * Vehicle was previously automatically suspended, and all expiry date-type fields are valid  - to be automatically unsuspended
    * Vehicle was previous manually suspended - to remain suspended
    
* Vehicles with Vehicle Status = “suspended”, Sub-contractor Status = “active”, and all expiry date-type fields are valid, can be manually unsuspended
* Prompt user to confirm manual suspension
* Vehicles with Vehicle Status = “suspended”, and Sub-contractor Status = “suspended”, and any expiry date-type fields expired, cannot be manually unsuspended
* Unsuspended vehicles have the Vehicle Status = “active”
* View unsuspension record in vehicle’s change history 
* Able to manually unsuspend vehicle if user given permission to “unsuspend vehicle”
* All above features are bug-free 
* All below test cases pass 

| **S/N** | **Condition** | **Action** | **Expected Outcome** | **Permission Required** |
| --- | --- | --- | --- | --- |
| 1.0 | Sub-contractor Status = “active” Vehicle Status = “suspended”  | Able to select unsuspend on vehicle details drawer | Receive prompt to confirm unsuspension | Master System Admin Junior System Admin Any tenant staff with permission to “unsuspend vehicle” (including Tenant Super Admin) |
| 1.1 | Able to select unsuspend on vehicle details page  |
| 2.0  | Receive prompt to confirm unsuspension | Select confirm to proceed with unsuspension | Vehicle is unsuspended; Vehicle Status changes to “active”  View unsuspension record in vehicle’s change history  |
| 2.1 | Select cancel to exit unsuspension process | Vehicle not unsuspended; no change to Vehicle Status (remains as “suspended”) |
| 3.0 | Sub-contractor Status change from “suspended to “active” Vehicle Status = “suspended” from previous auto-suspension (when sub-contractor was suspended) | - | Vehicle automatically unsuspended; Sub-contractor Driver Status changed to “active” |
| 3.1 | Sub-contractor Status change from “suspended to “active” Vehicle Status = “suspended” because user previously manually suspended vehicle | - | Vehicle not unsuspended; no change to Vehicle Status (remains as “suspended”) |
| 3.2 | Sub-contractor Status change from “suspended to “active” Vehicle Driver Status =/= “suspended” | - | No change to Vehicle Status |
| 4.0 | - | Conduct test cases 1.0 - 3.2 | Fail all test cases | Any tenant staff without permission to unsuspend vehicle |

---

## MOVE-604 · Deactivate Vehicle

*Story · Done · updated 2025-03-06*

**User Story**

As an Operations staff, I want to be able to deactivate vehicles when they are defunct (e.g. scrapped or sold) so that they can be excluded from active operations, but still be referenced for future needs.  

**Business Requirements**

1. **Deactivate vehicle**

* Able to access deactivation action from

    * Vehicle details drawer
    * Vehicle details page 
    
* Note: deactivated vehicles cannot be reactivated

| **Action** | **Allow Action When** | **Confirmation** | **Remarks** |
| --- | --- | --- | --- |
| Automatic deactivation | All of vehicle’s Fleet Owner(s) is deactivated; and Vehicle Status = “active” or “suspended” | - | No automatic deactivation in this scenario if existing Vehicle Status is already “deactivated” For vehicles with >1 Fleet Owner, if at least one Fleet Owner is not deactivated, then vehicle should not be automatically deactivated |
| Manual deactivation | Existing Vehicle Status = “active” or “suspended”  | System to check if any active trips assigned to vehicle  **If yes**, user must reassign trips; unable to confirm deactivation Link user to daily trips roster sub-module, with filtered results showing active trips that are assigned to the vehicle  Header: “Unable to Deactivate \[vehicle code\] Body:   
”\[Vehicle code\] is currently assigned to active trips, which you can view here. To suspend vehicle, please reassign the trips first.” **If no**, user must provide Reason for Deactivation before able to confirm deactivation Header: “Deactivate \[vehicle code\]”  Body:   
”There are currently no active trips assigned to \[vehicle code\].  
Once deactivated, you will no longer be able to assign trips to \[vehicle code\]. You will not be able to reactivate \[vehicle code\].   
To proceed, please provide the reason for deactivation below.” User also able to select cancel | After confirming deactivation, the Reason for Deactivation field should be shown on the vehicle details page & drawer permanently Vehicle deactivation should not affect status of Fleet Owner or driver assigned to vehicle  E.g. Fleet Owner’s Sub-contractor Status = “active”, assigned driver’s status = “active”  User deactivates vehicle Sub-contractor Status and Driver Status both remain as “active”  |

2. **Vehicle Status change to “deactivated”**

1. When a vehicle is deactivated, their Vehicle Status should be changed to “deactivated” 
2. For vehicle with status = “deactivated”

    1. Its details can no longer be edited (see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-601</custom> )
    2. It cannot be reactivated i.e. Vehicle Status will permanently be “deactivated” 
    3. \[Link to daily trip roster sub-module\] it cannot be assigned any new active trips  
    

3. **Capture deactivation in vehicle change history**

* See <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-649</custom>

| **Field edited** | **Previous input** | **New input** | **Remarks** |
| --- | --- | --- | --- |
| Vehicle Status | Active, or suspended | Deactivated |  |
| Reason for Deactivation | - | _Whatever user inputs in Reason for Deactivation_ | Only for manual deactivation |

4. **Permissions allowed to deactivate vehicle** 

1. Master & Junior System Admin
2. Any tenant staff with permission to “deactivate vehicle” 

    1. Note that all staff with permission to “deactivate vehicle” should also have edit permission (either “edit vehicle - all details” or “edit vehicle - except cost”, but not all staff with edit permission have permission to “deactivate vehicle”
    

---

**Acceptance Criteria**

* Vehicles automatically deactivated when its Fleet Owner (sub-contractor) status change to “deactivated”, and existing Vehicle Status = “active” or “suspended”
* Vehicles with Vehicle Status = “active” or “suspended”, can be manually deactivated
* Only vehicles that are not assigned to any active trip can be deactivated
* Require user to provide Reason for Deactivation before user is allowed to confirm deactivation
* Deactivated vehicles have the Vehicle Status = “deactivated”
* View Reason for Deactivation on vehicle details drawer/page when Vehicle Status = “deactivated”
* View deactivation record in vehicle’s change history
* Able to manually deactivate vehicle if user given permission to “deactivate vehicle”
* All above features are bug-free 
* All below test cases pass 

| **Condition** |  **Action Taken** | **Outcome** |
| --- | --- | --- |
| For a fleet that has Fleet Status = “active”  | User can select “deactivated” on the fleet listing User is able to edit fleet status field on the edit fleet page, and change it to “deactivated” | User is prompted to confirm the deactivation action, causing the Fleet Status to be changed to “deactivated” User can exit the deactivation process before confirming the deactivation (e.g. click anywhere outside modal, if it is a modal) |
| For a fleet that has Fleet Status = “suspended”  |
| For a fleet that has Fleet Status = “deactivated” | User is unable to see or select option to change status of this fleet | N/A |

---

## MOVE-605 · View Fleet Listing

*Story · Done · updated 2025-12-24*

**User Story**  
As an Operations staff, I want to view a list of vehicles in the fleet listing so that I can 

* Have an overview of all vehicles that we can assign trips to; and 
* Search/filter/query from the fleet listing  

**Business Requirements**

1. **View fleet listing table**

1. Vehicle Code
2. Fleet Owner
3. Vehicle Licence Plate
4. Vehicle Type
5. Passenger Capacity 
6. Driver 

    1. Clickable link that will open own driver/sub-contractor driver details page in a new tab
    
7. Remarks
8. Vehicle Status (see note at bottom of ticket on design considerations) 
9. Approval Status
10. Last Updated On 

2. **Sort fleet listing**

* Default sort by Last Updated On – most recent date/time first 
* View default sort when first open fleet listing page
* Able to manually sort by any of the listing table columns 

3. **Actions available for each vehicle in fleet listing, and respective permissions** - only users with the right permission should be allowed to view and access the respective actions

* Open vehicle details drawer/page when action is selected (see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-606</custom> ) 
* See view action for every vehicle, regardless of Vehicle Status or Approval Status
* Able to view the fleet listing and vehicle details:  

    * Master & Junior System Admin
    * Any tenant staff with permission to “view vehicle - all details” or “view vehicle - except financial data” 
    
        * No difference in what both permissions see on the fleet listing page – difference lies in details page; see <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-606</custom> 
        * Permissions are exclusive i.e. one staff can only have either view permission, not both
        * All staff with access to the fleet sub-module should have either view permission as the most basic level of permission
        
    

* Open edit vehicle page when action is selected (see <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-601</custom> )
* See edit action only if 

    * Vehicle Status = “active” or “suspended”, and 
    * Approval Status = “pending information”, “rejected”, or “approved” 
    
* Able to view and access edit action on fleet listing: 

    * Master & Junior System Admin
    * Any tenant staff with permission to “edit vehicle - all details” or “edit vehicle - except financial data” 
    
        * Difference between both permissions is their access to types of info on the edit page; see <custom data-type="smartlink" data-id="id-3">https://westpoint.atlassian.net/browse/MOVE-601</custom> 
        
    

4. **Apply search/filter/query to fleet listing** (see note 1 at bottom of ticket)

1. Search bar (full-text search) 

    1. Vehicle Code
    2. Vehicle Licence Plate
    3. Fleet Owner
    
2. Filters 

    1. Fleet Owner (multi-select dropdown with auto-complete search) 
    2. Vehicle Type (multi-select dropdown) 
    3. Driver (multi-select dropdown with auto-complete search) 
    4. Passenger Capacity (number range)
    5. Vehicle Status (multi-select dropdown) - see note at bottom of ticket
    6. Approval Status (multi-select dropdown) 
    
3. Date range picker

    1. Last Updated On
    

5. **Access create vehicle page from fleet listing page**

* Able to select action only if user has the right permission
* Permissions: System Admins (Master & Junior), and any tenant staff with permission to “create own vehicle” or “create sub-contractor vehicle” 

---

**Acceptance Criteria**

* Fleet listing table implemented with the data columns as per business requirement #1 
* Fleet listing table follows default sorting by Last Updated On
* Fleet listing table can be manually sorted by any column
* For users with view permission, they can view the fleet listing, as well as see the the view action for every vehicle to access the details/drawer page 
* For users with edit permission, they can see and access the edit action if Vehicle Status = “active” or “suspended”, and Approval Status = “pending information”, “rejected” or “approved”
* Apply search/filter/query to the list of vehicles for each criteria as per business requirement #4 
* For users with create permission, they can access the create vehicle page 
* All above features are bug-free 
* All below test cases pass 

| **S/N** | **Condition** | **Action** | **Expected Outcome** | **Permission Required** |
| --- | --- | --- | --- | --- |
| 1.0 | - | View list of all vehicles with the columns as per business requirement #1 | By default sorting when first open page | Master & Junior System Admin Any tenant staff with permission to “view vehicle” (see note at bottom) |
| 2.0 | - | Manually sort the list of vehicles by any data column in the table | Manual sorting results override default sorting |
| 3.0 | - | Apply a combination of one or more search/ filter/ query criteria | Results shown in fleet listing table as per applied criteria |
| 4.0  | Vehicle Status = any | See and select action to  view details of each vehicle | Navigate to vehicle details page |
| 5.0 | Vehicle Status =/= “deactivated” | See and select action to edit vehicle  | Navigate to edit vehicle page | Master & Junior System Admin Any tenant staff with permission to “view vehicle ” and “edit vehicle” |
| 6.0 | - | See and select action to create new vehicle | Navigate to create vehicle page  | Master & Junior System Admin Any tenant staff with permission to “view vehicle”, “edit vehicle” and “create vehicle” |
| 7.0 | - | Conduct test cases 1.0 - 6.0 | Fail all test cases | Any tenant staff without permission to view, edit, suspend, unsuspend, deactivate, or create fleet |

---

**Note**: can potentially view vehicles with Vehicle Status = “deactivated” on a different tab within the fleet listing page?

* Reason: no further action to be done to a vehicle once it has been deactivated, except to view details 
* Ok to keep active and suspended vehicles on the same tab (since both can still be edited), or separate tabs (so active and suspended are each on its own tab) - no strong opinions; both has its own merits/cons 

    * But note that if go with having one status per tab, then no need for filter by Vehicle Status anymore
    
* If go with having multiple tabs within the fleet listing page, then requirement:

    * When apply search/filter/query to fleet listing page, same filter should be applied across all tabs
    * Example: when apply filter passenger capacity “40 to 45” 
    
        * Should see results for vehicles with passenger capacity “40 to 45” on the active vehicle tab
        * When switch to the deactivated vehicle tab, should also see results for vehicles with passenger capacity “40 to 45” without having to re-apply filter 
        * While looking at deactivated vehicle tab, clear passenger capacity filter i.e. no filter applied 
        * When switch back to active vehicle tab, should also have no filter applied

---

## MOVE-606 · View Vehicle Details

*Story · Done · updated 2025-03-12*

**User Story**

As an Operations staff, I want to view vehicle details so that I can 

* Check its details;
* Make informed decisions regarding its suitability for specific trips; and
* Track and assess their performance (future)

‌

**Business Requirements**

1. **View vehicle’s information** 

| **Section/Tab, or Label**  | **Display for Fleet Owner** | **Remarks** |
| --- | --- | --- |
| Basic Information | All Fleet Owners | As per <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-665</custom>  Ideal if Driver is a Clickable link that will open own driver/sub-contractor driver details page in a new tab |
| In-vehicle Equipment | All Fleet Owners | As per <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-666</custom>  |
| Certificates & Permits  | Only if Fleet Owner = tenant | As per <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-667</custom>  |
| Specifications | Only if Fleet Owner = tenant | As per <custom data-type="smartlink" data-id="id-3">https://westpoint.atlassian.net/browse/MOVE-668</custom>  |
| Financial Data | Only if Fleet Owner = tenant | As per <custom data-type="smartlink" data-id="id-4">https://westpoint.atlassian.net/browse/MOVE-669</custom>  View of this section/tab is limited to users with the permission to “view vehicle - all details” (see BR #5)  \[FYI for now\] MVP 2:  Monitor operational expenses (fuel, repairs, maintenance) and asset depreciation Use cost analysis and maintenance ratios to decide whether to retain or scrap vehicles |
| Maintenance & Service | Only if Fleet Owner = tenant | Vehicle’s maintenance log, including mileage, to be pulled from workshop sub-module  Details to include is pending build of workshop sub-module  |
| Trip History | All Fleet Owners | Vehicle’s trip history to be pulled from daily trip roster sub-module Details to include is pending build of daily trip roster sub-module |
| Vehicle Status | All Fleet Owners | - |
| Approval Status | All Fleet Owners | - |

2. **View files associated with vehicle**

* Vehicle documents - Log Card, Inspection Certificate, Road Tax, others (if any)
* Vehicle image(s)

3. **View vehicle’s change history**

* Access vehicle’s change history from details drawer/page (see <custom data-type="smartlink" data-id="id-5">https://westpoint.atlassian.net/browse/MOVE-649</custom> )

4. **Access to other actions**

1. Open edit vehicle page when action is selected (see <custom data-type="smartlink" data-id="id-6">https://westpoint.atlassian.net/browse/MOVE-601</custom> )
2. See edit action only if 

    * Vehicle Status = “active” or “suspended”, and 
    * Approval Status = “pending information”, “rejected”, or “approved” 
    
3. Able to view and access edit action on vehicle details drawer/page: 

    1. Master & Junior System Admin
    2. Any tenant staff with permission to “edit vehicle - all details” or “edit vehicle - except financial data” 
    
        1. Difference between both permissions is their access to types of info on the edit page; see <custom data-type="smartlink" data-id="id-7">https://westpoint.atlassian.net/browse/MOVE-601</custom> 
        
    

1. Prompt approval/rejection confirmation when action is selected (see <custom data-type="smartlink" data-id="id-8">https://westpoint.atlassian.net/browse/MOVE-670</custom> ) 
2. See approve/reject action only if

    1. Vehicle Status = “active” or “suspended”, and 
    2. Approval Status = “pending approval” 
    
3. Able to view and access approve action on vehicle details drawer/page: 

    1. Master & Junior System Admin
    2. Any tenant staff with permission to “approve vehicle”, who did not create the vehicle
    

1. Open prompt to confirm suspension when action is selected (see <custom data-type="smartlink" data-id="id-9">https://westpoint.atlassian.net/browse/MOVE-602</custom>)
2. See suspend action only if 

    1. Vehicle Status = “active”; and
    2. Fleet Owner’s Sub-contractor Status = “active” 
    
3. Able to view and access suspend action on vehicle details drawer/page:

    1. Master & Junior System Admin
    2. Any tenant staff with permission to “suspend vehicle” 
    

1. Open prompt to confirm unsuspension when action is selected (see <custom data-type="smartlink" data-id="id-10">https://westpoint.atlassian.net/browse/MOVE-603</custom> )
2. See unsuspend action only if 

    1. Vehicle Status = “suspended”; and
    2. Fleet Owner’s Sub-contractor Status = “active” 
    
3. Able to view and access unsuspend action on vehicle details drawer/page:

    1. Master & Junior System Admin
    2. Any tenant staff with permission to “unsuspend vehicle”
    

1. Open prompt to confirm deactivation when action is selected (see <custom data-type="smartlink" data-id="id-11">https://westpoint.atlassian.net/browse/MOVE-604</custom>)
2. See deactivate action only if 

    1. Vehicle Status = “active” or “suspended”; and
    2. Fleet Owner’s Sub-contractor Status = “active” or “suspended” 
    
3. Able to view and access deactivate action on vehicle details drawer/page:

    1. Master & Junior System Admin
    2. Any tenant staff with permission to “deactivate vehicle” 
    

5. **Permissions allowed to view vehicle details**

* Master & Junior System Admin
* Any tenant staff with permission to “view vehicle - all details” or “view vehicle - except financial data” 

    * “View vehicle - all details” = able to see all vehicle details in BR #1
    * “View vehicle - except financial data” = able to see all vehicle details in BR #1, except Financial Data section/tab  
    * Permissions are exclusive i.e. one staff can only have either view permission, not both
    * All staff with access to the fleet sub-module should have either view permission as the most basic level of permission
    

---

**Acceptance Criteria**

* View all vehicle details as per business requirement #1, including Financial Data, when user has “view vehicle - all details” permission
* View all vehicle details as per business requirement #1, excluding Financial Data, when user has “view vehicle - except financial data” permission
* View all files (documents and images) associated with vehicle 
* Access and view vehicle’s change history
* For users with the right permissions, they can have access to the respective actions for each vehicle as per business requirement #4 
* All above features are bug-free 
* All below test cases pass 

| **S/N** | **Condition** | **Action** | **Expected Outcome** | **Permission Required** |
| --- | --- | --- | --- | --- |
| 1.0 | Fleet Owner = tenant  | - | Able to view basic information and vehicle details fields Able to view driver history | Master System Admin Junior System Admin Any tenant staff with permission to “view fleet” (including Tenant Super Admin) |
| 1.1 | Fleet Owner =/= tenant | - | Able to view only basic information fields; unable to view vehicle details fields Able to view driver history |
| 2.0 | Fleet has not been suspended before |  | Unable to view suspension/ unsuspension record  |
| 2.1 | Fleet has been suspended before  |  | Able to view suspension/ unsuspension record  |
| 3.0 | Fleet Status = “deactivated” | - | Unable to see or select action to suspend, unsuspend, or deactivate fleet Able to see Deactivated On/By fields |
| 4.0 | - | See and select action to edit fleet  | Navigate to edit fleet page | Master & Junior System Admin Any tenant staff with permission to “view fleet” and “edit fleet” |
| 5.0 | Fleet Status = “active”  | Select Fleet Status, able to see option to suspend | Unable to select action to unsuspend fleet  | Master & Junior System Admin Any tenant staff with permission to “view fleet”, “edit fleet” and “suspend fleet” |
| 5.1 | Select Fleet Status, able to see option to deactivate | Master & Junior System Admin Any tenant staff with permission to “view fleet”, “edit fleet” and “deactivate fleet” |
| 6.0 | Fleet Status = “suspended” | Select Fleet Status, able to see option to deactivate | Unable to select action to suspend fleet  |
| 6.1 | Select Fleet Status, able to see option to unsuspend | Master & Junior System Admin Any tenant staff with permission to “view fleet”, “edit fleet” and “unsuspend fleet” |
| 7.0 | - | Conduct test cases 1.0 - 6.1 | Fail all test cases | Any tenant staff without permission to view, edit, suspend, unsuspend, or deactivate fleet |

---

## MOVE-607 · Fleet Highlights

*Story · Done · updated 2025-03-12*

**User Story**

As an Operations staff, I want to be reminded of outstanding to-dos related to fleet, and easily access the to-do items, so that I will not overlook completing them.  

**Business Requirements**

1. **View fleet highlights** 

* Highlight count should exclude vehicles with Vehicle Status = “deactivated” 

    * I.e. only count in highlights if Vehicle Status = “active” or “suspended” 
    

| **Highlight** | **Remarks** |
| --- | --- |
| Pending information |  |
| Pending approval |  |
| Rejected  |  |
| Unassigned  | I.e. Driver = blank, or assigned driver’s status = “deactivated”  Only for vehicles where Fleet Owner = tenant  |
| ~~Vehicles with VPC Expiry Date in 30 days or less~~ | ~~VPC validity period is 12 months~~ |
| ~~Vehicles with any Permit Expiry Date in 30 days or less~~ | ~~Varying validity periods for different permit types~~  |
| ~~Vehicles with First Aid Kit Expiry Date in 30 days or less~~ | ~~First aid kit validity period is usually 3-5 years~~ |
| Fire Extinguisher Expiring ≤ 30 days | Fire extinguisher validity period is usually 5-10 years |
| ~~Vehicles with COE Expiry Date in 90 days or less~~  | ~~COE validity period is 5 or 10 years~~ |
| Certificate/Permit Expiring ≤ 30 days   | Include in highlight count:  Vehicles with VPC Expiry Date in 30 days or less Vehicles with any Permit Expiry Date in 30 days or less Vehicles with COE Expiry Date in 30 days or less  Vehicles with Insurance Policy Expiry Date in 30 days or less  Should also count those already expired i.e. expiry date in <0 days  |

* Note: for those with long validity periods, it is likely that most of the time the highlight number might be “0” 

    * Design consideration: a different UI for those items than the “regular” highlight card (so that don’t see 5 
    

2. **Fleet highlights as quick filters** 

* When user clicks on highlight 1, to show list of vehicles with Approval Status = pending information, and Vehicle Status = “active” or “suspended” 

    * When user clicks on highlight 2, to show list of vehicles with Approval Status = pending approval, and Vehicle Status = “active” or “suspended” 
    * And so on
    
* When using fleet highlights as quick filters, it should override any other search/query/filters previously applied  

3. **Permissions to view fleet highlights**

1. Master & Junior System Admin
2. Any tenant staff with permission to “view vehicle - all details” or “view vehicle - except cost” 

    1. No difference in what both permissions see with regards to fleet highlights – difference lies in details page; see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-606</custom> 
    2. Permissions to “view vehicle - all details” and “view vehicle - except cost” are exclusive i.e. one staff can only have either permission, not both
    3. All staff with access to the fleet sub-module should have either view permission as the most basic level of permission
    

4. **Design requests**

* All highlights visible without scrolling/having to click any additional button 

    * Unless the number in the highlight is zero – can consider hiding it (e.g. have a “see more” button to reveal hidden highlights” with 0 count) 
    
* Each highlight to be more succinct 

    * Fewer words 
    
        * Shorter titles 
        * No need for the “view xxxx” prompt – just visually make the highlight look like a clickable button so it’s intuitive for users to know that “hey, I can click on this” 
        
            * To also consider highlighting the highlight that is chosen, so more obvious for users that they’ve clicked on it 
            
        
    * Take up less space per highlight 
    
        * While yes, need to accommodate the title text, main thing of the highlight is the number count 
        
    
* Example reference visuals (concept of highlights: a mini dashboard of to-dos at the top of the listing page) 

    ![](blob:https://media.staging.atl-paas.net/?type=file&localId=null&id=cdc7ec41-ca69-4aaf-b967-8b718716b233&&collection=&height=458&occurrenceKey=null&width=723&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)

    ![](blob:https://media.staging.atl-paas.net/?type=file&localId=null&id=e4be7d3b-be87-4a8a-9a3c-f20482341520&&collection=&height=460&occurrenceKey=null&width=709&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)

    



---

**Acceptance Criteria**

* View fleet highlights on the fleet listing page 
* Count and filter vehicle in fleet highlights if Vehicle Status = “active” or “suspended”
* Use fleet highlights as a quick filter that overrides any pre-applied search/filter/query before clicking on the highlight 
* All above features are bug-free 
* All below test cases pass 

| **S/N** | **Condition** | **Action** | **Expected Outcome** | **Permission Required** |
| --- | --- | --- | --- | --- |
| 1.0 | Driver = blank for X number of vehicles  | Click on highlight 1: unassigned vehicles | See X + Y + Z vehicles in fleet listing table | Master & Junior System Admin Any tenant staff with permission to view vehicles  |
| 1.1 | Assigned driver currently on approved leave for Y number of vehicles  |
| 1.2 | Assigned driver no longer an active employee for Z number of vehicles |
| 2.0 | COE Expiry Date in 90 days or less for X number of vehicles  | Click on highlight 2: COE Expiry Date in 90 days or less | See X vehicles in fleet listing table |
| 3.0 | VPC Expiry Date in 30 days or less for X number of vehicles  | Click on highlight 3: VPC Expiry Date in 30 days or less | See X vehicles in fleet listing table |
| 4.0 | Any Permit Expiry Date in 30 days or less for X number of vehicles | Click on highlight 3: any Permit Expiry Date in 30 days or less | See X vehicles in fleet listing table |
| 5.0 | Fire Extinguisher Expiry Date in 30 days or less for X number of vehicles | Click on highlight 3: Fire Extinguisher Expiry Date in 30 days or less | See X vehicles in fleet listing table |
| 6.0 | First Aid Kit Expiry Date in 30 days or less for X number of vehicles | Click on highlight 3: First Aid Kit Expiry Date in 30 days or less | See X vehicles in fleet listing table |
| 7.0  | No search/ filter/ query applied  | Select highlight 1  | Fleet table listing displays results of unassigned vehicles   |
| 7.1 | Apply random search/ filter/ query criteria |
| 8.0 | No search/ filter/ query applied  | Select highlight 2 | Fleet table listing display results of fleet with COE expiration date in 90 days or less |
| 8.1 | Apply random search/ filter/ query criteria |
| 9.0 | - | Conduct test cases 1.0 -8.1 | Fail all test cases | Any tenant staff without permission to view vehicle |

---

## MOVE-649 · [x] Vehicle Change History 

*Story · To Define Tasks · updated 2026-06-09*

**User Story**  
As an Operations staff, I want to view change history on the vehicle details page so that I can keep track of edits made to the vehicles that I work with.  

**Business Requirements**

1. **Capture all actions and edits in change history**

1. Time and date of change
2. Name of user who made the change 
3. Field edited = name of field edited
4. Previous input = previous input of field edited
5. New input = new input of field edited 

* Note: when there is a change in Vehicle Status or Approval Status, it should also be captured in the change history 

    * Field edited = “Vehicle Status” or “Approval Status”
    

| **Type of Change** | **“Field Edited”** | **“Previous input”**  | **“New Input”** | **Remarks** |
| --- | --- | --- | --- | --- |
| Create new vehicle, save without approval | Vehicle Status  | - | Active | - |
| Approval Status | - | Pending Information | - |
| Create new vehicle, send for approval straightaway (“skip” the save without approval step) | Vehicle Status  | - | Active | - |
| Approval Status | - | Pending Approval | - |
| Send vehicle for approval after save without approval  | Approval Status | Pending Information | Pending Approval  | - |
| Approve vehicle  | Approval Status | Pending Approval  | Approved | - |
| Reject vehicle | Approval Status | Pending Approval  | Rejected | - |
| Reason for Rejection | - | _User’s input for reason for rejection_ | - |
| Suspend vehicle | Vehicle Status | Active | Suspended | If vehicle suspension is automatic, then name of user who made the change = name of user who suspended sub-contractor  |
| Reason for Suspension | - | _User’s input for reason for suspension_ | If vehicle suspension is automatic, then no reason for suspension |
| Unsuspend vehicle | Vehicle Status | Suspended | Active | If vehicle unsuspension is automatic, then name of user who made the change = name of user who unsuspended sub-contractor  |
| Reason for Suspension | _User’s input for reason for suspension_ | - | - |
| Deactivate vehicle | Vehicle Status | Active/suspended | Deactivated  | If vehicle deactivation is automatic, then name of user who made the change = name of user who deactivated sub-contractor  |
| Reason for Deactivation | - | _User’s input for reason for deactivation_ | If vehicle deactivation  is automatic, then no reason for deactivation |
| Edit rejected vehicle  Example: Edited Insurance Premium from “$100 per month” to “$1,000 per year”  Send for approval again | Insurance Premium | $100 per month | $1,000 per year | - |
| Approval Status | Rejected | Pending Approval | - |
| Edit approved vehicle  Example:  Edited Fire Extinguisher Expiry Date from “1 Jan 2025” to “1 Jan 2027” During the same edit session, also changed Road tAX Expiry Date from “31 Jan 2025” to “31 Jan 2026”  Input Remarks, which was previously blank | Fire Extinguisher Expiry Date | 1 Jan 2025 | 1 Jan 2027 | - |
| Road Tax Expiry Date | 31 Jan 2025 | 31 Jan 2026 | - |
| Remarks | - | Bus has two doors  | - |

| **Scenario** | **Field edited** | **Previous input** | **New input** | **Remarks** |
| --- | --- | --- | --- | --- |
| Create vehicle \[xx\] is valid Save without approval/ send for approval | Vehicle Status | - | Active |  |
| Approval Status | - | Pending information/ pending approval | Depending on whether save without approval or send for approval |
| Create vehicle \[xx\] is expired Save without approval/ send for approval | Vehicle Status | - | Suspended |  |
| Reason for Suspension | - | Expired \[xx\] | Auto-filled when user saves without approval/ sends for approval |
| Approval Status | - | Pending information/ pending approval | Depending on whether save without approval or send for approval |
| Edit vehicle Change \[xx\] Expiry Date status from “pending information” to “expired” | Vehicle Status | Active | Suspended |  |
| Reason for Suspension | - | Expired \[xx\] | Auto-filled when user saves edits  |
| \[xx\] Expiry Date passes | Vehicle Status | Active | Suspended |  |
| Reason for Suspension | - | Expired \[xx\] | Auto-filled when Vehicle Status changes due to expired status  |

* \[xx\] refers to the different expiry date-type fields in the fleet sub-module, for reference :

    * Road tax expiry date (under basic information) 
    * Fire extinguisher expiry date (under in-vehicle equipment)
    * Certificate of entitlement expiry date (under certifications & permits)
    * Vehicle parking certificate expiry date (under certifications & permits)
    * Vehicle permit expiry date (under certifications & permits)
    

2. **Apply search/filter/query to change history**

| **Query type** | **Label** | **Remarks** |
| --- | --- | --- |
| Search bar | Previous input New input  | Full-text search |
| Filter | User (multi-select dropdown with auto-complete search) Field edited ((multi-select dropdown with auto-complete search) | Multi-select dropdown with auto-complete search  |
| Date range picker | Date of change    | - |

3. **Permissions to view vehicle change history**

1. Master & Junior System Admin
2. Any tenant staff with permission to “view vehicle - all details” or “view vehicle - except cost” 

    1. No difference in what both permissions see with regards to vehicle change history – difference lies in details page; see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-606</custom> 
    2. Permissions to “view vehicle - all details” and “view vehicle - except cost” are exclusive i.e. one staff can only have either permission, not both
    3. All staff with access to the fleet sub-module should have either view permission as the most basic level of permission
    

---

**Acceptance Criteria**

* View change history for each vehicle 
* View all edits, including change to Vehicle Status and Approval Status, captured in vehicle change history 
* Apply search/filter/query to vehicle change history  
* All above features are bug-free 
* All below test cases pass   

| **S/N** | **Condition** | **Action** | **Expected Outcome** |
| --- | --- | --- | --- |
| 1.0 | Vehicle Status = “active” | Suspend vehicle | Capture in change history:  Field edited = status  
Previous input = active  
New input = suspended + Field edited = reason for suspension  
Previous input = -  
New input = \[input reason for suspension\] |
| 2.0 | Vehicle Status = “active” | Deactivate vehicle | Capture in change history:  Field edited = status  
Previous input = active  
New input = deactivated + Field edited = reason for deactivation  
Previous input = -  
New input = \[input reason for deactivation\] |
| 3.0 | Vehicle Status = “suspended” | Deactivate vehicle | Capture in change history:  Field edited = status  
Previous input = suspended  
New input = deactivated + Field edited = reason for deactivation  
Previous input = -  
New input = \[input reason for deactivation\] |
| 4.0 | Vehicle Status = “suspended” | Unsuspend vehicle | Capture in change history:  Field edited = status  
Previous input = suspended  
New input = active |
| 5.0 | - | Edit vehicle and save edits  | Capture edit in change history |
| 6.0 | - | Edit vehicle and cancel without saving | Edits not recorded in change history |

---

## MOVE-665 · Vehicle Fields: Basic Information 

*Story · Done · updated 2025-02-06*

Contributes to main ticket: <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-600</custom> 

|  | **Label** | **Field Type** | **Validation** | **Fleet Owner = tenant** | **Fleet Owner =/= tenant** | **Remarks** |
| --- | --- | --- | --- | --- | --- | --- |
| **Create Flow** | **Approve Flow** | **Create Flow** | **Approve Flow** |
| --- | --- | --- | --- |
| 1 | Fleet Owner | Select dropdown | - | Required | Required | Required | Required | Auto-complete search Options = list of sub-contractors  Must have input before other fields are enabled for input  I.e. all fields disabled until Fleet Owner is selected  See note 1 at bottom of MOVE-600 on design considerations |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | Chassis Number | Input | Exactly 17 characters  | Required | Required | Optional | Optional | Error message if input is not 17 characters  For **Fleet Owner = tenant**, all subsequent fields disabled until input unique Chassis Number I.e. all other fields disabled until Chassis Number filled Prevent duplication check (see BR #6 of MOVE-600) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 | Vehicle Licence Plate  | Input | - | Required | Required | Required | Required | Contributes to Vehicle Code (field 5) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4 | Country of Registration | Select dropdown | - | Required | Required | Required | Required | Default auto-fill = Fleet Owner’s Country of Operation Contributes to Vehicle Code (field 5) \[Future MVP\] additional field to provide state/ province/ district of registration, depending on country  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5 | Vehicle Code | Input | Format:  First 3 characters of Fleet Owner’s Company Name Last 4 characters of Fleet Owner’s UEN Vehicle Licence Plate  Country of Registration (ISO alpha-2 country code)  Example: WES153R-PC1234X-SG | - | - | - | - | Auto-populated Not editable  If Fleet Owner no UEN input yet, to use “UENX” as placeholder  Automatically update Vehicle Code when Fleet Owner’s UEN is updated and saved Prevent duplication check (see BR #6 of MOVE-600)  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 6 | Vehicle Type | Select dropdown | - | Required | Required | Required | Required | Options = bus, lorry, van, car, others If select others, prompt user to manually input vehicle type name  When save new vehicle, add manual input as a new dropdown option for this tenant only (i.e. user can add and save new vehicle type) Default auto-fill = bus |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 7 | Passenger Capacity | Input | Accept number integers only, up to 2 digits  | Required | Required | Required | Required | - |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 8 | Default Driver  | Select dropdown | Able to select only one default driver per vehicle  | Optional | Optional | Optional | Optional | Auto-complete search If **Fleet Owner = tenant**  Options from list of own drivers  & status = “active”  If **Fleet Owner =/= tenant**  Option from list of sub-contractor drivers  & status = “active”  & Fleet Owner = selected fleet owner in field 1  If more than one fleet owner selected in field 1, then to show all drivers from all selected fleet owners  E.g. in Fleet Owner field: selected ABC Tours & XYZ Buses  Then in Default Driver field, to show options for all drivers under fleet owners ABC Tours & XYZ Buses ~~Allow creation of new sub-contractor driver (see BR #2 of MOVE-600)~~  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 9 | Purchase Date | Date picker  | Format: month & year (e.g. Jan 2024)  Not allowed to select future date  | Required | Required | Optional | Optional | - |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 10 | Diesel Tag Number | Input | - | Optional | ~~Required~~  
Optional | Optional | Optional | - |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 11 | Diesel Tag Pin | Input | - | Optional | ~~Required~~  
Optional | Optional | Optional | **\[Scope Buffer\]**  
\- When user edits the Diesel Tag Number, the Diesel Tag Pin should automatically be cleared blank. This ensure that the pin is updated accordingly |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 12 | Remarks  | Input | Max 100 characters | Optional | Optional | Optional | Optional | - |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

---

## MOVE-666 · Vehicle Fields: In-vehicle Equipment

*Story · Done · updated 2025-01-24*

Contributes to main ticket: <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-600</custom> 

|  | **Label** | **Field Type** | **Validation** | **Fleet Owner = tenant** | **Fleet Owner =/= tenant** | **Remarks** |
| --- | --- | --- | --- | --- | --- | --- |
| **Create Flow** | **Approve Flow** | **Create Flow** | **Approve Flow** |
| --- | --- | --- | --- |
| 1 | CCTV | Radio | - | Optional | Required | Optional | Required | Options = yes, no Default blank |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SIM card ICCID number- input | Appear only if select yes  | Optional | Optional | Optional | Optional | - |
| 2 | GPS | Radio | - | Optional | Required | Optional | Required | Options = yes, no Default blank |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 | Safety Belt Check | ~~Switch~~ Checkbox | - | Optional | Required | Optional | Required | Default blank Checkbox must be selected for approve flow  Purpose: for user to verify that safety belt check has been completed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4 | Fire Extinguisher Expiry Date  | Date picker | Not allowed to select past date | Optional | Required | Optional | Required | - |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5 | First Aid Kit Expiry Date | Date picker  | Not allowed to select past date  | Optional | Required | Optional | Required | - |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 6 | On-board Unit Number | Input | Accept numbers only Exactly 10 digits | Optional | Required | Optional | Optional | Error message if input is not 10 digits  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 7 | Electronic Display System | Radio | - | Optional | Optional | Optional | Optional | Options = yes, no Default blank |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 9 | Speaker System  | Radio | - | Optional | Optional | Optional | Optional | Options = yes, no Default blank |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

---

## MOVE-667 · Vehicle Fields: Certificates & Permits (show only if Fleet Owner = tenant)

*Story · Done · updated 2025-02-27*

Contributes to main ticket: <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-600</custom> 

| **Label** | **Field Type** | **Validation** | **Create Flow** | **Approve Flow** | **Remarks** |
| --- | --- | --- | --- | --- | --- |
| Certificate of Entitlement (COE) Number | Input |  - | Optional | Optional | - |
| Certificate of Entitlement (COE) Expiry Date | Date picker | Not allowed to select past date | Required | Required | - |
| Vehicle Parking Certificate Number | Input | - | Required | Required | - |
| Vehicle Parking Certificate Expiry Date | Date picker | Not allowed to select past date | Required | Required | - |
| Assigned Carpark | Carpark address - input | - | Required | Required | - |
| Carpark number - input | - | Required | Required | - |
| Insurance Provider | Input | - | Required | Required | - |
| Insurance Policy Number | Input | - | Required | Required | - |
| Vehicle Permits | Permit type - select dropdown | - | Optional | Optional | Auto-complete search Options = ~~Malaysia, Jurong Island, others~~  ASEAN Public Service Vehicle Permit Bas Persiaran Malaysia Vehicle Entry Permit Singapore Tourism Board License Others If select others, prompt user to manually input permit type name  When save new vehicle, add manual input as a new dropdown option for this tenant only (i.e. user can add and save new permit type) Able to add more than one permit per vehicle |
| Permit expiry date - date picker | Not allowed to select past date  | Optional | Optional | Prompt one expiry date for every permit type selected  |

---

## MOVE-668 · Vehicle Fields: Specifications (show only if Fleet Owner = tenant)

*Story · Done · updated 2025-02-17*

Contributes to main ticket: <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-600</custom> 

| **Label** | **Field Type** | **Validation** | **Create Flow** | **Approve Flow** | **Remarks** |
| --- | --- | --- | --- | --- | --- |
| Manufacturing Year | Year picker | Not allowed to select future year  | Optional | Optional | Auto-fill with current year  |
| Vehicle Make | Select dropdown | - | Optional | Optional | Auto-complete search Refer to the following list  If select others, prompt user to manually input vehicle make name  When save new vehicle, add manual input as a new dropdown option for this tenant only (i.e. user can add and save new vehicle make) |
| Vehicle Model | Select dropdown | - | Optional | Optional | Auto-complete search Options = based on selected Vehicle Make (field 2) Refer to the follwing list  If select others, prompt user to manually input vehicle model name  When save new vehicle, add manual input as a new dropdown option for this tenant only (i.e. user can add and save new vehicle model) \*issue of repeated models but named differently  |
| Fuel Type | Select dropdown | - | Optional | Optional | Options = Diesel Electric Diesel-electric Petrol Petrol-electric |
| Unladen Weight | Input | Accept number integers only | Optional | Optional | Unit: kg |
| Maximum Laden Weight | Input | Accept number integers only | Optional | Optional | Unit: kg |
| Height | Input | Accept numbers only, with 2 decimal places | Optional | Optional | Unit: meters (m)  |
| Battery Model | Input | - | Optional | Optional | - |

---

## MOVE-669 · Vehicle Fields: Financial Data (show only if Fleet Owner = tenant)

*Story · Done · updated 2025-01-24*

* Contributes to main ticket: <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-600</custom> 
* Note that viewing and editing of fields in this section/tab is limited to those with the specific permission (see <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-601</custom> and <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-606</custom> )

| **Label** | **Field Type** | **Validation** | **Create Flow** | **Approve Flow** | **Remarks** |
| --- | --- | --- | --- | --- | --- |
| Open Market Value | Input |  Accept numbers only, with 2 decimal places  | Required | Required | Unit: $ Use comma separator for every thousand/ hundred thousand (e.g. $1,111,111.00) |
| Quota Premium Price | Input | Accept numbers only, with 2 decimal places  | Required | Required | Unit: $ Use comma separator for every thousand/ hundred thousand (e.g. $1,111,111.00) |
| Vehicle Tax | Input | Accept numbers only, with 2 decimal places  | Required | Required | Unit: $ Use comma separator for every thousand/ hundred thousand (e.g. $1,111,111.00) |
| Insurance Premium | Price - input | Accept numbers only, with 2 decimal places  | Required | Required | Unit: $ Use comma separator for every thousand/ hundred thousand (e.g. $1,111,111.00) |
| Payment plan - select dropdown | - | Required | Required | Options = per month, per year  Default input = per year  |
| Registration Date | Date picker | Not allowed to select future date  | Required | Required | - |

---

## MOVE-670 · Approve or Reject Vehicle

*Story · Done · updated 2025-03-12*

**User Story**

As an Operations staff, I want to be able to approve or reject vehicles so that only verified vehicles are included in active operations.  

**Business Requirements**

1. **Approve or reject vehicle**

* Able to approve/reject vehicle when

    * Approval Status = “pending approval”
    * Vehicle Status = “active” or “suspended” 
    
* Able to access approve/reject action from

    * Vehicle details drawer
    * Vehicle details page 
    
* Note: approval/rejection of vehicle has no impact on its Vehicle Status

| **Action** | **Confirmation** | **Approval Status change** | **Remarks** |
| --- | --- | --- | --- |
| Approve | Header: “Approve \[vehicle code\]” Body - if all expiry date-type fields are valid:  
”Once approved, you will be able to continue processing payments to \[fleet owner\].   
To proceed, please select \[action\].” Body - if any expiry date-type fields are expired:  
“Once approved, you will be able to continue processing payments to \[fleet owner\].   
However, as \[vehicle code\] has an expired \[xx\], vehicle will remain as suspended after approving. You will not be able to assign trips to \[vehicle code\] until it has a valid \[xx\].   
To proceed, please select \[action\].”  User able to select cancel | “Approved” | Once approved, no need to re-approve vehicle with every edit  I.e. “approved” is the final Approval Status for vehicles (no further change to Approval Status after that)  |
| Reject | User must provide Reason for Rejection before able to confirm rejection Header: “Reject \[vehicle code\]”  Body:   
”Payments for \[fleet owner\] will not be processed until \[vehicle code\] is approved.   
To proceed, please provide the reason for rejection below.”  User able to select cancel  | “Rejected”  | After confirming rejection, the Reason for Rejection field should be shown on the vehicle details page & drawer as long as Approval Status = “rejected” Once rejected, user can edit and save without approval, or send for approval Same user flow and logic as per <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-601</custom>   |

2. **Capture approval/rejection in vehicle change history**

* See <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-649</custom> 

| **Action selected** | **Field edited** | **Previous input** | **New input** |
| --- | --- | --- | --- |
| Approve | Approval Status | Pending approval | Approved |
| Reject | Approval Status | Pending approval | Rejected |
| Reason for Rejection | - | _Whatever user inputs as reason for rejection_ |

3. **Permissions allowed to approve/reject vehicle**

1. Master & Junior System Admin
2. Any tenant staff with permission to “approve vehicle” 

    1. Staff should not be allowed to approve vehicles that they created, even if they have the permission to “approve vehicle” 
    

---

**Acceptance Criteria**

* Only vehicles with Approval Status = “pending approval”, and Vehicle Status = “active” or “suspended”, can be approved or rejected
* Vehicles can be approved or rejected from the vehicle details drawer & page 
* Vehicles cannot be approved by the same user who created it 
* Approved vehicles have the Approval Status = “approved”
* Rejected vehicles have the Approval Status = “rejected”
* Require user to provide Reason for Rejection before user is allowed to confirm rejection
* View approval and rejection record in vehicle’s change history 
* Able to approve vehicle if user given permission to “approve vehicle”, and user did not create the vehicle
* All above features are bug-free 
* All below test cases pass

---

## MOVE-726 · [Add. Req] Allow User to Customise and Save View of Listing Table

*Story · To Define Tasks · updated 2025-01-24*

* Selective hiding of columns, with specific columns un-hidable
* Drag-and-drop
* Store column hiding and ordering configurations

    * On local device
    * On cloud per user
    

‌

\[Product\] propose: MVP 1 scope buffer

---

## MOVE-727 · [Add. Req] Fleet details Type-to-search fields

*Story · To Define Tasks · updated 2025-01-24*

Include a text box, when type, show a list of fields matching query word, and when select, quickscroll to that field  
  
\[Product\] propose: MVP 1 scope buffer

---

## MOVE-750 · [Add. Req] Fleet Hightlight Cards - Customise Cards to Display/Hide/Prioritise

*Story · To Define Tasks · updated 2025-01-24*

Propose: not needed for MVP 1 

To consider granularity of managing roles/permissions and highlights if implement this

---

## MOVE-751 · [Add. Req] Create Vehicle Page - Currency Dropdown

*Story · To Define Tasks · updated 2025-01-24*

Propose: not needed for MVP 1

---

## MOVE-779 · [Add. Req] Diesel Tag Dependency on Fuel Type

*Story · To Define Tasks · updated 2025-01-24*

**Context**

Diesel Tag Number & Diesel Tag PIN are only applicable to vehicles that use diesel. Hence, it is ideal if the diesel tag fields only appear for the relevant vehicles.   

**Business Requirements**

| **Label** | **Validation** | **Required for create flow** | **Required for approve flow** | **Remarks** |
| --- | --- | --- | --- | --- |
| Diesel Tag Number | Appear only if Fuel Type = “diesel” or “diesel-electric”  | Optional | Required (if fields appear) | Information architecture To house under “specifications” section, appear below Fuel Type  Keep from current implementation : Diesel Tag PIN auto-clear if Diesel Tag Number is edited |
| Diesel Tag PIN |

**Other Information**

* Link to original related tickets, for reference 

    * <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-665</custom> (see rows #10 & #11)
    * <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-668</custom> (see row #4)
    
* Low priority (MVP 1 scope buffer): since current implementation is usable (Diesel Tag Number & PIN fields are optional for create/approve flow)

---

## MOVE-780 · [Add. Req] New Basic Information Field: Road Tax Expiry Date

*Story · Done · updated 2026-03-18*

**Context**

In Singapore, all vehicles require a valid road tax to legally drive on the road. In current implementation, we ask for the road tax document to be uploaded, but there is no field to extract and track the road tax validity (which is valid for 6 or 12 months).   
Additionally, we want to allow selection of past date, indicating an expired road tax. This will give us a record of vehicles with expired road tax (so we know when a vehicle is not fit for active operations), and not allow assignment of trips to those vehicles.   
   
 

**Business Requirements**

**Add new Road Tax Expiry Date field** 

* Requirements apply to both own and sub-contractor vehicles
* Road Tax Expiry Date field can appear under basic information section, after Passenger Capacity (see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-665</custom>, row #7) 
* Product preference for implementation option #1 as it feels less clunky and also feels more easily applied to other contexts e.g. sub-contractor driver vocational licence (where the licence type has to be selected first, rather than just straightaway providing expiry date input) 

    * _To discuss with design & FE on UX, technical feasibility & effort_ 
    * \[Update\] have decided on implementation option 1
    

| **Implementation option** | **Field type** | **Validation** | **Required for create flow** | **Required for approve flow** | **Remarks** |
| --- | --- | --- | --- | --- | --- |
| #1 | Expiry date - date picker | Allow selection of any date (past, today, future)  Option within date picker (e.g. at bottom of calendar?) to select “pending information”  | Required | Required (unable to accept “pending information”)  | Main desired outcome : clear UX for user to know they are allowed to select a date OR “pending information” (and not just rely on system validation to impose the restriction) Open to other implementation suggestions to achieve same outcome  |
| Status - auto-populated tag | Appears beside/below the expiry date field when expiry date has input If select “pending information”, field status = “pending”  If select today or future date, field status = “valid” If select past date, field status = “expired”  Auto-change from “valid” to “expired” once expiry date has passed  | - | - | Impacts Vehicle Status when user saves without approval/send for approval (see <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-792</custom> ) |
| ~~#2~~ | ~~Status - select dropdown~~ | ~~-~~ | ~~Required~~ | ~~Required (unable to accept “pending information”)~~  | ~~Options: valid, expired, pending information (in that order)~~  ~~No default input~~  ~~Impacts Vehicle Status when user saves without approval/send for approval (see BR #2)~~ |
| ~~Expiry date - date picker~~ | ~~Appears only if status = “valid” or “expired”~~  ~~If status = “valid”, able to select only today or future date~~ ~~If status = “expired”, able to select only past date~~  | ~~Required (if field appears)~~ | ~~Required~~  |  ~~-~~ |

  
**Other Information**

* Impacted tickets:

    * Create vehicle: <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-600</custom> 
    * Edit vehicle: <custom data-type="smartlink" data-id="id-3">https://westpoint.atlassian.net/browse/MOVE-601</custom> 
    * Vehicle details: <custom data-type="smartlink" data-id="id-4">https://westpoint.atlassian.net/browse/MOVE-606</custom> 
    
* High priority: should probably be implemented on create vehicle page & vehicle details page, before devs start working on edit page?

---

## MOVE-781 · [Add. Req] New Basic Information Field: Bus Check Completion

*Story · Done · updated 2025-03-12*

**Context**

As part of best practices when it comes to managing sub-contractors, the ops team conducts in-person checks of the external condition of sub-contractor vehicles to ensure that it meets the required standards. For Westpoint, this is a required check for all sub-contractor vehicles - ideally before the vehicle is assigned any trips, but if not able to (e.g. last minute replacements), then at the next soonest possibility.   
The new field will help the ops team track which sub-contractor vehicle has completed the mandatory bus check.   

**Business Requirements**

**Add new Bus Check field** 

* Bus Check field can appear under basic information section, perhaps after new Road Tax Expiry Date field (see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-780</custom> )
* Field type = checkbox

    * Default = blank (not selected) 
    
* For own vehicles: optional for create & approve flow
* For sub-contractor vehicles: optional for create flow, required for approve flow

    * Required i.e. checkbox has to be selected 
    
* Display on details page/drawer: 

    * Select checkbox - display “completed”
    * No selection - display “pending”
    

  
**Other Information**

* Impacted tickets:

    * Create vehicle: <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-600</custom>
    
        * Basic information: <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-665</custom> 
        
    * Edit vehicle: <custom data-type="smartlink" data-id="id-3">https://westpoint.atlassian.net/browse/MOVE-601</custom>
    * Vehicle details: <custom data-type="smartlink" data-id="id-4">https://westpoint.atlassian.net/browse/MOVE-606</custom> 
    
* High priority: should probably be implemented on create vehicle page & vehicle details page, before devs start working on edit page?

---

## MOVE-782 · [Add. Req] Adjust Field: Fire Extinguisher Expiry Date

*Story · Done · updated 2026-03-18*

**Context**

In Singapore, all vehicles with passenger capacity ≥ 6 require a valid fire extinguisher to legally drive on the road.   
In current implementation, Fire Extinguisher Expiry Date is a required field for approve flow, but we only allow selection of today/future date.   
We would like to have a record of vehicles with expired fire extinguishers (so we know when a vehicle is not fit for active operations), and not allow assignment of trips to those vehicles.  
 

**Business Requirements**

**Adjust Fire Extinguisher Expiry Date field** 

* Requirements apply to both own and sub-contractor vehicles
* Product preference for implementation option #1 as it feels less clunky and also feels more easily applied to other contexts e.g. sub-contractor driver vocational licence (where the licence type has to be selected first, rather than just straightaway providing expiry date input) 

    * _To discuss with design & FE on UX, technical feasibility & effort_ 
    * _Update: have decided to go with implementation option 1_
    

| **Implementation option** | **Field type** | **Validation** | **Required for create flow** | **Required for approve flow** | **Remarks** |
| --- | --- | --- | --- | --- | --- |
| #1 | Expiry date - date picker | Allow selection of any date (past, today, future)  Option within date picker (e.g. at bottom of calendar?) to select “pending information”  | Required | Required (unable to accept “pending information”)  | Main desired outcome : clear UX for user to know they are allowed to select a date OR “pending information” (and not just rely on system validation to impose the restriction) Open to other implementation suggestions to achieve same outcome  |
| Status - auto-populated tag | Appears beside/below the expiry date field when expiry date has input If select “pending information”, field status = “pending”  If select today or future date, field status = “valid” If select past date, field status = “expired”  Auto-change from “valid” to “expired” once expiry date has passed  | - | - | Impacts Vehicle Status when user saves without approval/send for approval (see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-792</custom> ) |
| ~~#2~~ | ~~Status - select dropdown~~ | ~~-~~ | ~~Required~~ | ~~Required (unable to accept “pending information”)~~  | ~~Options: valid, expired, pending information (in that order)~~  ~~No default input~~  ~~Impacts Vehicle Status when user saves without approval/send for approval (see BR #2)~~ |
| ~~Expiry date - date picker~~ | ~~Appears only if status = “valid” or “expired”~~  ~~If status = “valid”, able to select only today or future date~~ ~~If status = “expired”, able to select only past date~~  | ~~Required (if field appears)~~ | ~~Required~~  |  ~~-~~ |

  
**Other Information**

* Impacted tickets:

    * Create vehicle: <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-600</custom> 
    
        * In-vehicle equipment: <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-666</custom> 
        
    * Edit vehicle: <custom data-type="smartlink" data-id="id-3">https://westpoint.atlassian.net/browse/MOVE-601</custom> 
    
* High priority: should probably be implemented on create vehicle page, before devs start working on edit page?

---

## MOVE-783 · [Add. Req] Adjust Field: First Aid Kit

*Story · Done · updated 2025-03-12*

**Context**

While any commercial vehicle with passenger capacity ≥ 6 is required to have a first aid kit in good working condition, items within a single first aid kit can have different expiry dates.   
In current implementation, we require users to input a single first aid kit expiry date for approval of vehicle, which will likely lead to confusion among users and/or inaccurate information.   
We still want to keep a record of whether the vehicle has a first aid kit, while minimising complexity for this field (at least in MVP 1); based on operational context and experience, the first aid kit is not as essential/important as a working fire extinguisher.   

**Business Requirements**

**Adjust First Aid Kit field** 

* Requirements apply to both own and sub-contractor vehicles
* Field type = radio

    * Options = yes, no 
    * Default = blank (none selected) 
    
* Optional for create flow
* Required for approve flow 
* Display on details page/drawer: 

    * Select “yes” - display “available”
    * Select “no” - display “not available”
    * No selection - display “pending” 
    

  
**Other Information**

* Impacted tickets:

    * Create vehicle: <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-600</custom>
    
        * In-vehicle equipment: <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-666</custom> 
        
    * Edit vehicle: <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-601</custom>
    * Vehicle details: <custom data-type="smartlink" data-id="id-3">https://westpoint.atlassian.net/browse/MOVE-606</custom> 
    
* High priority: should probably be implemented on create vehicle page & vehicle details page, before devs start working on edit page?

---

## MOVE-784 · [Add. Req] Fire Extinguisher Expiry Date Dependency on Passenger Capacity

*Story · To Define Tasks · updated 2025-01-24*

**Context**

In Singapore, having a fire extinguisher on-board is only mandatory for vehicles with passenger capacity ≥ 6.   
in current implementation, the Fire Extinguisher Expiry Date field is required for all vehicles. If tenant has vehicles with passenger capacity < 6, then should allow Fire Extinguisher Expiry Date field to be optional.   

**Business Requirements**

**Fire Extinguisher Expiry Date field optional if Passenger Capacity < 6** 

* Requirements apply to both own and sub-contractor vehicles 
* If Passenger Capacity ≥ 6, Fire Extinguisher Expiry Date is required for approve/create flow (details of requirements as per <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-782</custom> )
* If Passenger Capacity < 6, Fire Extinguisher Expiry Date is optional for approve/create flow 
* Note: since Passenger Capacity is implemented as required for create/approve flow (no change), there would definitely be input for Passenger Capacity for all vehicles saved

  
**Other Information**

* Impacted tickets:

    * Create vehicle: <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-600</custom>
    * Edit vehicle: <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-601</custom>
    
* Low priority: not required for MVP 1 since Westpoint’s vehicles all have passenger capacity ≥ 6

---

## MOVE-786 · [KIV] [Add. Req] Auto-unassign Driver from Vehicle when Assigned to Multiple Vehicles 

*Story · To Define Tasks · updated 2025-02-06*

**Context**

Each driver should only be assigned to one vehicle at once, since realistically each driver can only drive one vehicle at once.   
In current implementation, there is no limit on how many vehicles each driver can be assigned to, which increases the room for human error.   

**Business Requirements**

**Prevent same driver from being assigned to multiple vehicles**

* Scenario: driver A has already been assigned to vehicle A. Now editing vehicle B, user selects driver A as the assigned driver
* User to receive a prompt upon selecting driver A when editing vehicle B: 

    *   "\[Driver A's name\] was previously assigned to \[vehicle A’s vehicle code\]. Assigning \[driver A's name\] to this vehicle will automatically unassign the driver from \[vehicle A’s vehicle code\].   
      To proceed, please select \[action\]."
    
* If user proceeds with assigning driver A to vehicle B, driver A should be auto-unassigned from vehicle A 

  
**Other Information**

* Impacted tickets:

    * Create vehicle: <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-600</custom>
    * Edit vehicle: <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-601</custom>
    
* Medium priority: since as at sprint 8, have not implemented anything to do with selection of driver assignment of vehicles (other than having a basic dropdown with dummy driver options)

---

## MOVE-787 · [Add. Req] New Basic Information Field: Nearest Carpark of Selected Driver

*Story · To Define Tasks · updated 2025-01-24*

**Context**

On own drivers sub-module, there will be information about which carpark is nearest to each driver based on driver’s home address. It will be good to have the driver’s nearest carpark information as a reference when assigning driver to a vehicle on the fleet sub-module. This will inform ops team whether any action is required to ensure that the driver is able to easily access the assigned vehicle.   

**Business Requirements**

Add new Driver’s Nearest Carpark field 

* Requirements apply only to own vehicles 
* Pull “nearest carpark” field from own drivers sub-module, to display on create/edit own vehicle page, after user selects driver to assign to vehicle 
* Driver’s Nearest Carpark field can appear under basic information section, after Driver (see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-665</custom>, row #8) 

    * Appear only if Driver field has input 
    * If Driver = blank, Driver’s Nearest Carpark is hidden 
    

  
**Other Information**

* Impacted tickets:

    * Create vehicle: <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-600</custom>
    * Edit vehicle: <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-601</custom>
    
* Medium-low priority: good to have

---

## MOVE-788 · [Add. Req] Adjust Dropdown Options: Driver

*Story · To Define Tasks · updated 2025-01-24*

**Context**

The type of vehicle that each driver is legally allowed to drive is determined by his driving licence class – which takes into account information of the vehicle such as vehicle type, unladen weight, and passenger capacity.   
By further shortlisting the available dropdown options for driver assignment to vehicles based on these parameters, it would help tenant adhere to legal requirements as well as minimise human error.   

**Business Requirements**

* On the create/edit vehicle page, restrict driver dropdown options to those with the applicable driving licence class depending on vehicle type, unladen weight, and passenger capacity, as per the table below 

| **Vehicle type**  | **Unladen weight (kg)**  | **Passenger capacity** | **Applicable driving licence class** |
| --- | --- | --- | --- |
| Bus  | No restriction | No restriction | 4A |
| Car | ≤ 3,000 | ≤ 7 | 3, 3A, 3C, 3CA |
| Lorry | ≤ 2,500 | No restriction | 3, 3A, 4 |
| > 2,500 | No restriction | 4 |
| Truck | ≤ 2,500 | No restriction | 3, 3A, 4 |
| > 2,500 | No restriction | 4 |
| Van | ≤ 2,500 | No restriction | 3, 3A, 4 |
| > 2,500 | No restriction | 4 |
| Others  | ≤ 3,000 | ≤ 7 | 3, 3A |
| > 7,250 | No restriction | 5 |

  
**Other Information**

* Impacted tickets:

    * Create vehicle: <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-600</custom>
    * Edit vehicle: <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-601</custom>
    
* Low priority: not required for MVP 1 since Westpoint’s vehicles are all buses i.e. would only hire drivers with class 4A driving licence

---

## MOVE-789 · [Add. Req] New Fleet Highlight: Expiring Road Tax 

*Story · Done · updated 2025-03-12*

**Context**

Road Tax Expiry Date is being added as a new field for purpose of determining the validity of a vehicle for active operations (see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-780</custom> ). Hence, it is ideal that the ops team is alerted whenever there is a vehicle with expiring (or expired) road tax.   

**Business Requirements**

**Add Fleet Highlight: Road Tax Expiring ≤ 30 days**

* Highlight count should exclude vehicles with Vehicle Status = “deactivated”

    * I.e. only count in highlights if Vehicle Status = “active” or “suspended”
    
* All other requirements to follow business requirements #2 - #4 as per <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-607</custom> 

  
**Other Information**

* Impacted tickets - fleet highlights: <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-607</custom> 
* Medium priority: since as at sprint 8, have not properly implemented the highlights on FE

---

## MOVE-790 · [Add. Req] Status Tags for Expiry Date-type Fields 

*Story · Done · updated 2025-03-12*

**Context**

Expiry date-type fields refers to fields requesting for an expiry date. In the fleet sub-module, this includes the following: road tax, fire extinguisher, COE, VPC, and any vehicle permits.   
The status tags will give users a clear indication of whether the field has already expired or not, given that 

1. For road tax and fire extinguisher, we want to allow user to select any date (see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-780</custom> and <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-782</custom> ) 
2. The status of the field can change (what was once valid will become expired once the expiry date has passed) 

The status tags can also help contribute towards the logic for determining Vehicle Status (see <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-792</custom> )  

**Business Requirements**

* Road tax expiry date (under basic information) 
* Fire extinguisher expiry date (under in-vehicle equipment)
* Certificate of entitlement expiry date (under certifications & permits)
* Vehicle parking certificate expiry date (under certifications & permits)
* Vehicle permit expiry date (under certifications & permits)
* Insurance policy expiry date (under financial data) 

**Add status tags for \[xx\]** 

* For each \[xx\] field, a status tag appears beside/below the field when the field has input – on the create/edit page  

    * To also display status tags beside/below the field input on the details drawer/page 
    
* Assumption: going with implementation option 1 as per described on <custom data-type="smartlink" data-id="id-3">https://westpoint.atlassian.net/browse/MOVE-780</custom> and <custom data-type="smartlink" data-id="id-4">https://westpoint.atlassian.net/browse/MOVE-782</custom> 

| **Date input for \[xx\]**  | **Status tag** | **Remarks** |
| --- | --- | --- |
| Pending information | Pending | Applicable only to road tax & fire extinguisher Note: not implementing any change to COE, VPC, and vehicle permits (see <custom data-type="smartlink" data-id="id-5">https://westpoint.atlassian.net/browse/MOVE-667</custom> ) I.e. selection of “pending information” or “past date” as expiry date input not allowed  Based on the context of these fields, there should never be a use case where user will have to select “pending information” or “past date”  |
| Past date | Expired |
| Today, or future date | Valid | Status tag should auto change from “valid” to “expired” once date input has passed With Reason for Suspension auto-filled and displayed on details drawer/page (see <custom data-type="smartlink" data-id="id-6">https://westpoint.atlassian.net/browse/MOVE-792</custom>, BR #1, row 3)  And vice versa - status tag should change from “expired” to “valid” if date input is edited to valid date  Reason for Suspension (“expired \[xx\]”) should be auto removed  |

  
**Other Information**

* Impacted tickets:

    * Create vehicle: <custom data-type="smartlink" data-id="id-7">https://westpoint.atlassian.net/browse/MOVE-600</custom> 
    * Edit vehicle: <custom data-type="smartlink" data-id="id-8">https://westpoint.atlassian.net/browse/MOVE-601</custom> 
    * Vehicle details: <custom data-type="smartlink" data-id="id-9">https://westpoint.atlassian.net/browse/MOVE-606</custom> 
    
* High priority: should probably be implemented on create vehicle page & vehicle details page, before devs start working on edit page? 

---

**Acceptance Criteria**

* Status tag for expiry date-type fields is updated depending on user’s input on the create and edit vehicle pages 
* Status tag for expiry date-type fields is shown on the details drawer and page 
* Status tag is automatically updated from “valid” to “expired” whenever the expiry date has passed 

    * Reason for Suspension is auto-filled and displayed on the vehicle details drawer/page 
    
* Status tag is updated from “expired” to “valid” whenever the expiry date input changes from an expired to a valid date 

    * Reason for Suspension is auto-removed and not displayed on the vehicle details drawer/page

---

## MOVE-792 · [Add. Req] Changes to Vehicle Status Logic based on Status of Expiry Date-type Field

*Story · Done · updated 2025-03-12*

**Context**

Expiry date-type fields refers to fields requesting for an expiry date. In the fleet sub-module, this includes the following: road tax, fire extinguisher, COE, VPC, and any vehicle permits.   
Whenever any (at least one) of the above fields are expired, we do not want to allow that vehicle to be assigned trips; whether a vehicle can be assigned trips or not is controlled by Vehicle Status.   

**Business Requirements**

* Road tax expiry date (under basic information) 
* Fire extinguisher expiry date (under in-vehicle equipment)
* Certificate of entitlement expiry date (under certifications & permits)
* Vehicle parking certificate expiry date (under certifications & permits)
* Vehicle permit expiry date (under certifications & permits)
* Insurance policy expiry date (under financial data) 

1. **Impact of \[xx\] status on Vehicle Status**

| **Status of \[xx\]** | **Vehicle status** | **Reason for suspension** | **Remarks** |
| --- | --- | --- | --- |
| Pending | Active | - | Able to assign trips to vehicle Notes:  “Pending” status only applicable to Road Tax Expiry Date and Fire Extinguisher Expiry Date in the fleet sub-module Not applicable to COE Expiry Date, Vehicle Parking Certificate Expiry Date, and Vehicle Permit Expiry Date (these fields have no option to select “pending information”) Not allowed to send for approval when status = “pending”   |
| Valid | Active | - | Able to assign trips to vehicle |
| Expired | Suspended | Auto-fill: “expired \[xx\]” | Unable to assign trips to vehicle _\[For info\] purpose for approving vehicles with expired xx, even though suspended: to allow for processing of sub-contractor payments for trips completed (any suspended vehicles \[and drivers\] can be reviewed and managed separately as incidents/penalties to sub-contractor)_  Reason for Suspension should be displayed on details page/drawer since Vehicle Status = “suspended” “XX” dependent on which expiry date-type field(s) are expired  E.g. if it is road tax that is expired, then Reason for Suspension = “expired road tax”  Note: this is an additional scenario of “automatic suspension” (ref <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-602</custom> )  |

2. **Save vehicles with expired \[xx\]** 

* When saving vehicles with expired \[xx\], to prompt user : 

    * Header: “Save \[vehicle code\]”
    * Body:  
      “As \[vehicle code\] has an expired \[xx\], vehicle will automatically be suspended after saving. You will not be able to assign trips to \[vehicle code\] until it has a valid \[xx\].   
      To proceed, please select \[action\].” 
    * See <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-601</custom> 
    
* Or, if user is approving vehicle with expired \[xx\], to prompt user : 

    * See <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-670</custom> , BR #1, confirmation details for approve action
    

* To concatenate reasons for suspension
* Example: if both road tax & fire extinguisher are expired for the same vehicle 

    * Auto-filled reason for suspension: “expired road tax, expired fire extinguisher” 
    * Body for prompt to user:   
      “As \[vehicle code\] has an expired \[xx\] and \[xx\], vehicle will automatically be suspended after saving. You will not be able to assign trips to \[vehicle code\] until it has a valid \[xx\] and \[xx\].   
      To proceed, please select \[action\].” 
    

  
**Other Information**

* Impacted tickets:

    * Create vehicle: <custom data-type="smartlink" data-id="id-3">https://westpoint.atlassian.net/browse/MOVE-600</custom> 
    * Edit vehicle: <custom data-type="smartlink" data-id="id-4">https://westpoint.atlassian.net/browse/MOVE-601</custom> 
    * Approve vehicle: <custom data-type="smartlink" data-id="id-5">https://westpoint.atlassian.net/browse/MOVE-670</custom> 
    
* High priority: should probably be implemented on create vehicle page, before devs start working on edit page?

---

## MOVE-797 · [Feedback CR] Update Fleet Listing Columns & Search/Filter/Query

*Story · Done · updated 2025-03-12*

**Context**

While the feature to allow users to customise and save their view of listing table has been deprioritised (see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-726</custom> ), we can make some lower effort fixes to help streamline the listing information for most users in MVP 1.   

**Business Requirements**

1. **Remove columns**

* Vehicle code 
* Vehicle type 

2. **Update order of columns**

* Note: no change to sorting logic

| **Column**  | **Remarks** |
| --- | --- |
| Vehicle Licence Plate | Freeze column on left |
| Fleet Owner | Sub-contractor number should appear below sub-contractor name |
| Driver | Driver number should appear below driver name  Driver’s name should be clickable link that will open own driver/sub-contractor driver details page in a new tab |
| Passenger Capacity |  |
| Remarks | Display “-” if no remarks input  |
| Vehicle Status |  |
| Approval Status |  |
| Last Updated | Default sort, most recent on top  |
| Updated By |  |

3. **Update search/filter/query** 

| **Query type** | **Criteria** | **Remarks** |
| --- | --- | --- |
| Search bar | Vehicle Licence Plate Fleet Owner | Full-text search |
| Filter | Fleet Owner | Multi-select dropdown with auto-complete search |
| Driver | Multi-select dropdown with auto-complete search |
| Passenger Capacity | Number range  |
| Vehicle Status | Multi-select dropdown  |
| Approval Status | Multi-select dropdown |
| Date range picker | Last Updated On | - |

---

## MOVE-798 · [To Remove Ticket] [Feedback CR] Use only Vehicle Code for Prevent Duplicate Check 

*Story · Icebox · updated 2025-02-05*

**Context**

There might be cases where the same vehicle is being used by >1 fleet owner (e.g. same driver who owns his vehicle working for multiple fleet owners, rental vehicles that different fleet owners rent). In current implementation, vehicles can be created/saved only if it has unique (1) chassis number, (2) vehicle licence plate, and (3) vehicle code. However, for the abovementioned scenarios, only the vehicle code would be unique.   
Though these are fringe scenarios, and it is technically possible for system admins to help tenants create such vehicles with duplicate chassis number/licence plate – but the change now would help prevent BE issues in future.   

**Business Requirements**

1. **Disallow user to create/save vehicle with duplicate Vehicle Code**

* To check for unique Vehicle Code against all existing vehicles in tenant’s database 

    * I.e. all own and sub-contractor vehicles  
    

* Shown as either error message below Vehicle Code field

    * Or, can consider warning modal (that user has to dismiss) to accommodate longer message/convey importance of message 
    
* “Another vehicle has the same vehicle code.   
  To proceed with saving this vehicle, please deactivate the other vehicle first. Or, check that fleet owner, licence plate and country of registration have been input correctly.”

2. **Allow user to create/save vehicle with duplicate Chassis Number, but prompt user of duplicate**

* Shown as warning message below Chassis Number field – to visually differentiate form error message, since can still proceed with create/save
* “Chassis number currently in use by another vehicle. Please ensure that input is correct.” 

3. **Allow user to create/save vehicle with duplicate Vehicle Licence Plate, but prompt user of duplicate**

* Shown as warning message below Vehicle Licence Plate field – to visually differentiate form error message, since can still proceed with create/save
* “Vehicle licence plate currently in use by another vehicle. Please ensure that input is correct.”

---

## MOVE-799 · [Feedback CR] Changes to Vehicle Fields

*Story · Done · updated 2025-02-04*

**Context**

There are a few vehicle fields that require slight edits, and a few new fields to add, based on feedback from the progress check on 22 Jan 2025.   

**Business Requirement**

1. **Purchase Date**

* Current implementation: required for approve flow for sub-contractor vehicles 
* Correct implementation:

| **Vehicle owner** | **Create flow** | **Approve flow** |
| --- | --- | --- |
| Own | Required | Required |
| Sub-contractor  | Optional | Optional |

2. **Certificate of Entitlement Number**

* Current implementation: optional for create & approve flow for own vehicles 
* Updated implementation: required for create & approve flow for own vehicles 

3. **Vehicle Parking Certificate Number & Expiry Date**

* Updated implementation for label title:

    * “Vehicle Parking Certificate (VPC) Number”
    * “Vehicle Parking Certificate (VPC) Expiry Date” 
    

4. **Vehicle Permit Type**

* ASEAN Public Service Vehicle Permit
* Bas Persiaran
* Malaysia Vehicle Entry Permit
* Singapore Tourism Board License
* Others 

5. **Registration Date**

* Current implementation: in the financial data tab 
* Updated implementation: in the basic information tab, under the Purchase Date field 
* \[Update 31 Jan 25\] To hide Registration Date field from create/edit sub-contractor vehicle page

| **Vehicle owner** | **Create flow** | **Approve flow** |
| --- | --- | --- |
| Own | Required | Required |
| ~~Sub-contractor~~  | ~~Optional~~ | ~~Optional~~ |

6. **Insurance Provider & Insurance Policy Number**

* Current implementation: in the certificates & permits tab 
* Updated implementation: in the financial data tab, above the Insurance Premium field
* No change to field type & requirement for approve/create flow 

7. **\[New field\] Insurance Policy Expiry Date**

* Add in financial data tab, after (or beside) the Insurance Premium field 

| **Label** | **Field Type** | **Validation** | **Create Flow** | **Approve Flow** |
| --- | --- | --- | --- | --- |
| Insurance Policy Expiry Date | Date picker | Not allowed to select past date | Required | Required |

8. **\[New field\] Carpark Operator**

* Add as part of Assigned Carpark field in certificates & permits tab, before the Carpark Address/Number fields 

| **Label** | **Field Type** | **Create Flow** | **Approve Flow** |
| --- | --- | --- | --- |
| Assigned Carpark | \[NEW\] Carpark operator - input | Required | Required |
| \[Existing\] Carpark address - input | Required | Required |
| \[Existing\] Carpark number - input | Required | Required |

---

## MOVE-800 · [Feedback CR] Only One View Permission for All Vehicle Details

*Story · Done · updated 2025-02-04*

**Context**

Previously there was the requirement to have a separate view permission for sensitive financial data. Following feedback from Lionel at the progress check on 22 Jan 2025, he has confirmed that the financial data is not sensitive information, and can be viewed by anyone with the permission to view vehicle details.   

**Business Requirements**

**Implement only one view permission for fleet sub-module**

* Current implementation: there are two separate view permissions 

    * “View vehicle - all details”
    * “View vehicle - except financial data”
    
* Updated implementation: only one view permission

    * “View vehicle” – able to see all details 
    
* Note: all staff with access to the fleet sub-module should have “view vehicle” permission as the most basic level of permission

---

## MOVE-828 · [Add. Req] Allow Selection of >1 Fleet Owner per Sub-contractor Vehicle

*Story · Done · updated 2025-03-12*

**Context** 

There might be cases where the same vehicle is being used by >1 fleet owner (e.g. same driver who owns his vehicle working for multiple fleet owners, rental vehicles that different fleet owners rent).  

**Business Requirements**

1. **Allow sub-contractor vehicle to be assigned to >1 Fleet Owner** 

* Applicable only to create/edit sub-contractor vehicle (i.e. not allowed to select multiple Fleet Owner for own vehicle) 
* On create/edit page sub-contractor vehicle page: allow user to select >1 Fleet Owner 
* On fleet listing page: display all assigned Fleet Owners (see example below) 

    * When key in “ABC” in search bar, PC1234X should return in the results 
    * When select “XYZ Transport” using Fleet Owner filter, PC1234X and PC9876Z should return in the results
    * If sort table by Fleet Owner, can just sort based on the first Fleet Owner’s name 
    
        * I.e. if sort by Fleet Owner in alphabetical order, PC1234X would appear on top, PC9876Z appear below 
        * Open to other suggestions by FE team if any lower effort alternative to propose 
        
    

| **Vehicle Licence Plate** | **Fleet Owner** | **Driver** | **Passenger Capacity** | **Other remaining columns** |
| --- | --- | --- | --- | --- |
| PC1234X | ABC Buses, XYZ Transport ABC contact number, XYZ contact number | John Tan John Tan contact number | 45 | … |
| PC9876Z | ZZZ Tours, XYZ Transport ZZZ contact number, XYZ contact number | Jane Lim Jane Lim contact number | 23 | … |

* On vehicle details page & drawer, display all assigned Fleet Owners as well 

2. **Impact on Vehicle Code (for FE/BE team input)**

Decision by BE team on 5 Feb 2025: remove Vehicle Code field completely 

* Context: moving forward, we have gotten Lionel’s agreement to focus on Westpoint/Singapore application of WL ATOMS, for the purpose of scope management i.e. deprioritise features that are for the purpose of regional/global expansion 
* Implication of above context on Vehicle Code:

    * One of the main purposes of Vehicle Code was to create a unique identifier for vehicles with same licence plate but registered in different countries (because uniqueness of licence plate is only within the country/jurisdiction that it was registered in)
    * But this purpose has now been deprioritised 
    
* Current implementation of Vehicle Code:

    * Taking into consideration business requirement #1, if we keep the Vehicle Code as-is, it means that there would be >1 Vehicle Code per Vehicle 
    * E.g. if vehicle is assigned to ABC Buses and XYZ Transport, then the two Vehicle Codes that would apply to this vehicle are: ABCUENX-PC1234X-SG and XYZUENX-PC1234X-SG 
    
* Proposed options for handling of Vehicle Code: 

1. Hide Vehicle Code field on FE 

    1. No change to Vehicle Code format and logic on BE (i.e. either allow generation of multiple Vehicle Code/vehicle when >1 Fleet Owner, or only generate Vehicle Code for first Fleet Owner selected – whichever is current behaviour, both ok) 
    2. But Vehicle Code field not displayed on FE 
    
2. Completely remove Vehicle Code field on both BE & FE 

    1. Would this be neater to minimise future complications on any prevent duplicate checks? Since Vehicle Code is currently being used as one of the prevent duplicate check for fleet
    


**Product POV: option 1 is preferred** since it sounds like lower effort, and don’t want to display multiple Vehicle Code that now serve no real immediate purpose + likely to confuse users 

**But will leave decision to devs' advice**; open to other suggestions as well  

3. **Not allowed to save vehicle with duplicate Chassis Number & Vehicle Licence Plate** 

_Note that this is a reversal of requirements previously written in_ <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-798</custom> _(so sorry for the wasted effort !!! Much apologies…)_   

* To check for duplicate Chassis Number and Vehicle Licence Plate among all active and suspended vehicles (both own & sub-contractor) 

    * User unable to save vehicle when either field is a duplicate 
    
* Error message when Chassis Number is a duplicate: 

    * “An existing vehicle has the same Chassis Number. To proceed with saving, deactivate existing vehicle, or check that above input is correct.”
    
* Error message when Vehicle Licence plate is a duplicate: 

    * “An existing vehicle has the same Vehicle Licence Plate. To proceed with saving, deactivate existing vehicle, or check that above input is correct.” 
    
* No error message for Vehicle Code, if FE/BE agreeable to hide field 

‌

_Note: some slight impact on auto suspend, unsuspend, and deactivate logic – have updated the respective tickets as well_

---

## MOVE-978 · Create Vehicle - In-flow assign sub-con driver

*Story · Done · updated 2025-07-14*

To complete leftover scope from <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-600</custom>

---

## MOVE-1146 · [Fleet] UAT Bugs

*Story · Done · updated 2026-03-15*

**Pre-requisites**

* 

**Steps to Reproduce**

1. 

**Data/Test Account**

Date - Superadmin

**Actual Result**

1.  

---

**Expected Result**

1. 

**References**

---

## MOVE-1700 · Fleet Change History

*Story · Done · updated 2026-03-15*

**User Story**

As an Operations staff, I want to view change history of fleet so that I can keep track of edits that has been made.

Sample Data: [Fleet Change History Example](https://cjkzpatv06w.sg.larksuite.com/wiki/L83AwZlYMiDsugkoY4klSXLSgXe?sheet=55817d&rangeId=55817d_NNYTBzZ0c6&rangeVer=1)

**Business Requirements**

1. **Capture all actions and edits in fleet** 

1. Date/Time = Updated On
2. Username = Updated By
3. Edit type
4. Field edited
5. Previous input
6. New input

| **Edit type** | **Remarks** | **Field(s) edited** |
| --- | --- | --- |
| Create | When user selects save without approval/send for approval on create page | Vehicle status |
| Send for approval | When user selects send for approval on create/edit page  | Approval status |
| Approve |  | Approval status |
| Reject |  | Approval status  
Reason for rejection |
| Edit \[field label\] | > When user saves any edits (e.g. "edit fleet owner")   
\> One "row" per edit type | Leave blank, or just repeat field label (whichever is lower dev effort) |
| Upload document |  | Document type name, or leave blank (whichever is lower dev effort) |
| Remove document |  | Document type name, or leave blank (whichever is lower dev effort) |
| Upload image |  | Image name, or leave blank (whichever is lower dev effort) |
| Remove image |  | Image name, or leave blank (whichever is lower dev effort) |
| Suspend |  | Vehicle status  
Reason for suspension |
| Unsuspend |  | Vehicle status |
| Deactivate |  | Vehicle status  
Reason for deactivation |

2. **Apply search/filter/query to change history**

| **Query type** | **Label** | **Remarks** |
| --- | --- | --- |
| Search bar | Previous input New input  | Full-text search |
| Filter | User (multi-select dropdown with auto-complete search) Edit type (multi-select dropdown with auto-complete search) Field edited ((multi-select dropdown with auto-complete search) | Multi-select dropdown with auto-complete search  |
| Date range picker | Date of change    | - |

3. **Permissions to view fleet change history**

1. Master & Junior System Admin
2. Any tenant staff with permission to “view fleet”

    1. All staff with access to the route module should have view permission as the most basic level of permission
    

**Acceptance Criteria**

* View change history for fleet
* View edits and change to statuses captured in fleet change history as per business requirement #1 
* Apply search/filter/query to route change history  
* All above features are bug-free 
* All below test cases pass

---

## MOVE-2096 · [QA-Fleet] Re-Testing

*Task · Done · updated 2026-04-10*

_(no description)_
