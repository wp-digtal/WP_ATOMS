# MOVE-1963 · WL Mobile Apps: Passenger - Trips — Jira snapshot

Snapshot of epic MOVE-1963 and all child tickets, fetched 2026-11-26 for sessions without Jira access. Jira stays the source of truth; refresh with `tools/jira-snapshot.py` (see `JIRA_SNAPSHOT_README.md`).

- Epic status: To Do · last updated 2026-09-24
- Child tickets: 20

## Ticket list

| Key | Type | Status | Updated | Summary |
|---|---|---|---|---|
| MOVE-1950 | Story | Ready For QA Testing | 2026-07-07 | [P] Dashboard Tab |
| MOVE-1951 | Story | Ready For QA Testing | 2026-04-14 | [P] Trips Tab |
| MOVE-1952 | Story | Ready For QA Testing | 2026-04-14 | [P] Trips Card |
| MOVE-1961 | Story | Ready For QA Testing | 2026-07-08 | [P] Trip Details Page |
| MOVE-1962 | Story | Ready For QA Testing | 2026-04-14 | [P] Mapview Page |
| MOVE-1965 | Story | Ready For QA Testing | 2026-04-14 | [P] Trips Overlay - Route Info |
| MOVE-1966 | Story | Ready For QA Testing | 2026-04-14 | [P] Trips Overlay - Boarding Pass |
| MOVE-1971 | Story | Done | 2026-04-08 | [P] Map Preview |
| MOVE-2644 | Story | Ready For QA Testing | 2026-06-05 | [P] Enhancement for Passenger App to Use Driver App Data for ETA and Heading |
| MOVE-2832 | QA Task | Done | 2026-07-17 | [QA] [P] Dashboard Tab |
| MOVE-2833 | QA Task | Done | 2026-07-09 | [QA] [P] Trips Tab |
| MOVE-2834 | QA Task | Done | 2026-07-10 | [QA] [P] Trips Card |
| MOVE-2835 | QA Task | Done | 2026-07-16 | [QA] [P] Trip Details Page |
| MOVE-2836 | QA Task | Done | 2026-07-24 | [QA] [P] Mapview Page |
| MOVE-2837 | QA Task | Done | 2026-07-16 | [QA] [P] Trips Overlay - Route Info |
| MOVE-2838 | QA Task | Done | 2026-07-16 | [QA] [P] Trips Overlay - Boarding Pass |
| MOVE-3191 | QA Task | Done | 2026-06-25 | [QA] [P] Enhancement for Passenger App to Use Driver App Data for ETA and Heading |
| MOVE-4569 | Story | In Development | 2026-11-20 | [P] Bus Booking Enquiry - Main Page |
| MOVE-4581 | Story | In Development | 2026-11-20 | [P] Bus Booking Enquiry - In-app Form |
| MOVE-4582 | Story | Ready For Sprint | 2026-11-11 | [P] Bus Booking Enquiry - Via Email |

## Epic description

**Figma:** <custom data-type="smartlink" data-id="id-0">https://www.figma.com/design/IICHGFDHLhKCvE5vMzFokS/%F0%9F%9B%9E%F0%9F%93%B1-Mobile-Apps-Design?node-id=1643-2000&t=M73AMNHLnKl4apLS-1</custom>

---

## MOVE-1950 · [P] Dashboard Tab

*Story · Ready For QA Testing · updated 2026-07-07*

**User Story**

As a passenger, I want to land directly on the Dashboard with my trips displayed, so that I can easily see my current and upcoming trips for today.

All content and layout to follow Figma design

**Business Requirements**

1. **Default Landing**

    * By default, when users open the app, they should land on the Dashboard Page.
    * The Dashboard Page should automatically display Today’s trips by default.
    * This rule applies every time the user launches or reopens the app.
    
2. **Greetings**  
  Display the following items at the top of the Dashboard:

    1. Weather Icon that relfect based on weather at user’s locations
    2. User’s Full Name (pulled from login profile)
    

**Use the following messages depending on the current time of day:**

5:00 AM – 11:59 AM → “Good morning,”

12:00 PM – 5:59 PM → “Good afternoon,”

6:00 PM – 4:59 AM →“Good evening,”

3. **Trip Cards**

    1. Only trips with status = Confirmed in Daily Schedule are displayed as trips card
    2. Trips should be displayed as cards in chronological order by trip start time
    
        1. **Active Trip Cards** (refer to <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-1952</custom> )
        
            * Pin the earliest Active Trip at the top of the list
            * Display ~~all~~ trips that are “Active”
            
        2. **Upcoming Trips Cards (**refer to <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-1952</custom> )
        
            * Only display upcoming trips that fall under Today’s date.
            
        
    

