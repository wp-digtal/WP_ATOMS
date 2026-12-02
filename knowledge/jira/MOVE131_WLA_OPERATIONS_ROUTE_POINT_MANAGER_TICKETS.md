# MOVE-131 · WLA: Operations - Route Point Manager — Jira snapshot

Snapshot of epic MOVE-131 and all child tickets, fetched 2026-11-26 for sessions without Jira access. Jira stays the source of truth; refresh with `tools/jira-snapshot.py` (see `JIRA_SNAPSHOT_README.md`).

- Epic status: To Do · last updated 2026-03-10
- Child tickets: 10

## Ticket list

| Key | Type | Status | Updated | Summary |
|---|---|---|---|---|
| MOVE-735 | Story | Done | 2026-04-17 | Create Route Point |
| MOVE-736 | Story | Done | 2026-04-01 | Edit Route Point |
| MOVE-737 | Story | Done | 2025-07-14 | View Route Point Listing |
| MOVE-738 | Story | Done | 2025-06-13 | View Route Point Details |
| MOVE-739 | Story | Done | 2026-03-03 | Route Point Change History |
| MOVE-745 | Story | Done | 2025-05-11 | Delete Route Point |
| MOVE-936 | Story | To Define Tasks | 2026-07-10 | Handle bus stop and taxi stand list changes |
| MOVE-967 | Story | Done | 2025-05-10 | View Route Point Listing - "Landing Page"  |
| MOVE-2135 | Task | Done | 2026-04-10 | [QA - Route Point Manager] Re-Testing |
| MOVE-2311 | Story | Done | 2026-03-13 | [Ops UAT Bugs] Route Point Manager |

---

## MOVE-735 · Create Route Point

*Story · Done · updated 2026-04-17*

**User Story**

As an Operations staff, I want to create points for storing in the route point manager so that the same points can be reused for different routes.   

**Business Requirements**

1. **Create route point with the following fields and validation**

* All fields are required

