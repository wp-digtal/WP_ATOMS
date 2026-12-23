# Route Point Manager: knowledge base

The Operations sub-module where staff store reusable route points (pick-up / drop-off points) for routes. Epic **MOVE-131** "WLA: Operations - Route Point Manager". All child tickets were Done when last read on 16 Nov 2026.

- **Figma (old design system):** `🚏 WLA (Operations) - Route Point Manager`, file `qXIP07mlgJiPFHHmfeONIv`.
- **Old pages, one per ticket group:**

  | Page | Id |
  |---|---|
  | `✏️ MOVE-738, 737 View Route Point Detail & Listing` | `10030:135781` |
  | `✏️ MOVE-735 Create Route Point` | `10017:157404` |
  | `✏️ MOVE-736, 745 Edit Route Point & Delete Route Point` | `10017:169957` |
  | `✏️ MOVE-739 Route Point Change History` | `10017:182893` |

  Plus Project Info, Prototype page, Feedback and Research.

## 1. Tickets

| Key | Title | Last updated |
|---|---|---|
| MOVE-737 | View Route Point Listing | 14 Jul 2025 |
| MOVE-738 | View Route Point Details | 13 Jun 2025 |
| MOVE-735 | Create Route Point | 17 Apr 2026 |
| MOVE-736 | Edit Route Point | 1 Apr 2026 |
| MOVE-745 | Delete Route Point | 11 May 2025 |
| MOVE-739 | Route Point Change History | 3 Mar 2026 |

### 1.1 Listing (MOVE-737)
- **Columns:**
  - **Point Description**: full text, wide column, can wrap.
  - **Linked Routes**: the number of routes using the point, whatever their status. Clicking the count shows a sub-table (accordion or modal) with Client Code, Route Code, Bus Label, Route Status and a link to the route. This is called out as a new component.
  - **Last Updated On**.
- **Sort:** by Last Updated On, newest first by default. Every column can be sorted.
- **Row actions, by permission:**
  - View opens the details drawer.
  - Edit opens the edit page.
  - Delete is allowed only when Linked Routes = 0.
- **Search / filter:**
  - Search on Point Description.
  - Filter: Landmark Type (multi-select) and Linked Routes (Yes / No).
  - Date range on Last Updated On.
- **Create** is opened from the listing (needs permission).

### 1.2 Details (MOVE-738)
- Shown as a drawer and as a page. It has the point fields (see Create), a **Linked Routes table** (Client Code, Route Code, Bus Label, Route Status, link) and access to Change History.
- **Actions:** Edit (any point); Delete (only when Linked Routes = 0).

### 1.3 Create (MOVE-735)
All fields are required.

| Field | Type | Notes |
|---|---|---|
| Address | Autocomplete (Google) | Drives Point Coordinates |
| Town | Dropdown | Options shortlisted by the first two postal-code digits; auto-selected if only one option |
| Landmark Type | Dropdown | Bus stop / Taxi stand / Building / Bus bay / Roadside / Others |
| Bus Stop Name | Dropdown (LTA data) | Bus stop only |
| Taxi Stand Name | Dropdown | Taxi stand only |
| Building Name + Additional Details | Input + dropdown | Building only. Details: inside gate / outside gate / drop off point / NA |
| Bus Bay Name | Input | Bus bay only |
| Roadside Details | Prefix dropdown + suffix input | Roadside only. Prefix: behind / in front of / beside / opposite |
| Point Coordinates | Pin on a map | Can be dragged |
| Point Description | Input | Auto-built from the landmark type and address, editable |
| Image of point | Upload | Optional, max 1 image, 2 MB |

- **Point Description formats:**
  - "(Bus stop) 18111 Fairfield Meth Pr Sch, Dover Road, Singapore"
  - "(Outside gate) The Seaview, 41 Amber Rd, …"
  - "Others" uses the address only.
- **Duplicate check:** a point within 5 m of an existing point gives the modal "Unable to save point": "An existing point has similar point coordinates. Please edit the existing point here, or edit this point's coordinates." The word "here" links to the existing point.
- **Save / cancel:** missing required fields show field errors. Creating a point is logged in Change History.

### 1.4 Edit (MOVE-736)
- **Linked Routes = 0:** every field can be edited, with the duplicate check.
- **Linked Routes > 0, bus stop or taxi stand:** only Town, Point Description and Image of Point can be edited.
- **Linked Routes > 0, building / bus bay / roadside / others:** Town, Landmark Type and its extra fields, Point Description and Image can be edited. Address and Coordinates are locked.
- **Clicking a locked field** shows the error "Not allowed to change coordinates of point currently in use by route(s)".
- Saved edits reflect in every route that uses the point, and are logged in Change History.

### 1.5 Delete (MOVE-745)
- Available from the details drawer and the details page.
- **In use by routes:** modal "Unable to delete point": "[Point description] is currently in use by existing routes. Only points not in use by any routes can be deleted." It shows a link to the route, and only Cancel.
- **Not in use:** modal "Delete point": "There are currently no routes using [point description]. Once deleted, this point will no longer be available for use in any route. To proceed, please select [action]." Buttons: Cancel / Delete.

### 1.6 Change History (MOVE-739)
- **Columns:** Updated On, Updated By, Edit type (Create / Edit [field label]), Field edited, Previous input, New input.
- **Search** on Previous / New input.
- **Filters:** User, Edit type and Field edited (each multi-select with search), plus a date range.