1. Active Trips Cards

    1. Card→ On Click →  Open [Route Info overlay](https://westpoint.atlassian.net/browse/MOVE-1965)
    2. Boarding Pass Icon → On Click →  Open [Boarding Pass overlay](https://westpoint.atlassian.net/browse/MOVE-1966)
    3. Map Expand Icon → On Click →  Navigate to [Full Mapview Page](https://westpoint.atlassian.net/browse/MOVE-1962)
    
2. Upcoming Trips Cards

    1. Card → On Click → Navigate to [Trip Details Page](https://westpoint.atlassian.net/browse/MOVE-1961) (Status = Upcoming)
    

4. **Info Cards**

1. **Bus Booking**

    1. Clickable card that navigates to Bus Booking Page (MVP 2 feature)
    
        * For now, display as placeholder or open existing [Bus Booking site](https://fleetmanager.westpointbus.com.sg/OnlineBooking/Create).
        
    
2. **Contact Us**

    1. Clickable card that allows user to contact Westpoint.
    
        * Placeholder only; full feature to be developed in another sprint (refer to <custom data-type="smartlink" data-id="id-2">https://westpoint.atlassian.net/browse/MOVE-1837</custom> )
        
    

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

* Default landing logic functions as per biz req #1
* Dashboard displays weather and user’s name correctly biz req #2
* Trip cards show current and upcoming trips for today in correct order biz req #3
* Interactive features function as per biz req #4, 5 & 6
* Offline banner and pop-ups behave as described in biz req #7
* All above features are bug-free
* All test cases pass successfully

---

## MOVE-1951 · [P] Trips Tab

*Story · Ready For QA Testing · updated 2026-04-14*

**User Story**

As a passenger, I want to view and refresh my trips easily through the Trips tab, so that I can access my upcoming and active trips conveniently.

All content and layout to follow Figma design

**Business Requirements**

1. **Access**

    * The page can be accessed by tapping the “Trips” icon on the navigation bar.
    
2. **Page Title**

    1. “Your Trips
    
3. **Quick Filiter**

    1. By default, display **all trips** regardless of status.
    2. User can filter by Active or Upcoming.
    
        * Selecting Active → shows only active trips.
        * Selecting Upcoming → shows only upcoming trips.
        
    
4. **Trip Cards**

    1. Only trips with status = Confirmed in Daily Schedule are displayed as trips card
    
        1. Only Show Trips for the next 7 days
        
    2. Trips should be displayed as cards in chronological order by trip date then trip start time
    
        1. **Active Trip Cards** (refer to <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-1952</custom> )
        
            * Display all trips that are “Active”
            
        2. **Upcoming Trip Cards**  (refer to <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-1952</custom> )
        
            * Display all trips that are “Upcoming”
            
        
    

1. Active Trips Cards

    1. Card → On Click → Navigate to [Trip Details Page](https://westpoint.atlassian.net/browse/MOVE-1961) (Status = Active)
    2. Boarding Pass Icon → On Click →  Open [Boarding Pass overlay](https://westpoint.atlassian.net/browse/MOVE-1966)
    
2. Upcoming Trips Cards

    1. Card → On Click → Navigate to [Trip Details Page](https://westpoint.atlassian.net/browse/MOVE-1961) (Status = Upcoming)
    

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
* Quick Filter functions as per biz req #2
* Trip Cards display and navigation behave as per biz req #4
* Interactive features function as per biz req #5 & 6
* Offline banner and pop-ups behave as described in biz req #7
* All above features are bug-free
* All test cases pass successfully

---

## MOVE-1952 · [P] Trips Card

*Story · Ready For QA Testing · updated 2026-04-14*

**User Story**

As a passenger, I want each trip card to show my trip information clearly and accurately, so that I can easily track my active, upcoming, and completed trips.

All content and layout to follow Figma design

**Business Requirements**

1. **Data Source**

    1. Each Trip Card represents one trip from the Daily Schedule module.
    2. Only trips with status = Confirmed in Daily Schedule are displayed in the Passenger App.
    3. Displayed trips depend on the trips the passenger has selected in Trip Settings.
    
2. **Trip Cards**   
  The status change as such upcoming → active → completed

1. **Upcoming**: >60 minutes before trip’s start time
2. **Active**: 60 min or less to trip start time, and trip has not ended
3. **Completed**: Trip has ended – either when driver has registered last point, or when 45 min has passed after trip end time (whichever is earlier)

3. **Information Display**

|  **Field** |  **Type** |  **Descrpition** | **\[Dashboard\]** **Active** | **\[Trips\]** **Active** | **\[Dashboard**/**Trips\]** **Upcoming** | **\[Trips History\]** **Completed** |
| --- | --- | --- | --- | --- | --- | --- |
| Route Overview | Map | refer to <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-1971</custom>  | ✓ |  |  |  |
| Expand | Icon | On the Map, Navigate to: [Full Mapview](https://westpoint.atlassian.net/browse/MOVE-1962) | ✓ |  |  |  |
| Boarding Pass | Icon | Opens the [Boarding Pass overlay](https://westpoint.atlassian.net/browse/MOVE-1966) | ✓ | ✓ |  |  |
| Bus Label | Chip | Secondary status (white background) | ✓ | ✓ | ✓ | ✓ |
| Current Point | Label | “Heading to” with number label (e.g., “Heading to 3. Pioneer Crescent…”) | ✓ | ✓ |  |  |
| ETA | Timestamp | Primary status (blue background) [**ETA** ](https://westpoint.atlassian.net/browse/MOVE-1947)“ETA” label displayed with timing | ✓ | ✓ |  |  |
| Date of Trips | Label | **Date of the Trip** (from ATOMS daily schedule module) |  |  | ✓ | ✓ |
| Trip Start Time | Timestamp | **Trip start time timestamp** (from ATOMS daily schedule module) |  |  | ✓ | ✓ |
| First Point | Label | with number label (e.g., “1. Bus Stop @…”) |  |  | ✓ | ✓ |
| Last Point | Label | with number label (e.g., “3. Pioneer Crescent…”) |  |  | ✓ | ✓ |
| Point Marker | Icon | Displayed beside the Point Summary |  | ✓ |  |  |
| Point Summary | Label | Display regiatered point againts total points in route (3/16) |  | ✓ |  |  |
| Bus Image | Image | Bus thumbnail image  |  | ✓ |  |  |
| Driving Icon | Icon | Displayed beside the Driver Name | ✓ |  |  |  |
| Driver Name | Label | Pulled from trip’s assigned “driver” in Daily Trip Module (e.g., Gao Wei) | ✓ |  |  |  |
| Bus Icon | Icon | Displayed beside the Vehicle License Plate | ✓ | ✓ | ✓ | ✓ |
| Vehicle License Plate | Label | Pulled from trip’s assigned “vehicle” in Daily Trip Module (e.g., PC4019) | ✓ | ✓ | ✓ | ✓ |
| Give Feedback | Button | Only show if no feedback was submitted for the trip |  |  |  | ✓ |
| - | - | Reference Screen on Figma - Code | DAC | TAC | UC | CC |

3. **Interaction**

**Dashboard Page**

1. Active

    1. Card→ On Click →  Open Open [Route Info overlay](https://westpoint.atlassian.net/browse/MOVE-1965)
    2. Boarding Pass Icon → On Click →  Open [Boarding Pass overlay](https://westpoint.atlassian.net/browse/MOVE-1966)
    3. Map Expand Icon → On Click →  Navigate to [Full Mapview Page](https://westpoint.atlassian.net/browse/MOVE-1962)
    
2. Upcoming

    1. Card→ On Click →Navigate to [Trip Details Page](https://westpoint.atlassian.net/browse/MOVE-1961) (Status = Upcoming)
    

**Trips Page**

1. Active

    1. Card→ On Click →[ ](https://westpoint.atlassian.net/browse/MOVE-1961)Navigate to [Trip Details Page](https://westpoint.atlassian.net/browse/MOVE-1961) (Status = Active)
    2. Boarding Pass Icon → On Click →  Open [Boarding Pass overlay](https://westpoint.atlassian.net/browse/MOVE-1966)
    
2. Upcoming

    1. Card→ On Click → Navigate to [Trip Details Page](https://westpoint.atlassian.net/browse/MOVE-1961) (Status = Upcoming)
    

**Past Trip Page**

1. Completed

    1. Card→ On Click → Feedback Page
    

---

**Acceptance Criteria**

* Trips displayed only when confirmed in Daily Schedule (as per biz req #1).
* Trip status updates correctly according to logic in biz req #2.
* Card UI elements and fields display as per biz req #3.
* Card interactions function as per biz req #4.
* ETA and live bus location update correctly.
* All above features are bug-free.
* All test cases pass successfully.

---

## MOVE-1961 · [P] Trip Details Page

*Story · Ready For QA Testing · updated 2026-07-08*

**User Story**

As a passenger, I want each trip card to show my trip information clearly and accurately, so that I can easily track my active and upcoming trips.

All content and layout to follow Figma design

**Business Requirements**

1. **Data Source**

    1. Each Trip Details Page represents one trip from the Daily Schedule module.
    2. Only trips with status = Confirmed are displayed in the Passenger App.
    
2. **Trip Details Page**  
  The status change as such upcoming → active → completed

1. **Upcoming**: >60 minutes before trip’s start time
2. **Active**: 60 min or less to trip start time, and trip has not ended

3. **Information Display**

|  **Field** |  **Type** |  **Descrpition** | **Active** | **Upcoming** |
| --- | --- | --- | --- | --- |
| Route Overview | Map | refer to <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-1971</custom>  | ✓ | ✓ |
| Expand | Icon | On the Map, Navigate to [Full Mapview](https://westpoint.atlassian.net/browse/MOVE-1962) | ✓ |  |
| Boarding Pass | Icon | Opens the [Boarding Pass overlay](https://westpoint.atlassian.net/browse/MOVE-1966) | ✓ |  |
| Current Point | Label | With number label (e.g., “3. Pioneer Crescent…”) | ✓ |  |
| ETA | Timestamp | [**ETA** ](https://westpoint.atlassian.net/browse/MOVE-1947)“Arriving In” label displayed with timing | ✓ |  |
| Bus Label | Chip | pirmary status (dark blue background) | ✓ | ✓ |
| Date of Trips | Label | **Date of the Trip** (from ATOMS daily schedule module) | ✓ | ✓ |
| ~~Trip Start Time~~ | ~~Timestamp~~ | **~~Trip start time timestamp~~** ~~(from ATOMS daily schedule module)~~ |  | ~~✓~~ |
| Timing per Point | Timestamp | **Planned timestamp**  | ✓ | ✓ |
| First Point | Label | with number label (e.g., “1. Bus Stop @…”) | ✓ | ✓ |
| Last Point | Label | with number label (e.g., “3. Pioneer Crescent…”) | ✓ | ✓ |
| Route List  | Listing | Refer to biz req #4 for routelist | ✓ | ✓ |
| Point Image | Image | Pull from route point manager | ✓ | ✓ |
| Driving Icon | Icon | Displayed beside the Driver Name | ✓ | ✓ |
| Driver Name | Label | Pulled from trip’s assigned “driver” in Daily Trip Module (e.g., Gao Wei) | ✓ | ✓ |
| Bus Icon | Icon | Displayed beside the Vehicle License Plate | ✓ | ✓ |
| Vehicle License Plate | Label | Pulled from trip’s assigned “vehicle” in Daily Trip Module (e.g., PC4019) | ✓ | ✓ |
| Addtional Information | Sub-header | Section header for additional trip details. | ✓ | ✓ |
| Company | Label | Displayed under “Additional Information”; pulled from the Customer Code of the trip. | ✓ | ✓ |

4. **Route List** 

* **If no driver online:** 

    * Show Planned timestamp
    
* **If driver has started the trip and no points are registered yet:**

    * Show Planned timestamp
    
* **After driver registers a point:**

    * Show Planned timestamp
    

1. **Default mode:**

    * Hide all points in between first and last points
    * Allow user to select “View All Points”
    
2. **On click “View All Points”:**

    * Expands and shows all points in the route.
    * Highlights the point the bus is currently heading to (if any)
    * Allow user to select “View Fewer Points”
    
3. **On click “View Fewer Points”:**

    * Collapses and hides intermediate points again
    

5. **Interaction between Map and Route List**  
  For upcoming Only - View All Points

1. **When user taps on a point in the list:**

    * Zoom into the point marker on the map
    * Highlight the selected point in the list
    * Only one point can be selected at a time
    
2. **If the user taps on the same point again:**

    * Unselect the point
    * Map view zooms out to show all point markers again
    
3. **If the user taps a different point:**

    * Unhighlight and collapse the previously selected point
    * Highlight and expand the newly selected point
    * Zoom into the new point marker on the map
    

1. **If user taps a marker directly on the map:**

    * Auto-scroll the list to the corresponding point
    * Apply the same selection behaviour as routelist point
    
2. **If user taps on the same marker again:**

    * Unselect the point
    * Map view zooms out to show all point markers again
    
3. **If the user selects another marker while one is already selected:**

    * Unhighlight the previously selected point
    * Highlight the newly selected point
    * Zoom into the new point marker on the map
    

6. **Offline Support**  
  Trip details page should be accessible even when the passenger is offline

1. All screens must display a clear offline status alert when the app is not connected to the internet.
2. The offline alert must:

    1. Be a **fixed banner**.
    2. Display the message: **"**_You are currently offline_**"**.
    3. **Automatically disappear** once the user reconnects to the internet.
    4. When the user reconnects, display pop-up: "_You are back online_”
    
3. If a user attempts access any other page while offline, display a pop-up message:   
  "_Unable to access due to no internet connection_"

7. **Navigation**

    1. Back button: Returns to the previous tab (Dashboard / Trips).
    

---

**Acceptance Criteria**

* Trips displayed only when confirmed in Daily Schedule (as per biz req #1).
* Trip status updates correctly according to logic in biz req #2.
* Page UI and fields display as per biz req #3.
* Routelist functions as per biz req #4.
* Navigation works as per biz req #7
* All above features are bug-free.
* All test cases pass successfully.

---

## MOVE-1962 · [P] Mapview Page

*Story · Ready For QA Testing · updated 2026-04-14*

**User Story**

As a passenger, I want to view the full details of my active trip on a map, so that I can see my trip progress.

All content and layout to follow Figma design

**Business Requirements** 

User would be able to view the full mapview when the click expand on an **active trip card**

1. **Display Information**

| **Field** | **Type** | **Details** |
| --- | --- | --- |
| Trip Date | Label | Display as part of the header above “Trip Details”  |
| Bus Label | Label | Primary status (grey background) for Active trips |
| Point Info | Label | Pull from routelist the point to come with number label (e.g., “1. Bus Stop @…”) |
| Current Point | Label | “Heading to” with number label (e.g., “Heading to 3. Pioneer Crescent…”) |
| ETA | Timestamp | [**ETA** ](https://westpoint.atlassian.net/browse/MOVE-1947)“Arriving In” label displayed with timing |
| Driving Icon | Icon | Displayed beside the Vehicle License Plate |
| Driver Name | Label | Pulled from trip’s assigned “driver” in Daily Trip Module (e.g., Gao Wei) |
| Vehicle License Plate | Label | Pulled from trip’s assigned “vehicle” in Daily Trip Module (e.g., PC4019) |
| Full Map View | Map | refer to biz req #2 |

2. **Map View**

The map consists of the following features:

1. **Driver Image**

    1. Appears when driver starts the trip (Press **Start Trip**) **or** when it is 15 minutes before the trip start time and driver location data is available (online).
    
        1. see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-1638</custom>  
        
    2. Updates in real time based on driver’s live location.
    
2. **Point Marker** 

    1. Shows numbers for each point in the Route List.
    2. Placed on the map using coordinates from Route Point Manager.
    
        1. Registered Point: Green
        2. Heading To: Dark Blue
        3. Unregistered Point: Light Blue
        
    
3. **Path Lines**

    1. **Blue Navigation Path**
    
        1. No driver online:
        
            1. Draw the route line across all route points in sequence, map to zoomed out.
            
        2. Driver online & trip started:
        
            1. Draw the route line from the driver’s current location → next upcoming/unregistered point → continue through all remaining points until the last.
            
        3. Driver offline but trip started:
        
            1. Draw the route line from the last registered point → continue through all remaining points until the last.
            
        
    2. **Green Completed Path**
    
        1. Driver online & trip started:
        
            1. Draw the route line from the first registered point →  other registered point → driver’s current location 
            
        2. Driver offline but trip started:
        
            1. Draw the route line from the first registered point → last registered point
            
        
    
4. **Traffic Conditions**

    1. Show live traffic as overlay on map
    

* **When the user taps on a point marker:**

    1. Zoom into the selected marker
    2. Display the point information panel - address 
    
* **For duplicated points (same points used more than once in the Route List):**

    1. Map displays markers based on route list order, for example:
    
        1. Default: Earlier index marker is shown in front (e.g., point 4 before point 10).
        2. When a later duplicate (point 10) is selected → bring to front.
        3. When the earlier duplicate (point 4) is registered → push behind, so the later unregistered duplicate (point 10) comes to front.
        4. If both are unregistered and none selected → always show earlier point on top.
        
    

3. **Offline Status Banner**

1. All screens must display a clear offline status alert when the app is not connected to the internet.
2. The offline alert must:

    1. Be a **fixed banner**.
    2. Display the message: **"**_You are currently offline_**"**.
    3. **Automatically disappear** once the user reconnects to the internet.
    4. When the user reconnects, display pop-up: "_You are back online_”
    
3. If a user attempts acess any other page while offline, display a pop-up message:   
  "_Unable to access due to no internet connection_"

4. **Navigation**

    1. Trip Details button: Returns to the [Trip Details Page](https://westpoint.atlassian.net/browse/MOVE-1961)
    2. Once Trips is completed → Auto show Feedback Page (to be developed later)
    

---

**Acceptance Criteria**

* Trips details page to have the feature as per business requirement #1
* Map default view shows all feature as per business requirement #2
* Driver marker appears and updates only under the conditions stated.
* Path Lines logic follows driver-online/offline behaviour.
* Route list shows all infomation as per business requirement #3
* All above features are bug-free
* All below test cases pass

---

## MOVE-1965 · [P] Trips Overlay - Route Info

*Story · Ready For QA Testing · updated 2026-04-14*

**User Story**

As a passenger, I want to view a quick route overview within the trip overlay so that I can understand my bus’s current position, ETA, and upcoming stops without opening the full map view.

**Business Requirements**

1. **Access**

    1. Accessible from Dashboard Tab → Active Trip Card
    
        * When user taps outside of the overlay, it closes automatically
        
    
2. **Display**   
  Overlay design and layout to follow Figma 

|  **Field** |  **Type** |  **Descrpition** |
| --- | --- | --- |
| Route Overview | Map | Displays route map with all points marked (from route list) Shows moving bus image representing driver’s live location |
| Expand | Icon | Found on map; tapping navigates user to the Full Mapview Page |
| Boarding Pass | Icon | Opens the [Boarding Pass overlay](https://westpoint.atlassian.net/browse/MOVE-1966) |
| Bus Label | Chip | Secondary status (white background) |
| Current Point | Label | Displays text “Heading to” + point number (e.g. “Heading to 3. Pioneer Crescent…”) |
| ETA | Timestamp | Primary status (dark blue background) [**ETA** ](https://westpoint.atlassian.net/browse/MOVE-1947)“ETA” label displayed with timing |
| Trip Start Time | Timestamp | Planned Timestampe from Daily Schedule Module Routelist Only if there is no ETA |
| Timing per Point | Timestamp | **Planned timestamp**  pulled from ATOMS daily schedule module |
| First Point | Label | with number label (e.g., “1. Bus Stop @…”) |
| Last Point | Label | with number label (e.g., “3. Pioneer Crescent…”) |
| Routelist  | Listing | Refer to biz req #3 for routelist |
| Driving Icon | Icon | Displayed beside the Driver Name |
| Driver Name | Label | Pulled from trip’s assigned “driver” in Daily Trip Module (e.g., Gao Wei) |
| Bus Icon | Icon | Displayed beside the Vehicle License Plate |
| Vehicle License Plate | Label | Pulled from trip’s assigned “vehicle” in Daily Trip Module (e.g., PC4019) |

3. **Routelist** 

    1. **Default mode:**
    
        * Hide all points in between first and last points
        * Allow user to select “View All Points”
        
    2. **On click “View All Points”:**
    
        * Expands and shows all points in the route.
        * Highlights the point the bus is currently heading to
        * Allow user to select “View Fewer Points”
        
    3. **On click “View Fewer Points”:**
    
        * Collapses and hides intermediate points again
        
    
4. **Navigation**

    1. More Information button Navigate to [Trip Details Page](https://westpoint.atlassian.net/browse/MOVE-1961) (Status = Active)
    

---

**Acceptance Criteria**

* Access overlay as per biz req #1
* All information are display and seem as per biz req #2
* Bus image updates in real-time with driver’s live location
* ETA label shows accurate estimated arrival time
* Route map loads all stops correctly from route list as per biz req #3
* Alllow navigation to Trip Details Page (status = Active) as per biz req #4
* All above features are bug-free
* All test cases pass successfully

---

## MOVE-1966 · [P] Trips Overlay - Boarding Pass

*Story · Ready For QA Testing · updated 2026-04-14*

**User Story**

As a passenger, I want to access my boarding pass from the trip overlay so that I can easily scan the QR code when boarding the bus.

**Business Requirements**

1. **Access**

    1. Accessible from Active Trip Cards by tapping the Boarding Pass icon.
    
        1. When user taps outside of the overlay, it closes automatically.
        
    2. Accessible from Trips Overlay - Route Info by tapping the Boarding Pass icon.
    
        1. When user taps outside of the overlay, it closes automatically.
        
    
2. **Display**   
  Overlay design and layout to follow Figma

* When click outside of overlay closes 

|  **Field** |  **Type** |  **Descrpition** |
| --- | --- | --- |
| Bus Label | Chip | Secondary status (white background) |
| Current Point | Label | Displays “Heading to” with number label (e.g. “Heading to 3. Pioneer Crescent…”) |
| ETA | Timestamp | Primary status (dark blue background) [**ETA** ](https://westpoint.atlassian.net/browse/MOVE-1947)“ETA” label displayed with timing |
| Trip Start Time | Timestamp | Planned Timestampe from Daily Schedule Module Routelist Only if there is no ETA |
| Driving Icon | Icon | Displayed beside the Driver Name |
| Driver Name | Label | Pulled from trip’s assigned “driver” in Daily Schedule Module (e.g., Gao Wei) |
| Bus Icon | Icon | Displayed beside the Vehicle License Plate |
| Vehicle License Plate | Label | Pulled from trip’s assigned “vehicle” in Daily Trip Module (e.g., PC4019) |
| QRcode | QRcode | KIV – To be linked to the individual trip of the day from the Daily Schedule module |
| Exit  | Button | Returns user to the [Route Info overlay](https://westpoint.atlassian.net/browse/MOVE-1965) |

3. **Navigation**

    1. More Information button Navigate to [Trip Details Page](https://westpoint.atlassian.net/browse/MOVE-1961) (Status = Active)
    

---

**Acceptance Criteria**

* Access overlay as per biz req #1
* All information are display and seem as per biz req #2
* Alllow navigation to Trip Details Page (status = Active) as per biz req #3
* All above features are bug-free
* All test cases pass successfully

---

## MOVE-1971 · [P] Map Preview

*Story · Done · updated 2026-04-08*

**User Story**

As a passenger, I want to view the route overview on the map so that I can visualise all trip points, the driver’s live location, and the navigation line of my bus in real time.

All content and layout to follow Figma design

**Business Requirements** 

1. **Display Information**

1. **Driver Image**

    1. Appears when driver starts the trip (Press **Start Trip**) **or** when it is 15 minutes before the trip start time and driver location data is available (online).
    
        1. see <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-1639</custom>  biz req #2
        
    2. Updates in real time based on driver’s live location.
    
2. **Point Marker** 

    1. Shows numbers for each point in the Route List.
    2. Placed on the map using coordinates from Route Point Manager.
    
        1. Registered Point: Green
        2. Heading To: Dark Blue
        3. Unregistered Point: Light Blue
        
    
3. **Path Lines**

    1. **Blue Navigation Path**
    
        1. No driver online:
        
            1. Draw the route line across all route points in sequence, map to zoomed out.
            
        2. Driver online & trip started:
        
            1. Draw the route line from the driver’s current location → next upcoming/unregistered point → continue through all remaining points until the last.
            
        3. Driver offline but trip started:
        
            1. Draw the route line from the last registered point → continue through all remaining points until the last.
            
        
    2. **Green Completed Path**
    
        1. Driver online & trip started:
        
            1. Draw the route line from the first registered point →  other registered point → driver’s current location 
            
        2. Driver offline but trip started:
        
            1. Draw the route line from the first registered point → last registered point
            
        
    

2. **Default View**

    1. Map displays all point markers pulled from the Route List.
    2. Blue navigation line connects all route points in sequence.
    3. Map should start zoomed out to show all point markers and the entire route path.
    
        1. Only Zoom in if trip has started
        
    
3. **Duplicate Points Display Logic**

    1. Map displays markers based on route list order  
      For example, if point 4 and point 10 are the same location:
    
        * Map shows point 4 marker in front
        * The later point Point 10 marker remains behind unless selected
        
            * When point 10 is selected, bring its marker to the front
            
        
    
4. **Real-Time Updates**

    1. Map updates in real time based on driver’s live location.
    2. Driver’s location represented by a bus image icon.
    
5. **Interaction**

    * Expand button: Located on the map; tapping on the Map, Navigate to [Full Mapview](https://westpoint.atlassian.net/browse/MOVE-1962)
    

---

**Acceptance Criteria**

* Driver image appears and updates as per biz req #1
* Map default view and blue navigation line behave as per biz req #2
* Duplicate point logic functions as per biz req #3
* Real-time updates and bus image display as per biz req #4
* Expand button interaction works as per biz req #5
* All above features are bug-free
* All test cases pass successfully

---

## MOVE-2644 · [P] Enhancement for Passenger App to Use Driver App Data for ETA and Heading

*Story · Ready For QA Testing · updated 2026-06-05*

This is an improvement ticket

**Background**

Currently, the Passenger App relies on `point_registration_status` to determine trip ‘heading to’ point display and ETA.

**Business Requirements**

1. **Data Source**

    1. Passenger App to retrieve the following data from driver app:
    
        1. ETA to next point
        2. Current heading status (e.g. “Heading to \[Stop Name\]”)
        3. Blue Navigation Path to next point
        
    
2. **Passenger App Behaviour**

    1. Display:
    
        1. ‘ETA’ field 
        2. Current Point field (“Heading to \[Stop Name\]”)
        3. Path Lines:  
          Blue Navigation Path (to next point) (refer to <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-1971</custom>  biz req 1.3 higlighted in blue)
        
            ![](blob:https://media.staging.atl-paas.net/?type=file&localId=2c5614b8bd17&id=19996e2b-c9cf-4d48-81cc-2082ca1e90b1&&collection=&height=360&occurrenceKey=null&width=1030&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)
        
    2. Ensure:
    
        1. Values display what is shown in Driver App
        2. Updates reflect automatically (no manual refresh required)
        
    
3. **Trip Progression (No Change)**

    1. Continue using point_registration_status for:
    
        1. Point Marker
        2. Point Summary
        
    
4. **Fallback Handling**

    1. If Driver App data is unavailable:  
      Display last available ETA, Heading, and Path
    

---

**Acceptance Criteria**

* Passenger App displays the data as per biz req #1 & 2
* Passenger App continues to follow `point_registration_status` as per biz req #3
* If driver data is unavailable, last available ETA, Heading are displayed
* All above features are bug-free
* All test cases pass successfully

---

## MOVE-2832 · [QA] [P] Dashboard Tab

*QA Task · Done · updated 2026-07-17*

_(no description)_

---

## MOVE-2833 · [QA] [P] Trips Tab

*QA Task · Done · updated 2026-07-09*

_(no description)_

---

## MOVE-2834 · [QA] [P] Trips Card

*QA Task · Done · updated 2026-07-10*

_(no description)_

---

## MOVE-2835 · [QA] [P] Trip Details Page

*QA Task · Done · updated 2026-07-16*

_(no description)_

---

## MOVE-2836 · [QA] [P] Mapview Page

*QA Task · Done · updated 2026-07-24*

_(no description)_

---

## MOVE-2837 · [QA] [P] Trips Overlay - Route Info

*QA Task · Done · updated 2026-07-16*

_(no description)_

---

## MOVE-2838 · [QA] [P] Trips Overlay - Boarding Pass

*QA Task · Done · updated 2026-07-16*

_(no description)_

---

## MOVE-3191 · [QA] [P] Enhancement for Passenger App to Use Driver App Data for ETA and Heading

*QA Task · Done · updated 2026-06-25*

_(no description)_

---

## MOVE-4569 · [P] Bus Booking Enquiry - Main Page

*Story · In Development · updated 2026-11-20*

**User Story**  
As a passenger, I want to read the booking terms and choose how to make my enquiry, so that I can either fill in the in-app form or email the sales team directly.

All content and layout to follow Figma design

**Business Requirements**

1. **Access**  
  From the dashboard bus booking card.
2. **Page title**

    * Bus Booking
    
3. **Page message**

    1. ‘This form is for enquiries only and does not guarantee a confirmed booking.   
      If your booking is confirmed, our sales team will contact you via email to arrange payment.’
    
4. **Actions Cards**

| **Title** | **Sub-text** | **Label** | **Field Type** | **Validation/ Remarks** |
| --- | --- | --- | --- | --- |
| Single point-to-point trip | For one-way trips with a one pick up and one Drop-off Point.  Fill in your trip details to preview the estimated price. | Submit Booking Enquiry | Primary button | Goes to the bus booking page <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-4581</custom> .  Use for single point-to-point bookings. |
| Require multiple trips, buses, or pick-up/drop-off points? | NA | Email Sales Team | Secondary button | Opens the device mail app addressed to [sales@westpointbus.com.sg](mailto:sales@westpointbus.com.sg). In email, prefille with template text Use for multiple buses or multiple stops. |

**CONTACT DETAILS**  
Name:   
Email:   
Contact: 

**TRIP 1**   
Date:  
Pick-up Time:  
No. of Passengers:  
Pick-up Points(s):   
Drop-off Points(s):   
Remarks:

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

* The page info message is displayed as biz req #3
* Users can tap Submit Booking Enquiry to go to the bus booking enquiry form.
* Tapping Email Sales Team opens a mail draft addressed to [sales@westpointbus.com.sg](mailto:sales@westpointbus.com.sg) with template text inputted.
* Offline banner and pop-ups behave as per biz req #5.

---

## MOVE-4581 · [P] Bus Booking Enquiry - In-app Form

*Story · In Development · updated 2026-11-20*

**User Story**  
As a passenger, I want to submit a point-to-point bus booking enquiry in the app and preview the estimated price, so that the sales team can confirm and arrange payment with me via email.

All content and layout to follow Figma design

**Business Requirements**

1. **Access**  
  From Bus Booking Enquiry click ‘Submit Booking Enquiry’
2. **Header**

    1. Bus Booking Enquiry
    
3. **Input bus booking form information**

| **Label** | **Field Type** | **Required/ Optional** | **Validation/ Remarks** |
| --- | --- | --- | --- |
| Date | Date picker | Required | Future dates only, from tomorrow (SGT).  Today and past dates are disabled. |
| Pick-up Time | Dropdown | Required | Affects pricing (peak/midnight surcharge). |
| No. of Passengers | Number input | Required | Whole number, min 1, max 49 (configurable).  Decides the bus size and base price (see Pricing Rules).  If above the max, display error msg: “For more than 49 passengers, please email our sales team.”. |
| Pick-up Point | Address | Required | Pick-up location. Auto-complete search (e.g. using Google Maps API) Search by address name Search by postal code Recommend Singapore addresses first |
| Drop-off Point | Address | Required | Drop-off location.  Same auto-complete behaviour as Pick-up point. |
| Remarks | Text Area | Optional | Max 240 characters. |
| + Add-Ons | Button | Optional | Lets the user add add-ons for the trip.  Multiple add-ons can be added. |
| Items | Dropdown | Required (if add-ons added) | Options:  Meet and Greet \| S$40  Luggage Truck \| S$150 Drinking Water \| S$15 per carton. Quantity stepper WiFi Connection \| S$50 |
| Return Trip | Toggle | Optional | Default off.  When on, the return trip fields below are shown. |
| Tab | - | - | Only display if ‘Return Trip' is toggled Trip 1 · Main Trip 2 · Return |
| Pick-up Time | Dropdown | Required (if Return Trip is on) | Only display if ‘Return Trip' is toggled If timing selected is before main trip pick up time, display error msg: “Return pick-up time must be later than the main trip's pick-up time.”. |
| Pick-up Point Drop-off Point | Address | Disabled - view only | Trip 2’s pick-up and drop-off points are the opposite of Trip 1’s:  Trip 2 pick-up = Trip 1 drop-off, and Trip 2 drop-off = Trip 1 pick-up. |
| Remarks | Text Area | Optional | Max 240 characters. |
| Add-Ons | Button | Optional | Only display if ‘Return Trip' is toggled refer to row 8 |
| Cancel | Secondary button | - | Return to Bus Booking page <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-4569</custom>  |
| Next | Primary Button | - | Submit (success) If all required fields are filled, proceeds to Part 2 Submit (fail) If any required fields missing input Display error toaster message (see biz req #6 \~ Toaster: unable to confirm trip details) Required fields with missing input in error state (see biz req #6 \~ Field Error: unable to confirm trip details) |

| **Label** | **Field Type** | **Validation/ Remarks** |
| --- | --- | --- |
| Date | Display text | Per trip. |
| No. of Passengers \[Bus size assigned\] | Display text | Per trip. |
| Trip 1 · Main | Display Card | Pick-up Point · Pick-up Time Pick-up Point Drop-off Point Remarks; show '-' if empty  Trip Price: {rates} Add-ons: {Add-ons total} Add-ons items; {item price}; do not display field if non-selected  Sub-total = {rates} (biz req #4) + {Add-ons total} |
| Trip 2 · Return | Display Card | Pick-up Point · Pick-up Time Drop-off Point Remarks; show '-' if empty  Trip Price: {rates} Add-ons: {Add-ons total} Add-ons items; {item price}; do not display field if non-selected  Sub-total = {rates} (biz req #4) + {Add-ons total} Only show if return trip is toggled Trip 2’s pick-up and drop-off points are the opposite of Trip 1’s:  Trip 2 pick-up = Trip 1 drop-off, and Trip 2 drop-off = Trip 1 pick-up. |
| Price | Display Card | Total = sum of all trips Sub-total.  GST (9%) = 9% of total Grand Total = GST (9%) + Total = Grand Total. |
| Back | Secondary button | Return to previous page |
| Next | Primary Button | Proceed to the next page |

| **Label** | **Field Type** | **Required/ Optional** | **Validation/ Remarks** |
| --- | --- | --- | --- |
| Full Name | Text input | Required | Pre-filled from account. |
| Email | Text input | Required | Pre-filled from account.  Email format validated.  Used as Reply-To on the sales email and as the recipient of the acknowledgement email. Allow edit |
| Back | Secondary button | - | Return to previous page  |
| Submit | Primary button | - | refer to biz req #5 |

| **Label** | **Field Type** | **Validation/ Remarks** |
| --- | --- | --- |
| Success message | Display text | Shown after the email is sent successfully. “Enquiry sent, our sales team will contact you via email to confirm your booking and arrange payment.” |
| Trip summary | Display text | Reference of the submitted trip details. |
| Back to Home | Button | Returns to the home screen. |
| Error message | Display text | Shown if sending fails, e.g. “Something went wrong. Please try again.” All entered data is kept so the user can retry. |
| Retry | Button | Shown with the error message. Resubmits the enquiry. |

4. **Pricing Rules**

| **No. of Passengers** | **Bus assigned** | **Rate** |
| --- | --- | --- |
| 1 to 13 | 13 seater | $110 |
| 14 to 20 | 20 seater | $150 |
| 21 to 23 | 23 seater | $160 |
| 24 to 40 | 40 seater | $200 |
| 41 to 45 | 45 seater | $220 |
| 46 to 49 | 49 seater | $240 |

* Peak: pick-up time between 0730 to 0900 or 1630 to 1900, **add $20.**
* Midnight: pick-up time from 2315 to 0600, **add $30.**

* Case 1: Trip 1 at 10:00 AM, Trip 2 at 12:00 PM → $110 + $110 = $220
* Case 2: Trip 1 at 08:00 AM, Trip 2 at 12:00 PM → ($110 + $20) + $110 = $240
* Case 3: Trip 1 at 08:00 AM, Trip 2 at 11:30 PM → ($110 + $20) + ($110 + $30) = $270

5. **Submit, or cancel** 

* When the user taps ‘Submit’ and the email is sent successfully:

    * Naviagte to Submission Result page (Part 4)
    
        * View success toaster (see biz req #6 \~ Toaster: bus booking submitted successfully)
        * User receives the enquiry emails <custom data-type="smartlink" data-id="id-1">https://westpoint.atlassian.net/browse/MOVE-4582</custom> 
        
    

* If any required fields missing input

    * Display error toaster message (see biz req #6 \~ Toaster: unable to submit bus booking)
    * Required fields with missing input in error state (see biz req #6 \~ Field Error: unable to submit bus booking)
    
* If email was not trigger 

    * Remind on the contarct ifnromation page 
    * Display error toaster message (see biz req #6 \~ Toaster: bus booking emai fail)
    

* When user clicks ‘cancel':

    * bus booking submission is not sent, no data saved
    * Trip details page closed, return back to [Bus Booking Enquiry](https://westpoint.atlassian.net/browse/MOVE-4569)
    

6. **Copy Modals/Toasters/Error States**

| **Description** | **User Action** | **Condition/ Validation** | **Result of Action** | **Prompt Type** | **Icon State** | **Message** |
| --- | --- | --- | --- | --- | --- | --- |
| Toaster: unable to confirm trip details | Select button: ‘Next’ | All/some required fields do not have input | Remain on current page (Part 1: Trips details) | Toaster | Error | "Some required fields are missing. Please check and try again." |
| Field Error: unable to confirm trip details | Select button: ‘Next’ | All/some required fields do not have input | Remain on current page (Part 1: Trips details) | Error state | Error | "\[Field label\] is required." |
| Toaster: bus booking submitted successfully | Select button: ‘Submit’ | All/some required fields are inputted Email is trigger and send susessfuly  | Navigate to Part 4: Submission Result | Toaster | Success  | “Bus booking submitted successfully.” |
| Toaster: bus booking email fail | Select button: ‘Submit’ | All/some required fields are inputted Email is trigger and but send unsessful | Remain on current page (Part 3: Contact Informations) | Toaster | Error | “Something went wrong. Please try again.” |
| Toaster: unable to submit bus booking | Select button: ‘Submit’ | All/some required fields do not have input | Remain on current page (Part 3: Contact Informations) | Toaster | Error | "Some required fields are missing. Please check and try again." |
| Field Error: unable to submit bus booking | Select button: ‘Submit’ | All/some required fields do not have input | Remain on current page (Part 3: Contact Informations) | Error state | Error | "\[Field label\] is required." |

6. **Offline Status Banner**

1. All screens must display a clear offline status alert when the app is not connected to the internet.
2. The offline alert must:

    1. Be a **fixed banner**.
    2. Display the message: **"**_You are currently offline_**"**.
    3. **Automatically disappear** once the user reconnects to the internet.
    4. When the user reconnects, display pop-up: "_You are back online_”
    
3. If a user attempts access any other page while offline, display a pop-up message:   
  "_Unable to access due to no internet connection_"

---

### Acceptance Criteria

* The user can complete Parts 1 to 3 and submit, and sees the success message once the enquiry email is sent.
* Dates today or earlier cannot be selected.
* Toggling return trips auto-fills the return pick-up and drop-off points from the outbound drop-off and pick-up points, and the return trip is priced by its own start time.
* The trip sub-total follows the rate card based on time window.
* Name and email are pre-filled from the account and can be edited without changing the account.
* Tapping Cancel on the Trip Details page returns the user to Bus Booking Enquiry without sending anything.
* Offline banner and pop-ups behave as per biz req #6.

---

## MOVE-4582 · [P] Bus Booking Enquiry - Via Email

*Story · Ready For Sprint · updated 2026-11-11*

**User Story**  
As the sales team, I want to receive a complete and consistent enquiry email, so that I can confirm the booking and arrange payment with the customer.

All content and layout to follow Figma design

**Business Requirements**

1. **Trigger**

    1. Sent by the backend when the user taps ‘Submit’ in <custom data-type="smartlink" data-id="id-0">https://westpoint.atlassian.net/browse/MOVE-4581</custom> 
    
2. **Enquiry Email to Sales Team**

| **Label** | **Field Type** | **Required/ Optional** | **Validation/ Remarks** |
| --- | --- | --- | --- |
| To | Email address | Required | [sales@westpointbus.com.sg](mailto:sales@westpointbus.com.sg) Should be configurable. |
| From | Email address | Required | System address ([verification@westpointbus.com.sg](mailto:verification@westpointbus.com.sg)). Should be configurable. |
| Reply-To | Email address | Required | Customer’s email from the About You section, so sales replies go straight to the customer. |
| Subject | Text | Required | \[Bus Enquiry\] <Customer Name> <Date of Submission> |
| Body | Text | Required | Format below.  Trip 2 section only included if 2 way selected. |

New bus booking enquiry from the app.

**CUSTOMER**  
Name:  
Email:  
Contact: 

**TRIP 1**

| **Date:** | **Pick-up time:** | **No. of Passenger:** |
| --- | --- | --- |
| Pick up point: | Remarks: | Add-ons: |
| Drop off point: | Remarks: | Add-ons: |

**TRIP 2 (Return)**

| **Date:** | **Pick-up time:** | **No. of Passenger:** |
| --- | --- | --- |
| Pick up point: | Remarks: | Add-ons: |
| Drop off point: | Remarks: | Add-ons: |

**PRICE**  
Trip 1:  
Trip 2:  
Add-ons:  
Total:  
GST (9%):  
Grand Total: 

Submitted via the app on <timestamp>

3. **Acknowledgement Email to Customer**

| **Label** | **Field Type** | **Required/ Optional** | **Validation/ Remarks** |
| --- | --- | --- | --- |
| To | Email address | Required | Customer’s email from the About You section (the edited value, not the account value if changed). |
| From | Email address | Required | System address ([verification@westpointbus.com.sg](mailto:verification@westpointbus.com.sg)). Should be configurable. |
| Reply-To | Email address | Required | [sales@westpointbus.com.sg](mailto:sales@westpointbus.com.sg) so customer replies go to the sales team. |
| Subject | Text | Required | Westpoint \[Bus Enquiry\] <Customer Name> <Date of Submission> |
| Body | HTML | Required | Layout below. Trip 2 table only included if 2 way. |

Hi <Customer Name>,

Thank you for your bus booking enquiry. We have received your request and our sales team will be in touch with you via email.

**IMPORTANT:** Your booking is not confirmed yet. Your trip will only be confirmed once our sales representative responds to your enquiry and payment for the booking has been made.

**CUSTOMER**  
Name:  
Email:  
Contact: 

**TRIP 1**

| **Date:** | **Pick-up time:** | **No. of Passenger:** |
| --- | --- | --- |
| Pick up point: | Remarks: | Add-ons: |
| Drop off point: | Remarks: | Add-ons: |

**TRIP 2**

| **Date:** | **Pick-up time:** | **No. of Passenger:** |
| --- | --- | --- |
| Pick up point: | Remarks: | Add-ons: |
| Drop off point: | Remarks: | Add-ons: |

**PRICE**  
Trip 1:  
Trip 2:  
Add-ons:  
Total:  
GST (9%):  
Grand Total: 

**Westpoint Sales Team**  
[sales@westpointbus.com.sg](mailto:sales@westpointbus.com.sg)  
6861 1187 (Press 1 for Sales)

---

**Acceptance Criteria**

* On form submit, the sales team at [sales@westpointbus.com.sg](mailto:sales@westpointbus.com.sg) receives one email from the system address with the customer’s email as Reply-To, using the subject and table layout above. 
* Each trip shows date, pick-up time, bus size, number of passengers, and separate remarks and add-ons for the pick up point and the drop off point. 
* The Trip 2 table only appears for 2-way enquiries, and the price shown, including GST (9%) and Grand Total, matches the preview the customer saw. 
* The customer then receives a separate acknowledgement email at the email entered in the form, which summarises the enquiry in the same layout and clearly states that the trip is only confirmed once the sales representative responds and payment has been made.