| **Label** | **Field Type** | **Validation** | **Remarks** |
| --- | --- | --- | --- |
| Address | Input  | Affects auto input of Point Coordinates (row 11)  Should also auto update based on Point Coordinates selected Should also auto update if Landmark Type = bus stop or taxi stand, and user manually selects Bus Stop Name/Taxi Stand Name from dropdown (see rows 4 & 5) | Auto-complete search (e.g. using Google Maps API)  \[Higher priority\] search by address name  \[Lower priority\] search by postal code  Recommend Singapore addresses first  |
| Town | Select dropdown | Auto remove input if first two digits of postal code in Address (row 1) is changed  | Shortlist dropdown options based on postal code  See full list of options and shortlist logic in business requirement #3 |
| Landmark Type | Select dropdown | Auto input “bus stop” or “taxi stand” if selected Point Coordinates match stored coordinates of any bus stop or taxi stand (refer to example user flow 1 below)  | Options = bus stop, taxi stand, building, bus bay, roadside, others (in that order)  |
| Bus Stop Name | Select dropdown | Show only if selected Landmark Type = Bus Stop Auto input if selected Point Coordinates (row 11) match stored coordinates of any bus stop (refer to example user flow 1 below) Or if user manually selects bus stop from dropdown, to auto update Address and Point Coordinates based on bus stop dataset (refer to example user flow 2 below)  | Auto-complete search Dropdown options from database of Singapore’s bus stops and taxi stands, which can be found here <custom data-type="smartlink" data-id="id-0">https://datamall.lta.gov.sg/content/datamall/en/dynamic-data.html</custom>  Example of data previously extracted by WGT: <custom data-type="smartlink" data-id="id-1">https://docs.google.com/spreadsheets/d/1dEEQQSZBgkQg7_sx1ek63WsgNRZuPgO1zhJNc5-vrD8/edit?gid=0#gid=0</custom>     |
| Taxi Stand Name | Select dropdown | Show only if selected Landmark Type = Taxi Stand Auto input if selected point coordinates (row 11) match stored coordinates of any taxi stand (refer to example user flow 1 below) Or if user manually selects taxi stand from dropdown, to auto update Address and Point Coordinates based on taxi stand dataset (refer to example user flow 2 below)  |
| Building Name  | Input | Show only if selected Landmark Type = Building Accept any character, no limit on input length No validation for case (accept user’s input as-is) | - |
| Additional Details | Select dropdown | Show only if selected Landmark Type = Building | Options = inside gate, outside gate, drop off point, NA (in that order) |
| Bus Bay Name | Input | Show only if selected Landmark Type = Bus Bay Accept any character, no limit on input length No validation for case (accept user’s input as-is)  | - |
| Roadside Details | Prefix - select dropdown | Show only if selected Landmark Type = Roadside | Options = behind, in front of, beside, opposite (in that order) |
| Suffix - input | Show only if selected Landmark Type = Roadside Accept any character, no limit on input length No validation for case (accept user’s input as-is)  | - |
| Point Coordinates | Drop pin on map | Auto drop pin based on address input  User can also manually adjust Point Coordinates by moving pin on map  | Prevent duplication check (see business requirement #5) |
| Point Description | Input | Format based on address and landmark type; see business requirement #2 for details | Auto-populated based on given format, with option to manually edit input |

Scenario: user is trying to create a point at the bus stop in front of Hotel Grand Pacific along Victoria Street  

1. In Address input, user keys in “Hotel Grand Pacific” 

    1. User sees suggested options based on search query, selects first option for “Hotel Grand Pacific, Victoria Street” 
    
        ![](blob:https://media.staging.atl-paas.net/?type=file&localId=null&id=892db214-8b91-42b9-b1f0-1aaf36d20072&&collection=&height=108&occurrenceKey=null&width=318&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)
    
2. Address is auto input based on API (which in this case returns “Victoria Street, Hotel Grand Pacific, Singapore” 

    1. Point Coordinates (red pin in example screenshot below) should also be auto input based on selected option 
    
        ![](blob:https://media.staging.atl-paas.net/?type=file&localId=null&id=0bb98d0f-feed-491e-a558-03fdc790e89d&&collection=&height=516&occurrenceKey=null&width=817&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)
    
        

    
    
3. User manually selects bus stop in front of Hotel Grand Pacific to move point coordinates there (1.296848255, 103.8525359)

    ![](blob:https://media.staging.atl-paas.net/?type=file&localId=null&id=55c02517-c111-40a9-9a56-534378aa6e99&&collection=&height=301&occurrenceKey=null&width=346&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)

    1. Because Point Coordinates of selected point matches that of bus stop 01012 Hotel Grand Pacific in the database:
    
        1. Landmark Type should auto update to “bus stop” 
        2. Bus Stop Name should auto update to “01012 Hotel Grand Pacific” 
        
    2. Address should auto update to address of selected bus stop (“Victoria St, Singapore”)
    
4. As a result, final Point Description auto updated to “(Bus stop) 01012 Hotel Grand Pacific, Victoria St, Singapore” 

    1. See business requirement #2 for details on Point Description format
    


_Note: similar user flow can apply to Landmark Type = taxi stand as well_

Scenario: user is trying to create a point at the bus stop “Opp Downtown Stn” 

1. User selects Landmark Type = bus stop  
2. Additional Landmark Type field: Bus Stop Name appears

    1. User keys in “downtown”
    2. User sees suggested options based on search query, selects option for “03579 Opp Downtown Stn” 
    
        ![](blob:https://media.staging.atl-paas.net/?type=file&localId=null&id=f0dba356-d9f9-4dbd-a771-d28ff8ec3cff&&collection=&height=342&occurrenceKey=null&width=267&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)
    
3. Address is auto input based on address of selected bus stop (“Straits View, Singapore”)

    1. Point Coordinates should also be auto input based on selected option (1.278832, 103.852918) 
    
4. As a result, final Point Description auto updated to “(Bus stop) 03579 Opp Downtown Stn, Straits View, Singapore” 

    1. See business requirement #2 for details on Point Description format
    


_Note: similar user flow can apply to Landmark Type = taxi stand as well_

Scenario: user is trying to create a point at the pick up point of Alexandra Retail Centre 

1. In Address input, user keys in “Alexandra” 

    1. User sees suggested options based on search query, selects first option for “Alexandra Retail Centre (ARC)” 
    
        ![](blob:https://media.staging.atl-paas.net/?type=file&localId=null&id=6e2f0fa0-815f-4fc8-aa9a-7fd6a2f11283&&collection=&height=190&occurrenceKey=null&width=395&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)
    
        

    
    
2. Address is auto input based on API (which in this case returns “Alexandra Road, Alexandra Retail Centre (ARC), Singapore” 

    1. Point Coordinates (red pin in example screenshot below) should also be auto input based on selected option
    
        ![](blob:https://media.staging.atl-paas.net/?type=file&localId=null&id=27af4291-e506-49f4-b400-4f16ba8fd065&&collection=&height=494&occurrenceKey=null&width=811&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)
    
        

    
    
3. User manually drop off point at Alexandra Retail Centre to move point coordinates there

    ![](blob:https://media.staging.atl-paas.net/?type=file&localId=null&id=ffa778fc-52fd-4a6b-b9a1-e5d5f821f25b&&collection=&height=210&occurrenceKey=null&width=435&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)

    1. Address auto updates to address of selected Point Coordinates (“460 Alexandra Rd, Singapore 119963”)
    
4. User manually select Landmark Type “building” from dropdown 

    1. Additional fields appear:
    
        1. Building Name – user manually key in “Alexandra Retail Centre”
        2. Additional Details – user manually selects “drop off point” from dropdown 
        
    
5. As a result, final Point Description auto updated to “(Drop off point) Alexandra Retail Centre, 460 Alexandra Rd, Singapore 119963” 

    1. See business requirement #2 for details on Point Description format
    


_Note: similar user flow can apply to Landmark Type = bus bay, road side, others as well_

2. **Auto-populate Point Description based on Address and Landmark Type details**

| **Landmark Type**  | **Point Description fomat** | **Example** |
| --- | --- | --- |
| Bus Stop | (Landmark Type) Bus Stop Name, Address | (Bus stop) 18111 Fairfield Meth Pr Sch, Dover Road, Singapore |
| Taxi Stand | (Landmark Type) Taxi Stand Name, Address | (Taxi stand) J12 Boon Lay Way outside Lakeside MRT Station, 201 Boon Lay Wy, Singapore 649845  |
| Building | (Additional Details) Building Name, Address | (Outside gate) The Seaview, 41 Amber Rd, Singapore 439948 |
| Bus Bay | (Landmark Type) Bus Bay Name, Address | (Bus bay) Venture Road Bus Bay 5, 2 Venture Ave, Singapore 608526 |
| Roadside | (Landmark Type) Roadside Details, Address | (Roadside) In front of Blk 110 Clementi St 13, Clementi Rd, Singapore |
| Others  | Address | 18 Andrew Rd, Singapore 299951 |

3. **Shortlist Towns dropdown options based on Address postal code (if available)** 

* Determined based on first 2 digits of postal code (if available) in the Address field 
* When there is only one dropdown option, can auto populate Town with the only option (e.g. postal sector 20, 21: Little India) 

![](blob:https://media.staging.atl-paas.net/?type=file&localId=null&id=bd70263e-ac39-48f3-b0f5-83e6e0b5ab85&&collection=&height=null&occurrenceKey=null&width=null&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)Examples: 

| **Postal code in Address** | **Postal sector** | **Town dropdown options** | **Remarks** |
| --- | --- | --- | --- |
| 082001  | 08 | Anson, Tanjong Pagar | - |
| 271254 | 27 | Ardmore, Bukit Timah, Holland Road, Tanglin |
| 259436 | 25 | Ardmore, Bukit Timah, Holland Road, Tanglin |
| 618781 | 61 | Jurong | Auto select “Jurong” for Town, since only one option in dropdown |

4. **Upload image of point**

* Able to upload maximum one image for each point
* Able to remove image 
* Optional to upload
* 2 MB limit for the image (it will likely be a screenshot from Google Maps street view) 
* KIV on inclusion of feature for MVP 1 (see questions for BE team) 

* If we estimate 8,000 points in the route point manager (just for Singapore), and one image per point – what is the estimated cost of storing image? 
* XY previously mentioned that there is also a cost for retrieving the stored image – what is the estimated cost of retrieving image?

    * Unlike vehicle images, the point images are likely to be retrieved much more frequently (for each use case, possible for multiple users to open multiple point image multiple times a day) 
    * Example use cases of retrieving point images: 
    
        * Whenever operations user adds point to a route - open point image to check that added the correct point 
        * On driver app - when driver wants to familiarise himself with the route and opens point image to view point 
        * On passenger app - when passenger wants to double confirm that they are waiting for the bus at the right point 
        
    
* Depending on cost, we might not include this feature in MVP 1 

5. **Prevent duplicate route point**

* Check Point Coordinates in tenant’s table of route points 

    * Compare to all route points, including a 5m buffer radius of existing Point Coordinates
    * I.e. if coordinates of new point are within 5m radius of point coordinates of an existing point, also considered as duplicate point coordinates – user should not be able to create and save new point 
    
* If Point Coordinates is a duplicate or within 5m radius of existing point, system prompt to user: 

    * Header: “Unable to save point” 
    * Body:  
      ”An existing point has similar point coordinates. Please edit the existing point here, or edit this point’s coordinates.” 
    * “Here” in body should be a link to access details page of existing point with similar point coordinates 
    

6. **Save creation of route point, or cancel**

* User can select save if all required fields have input
* User unable to save if any required fields missing input 

    * Show error message for fields missing input 
    
* Capture creation in change history (see <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-739</custom>  ) 

* User able to select cancel edits at any time 
* No record is saved

1. Master & Junior System Admin 
2. Any tenant staff with permission to “create route point” 

---

**Acceptance Criteria**

* All route point information fields as per business requirement #1 are implemented with the right validations 
* Upload and remove route point images
* Duplicate route point cannot be saved
* Creation of new route point is captured in that route point’s change history
* All above features are bug-free 
* All below test cases pass

---

## MOVE-736 · Edit Route Point

*Story · Done · updated 2026-04-01*

**User Story**

As an Operations staff, I want to edit a route point so that I can update the information when there are any changes.  

**Business Requirements**

1. **Edit route point**

* Principle: want to disallow editing of Point Coordinates of points linked to routes 

    * Editing Point Coordinates might affect the route(s) that the point is being used for 
    * Additionally, Point Coordinates are each point’s unique identifier since it is used for the prevent duplicate check 
    
* Implications: 

    * Editable fields of a point differs depending on whether it has any linked routes 
    
        * If linked routes = 0, able to edit any field 
        * Still have to check for point coordinates, to prevent duplicates (see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-735</custom>, BR #5) 
        
    * If linked routes > 0, editable fields of a point differs depending on its Landmark Type
    
        * Since for points where Landmark Type = bus stop or taxi stand, the Landmark Type affects the Point Coordinates
        * For all Landmark Types, not allowed to edit Address, since it is interlinked with the Point Coordinates field 
        
    

| **Linked Routes** | **Landmark Type of point**  | **Editable fields**  |
| --- | --- | --- |
| 0 | - | All fields |
| >0 | Bus stop | Town Point Description  Image of Point |
| Taxi stand |
| Building | Town Landmark Type Additional Landmark Type fields (depending on Landmark Type selected) Building Name + Additional Details  Bus Bay Name Roadside Details  Point Description  Image of Point  |
| Bus bay |
| Roadside |
| Others |

* Error message if user tries to edit (clicks on) an un-editable field 

    * “Not allowed to change coordinates of point currently in use by route(s)” 
    * Help users know why the field is un-editable, and prevent confusion with the different editable fields for different points based on Landmark Type
    

* Options and validation (if any) for each field should be the same as when creating new route point (see <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-735</custom> )
* \[Link to route sub-module\] when route point details are edited and saved, the updated details should automatically reflect in all route(s) that use that point 

2. **Prevent duplicate route point**

* Check for unique Point Coordinates (with buffer radius) 

    * Compare to all route points in tenant’s table of route points, including a 5m buffer radius of existing Point Coordinates
    * I.e. if coordinates of new point are within 5m radius of point coordinates of an existing point, also considered as duplicate point coordinates – user should not be able to create and save new point 
    
* If Point Coordinates is a duplicate or within 5m radius of existing point, system prompt to user: 

    * Header: “Unable to save point” 
    * Body:  
      ”An existing point has similar point coordinates. Please edit the existing point here, or edit this point’s coordinates.” 
    * “Here” in body should be a link to access details page of existing point with similar point coordinates 
    

* For points with Linked Routes >0, no need for prevent duplicate check as duplicates already prevented by virtue of user being unable to edit point coordinates 

3. **Save edits to route point, or cancel** 

* User can select save if all required fields have input
* User unable to save if any required fields missing input 

    * Show error message for fields missing input 
    
* Capture edits in change history (see <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-739</custom>  ) 

* User able to select cancel edits at any time 
* No record is saved

1. Master & Junior System Admin 
2. Any tenant staff with permission to “edit route point” 

---

**Acceptance Criteria**

* Editable fields for each point is dependent on the Landmark Type it was create as
* Edits made can be saved or cancelled at any time
* Able to edit route point if user given permission to “edit route point”
* All above features are bug-free
* All below test cases pass

---

## MOVE-737 · View Route Point Listing

*Story · Done · updated 2025-07-14*

**User Story**  
As an Operations staff, I want to view the list of points stored in the route point manager so that I can

* Have an overview of all points in the route point manager; and  
* Search/filter/query from the list of route points.  

**Business Requirements**

1. **View route point manager listing table**

| **Label** | **Remarks** |
| --- | --- |
| Point Description | To show full Point Description without truncating  Wider column width  Allow for content to overflow into multiple rows  |
| Linked Routes | “Linked route” = routes that are using this point, regardless of Route Status Display number of linked routes  When row/number of linked routes is clicked, to show the following information of the linked route(s) as a sub-table (possibly as an accordion below the selected row, or modal?)  Client Code Route Code  Bus Label  Route Status  Clickable link to view route details page  |
| Last Updated On | - |

* Noted that the above requirements for Linked Routes column will be a new component 

    * There might be potential application of a similar concept to other sub-modules 
    * E.g. routes – a column on route listing to indicate whether or not the route has advance edits > click on that info > view details of upcoming advance edits as a sub-table 
    
* But wanted to get FE/BE thoughts and input on the estimated effort required for the above concept of displaying a “sub-table” on the module listing page (whether as accordion, modal, etc.) 

    * If effort is too high, we might consider something lower effort for MVP 1 
    * E.g. for route point manager listing, can potentially follow current implementation on FMS route list module where there is a column indicating which trips are using this route, and just display them as individual clickable links (without being able to view any of the trip details) 
    
        * Example screenshot (see column in red box) 
        
            ![](blob:https://media.staging.atl-paas.net/?type=file&localId=null&id=7b0fd034-1fd7-466e-b656-00a9c865bc14&&collection=&height=235&occurrenceKey=null&width=1209&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)
        * Not ideal because (1) don’t know what I’m clicking on until I see the full details after clicking the link, and (2) hard to keep track of which links I’ve already/yet to inspect 
        
    
* Open to other implementation ideas that strike a balance between implementation effort and product requirements 

2. **Sort route point manager listing**

* Default sort by Last Updated On – most recent date/time first
* View default sort when first open route point listing page
* Able to manually sort by any of the listing table columns

3. **Actions available for each point, and respective permissions** - only users with the right permission should be allowed to view and access the respective actions

| **Action type** | **Result when action is selected** | **Allow action when**  | **Access permissions** |
| --- | --- | --- | --- |
| View | Open route point details drawer   
(see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-738</custom> ) | Any point | Master & Junior System Admin Any tenant staff with permission to “view route point”  All staff with access to the route point manager sub-module should have view permission as the most basic level of permission |
| Edit | Open edit route point page  (see <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-736</custom> ) | Any point  | Master & Junior System Admin Any tenant staff with permission to “edit route point” |
| Delete | Receive prompt to confirm deletion  
(see <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-745</custom> ) | Linked Routes = 0 | Master & Junior System Admin Any tenant staff with permission to “delete route point” |

4. **Apply search/filter/query to route point manager listing**

| **Query type** | **Label** | **Remarks** |
| --- | --- | --- |
| Search bar | Point Description | Full-text search |
| Filter | Landmark Type | Multi-select dropdown |
| Linked Routes  | Dropdown Yes (Linked Routes =/= 0) No (Linked Routes = 0)  |
| Date range picker | Last Updated On | - |

5. **Access create route point page from route point listing page**

* Able to select action only if user has the right permission (see <custom data-type="smartlink" data-id="id-3">https://westpoint.atlassian.net/browse/MOVE-735</custom> )

---

**Acceptance Criteria**

* Route point manager listing table implemented with the data columns as per business requirement #1 
* Route point manager listing table default sorted by Last Updated On 
* Route point manager listing table can be manually sorted by any column
* For users with right permission, they can see and access the respective actions (view, edit, or delete route point)
* Apply search/filter/query to the list of route point for each criteria as per business requirement #4 
* All above features are bug-free 
* All below test cases pass 

| **S/N** | **Condition** | **Action** | **Expected Outcome** | **Permission Required** |
| --- | --- | --- | --- | --- |
| 1.0 | - | View list of all route point with the columns as per business requirement #1 | By default sorting when first open page | Master & Junior System Admin Any tenant staff with permission to “view route point”  |
| 2.0 | - | Manually sort the list of route point by any data column in the table | Manual sorting results override default sorting |
| 3.0 | - | Apply a combination of one or more search/ filter/ query criteria | Results shown in route point listing table as per applied criteria |
| 4.0 | - | See and select action to view details of each route point | Navigate to route point details page |
| 5.0 | - | See and select action to edit route point | Navigate to edit route point page | Master & Junior System Admin Any tenant staff with permission to “view route point” and “edit route point” |
| 6.0 | - | See and select action to detele route point | Receive prompt to confirm deletion | Master & Junior System Admin Any tenant staff with permission to “delete route point” |
| 7.0 | - | Conduct test cases 1.0 - 6.0 | Fail all test cases | Any tenant staff without permission to view, edit, delete route point. |

---

## MOVE-738 · View Route Point Details

*Story · Done · updated 2025-06-13*

**User Story**

As an Operations staff, I want to view details of points in the route point manager so that I can:

* Check route point details; 
* View route point change history; and  
* View list of route(s) that uses the route point.  

**Business Requirements**

1. **View route point’s information**

* View route point details as per <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-735</custom> 

2. **View details of linked routes**

* Linked routes = routes that are using this point, regardless of Route Status
* View table of linked routes with the following columns:

    * Client Code
    * Route Code 
    * Bus Label 
    * Route Status 
    * Link to route (clickable link to view route details page) 
    

3. **View route point’s change history**

* Access route point’s change history from details drawer/page (see <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-739</custom>  )

3. **Access to other actions**

| **Action type** | **Result when action is selected** | **Allow action when**  | **Access permissions** |
| --- | --- | --- | --- |
| Edit | Open edit route point page  (see <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-736</custom> ) | Any point  | Master & Junior System Admin Any tenant staff with permission to “edit route point” |
| Delete | Receive prompt to confirm deletion  
(see <custom data-type="smartlink" data-id="id-3">https://westpoint.atlassian.net/browse/MOVE-745</custom> ) | Linked Routes = 0 | Master & Junior System Admin Any tenant staff with permission to “delete route point” |

4. **Permissions allowed to view own driver details**

* Master & Junior System Admin
* Any tenant staff with permission to “view route point” 

    * All staff with access to the route point sub-module should have view permission as the most basic level of permission
    

---

**Acceptance Criteria**

* View route point's details as per business requirement #1
* View table of linked route details for each point 
* Access and view route point’s change history
* For users with the right permissions, they can have access to the respective actions for each route point as per business requirement #3
* All above features are bug-free

---

## MOVE-739 · Route Point Change History

*Story · Done · updated 2026-03-03*

**User Story**

As an Operations staff, I want to view change history of route point manager so that I can keep track of edits that has been made.

Sample Data: [Route Point Manager Change History Example](https://cjkzpatv06w.sg.larksuite.com/wiki/L83AwZlYMiDsugkoY4klSXLSgXe?sheet=rMC8EM&rangeId=rMC8EM_P4jmoSYrEC&rangeVer=1)

**Business Requirements**

1. **Capture all actions and edits in route point manager**

1. Date/Time = Updated On
2. Username = Updated By
3. Edit type
4. Field edited
5. Previous input
6. New input

| **Edit type** | **Remarks** | **Field(s) edited** |
| --- | --- | --- |
| Create |  |  |
| Edit \[field label\] | > When user saves any edits (e.g. "edit landmark type")  
\> One "row" per edit type | Leave blank, or just repeat field label (whichever is lower dev effort) |

2. **Apply search/filter/query to change history**

| **Query type** | **Label** | **Remarks** |
| --- | --- | --- |
| Search bar | Previous input New input  | Full-text search |
| Filter | User (multi-select dropdown with auto-complete search) Edit type (multi-select dropdown with auto-complete search) Field edited ((multi-select dropdown with auto-complete search) | Multi-select dropdown with auto-complete search  |
| Date range picker | Date of change    | - |

3. **Permissions to view route point manager change history**

1. Master & Junior System Admin
2. Any tenant staff with permission to “view route point manager”

    1. All staff with access to the route module should have view permission as the most basic level of permission
    

**Acceptance Criteria**

* View change history for each route point manager
* View edits and change to statuses captured in route point manager change history as per business requirement #1 
* Apply search/filter/query to route point change history  
* All above features are bug-free 
* All below test cases pass

---

## MOVE-745 · Delete Route Point

*Story · Done · updated 2025-05-11*

**User Story**

As an Operations staff, I want to be able to delete a point when it is not used by any routes, so that I can clean up the route point manager if any erroneous points or points that are not in use.   

**Business Requirements**

1. **Delete route point**

* Able to access delete action from

    * Route point details drawer
    * Route point details page
    
* System to check if any route are using route point 

    * If yes, user must remove point from route; unable to delete
    
        * Header: “Unable to delete point” 
        * Body:   
          ”\[Point description\] is currently in use by existing routes. Only points not in use by any routes can be deleted.”
        
    * If no, user prompted to confirm delete action
    
        * Header: “Delete point”
        * Body:   
          ”There are currently no routes using \[point description\]. Once deleted, this point will no longer be available for use in any route.  
          To proceed, please select \[action\].”
        
    * User also able to select cancel (exit delete workflow) 
    

2. **Permissions allowed to delete route point**

1. Master & Junior System Admin
2. Any tenant staff with permission to “delete route point” 

    1. Note that all staff with permission to “delete route point” should also have permission to “edit route point”, but not all staff with permission to “edit route point” will necessarily have permission to “delete route point”
    

**Acceptance Criteria**

* Only route points that do not have any linked routes can be deleted
* Able to delete route point if user given permission to “delete route point”
* All above features are bug-free 
* All below test cases pass 

| **S/N** | **Condition** | **Action** | **Expected Outcome** | **Permission Required** |
| --- | --- | --- | --- | --- |
| 1.0 | Route Point Approval Status = “Approved”   | Able to select delete on route point details drawer | Receive prompt to confirm deletion | Master System Admin Junior System Admin Any tenant staff with permission to “delete own driver” (including Tenant Super Admin) |
| 1.1 | Able to select delete on route point details page  |
| 2.0 | Receive prompt to confirm deletion, route point not use in any route | Confirm deletion | Route point deleted |
| 2.1 | Select cancel to exit deletion process | Route point not deleted; no change |
| 3.0 | Receive prompt to confirm deletion, route point use in at least 1 route | View link to route that uses the route point  | Unable to confirm deletion, can only select cancel |
| 3.1 | Select cancel to exit detele process | Own driver not deleted; no change |
| 4.0 | - | Conduct test cases 1.0 - 3.0 | Fail all test cases | Any tenant staff without permission to delete own driver |

---

## MOVE-936 · Handle bus stop and taxi stand list changes

*Story · To Define Tasks · updated 2026-07-10*

**Scenario**: after bus stop/ taxi stand database is updated, a bus stop/ taxi stand that was previously in use by an existing point has been removed   
I.e. existing point has “missing information” (no bus stop name/ taxi stand name)   

**Business Requirements**

1. **Identify “error points” by an error tag** 

* For points with “missing information”, display an error tag (visually similar to status tag?) beside point description on route point listing 

2. **Add option to filter “error points”**

* Dropdown list: yes/no? 

3. **Highlight on routes module: routes with “error points”** 

* Routes module expected to be accessed more regularly by ops team (compared to route point manager) 
* Can also easily see if any active trips linked to routes with “error points” 

4. **On create/edit route page: disallow “error points” from being added** 

* Exclude error points from the dropdown list when user try to add point to route from the route point manager 

‌

Rationale for low priority within MVP 1: 

* `likelihood of bus stop/taxi stand being removed from the database before ops creates a new point for affected routes is relatively low`
* `for ongoing routes, ops team likely to receive on-the-ground feedback from drivers and respond quickly to work with customer to update the route so that service won't be affected`

---

## MOVE-967 · View Route Point Listing - "Landing Page" 

*Story · Done · updated 2025-05-10*

**User Story**  
As an Operations staff, I want to first apply a filter before viewing a list of points in the route point manager so that I can have a more “targeted” list of results instead of filtering through potentially thousands of points.  

**Business Requirements**

**Force search/query/filter when first open route point listing page (i.e. “landing page”)** 

* Display 0 results in route point listing table until user applies a search/query/filter (i.e. empty listing table)
* Prompt user to apply search/query/filter to see results in table listing 

    * Message where empty table is: “use the search bar of filters to view results”

---

## MOVE-2135 · [QA - Route Point Manager] Re-Testing

*Task · Done · updated 2026-04-10*

_(no description)_

---

## MOVE-2311 · [Ops UAT Bugs] Route Point Manager

*Story · Done · updated 2026-03-13*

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