## 2. Redesign to COMPASS (16 Nov 2026), in progress

The user asked for one new page that holds every flow from every old page, rebuilt with the new design system: **COMPASS** plus the **💎 ATOM – Business Component** library. It must be **side by side** (old next to new), worked slowly and carefully, and re-checked at the end. Frame ids and decisions go below as the work proceeds.

### 2.1 Setup and findings (16 Nov 2026)

**Old file inventory, about 300 frames:**

| Page | Frames | Content |
|---|---|---|
| Listing | ~70 | Search keyword / multi-landmark / linked-routes / combined; filter tags; not found; detail drawer per landmark type; detail page |
| Create | ~128 | 1-column and 2-column page with map; per landmark type; confirmation; finish; empty |
| Update | ~88 | Per landmark type |
| Delete | 9 | Point used / not used |
| Negative case | 8 | Building → bus stop, nearest bus stop not found |
| Change History | — | Only a section header, no frames |

- **The user's scope decision:** do one flow at a time, starting with Listing. They review it before the next flow.
- **Create / Edit pattern:** a full page with a map, like the old design but with COMPASS components. A drawer would be too narrow for the map.
- **Library imports time out in this file,** COMPASS Side Navbar included. The user pasted the Account Management Production 3.1 frames into page `New Design` (`14708:451945`), section `Production` `14708:458707`. **Build new screens by cloning those frames** (Side Navbar, HeaderWrapper, filter bar, COMPASS table cells, drawer template, modals) and re-texting them.

**New page** `🧭 Route Point Manager — COMPASS side by side` (`14708:496103`). Restore point: "Before Route Point Manager COMPASS side-by-side page (16 Nov 2026)". Each row puts the OLD frame on the left (x 100) and the NEW frame on the right (x 1740).

**Section `1 · Listing (MOVE-737)`** `14708:496104`:

| Row | Old | New |
|---|---|---|
| 1.1 Default | `14708:498546` (search-first empty page) | `14708:496105`: table shown straight away, sorted by Last Updated |
| 1.2 Filter | `14708:503650` (results + filter tags) | `14708:501886`: filter popover with Landmark Type + Linked Routes |
| 1.3 Not found | `14708:507282` | `14708:505393`: table "No data" empty state |

**How the new listing was made from the AM listing:**
- Kept 4 of the 6 cell columns: Point Description (FILL), Linked Routes (140), Last Updated By (180), Last Updated On (180).
- Set the cell text through `setProperties` on `Text Content#…` / `Text 2 Content#…`, and the headers through `Text#…`.
- Hid the AM tabs container and right-aligned the CTA "Create Route Point".
- Renamed the side-nav item, breadcrumb and title.
- The Linked Routes count is a link (colorPrimaryText + underline); 0 stays plain.

**Gotcha:** an 8-row loop that loads a font and sets fills on instance text timed out. Load the font once, build one paint, then loop.

**Open questions for the user:**
- The Linked Routes sub-table (ticket: accordion or modal) has no COMPASS component yet. Which form should it take?
- The old table has "Last Updated by + Last Updated at"; the ticket only lists "Last Updated On". The new design kept both columns.
- The old default page is search-first with no table; the new default shows the table, as the ticket asks.

### 2.2 All flows built (16 Nov 2026)

The user said "do all the rest". Every section has OLD at x 100 and NEW at x 1740 on page `14708:496103`.

| Section | Rows (OLD / NEW ids) |
|---|---|
| `2 · Details (MOVE-738)` `14714:509225` | 2.1 Bus stop with linked routes: `14714:514366` / `14714:509226`. 2.2 Building with no linked routes, Delete enabled: `14714:515322` / `14714:515160` |
| `3 · Create (MOVE-735)` `14714:516657` | 3.1 Others `14714:517143` / `14714:516658`. 3.2 Bus stop `14714:517816` / `14714:517371`. 3.3 Building `14714:518053` / `14714:518936`. 3.4 Confirm save modal `14714:518302` / `14714:519395`. 3.5 Created: drawer + success toast `14714:518540` / `14714:519866`. 3.6 Duplicate point "Unable to save point": NEW only, `14714:520564` |
| `4 · Edit (MOVE-736)` `14714:521035` | 4.1 Bus stop, linked: Address / Landmark / Bus Stop Name disabled + error caption. `14714:521520` / `14714:521036`. 4.2 Building, linked: only Address locked. `14714:522499` / `14714:521777`. 4.3 Negative case "Unable to update … incomplete data": `14714:522750` / `14714:523012` |
| `5 · Delete (MOVE-745)` `14714:523128`-ish | 5.1 "Delete point" Cancel / Delete (danger): `14714:523129` / `14714:524775`. 5.2 "Unable to delete point" + "View linked routes" link, Cancel only: `14714:523952` / `14714:525313` |
| `6 · Change History (MOVE-739)` | NEW only, because the old page is empty: `14714:526020`. Columns Edit Type / Field Edited / Previous Input / New Input / Updated On (+ "by user" sub-line) |

**How the NEW screens were made:**
- **Details drawer:** the AM `Overlay + Drawer` on the NEW listing. Header buttons stacked above a wrapping title. The old map image is cloned from the old detail instance. `Group Content Cell` instances are re-texted. A Linked Routes sub-section uses `RT-Section Header` (that library set already has the variants "Route Point Detail", "Route Linked List" and "Route Detail") plus 4 COMPASS table rows.
- **Create / Edit page:** the NEW listing frame with its content hidden, plus a white "Form card". The fields are AM form items cloned and re-texted (Address input, Landmark Type / Town / Bus Stop Name / Additional Details selects, Building Name / Point Description inputs), plus the map and an "Upload" button with helper text. The header has Cancel + Create / Save.
- **Locked fields:** `Input`/select instance `State=Disabled`. The error is the form item's `Caption` property set to true, with the text "Not allowed to change coordinates of point currently in use by route(s)" and `Status=Error`.
- **Modals:** the AM Unsuspend `Overlay + Modal`, re-texted. To hide a button, hide its parent instance. Danger buttons use `Danger=True`. Links inside the body use `setRangeFills` (colorPrimaryText) + underline.
- **Dropdown menu items:** change them through `setProperties({Text…, State, Danger})`. Their text is a component property.

**Deviations and open points, to confirm with the user:**
- Change History has a filter button only. The ticket also asks for a search on Previous / New input and a date range, and the AM Activity filter bar it was cloned from doesn't show them.
- 3.6 Duplicate point and 6.1 Change History have no old frame.
- The Create success destination follows the old Finish (the new point opens in the details drawer, with a toast). The ticket doesn't specify it.
- The Linked Routes sub-table in the **listing** (accordion / modal) is still not designed. It is shown inside the details drawer instead.

### 2.3 Flow tidy-up: NEW above OLD, one frame per state (24 Nov 2026)

The user asked to tidy the flows, keep COMPASS, re-check the tickets, and put the old frames **directly below** the new ones. The new layout must match the old one; only the components change. Restore point: "Before Route Point Manager COMPASS flow tidy-up (24 Nov 2026)".

**Agreed with the user:**
- One new frame per unique state. Duplicate old frames that differ only in data are not rebuilt.
- Each flow is one row: NEW (🟢, COMPASS) on top, steps left → right with arrows, and the OLD clone directly below its pair.
- Each row has a title, notes and per-frame captions.

**Ticket re-check:** the MOVE-131 children now also include:
- **MOVE-967 "Landing Page":** the listing shows 0 results until the user searches or filters, with the prompt "Use the search bar or filters to view results". This confirms the old search-first landing page. The earlier NEW 1.1 (table shown straight away) was wrong and has been removed.
- MOVE-936: bus stop / taxi stand list changes. Still "To Define Tasks", so nothing to design yet.
- MOVE-2135 QA and MOVE-2311 UAT: empty templates.

**Section `1 · Listing (MOVE-737, MOVE-967)` `14720:518806`, at x 0 / y 0.** It replaces the old side-by-side section 1. Rows are 2800 apart; NEW is at row y + 260 and OLD at y + 1454.

| Row | NEW steps |
|---|---|
| 1.1 Keyword | Landing focused `14719:478095` → typing + suggestions `14720:478428` → keyword selected `14720:491820` → result + tags + Clear All `14720:493130` |
| 1.2 Multi landmark | Dropdown open `14720:495417` → Bus Stop + Roadside `14720:497391` → result `14720:499453` |
| 1.3 Linked routes | Open `14720:500745` → Yes `14720:502704` → result `14720:504676` |
| 1.4 Combined | Filled card `14720:508701` → result `14720:510611` (the old 9-step row repeats the earlier states) |
| 1.5 No result | Landing inline error `14720:511903`; listing "No data" `14708:505393` |
| 1.6 Filter on the listing | Popover, All Landmark `14720:513756` → Bus Stop only `14720:515716` → result `14720:517530` |

**How the screens were built:**
- **Landing search card:** a hand-made container frame (fill #fafafa, stroke, shadow) holding COMPASS `Input`, `Button` (Primary) and 2 × `Select`. It sits inside the table's `Empty state` frame, with the "No data" image hidden.
- **Suggestions / landmark / linked menus:** a clone of the COMPASS `Dropdown Menu` instance found inside the Date Selector (path `…2301:16742`). Items are set through `Text#507:55` and `State` (Hover / Selected).
- **Result layout, to match the old one:**
  - `Leave/Filter` is detached into "Filter row" so the CTA "Create new Route Point" sits on the same row as Filter Bar 3.0.
  - Below it is a tags row with `Tag / Basic` (Variant=Closeable) on the left and Clear All on the right.
- **Popover multi-select:** set the COMPASS `Select` to `Active=Yes, Placement=Bottom`, the inner `_Select / Select Input` to `Type=Multiple, State=Filled`, and the menu items to `State=Selected Multiple`.

**Gotchas:**
- On the COMPASS `Input`, `setProperties({State})` reports the new value but can leave the old variant in place: Focused stayed blue. Use `swapComponent(sibling variant)` and then re-set the text.
- A cloned header CTA keeps `layoutPositioning = ABSOLUTE`. Set it to `AUTO` after moving it into an auto-layout row.
- `getNodeByIdAsync` on a library icon and `createInstance` from a remote component timed out ("Unable to establish connection"). Clone an existing instance instead.

**Deviations:**
- The search input has no left search icon. No COMPASS SearchOutlined swap was available without a library import.
- The no-result copy is corrected: "can't found" → "can't find".

**Still to do:** Details, Create, Edit, Delete and Change History need the same NEW-above-OLD treatment.

### 2.4 Worksheet built (26 Nov 2026)
The COMPASS frames were cloned into the worksheet **Section 7** `14724:113616`, on the side-by-side page. The format copies the PD worksheet `14724:32844`; the standard is in the `code-to-figma` skill §4b. Restore point: "Before RPM worksheet build in Section 7 (26 Nov 2026)".

**Groups:**

| Column | Group | Content |
|---|---|---|
| 1 (x 357) | Listing (MOVE-967 / 737) | 6 flow rows, 17 frames |
| 2 (x 7417) | Details Drawer (738) | 2 states |
| 2 | Create (735) | 3 landmark variants; confirm → created flow; duplicate modal |
| 3 (x 12837) | Edit (736) | 2 locked-field states + incomplete data |
| 3 | Delete (745) | not in use / in use |
| 3 | Change History (739) | 1 frame |

- Cross-group arrows: Listing result → Details drawer, and Details → Edit.
- Frames are named `🟢 RPM - <Screen> - <State> (MOVE-xxx)`.
- The side-by-side sections are left intact.

### 2.5 Pattern components (26 Nov 2026)

The user asked for a new section that turns the repeated parts of the COMPASS worksheet (`Updated` `14724:113616`) into components, with variants for the differences. The goal: RPM changes often, so a change should be made once in a component and not by hand in 35 frames. Restore point: "Before RPM pattern components section (26 Nov 2026)". **The worksheet frames are not swapped to instances yet**; that waits for the user's review.

**Section** `🧩 RPM Pattern Components` `14729:263082`, below `Updated` (x 7494, y 10000), with six sub-sections. Small components are nested inside the bigger ones, so a change to the map, the linked-routes table, the footer or the upload block reaches every table, drawer and form that uses them.

| Sub-section | Component | Id | Variants | Source frames |
|---|---|---|---|---|
| 1 · Building blocks `14729:263083` | `RPM/Map` | `14729:263092` | none (width follows the parent) | details drawer map |
| | `RPM/Linked Routes Table` | `14729:263142` | State = Has routes / Empty | Details bus stop; Created |
| | `RPM/Table Footer` | `14729:263158` | text property `Summary` | listing result |
| | `RPM/Point Image Upload` | `14730:272682` | none | Create Others |
| 2 · Tables `14729:263084` | `RPM/Route Point Table` | `14730:263874` | State = Landing / Result / No data. Landing nests `RPM/Search Card`; Result nests `RPM/Table Footer` | `239930`, `240294`, `241397` |
| | `RPM/Change History Table` | `14730:264155` | none; nests `RPM/Table Footer` | `250429` |
| 3 · Containers `14729:263085` | `RPM/Search Card` | `14730:263327` | State = Default / Focused / Typing / Filled / No result | `240387`, `239930`, `240051`, `240173`, `241276` |
| | `RPM/Listing Toolbar` | `14730:263458` | Tags = 2 / 3 (Filter Bar 3.0 + CTA row, tag row + Clear All) | `240294`, `240631` |
| 4 · Drawers `14729:263086` | `RPM/Details Drawer` | `14730:272642` | Linked = Yes / No × Actions = Closed / Open (3 used combos). Nests `RPM/Map` + `RPM/Linked Routes Table` | `246193`, `247027`, `246361` |
| 5 · Forms `14729:263087` | `RPM/Point Form` | `14730:273128` | Mode = Create / Edit · linked × Landmark = Others / Bus stop / Building (5 used combos). Nests `RPM/Map` + `RPM/Point Image Upload` | `246612`, `246711`, `246811`, `249605`, `249705` |
| 6 · Modals `14729:263088` | `RPM/Modal` | `14730:273242` | Type = Confirm save / Duplicate point / Unable to update / Delete point / Unable to delete | `246912`, `247196`, `249806`, `250004`, `250186` |

**What stays outside components, on purpose:** the page shell (`Side Navbar`, `BusCom-HeaderWrapper`), the open dropdown menus (COMPASS `Dropdown Menu` placed on the frame), the filter popover, and the toast. They are library instances already; per the business-component rule, library instances are not wrapped again.

**Variant rule used:** only the states the worksheet actually shows. Data differences (landmark type in the drawer, select values in the search card, tag labels, modal titles) are overrides, not variants.

**Clean-up done inside the components only:**
- Hidden AM leftovers removed: hidden table rows with old column widths, and the hidden `Section 2–6` + `Expand button` in the drawer template.
- Drawer header: `BusCom-Detail Header Content` set to FILL (620). In the worksheet, two drawers (Details bus stop `246193`, Created `247027`, and the Delete frames cloned from them) have it at 405, which pushes Actions / Edit toward the middle and wraps the title to three lines.
- Drawer header: `itemReverseZIndex = true`, so the open Actions menu sits above the title. In the worksheet (`246361`) the title covers the red **Delete** item.
- Modal `Head`: right padding 32, so a long title no longer runs under the close ×. The "Unable to update" title hits the × in the worksheet.

**Findings in the worksheet, not fixed (Production untouched):**
- The three header / z-order / modal-title issues above.
- `Listing search, no result` (`241397`) and Change History still use the AM `Leave/Filter` bar, not the Filter Bar 3.0 row used by every other listing frame.
- Change History carries a hidden AM leftover "Select account (… MOVE-4458 …)".
- Change History footer says "1 – 6 of 6" but the pager shows pages 1 and 2.
- Links inside modals ("here", "View linked routes") are black + underline; elsewhere links use colorPrimaryText.
- No variant exists for Linked = Yes with the Actions menu open (Delete disabled). No frame shows it; add it if the ticket review needs it.

**Next step once the user approves:** swap the worksheet frames to instances, one frame per call, largest blocks first (drawer, form, table), then check each frame against its screenshot.

### 2.6 Worksheet swapped to components (26 Nov 2026)

All 31 frames in `Updated` `14724:113616` now use instances of the §2.5 components. Restore point: "Before RPM worksheet swap to pattern components (26 Nov 2026)".

| Frames | Swapped node → component |
|---|---|
| 7 listing results (`240294`, `240631`, `240969`, `241183`, `241509`, `241618`, `241727`) | Filter row + tags row → `RPM/Listing Toolbar` (Tags = 2 / 3 by visible tags); Table + footer → `RPM/Route Point Table` Result |
| 9 landing frames (`239930`, `240051`, `240173`, `240387`, `240509`, `240725`, `240847`, `241062`, `241276`) | Table → `RPM/Route Point Table` Landing, nested `RPM/Search Card` State set per frame; the hidden footer was removed |
| `241397` listing no result | Table → Route Point Table No data; its AM `Leave/Filter` bar is kept |
| Details / Created / Delete (`246193`, `246361`, `247027`, `250004`, `250186`) | drawer → `RPM/Details Drawer`; the listing behind the drawer → Route Point Table Result (its `Leave/Filter` kept) |
| Create / Edit forms (`246612`, `246711`, `246811`, `246912`, `247196`, `249605`, `249705`, `249806`) | Form card → `RPM/Point Form` (`249806` uses Edit · linked Building) |
| Modal frames (`246912`, `247196`, `249806`, `250004`, `250186`) | `Modals` → `RPM/Modal` type |
| Change History `250429` | filter + table + footer → `RPM/Change History Table` (the hidden "Select account" leftover is still in the frame) |

**How:** a script inserted each instance at the old node's index, copied the sizing, then walked both trees by layer name and copied the following onto the instance as overrides:
- text, through component text properties where bound;
- visibility;
- variant and text props of nested instances;
- fills and strokes on text and image layers.

Only after that was the old node removed. Every frame kept its height and position.

**Visible changes in the worksheet, all coming from the component fixes in §2.5:**
- The drawer header is 620 wide everywhere.
- The Actions menu sits above the title, so Delete is visible in `246361`.
- The modal title clears the ×.

**Next edit:** change the component, not the frame. Data stays as instance overrides.

## 3. Ticket flow coverage (30 Nov 2026), done; open questions in 3.4

Task: every flow in the RPM tickets must be in worksheet `Updated` `14724:113616` (file `qXIP07mlgJiPFHHmfeONIv`). Restore point before edits: "Before RPM ticket flow coverage (30 Nov 2026)" (version `2427514476855307636`).

### 3.1 Ticket changes the earlier builds missed (read 30 Nov 2026)
- **MOVE-1828 "Standardisation of ATOMS UI Pt. 1" (Done, 22 Apr 2026), section A.4 RPM:** search bar "Search Route Point"; remove column "Last Updated By"; rename the date column to "Last Updated"; drawer section "Route Point Details" → "Basic Information"; add Additional Information at the bottom (order: Last Updated On / By, then Created On / By); no "Delete Route Point" button at the bottom; buttons "Create" and "Save". B.2: no prompts in inputs on overlay / view / create / edit.
- **MOVE-2295 "…Pt. 2" (Done):** "Return to Listing" action on all full details pages; breadcrumbs; side-nav order (RPM sits under Operations after Routes).
- **UAT bugs with flow rules:** MOVE-2315 (drawer "See full details" → full page with Actions + Edit), MOVE-1333 (field labels per landmark type; Building shows Building Name and Additional Details), MOVE-1332 (empty-table copy "Please search or filter to view route points"), MOVE-1335 (listing keeps the last filter after edit), MOVE-1398 (save success message; no changes → back to listing, no error), MOVE-1321 (no address → full bus stop / taxi stand list, searchable), MOVE-1338 (changing stop / stand updates address and pin), MOVE-1381 / 1382 (Town cleared only when the new area excludes it), MOVE-2312 (manual Point Description is kept), MOVE-2868 (open: error toaster "Unable to create duplicate point" when saving unchanged coordinates again).
- **Not defined yet, do not design:** MOVE-936 (error points), MOVE-2612 (Town → Nearest MRT Station). Both "To Define Tasks".
- **Out of scope (Routes module):** MOVE-2548, MOVE-2611, MOVE-2869.
- **MOVE-967** was marked "will not do" in a 17 Mar 2025 comment, then revived on 8 Apr and moved to Done on 10 May 2025, so the search-first landing page stays.
- The old Figma pages hold states the tickets leave open: Linked Routes **modal** on the listing (`14015:175291`), full details page (`14039:400280`), edit confirm and success toast (`14016:135427`, `14032:70714`), delete success toast (`14035:99798`), "No bus stop found" negative case (`14168:457780`).

### 3.2 Coverage matrix (worksheet `Updated` `14724:113616`)
"Before" = state before this round; "Now" = the frame that covers it. `14724:` frames are older, `14740:` frames were added on 30 Nov; a short id keeps the prefix of the one before it.

| Ticket | Flow / state | Before | Now |
|---|---|---|---|
| 967 | Search-first landing, empty prompt | covered | `14724:239930` (copy question) |
| 967 | Landing, no result | covered | `14724:241276` |
| 737 / 1828 | Columns, Last Updated, sort on every column | outdated | table component, all listing frames |
| 737 | Default sort newest first | partial | all result frames reordered by date |
| 737 | Manual sort | missing | `14740:232152` |
| 737 | Keyword search: type, pick, result | covered | `14724:240051`, `240173`, `240294` |
| 737 | Landmark multi-select | covered | `14724:240387`, `240509`, `240631` |
| 737 | Linked Routes Yes / No | covered | `14724:240725`, `240847`, `240969` |
| 737 | Combined search | covered | `14724:241062`, `241183` |
| 737 | Filter popover | covered | `14724:241509`, `241618`, `241727` |
| 737 | Date range: picker, result | missing | `14740:225666`, `228436` |
| 737 | No result | covered | `14724:241397` |
| 737 | Linked Routes count → sub-table | missing | `14740:230036` (modal, form to confirm) |
| 737 / 735 | No create permission | missing | `14740:230552` |
| 738 / 1828 | Drawer: Basic Information, Additional Information order, image field | outdated | drawer component; `14724:246193`, `246361` |
| 738 / 1333 | Drawer per landmark type | partial (bus stop, building) | + `14740:236723` taxi, `237363` bus bay, `238003` roadside, `238643` others |
| 738 / 2315 | "See full details" → full page with Actions + Edit | missing | link in drawer component; `14740:240670` |
| 738 / 745 / 2295 | Full page, not in use, Actions → Delete; Return to Listing | missing | `14740:243255` |
| 737 / 738 | View-only permission drawer | missing | `14740:233752` |
| 735 | Empty form | missing | `14740:248193` |
| 735 | Address autocomplete | missing | `14740:250147` |
| 735 | Town shortlist | missing | `14740:252045` |
| 735 | Landmark Type options | missing | `14740:253943` |
| 735 | Others / Bus stop / Building | covered (header buttons overlapped) | `14724:246612`, `246711`, `246811` (fixed) |
| 735 | Taxi stand / Bus bay / Roadside | missing | `14740:257775`, `259758`, `261731` |
| 735 / 1321 | Bus stop name search | missing | `14740:255841` |
| 735 | Roadside prefix, Additional Details options | missing | `14740:267426`, `269379` |
| 735 | Image upload and remove | partial (button only) | `14740:271332` |
| 735 | Image over 2 MB | missing | **not drawn**, no copy |
| 735 | Missing required fields → field errors | missing | `14740:265569` (copy placeholder) |
| 735 | Confirm → created, toast | covered | `14724:246912`, `247027` |
| 735 | Duplicate within 5 m | covered | `14724:247196` |
| 2868 | Save duplicate again → toast | missing | `14740:273204` |
| 735 | Auto-fill from pin / stop selection, cancel | n/a | notes under `14740:255841`, `248193` |
| 736 | Linked = 0, all editable | missing | `14740:273764` |
| 736 | Linked bus stop / taxi stand lock | covered | `14724:249605` (note: taxi same) |
| 736 | Linked building / bus bay / roadside / others | covered | `14724:249705` (note) |
| 736 | Click locked map → message | missing | `14740:277681` |
| 736 | Duplicate check on edit | missing | `14740:279900` |
| 736 | Building → bus stop, none found | missing | `14740:275822` |
| 736 | Save with incomplete data | covered | `14724:249806` |
| 736 / 1398 | Confirm → saved + toast | missing | `14740:280020`, `280132` (copy to confirm) |
| 736 / 1398 | No change, save failure, cancel | n/a / missing copy | note under `14740:280132` |
| 745 | Not in use → confirm → deleted + toast | partial | `14724:250004`, `14740:280612` |
| 745 | In use → unable, link to routes | covered | `14724:250186` (+ note: opens `230036`) |
| 739 / 1828 | Table | covered | `14724:250429` |
| 739 | Search previous / new input, date range | missing | toolbar in table component; `14740:290962`, `292552` |
| 739 | Filters User / Edit type / Field edited, result | missing | `14740:294145`, `298062` |
| 936, 2612 | Error points; Nearest MRT Station | not defined | **not drawn** |
| 2548, 2611, 2869 | Routes module | out of scope | - |

Worksheet now holds **67 frames** (31 before + 36 new). Layout: three columns (listing x 357; details + create x 7417; edit + delete + history x 14277), rows of at most four frames, a flow label per frame, red arrows only between neighbouring steps, blue "Notes" and orange "Needs confirmation" boxes under frames, and a summary box at x 19350. Section 21190 × 18345; the pattern section moved to y 18945. Overlap check: none. Restore points: "Before / After RPM ticket flow coverage (30 Nov 2026)" (`2427514476855307636` / `2427518367560971660`).

### 3.3 Component and frame changes (supersedes details in 2.5)
- `RPM/Route Point Table`: three columns, all sortable; default rows newest first.
- `RPM/Details Drawer`: height 1760; "Basic Information"; "Point Image" row; Building Name + Additional Details; Additional Information starts with Last Updated; "See full details" link (text, no icon component). Bus stop mock data made consistent.
- `RPM/Point Form`: new variants Create · Taxi stand / Bus bay / Roadside / Not selected; hidden "Map lock message" in the Edit · linked variants.
- `RPM/Point Image Upload`: hidden "Uploaded file" card (hand-built).
- `RPM/Modal`: new `Type=Linked routes`.
- `RPM/Change History Table`: AM `Leave/Filter` replaced by Filter Bar 3.0 (date of change, search, filter); hidden tags row.
- Frames: Create / Edit primary button was absolute and overlapped Cancel (fixed on 8 frames); two-level breadcrumbs on Create / Edit / History; "Search point description" → "Search Route Point" in the old filter bar behind drawers.
- Hand-built (no component imported): full-page anchor nav, "See full details" / "See in Drawer" links, upload card, note boxes.

### 3.4 Open questions (mirrored as orange notes in Figma)
1. Landing copy: MOVE-967 "use the search bar of filters…" or MOVE-1332 "Please search or filter to view route points"?
2. Delete on a point in use: disabled (MOVE-737 / 738) or "Unable to delete" modal (MOVE-745, drawn)?
3. Linked Routes sub-table form: modal drawn from the old design; accordion or plain links also allowed. Route Status values?
4. Date filter label: keep "Last Updated On" after the column rename?
5. Error copy needed: required fields, image over 2 MB / wrong format, failed save.
6. Edit confirm modal, success copy and landing page: from the old design, not in tickets. Keep?
7. "Unable to create duplicate point" toast (MOVE-2868 is still Open): confirm. Multi-match list / map for duplicates?
8. Change History: search placeholder; page vs drawer tab.
9. Not designed until defined: MOVE-936, MOVE-2612. Side-nav order from MOVE-2295 not applied to the shared side bar.

Known leftovers: `14724:241397` and the pages behind drawers still use the AM filter bar; modal links are black; drawer "Linked Routes (15)" shows three sample rows while the listing row says 12; date picker months are placeholders.

### 3.5 Tool notes from this round
- The official Figma MCP `get_screenshot` lagged behind live edits. For fresh images without changing the bridge's active file, call `figma_execute` with `fileKey`, return `exportAsync` + `base64Encode` plus about 100k characters of padding so the result is saved to a file, then decode it locally.
- Removing a layer in a main component can shift instance overrides onto a newly added sibling; read the rows back after adding or removing layers.
- Inside `new Function` helpers kept on `globalThis`, `figma.mixed` from an earlier call does not compare equal; test `typeof fontName === 'symbol'`.

## Key audit of section "Updated" (15 Dec 2026)
Section `14724:113616` on page `14708:496103` "🧭 Route Point Manager — COMPASS side by side" (95 screens, 190 children). The user calls it the reference layout for DS migrations and asked whether every screen uses the new DS + local business components. Audit (local components walked into, hidden counted), keys checked against `migration-catalog.json`:
- **New, OK:** local `RPM/Route Point Table`, `RPM/Search Card`, `RPM/Listing Toolbar`, `RPM/Table Footer`, `RPM/Details Drawer`, `RPM/Map`, `RPM/Linked Routes Table`, `RPM/Point Form`, `RPM/Point Image Upload`, `RPM/Modal`, `RPM/Change History Table`; COMPASS Header Item, Table cell, Select, InputNumber, Empty/Image, Form Item Vertical, Button (`300259…`); ATOM BC BusCom-HeaderWrapper, BusCom-Header Text, Filter Bar 3.0, Group Content Cell.
- **Old library still present** (catalog `legacyToNew` old keys or the old SCD navbar): Side Navbar `97e5d782` ×67 (all visible); Button `da2f6b04` ×183 (35 hidden); Input `5ee57331` ×9; Tag/Basic `cddf046a` ×41; Table Filter Group Header ×3; Form Label Vertical ×4 (hidden); Activity Table DatePicker ×4 (hidden); Button Close `a04688f1` ×18 (inside RPM/Details Drawer); Buttons `7e119cac` ×13; _Select / Select Input `a483e772` ×13; Dropdown Menu Item / Divider (in the drawer); RT-Section Header `41d1c0f0` ×40.
- **Not in the catalog (library unknown, check):** Tab/Tab Group `9a56e4af` (hidden), Leave/Filter `35ed9d99`, Dropdown Menu `f2a65106`, pagination items (Arrow / Number / More), Detail Label `87797c85`, Icon ExclamationCircleFilled `8a34d951`, Toaster Pop-up Message `71e38f72`, _Select / Select Input `66e4bb8d`, DatePicker Menu `0a3dfbbe`.
- Verdict: **layout and the local business component approach are a good reference; the section is not yet 100 % new DS.**
- **Review section built (user request, 15 Dec 2026):** page `14762:160243` "📝 Review notes — findings & questions (not design)" (new, last in the page list), section `14762:160244`. 19 cards, 4 per row: red border = A (old per catalog, 10 cards), amber = B (library unknown, 9 cards). Each card: name, key, count (hidden), where it sits (screen vs inside which local RPM/ component), suggested replacement, and a copy of a real example. Routine `rpmOldCard` in root plugin data. Nothing on the design page was changed.
- **Button swap done (15 Dec 2026):** old Button `da2f6b04` → COMPASS Button set `14708:452203` (key `300259f9`). Same property schema (Type / Size / State / Content / Ghost / Danger / Shape, Button Text, icon swaps), so `swapComponent` to the variant with the same name keeps text and icons. Swapped 16 inside local component mains (RPM/Listing Toolbar Tags variants, RPM/Details Drawer variants, RPM/Change History Table, RPM/Point Image Upload, RPM/Search Card State=Default) + 4 in the other RPM/Search Card variants + 87 directly on screens. Re-audit: **0 old Button**, 199 COMPASS Button (41 hidden). Buttons nested inside ATOM BC Filter Bar internals are the library's own and were not touched. Routine `rpmBtnSwap`. Restore points "Before COMPASS Button swap on RPM Updated (15 Dec 2026)" / "COMPASS Button swap on RPM Updated done (15 Dec 2026)". Review card marked DONE.
- Lesson: when scanning a local component set, scan **every variant**, not only the ones the screens point at first; the 4 extra Search Card variants were missed in the first pass and caught by the re-audit.
- **Next parts started (15 Dec 2026, user: "update from the local business components; if something is inside ATOM BC, tell me").** COMPASS sets imported via the official Figma MCP (raw instances at x -4000 on page `14708:496103`, to delete when done): Side Navbar set `14763:52425` (inst `14763:52504`), Input set `14708:452075` (inst `14763:52721`), Tag / Basic set `14708:452199` (inst `14763:52729`), Button Close set `14763:52732` (inst `14763:52751`).
  - **Side Navbar pilot, half-done:** old navbar `14724:239931` on screen `14724:239930` was swapped to COMPASS (Collapsed=False). After the swap the old "Route Point Manager" Level-1 Active override stayed but its label went blank in the render; the new component also has a Level-2 "Route Point Manager" under Operations (hidden by me). Target = same as Sub-con Driver: Level-2 RPM under Operations visible + State=Active, Level-1 item hidden. Finish the pilot, screenshot, then roll out to the other 66 screens.
  - Bridge dropped (pair code 4NSBH4 given); official MCP also reconnecting at the time.
- **Done 15 Dec 2026 (bridge):** Side Navbar pilot fixed (Level-2 "Route Point Manager" under Operations visible + State=Active, Level-1 item hidden) and cloned onto the other 66 screens (67/67 COMPASS). Routine `rpmLocalSwap` (map in `rpmSwapMap`) walked all 34 local component variants: Input → COMPASS Input, Tag / Basic → COMPASS Tag / Basic, Button Close → COMPASS Button Close (same property schemas; 21 swaps in local components + 4 on screens). Re-audit: 0 old Side Navbar / Button / Input / Tag Basic / Button Close. Imported raw instances deleted. Review cards marked DONE. Restore point "Side Navbar, Input, Tag, Button Close swapped on RPM (15 Dec 2026)".
- **Stopped — needs the user (their rule: report anything that comes from an ATOM business component):** the rest of group A sits inside **detached ATOM BC structures**:
  - In `RPM/Details Drawer` (set `14730:272642`), the header is FRAMES copied from ATOM BC: `Drawers Template` › `BusCom-Detail Header Content` › `BusCom-Details Button 2.0`. The old `Buttons` (7e119cac), `_Select / Select Input` "Actions" (a483e772), `_Dropdown Menu` items/divider (b057b076 / 22054ecd) live there; `RT-Section Header` (41d1c0f0) is the drawer's section title from the same template. Options: (1) replace the detached header with the real ATOM BC `BusCom-Detail Header Content` / `BusCom-Details Button 2.0` (Library=COMPASS) instances, or (2) keep the detached frames and swap the inner pieces to COMPASS by hand.
  - The open filter popover on 3 screens (Table Filter Group Header, Form Label Vertical, Activity Table DatePicker) is a hand-assembled copy of ATOM BC Table Filter Dropdown; fix = use Filter Bar 3.0's built-in popover (as on Sub-con Driver).
- Review cards for the 5 ATOM-BC-related items marked "⏸ WAITING FOR DECISION" (orange, with the reason and options) on 15 Dec 2026; user will check later.

## Legacy-alignment check (16 Dec 2026, read-only, no Figma change)
Against the user's rule of 16 Dec (legacy untouched; new pages match legacy flows exactly, DS parts only):
- **Legacy pages untouched:** the 4 ✏️ MOVE pages hold no RPM/ components and no 🟢 frames.
- **Flows are not legacy-only:** worksheet `Updated` `14724:113616` has 67 screens: ~31 rebuilt from legacy (`14724:` ids) and **36 added on 30 Nov from tickets** (`14740:` ids, KB §3.2: manual sort, date range, permissions, landmark-type drawers, full page, form states, edit cases…), plus MOVE-1828 / 2295 changes (column removed, labels renamed, Return to Listing). This was the 30 Nov request (full ticket coverage) and conflicts with "no flow may change" unless the user keeps them.
- **28 note boxes on the design worksheet** ("❓ Needs confirmation — …" / "⚡ Notes — …", `14740:328811`…`328892`) break the 2 Dec rule (findings only on the Review notes page).
- **DS migration not finished:** 5 ATOM-BC items waiting for the user's decision + 9 library-unknown items (see "Key audit of section Updated").
- Not done: a screen-by-screen text diff against legacy. Updated frames carry no `src` link to legacy, so pairing needs the side-by-side page (sections 1–6) as the bridge.
- **16 Dec 2026 decision (user):** the 36 ticket-added screens stay but must be marked 🎫 + memo; ticket-backed copy/column changes stay but marked. Parity work on RPM **not started yet** (no `src` link: pair via side-by-side page first, then run `parityAudit`).
