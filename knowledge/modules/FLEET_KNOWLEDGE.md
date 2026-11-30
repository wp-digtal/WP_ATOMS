# Fleet (WLA: Operations - Fleet) knowledge base

Studied 10 Nov 2026, read-only. The user said: "pelajari file ini … tidak akan meminta kamu edit apapun … nanti saya akan minta kamu buat page di file ini yang menggunakan design system kita yang baru". Nothing was changed in Figma.

## 1. Where things are

- **Figma file:** "🚍 WLA: Operations - Fleet" `0wGJrFQ9M5p24utxxvlMY5`. It is a legacy file on the **old design system**: `Page Wireframes` instances, old side nav with Notifications, Operations > Fleet Owners / Fleets / Drivers.
- **Epic:** MOVE-125 "WLA: Operations - Fleet", Jira site `westpoint` (cloudId `e42e860c-a0bf-47e3-8f55-c39fb332b7c5`). Thumbnail: created 20 Jan 2025 by Daniel Roy, owner Brice Tan.
- **Later change requests:** epic MOVE-2543 "WLA: Change Requests". Mobile responsive: MOVE-2673 (under MOVE-2664, To Define Tasks).

## 2. Pages in the file

One page per ticket.

| Page id | Page | What is really on it |
|---|---|---|
| `0:1` | Thumbnail | Cover. Its quick links still point to Sub-contractor tickets (MOVE-562/577/578/579/580/583), a copy leftover. |
| `6002:10` | Project Info | Feature notes for approve / reject / suspend rules and the full create-field list (text `10024:135777`), plus a draft field grid `10036:57721`. |
| `10017:157404` | MOVE-600 Create Vehicle | **The only page with real Fleet work.** The template section `10017:157405` sits at the top. The real flows are below it, outside the section: Basic Information, Vehicle Equipment, Certificates & Permits, Specification, Financial Data, Document, Submit & Confirm, then listing / drawer frames (around y 25 000–38 000), then section `🧩 Component States` `10055:206705`. |
| `10030:135781` … `10021:345652` | MOVE-602/603/604/605/606/607/649/665–669/670/780/781/782 | **Placeholders.** Each has the same `User Flow` section, copied from the **Sub-contractor listing** flow (filter open/close steps). The screens show Sub-contractors, not vehicles. A stray "MOVE-604 Deactivate Vehicle" text sits on most pages. |
| `4001:8`, `4001:9`, `6002:30191` | Prototype page, Feedback, Research | Empty. |

**Reference frames that are real Fleet UI** (MOVE-600 page):
- Listing with highlights: `10046:148008`, `10091:254251`, `10099:370528`.
- Details drawer over the listing: `10092:261076`, e.g. "WES153R-PC1234X-SG" with Pending Information tags, Actions + Edit, sections Basic Information / In-Vehicle Equipment.

## 3. What the old design shows vs what the tickets say now

| Area | Old Figma | Current ticket | Use |
|---|---|---|---|
| Listing columns | Vehicle Code, Vehicle License Plate, Fleet Owner, Vehicle Type, Passenger Capacity, … | **MOVE-797:** drop Vehicle Code and Vehicle Type. Order: Vehicle Licence Plate (frozen left), Fleet Owner (+ number below), Driver (+ number; name links to driver details in a new tab), Passenger Capacity, Remarks ("-" if empty), Vehicle Status, Approval Status, Last Updated (default sort, newest first), Updated By | Ticket |
| Search / filter | Search "Search for Fleets…", date range, filter icon | **MOVE-797:** search by Licence Plate and Fleet Owner. Filters: Fleet Owner (multi + search), Driver (multi + search), Passenger Capacity (number range), Vehicle Status (multi), Approval Status (multi). Date range: Last Updated On | Ticket |
| Highlights | 5 cards: Pending information, Pending approval, Rejected, Unassigned, Certificate/Permit expiring ≤ 30 days | MOVE-607, plus MOVE-789 (Expiring Road Tax highlight) | Ticket + house rule: highlight cards → quick filters / tab counts (see `LESSONS_LEARNED.md`) |
| Create / Edit form | Multi-step tabs per section | **MOVE-2554 (CR, Done):** one page with sections and tab-like quick-access buttons that auto-scroll, like the Incidents module. Own vehicle: Basic Information, In-vehicle Equipment, Certificates & Permits, Specifications, Financial Data, Documents. Sub-con vehicle: Basic Information, In-vehicle Equipment, Documents. Edit uses the same layout. | Ticket |
| Fire extinguisher / road tax | Old fields | MOVE-2547, MOVE-782, MOVE-780 | Read the tickets before building |
| Statuses | Vehicle status: Active, Suspended (+ Deactivated); Approval: Pending Information, Pending Approval, Approved, Rejected | MOVE-602/603/604/670/792 | Ticket |

## 4. Ticket map (MOVE-125 children)

- **Done:**
  - 600 Create, 601 Edit, 602 Suspend, 603 Unsuspend, 604 Deactivate;
  - 605 Listing, 606 Details, 607 Highlights;
  - 665–669 field groups (667/668/669 shown only if Fleet Owner = tenant);
  - 670 Approve / Reject;
  - 780 Road Tax Expiry, 781 Bus Check Completion, 782 Fire Extinguisher, 783 First Aid Kit;
  - 789 Expiring Road Tax highlight, 790 Status tags for expiry fields, 792 Vehicle status logic from expiry fields;
  - 797 Listing columns / filters, 799 Field changes, 800 One view permission;
  - 828 More than one Fleet Owner per sub-con vehicle, 978 In-flow assign sub-con driver;
  - 1700 Change History (BE 2420), 1146 UAT bugs.
- **To Define Tasks / Icebox:**
  - 649 Vehicle Change History (old story);
  - 726 Custom listing view, 727 Type-to-search, 750 Customise highlight cards;
  - 751 Currency dropdown, 779 Diesel tag vs fuel type, 784, 786 (KIV), 787, 788;
  - 798 (to remove).
- **Rules from Project Info and the tickets:**
  - **Approve / reject:**
    - Only when approval status = Pending Approval and the vehicle is Active or Suspended.
    - Can be done from the details drawer or the details page.
    - Reject needs a reason.
    - Master and Junior System Admin can approve; staff cannot approve their own vehicle without a special permission.
  - **Suspend:**
    - Allowed when the sub-contractor and the vehicle are Active.
    - If the vehicle has active trips, the user must reassign them first.
    - A reason is required.
    - The change shows in Change History.

## 5. Plan agreed for the rebuild

Waiting for the user's go-ahead; see `CHANGELOG.md` Open items.
- Build in **this file**, on a new page, with COMPASS + ATOM business components (`COMPONENT_MAP.md` §A). Never with the old `Page Wireframes`.
- Follow the `code-to-figma` / Production documentation standard: rows per flow, flow labels, notes, and every state.
- **Open question:** does this file have the COMPASS and ATOM Business Component libraries enabled? Library imports timed out in the PD file. If they time out here, a starter frame must be pasted in from a Production file (the bridge sees one file per pairing).

## 6. COMPASS rebuild (26 Nov 2026)

The user asked for a side-by-side COMPASS page like Route Point Manager, then a pattern components section. **Decisions (user, 26 Nov):** NEW follows the latest tickets, with notes so readers can still see the old design; cover all tickets (NEW-only where no old frame exists). **Jira was not reachable in this session** (the westpoint cloud id was not granted), so §3–§4 of this file were the ticket source; every row note says so. Restore point: "Before Fleet COMPASS side-by-side page (26 Nov 2026)".

**Page** `🧭 Fleet — COMPASS side by side` `12014:293731` (placed before the MOVE-600 page). Same grammar as RPM: per row a bold title, grey notes, "🟢 NEW" label, NEW frames at row y + 260 with captions, OLD clones below (clones, the MOVE-600 page is untouched), blue arrows, plus a blue `Docs/Notes` (Big · Flow) "Old design vs ticket" box at the end of each NEW row.

**Templates (outside the sections, x −3000):** page shell `12014:294479` (COMPASS Side Navbar with Operations › Fleets active, BusCom-HeaderWrapper "Fleets", 6-card highlight grid) and the details drawer `12018:336061`. Clone them for new frames.

**Section 1 · Listing** `12015:304925`:

| Row | NEW | OLD clones |
|---|---|---|
| 1.1 View listing | Default `12015:304926` → scrolled right, plate frozen `12016:306306` | `12017:316042` |
| 1.2 Highlights | Pending Approval active `12016:306726` | `12017:317139` |
| 1.3 Date filter | Range applied `12016:307618` | `12017:318236`, `12017:319333`, `12017:320430` |
| 1.4 Filter | Filter open `12016:310839` → Vehicle Status = Suspended `12017:313286` | `12017:320434`, `12017:321531` |
| 1.5 Search | Result "PA24" `12017:314267`, no result `12017:315155` | `12017:322712`, `12017:323809`, `12017:324523` |

**Section 2 · Details** `12018:336274`: drawer per approval status, Pending Information `12018:336275`, Pending Approval `12018:336651`, Approved `12018:337027` (adds Approved On / By). OLD: `12018:338959`, `12018:340541`, `12018:342124`.

**How it was built:**
- Listing table: COMPASS `Table / Table cell` (Type=Text, Type=Tag) and `Header Item` (Sort=Yes), imported as single variants. MOVE-797 columns are wider than 1156, so the table is a frozen `Frozen column` (plate) + clipped `Scroll area`; "scrolled right" moves `Scroll content` to x −506.
- Highlights: the BusCom-HeaderWrapper grid holds only 3 cards, so its grid is hidden and a copy of its card frames (6 cards) sits below the header.
- Filter popover: the ATOM `Table Filter Dropdown` already has a `Sub-Module=Fleet` variant (Fleet Owner, Vehicle Type, Driver, Passenger Capacity min/max, Fleet Status, Approval Status). Placed as a frame-level instance; Vehicle Type hidden (MOVE-797), "Fleet Status" relabelled "Vehicle Status". The filter icon is the `Table Filter with Buttons` Fleet variant with `Active=True` and its built-in dropdown hidden (instance children can't be moved).
- Drawer: ATOM `BusCom-Detail Header Content` (View Type=Drawer) + COMPASS `Title` Level=5 section headings + hand-built label/value cells.

**Library import problems (important for the next session):**
- Imports work but are slow; some never return and then block every later *new* import in the same file (already-imported keys still resolve in seconds). Hung here: `Table / Table cell` as a full set (worked as a single variant after ~50 s), `Pagination`, `_Pagination` items, `Tag / Basic`, ATOM `Table Filter Dropdown 2.0`, ATOM `Drawers Template`.
- Workaround used: harvest nested main components from components already in the file (`getMainComponentAsync` on instances inside an imported set) and create instances from those. That gave Date Selector, Table Filter with Buttons (with Fleet variants), Tag / Status (ATOM set with business statuses), BusCom-Detail Header Content, Title, Select Menu, Dropdown Menu Item.
- **Hand-built because of the hung imports** (named "(hand-built …)"): table footer pagination (COMPASS Buttons), the no-result empty state (text only, no Empty / Image icon), drawer field cells (no Group Content Cell). Swap them for the real components once an import works (try a fresh Figma session).
- Screenshots: `figma_capture_screenshot` / `figma_take_screenshot` only target the active file, and the RPM file was pinned. Workaround: `exportAsync` + `figma.base64Encode` in `figma_execute` (the oversized result is saved to a file), decode it locally and read the image.

**Not done in phase 1 (open):**
- Applied-filter tags + Clear All row on 1.4.2 (needs `Tag / Basic`).
- Date picker open state on 1.3 (Date Selector `Menu Opened` variants exist; not drawn).
- Highlight cards for Rejected / Unassigned / expiring active states (only Pending Approval drawn).
- Drawer Actions menu per status (Approve / Reject when Pending Approval, Suspend / Deactivate, MOVE-602/604/670) and the own vs sub-con section rule (MOVE-667/668/669).

**Open questions for the user / PM:**
- The drawer title: old design used the Vehicle Code. MOVE-797 drops Vehicle Code from the listing; is the details title now the Licence Plate?
- Does Vehicle Type stay in the details / form (removed only from the listing by MOVE-797, or everywhere by MOVE-799)?
- Six highlight cards in one row get tight (labels wrap to two lines). Keep six, or move to quick filters / tab counts?

### 6.1 Phase 2: Section 3 · Create (26 Nov 2026)

User: "Lanjut tahap 2". Section `3 · Create (MOVE-600, 665–669, 780–783, 2554, 799, 828, 978)` `12020:350826` at y 19300 on page `12014:293731`: 19 NEW frames, 19 OLD clones. Rows are 4700 apart (NEW at row y + 260; OLD at row y + 3346 because the full-length form is ~2900 tall; row 3.8 uses + 1454).

**Defaults while the PM questions are open** (orange Docs/Notes `12020:373282` on the section): title = Vehicle Licence Plate; Vehicle Type kept in the form (Project Info create-field list); highlights stay 6 cards.

**New templates (x −3000):** create page `12019:349594` (BusCom-HeaderWrapper Type=Create with statuses and detail buttons hidden; a "Header actions" row Cancel / Save without Approval / Send for Approval; a white quick-access row of tab-like Buttons, the active one Primary · Ghost; six section cards with 2-column form grids), confirm modal `12020:353807` and success toast `12020:353829` (both hand-built).

| Row | NEW | OLD clones (MOVE-600 page) |
|---|---|---|
| 3.1 Own vehicle | empty `12020:350827` → scrolled to Certificates & Permits (1024 viewport) `12020:350966` → filled `12020:351433` | BI `10046:148008`, Vehicle Equipment `10098:365523`, Certificates `10051:189719`, Specification `10051:188438`, Financial `10055:203386`, Document `10053:201372`, Submit & Confirm `10218:334724` |
| 3.2 Sub-con vehicle | 3 sections + two Fleet Owners `12020:352569` | none (NEW only) |
| 3.3 Missing required | `12020:353332` | `10055:203886`, `10055:204121` |
| 3.4 Save without Approval | clicked `12020:353833` → drawer Pending Information + toast `12020:354102` | `10212:311498`, `10212:311499` |
| 3.5 Send for Approval | confirm modal `12020:354482` → Pending Approval + toast `12020:354642` | `10210:309632`, `10210:309873` |
| 3.6 Draft → send later | Actions › Send for Approval `12020:355690` → modal `12020:356842` → Pending Approval + toast `12020:357239` | `10212:313327`, `10212:313328` |
| 3.7 Cancel | discard modal `12020:357619` → listing `12020:357787` | `10218:321489`, `10218:321490` |
| 3.8 Multiple permits | permit 1 complete `12020:357973` → permit 2 in progress, Add permit disabled `12020:358440` | `10202:307703`, `10046:980591` |
| 3.9 In-flow sub-con driver | dropdown with "+ Create new sub-con driver" `12020:359150` → create modal `12020:362963` → selected + toast `12020:363204` | none (NEW only) |

**Components and deviations:**
- **Form items are not COMPASS-keyed.** The COMPASS `Form / Form Item / Vertical` import hung (150 s). The file already holds an AntD form-item set `_Form / Form Item / Vertical` `8035:30144` (key `733d5311…`, pulled in by the ATOM filter dropdown; not in the COMPASS file). It is used for every field (Text, Select, DatePicker, Textarea, Phone, Drag and Drop) instead of hand-drawing. Swap to COMPASS when an import works.
- Hand-built: confirm modal, toast (COMPASS Modal / Toaster imports not attempted after the hang), quick-access row (plain COMPASS Buttons, not the ATOM Tab Group).
- Required fields are assumed (Fleet Owner, Plate, Chassis, Country, Vehicle Type, Passenger Capacity, Road Tax Expiry). Error captions use `{{refer to copy}}`.
- Vehicle Code field dropped (MOVE-797). Documents section holds Vehicle Image + Documents uploads (Drag and Drop); no uploaded-file card state drawn.
- "Send for Approval" for a draft sits in the drawer Actions menu (Send for Approval / Suspend / Deactivate).
- Scrolled states are 1024 viewports with the page header hidden and the Header actions + quick-access row on top (sticky, assumed).

**Open questions (in addition to §6):** the required-field list (MOVE-665); minimum fields for the in-flow sub-con driver (MOVE-978); toast / modal copy (copy master list); is the quick-access row sticky.

### 6.2 Phase 3: Sections 4 Update, 5 Fleet Status, 6 Change History (26 Nov 2026)

User: "Lanjut tahap 3". Same rules (NEW above, untouched OLD clones below, "Old design vs ticket" note per row, defaults flagged in an orange Important note per section).

**New templates (x −3000):** edit page `12020:376030` (create page with breadcrumb "Fleets / Edit Vehicle", title = Licence Plate + status tags, actions Cancel / Save changes), tooltip `12020:377523` and reason modal `12021:396541` (hand-built modal + AntD textarea, required, with count). The confirm modal and toast are the phase 2 templates.

**Section 4 · Update** `12020:377527` (y 59000, rows 4700 apart, OLD at row y + 3346):

| Row | NEW | OLD clones |
|---|---|---|
| 4.1 Unable to edit | Pending Approval, Edit disabled + tooltip `12020:377528`; Deactivated `12020:378653` | `10091:254251`, `10092:268911` |
| 4.2 Able to edit | Approved drawer `12020:381592` → edit page `12020:381976` | `10051:196578`, `10091:216845`, `10092:262675` |
| 4.3 Pending Information / Rejected | edit with Save without Approval + Send for Approval `12020:382115` | `10092:261076`, `10142:294296`, `10142:294948` |
| 4.4 Approved | Chassis Number changed `12020:382967` → save confirm with the re-approval question `12020:383347` | `10142:297292`, `10142:294622`, `10142:294949` |
| 4.5 Cancel | discard modal `12020:383509` → drawer unchanged `12020:383677` | `10218:321109`, `10218:317160` |
| 4.6 Confirm | Save changes `12020:384061` → drawer + toast `12020:384334` | `10218:322356` |

**Section 5 · Fleet Status** `12021:396540` (y 87700, rows 4000 apart, OLD at row y + 2850). Every action runs from the drawer Actions menu (`BusCom-Details Action Button 2.0` Property 1=Active; menu items relabelled; the source menu's "Delete" item hidden):

| Row | NEW | OLD clones |
|---|---|---|
| 5.1 Suspend (MOVE-602) | menu `12021:396572` → blocked, reassign active trips `12021:397935` → reason empty `12021:398340` → filled `12021:398772` → Suspended + toast `12021:399204` | `10122:268380`, `268376`, `268378`, `268379`, `268377` |
| 5.2 Unsuspend (603) | menu `12021:402026` → confirm `12021:403341` → Active + toast `12021:403824` | `10123:278163`, `278159`, `278161`, `278162`, `278160` |
| 5.3 Deactivate (604) | menu `12021:404287` → reason filled `12021:405604` → Deactivated + toast `12021:406111` | `10099:370528`, `10099:372778`, `10122:266723`, `10106:248416`, `10122:253356` |
| 5.4 Approve (670) | menu `12021:408933` → confirm `12021:410237` → Approved + toast `12021:410634`; own vehicle, Approve / Reject disabled + tooltip `12021:411022` | `10164:363866`, `363862`, `363864`, `363865`, `363863` |
| 5.5 Reject (670) | menu `12021:412342` → reason empty `12022:417736` → filled `12022:418158` → Rejected + toast `12022:418582` | `10164:370951`, `370947`, `370949`, `370950`, `370948` |
| 5.6 Auto status (792, 790) | Road Tax expired → Suspended by "System", expiry tags Expired / Valid / Expiring `12022:421443` | NEW only |

**Section 6 · Change History** `12022:460290` (y 111500, NEW only): page `12022:460291` with filter bar (date + search previous / new input) and a COMPASS-cell table: Edit Type, Field Edited, Previous Input, New Input, Updated On + "by user", covering Create, Edit, Send for Approval, Approve, Reject and Suspend records.

**Deviations:**
- Same library situation as phase 2: AntD form items in this file (not COMPASS-keyed); modal, reason modal, toast and tooltip hand-built.
- Expiry tags use the ATOM `Tag / Status` set (Expired / Valid / Warning relabelled "Expiring in 29 days").
- Header tags on the edit page and drawers use the ATOM `Tag / Status` business statuses (Active, Approved, Pending Approval, Rejected, Suspended, Deactivated).
- 4.3 draws Rejected only; Pending Information is the same page with its own tag.
- The reassign-trips step (5.1.2) is a blocking modal; the reassignment screen belongs to the trip module.

**Open questions (in addition to §6 / §6.1):** does editing an Approved vehicle (e.g. Chassis Number) need re-approval (4.4); is a reason required for Deactivate and optional for Unsuspend; which expiry fields auto-suspend and what is the "expiring" window (MOVE-790 / 792); is Change History a page or a drawer tab, and does it list System changes.

### 6.3 Pattern components (26 Nov 2026) — swap done 30 Nov (all NEW frames)

User: "Lanjut pattern". Restore point: "Before Fleet pattern components section (26 Nov 2026)". Section `🧩 Fleet Pattern Components` `12022:591644` (y 114000), sub-sections: Building blocks `12022:591645`, Tables `12022:591646`, Containers `12022:591647`, Drawers `12022:591648`, Forms `12022:591649`, Modals & Feedback `12022:591650`. No helper text on canvas; component sets use layoutMode NONE; raw fills / strokes / text colours and radius 8 / 6 in hand-built parts are bound to COMPASS variables (186 paints, 34 radii; the link blue is not bound: colorPrimaryText did not resolve by id here).

| Component | Id | Variants / props | Nests |
|---|---|---|---|
| `Fleet/Field Cell` | `12022:591686` | Type = Plain / Sub-line / Status tag; text props Label, Value, Sub-line | ATOM Tag / Status |
| `Fleet/Table Footer` | `12022:591671` | text prop Summary | COMPASS Buttons |
| `Fleet/Toast` | `12022:591654` | text prop Message | — |
| `Fleet/Tooltip` | `12022:591660` | text prop Text | — |
| `Fleet/Vehicle Table` | `12022:594198` | State = Default / Scrolled right / No result. Scroll area is a clipped horizontal auto-layout; Scrolled right = align right. Filtered results = hide rows (overrides) | COMPASS cells, Fleet/Table Footer |
| `Fleet/Change History Table` | `12022:594248` | — | COMPASS cells, Fleet/Table Footer |
| `Fleet/Highlights Row` | `12022:594435` | Active = None / Pending Approval | BusCom card frames |
| `Fleet/Quick-access Bar` | `12022:594472` | Vehicle=Own · Active=Basic Information / Own · Certificates & Permits / Sub-con · Basic Information | COMPASS Buttons |
| `Fleet/Form Actions` | `12022:594528` | Type = Create · Draft / Edit · Approved | COMPASS Buttons |
| `Fleet/Vehicle Details Drawer` | `12022:593745` | Record = Draft / Approved / Auto-suspended × Actions = Closed / Open (5 used combos) | BusCom-Detail Header Content, Fleet/Field Cell |
| `Fleet/Permit Block` | `12022:594902` | State = Empty / Filled / Second permit in progress | AntD form items |
| `Fleet/Form Section` | `12023:596498` | Section (6) × State Empty / Filled / Error (12 used combos) | AntD form items, Fleet/Permit Block |
| `Fleet/Vehicle Form` | `12023:597316` | Vehicle = Own / Sub-con | Fleet/Form Section |
| `Fleet/Modal` | `12023:597386` | Type = Confirm / Confirm · Danger / Reason · Empty / Reason · Filled / Create sub-con driver | COMPASS Buttons, AntD form items |

**Imports retried once:** COMPASS `Empty / Image` hung again (150 s). Because a hung import blocks every later new import in this file, the Form Item, Tag / Basic and Pagination retries were not sent; all four stay known gaps (AntD form items, text-only empty state, Button pager, ATOM status tags).

**Swap status (26 Nov 2026, second round; stopped when the plugin got stuck on a long script):**
- Done (61 NEW frames): section 1 all 8; section 2 all 3; section 3 all 19 (drawer, listing, modal, toast frames and every create form frame); section 4 all 11; section 6 the Change History page `12022:460291`; section 5 `12021:396572`, `397935`, `398340`, `398772`, `399204`, `402026`, `403341`, `403824`, `404287`, `405604`.
- **Left (section 5, 10 frames):** `12021:406111`, `12021:408933` (the call for these two timed out; check them first: a half-swap leaves both the old `Vehicle Details drawer` frame and the new instance in `Overlay + Drawer`), `12021:410237`, `12021:410634`, `12021:411022`, `12021:412342`, `12022:417736`, `12022:418158`, `12022:418582`, `12022:421443` (auto-suspended).
- **How to finish:** reopen the Desktop Bridge plugin in the Fleet file, then run the stored routines (saved in the file's root plugin data): `await (new Function('FID', figma.root.getPluginData('fleetDrawerSwap')))(id)` for drawer / listing / modal / toast / tooltip frames (two per call max), and `await (new Function('FID','COPYBI', figma.root.getPluginData('fleetFormSwap')))(id, copyBasicInfo)` for form frames (one per call).
- Screenshot-checked after the swap: listing default `12015:304926`, drawer `12018:336651`, sub-con form `12020:352569` (Fleet Owner tags, plate, driver carried). Sections 4–6 not screenshot-checked yet.
- The create / edit templates at x −3000 stay plain templates (default answer, coordinator 26 Nov).
- Fixes made during the swap: `Fleet/Quick-access Bar` variants were named `Property 1=…` (an "=" inside a frame name before `createComponentFromNode` breaks the variant parse); renamed to `Vehicle=…, Active=…`. `Fleet/Vehicle Table` scroll area changed to a clipped horizontal auto-layout so hidden rows shrink the table.

### 6.4 Swap finished (30 Nov 2026)

- `12021:406111` and `12021:408933` were already fully swapped on 26 Nov (one `Fleet/Vehicle Details Drawer` instance in `Overlay + Drawer`, no leftover frame).
- The remaining 8 section-5 frames were swapped with the stored `fleetDrawerSwap` routine, at most two per call: `12021:410237`, `410634`, `411022`, `412342`, `12022:417736`, `418158`, `418582`, `421443`. Every frame kept its height.
- Check: every 🟢 frame in sections 1–6 (8 + 3 + 19 + 11 + 20 + 1 = 62) holds `Fleet/…` instances and no plain drawer frame. Text check on 5 section-5 frames: header tags match the flow (Rejected / Approved / Deactivated / Suspended by expiry / Pending Approval with the own-vehicle tooltip) and toast messages are carried over.
- Not done: a visual screenshot pass of sections 4–6 (the screenshot tool was not loaded in this session; the check was structural + text). The Rejected / Approve frames use the drawer variant `Record=Draft` with the status tag overridden; consider a `Record=Rejected` / `Pending Approval` variant if more screens need it.
- Known gaps unchanged: AntD form items, text-only empty state, pager from COMPASS Buttons, ATOM status tags, link colour not bound.

### 6.5 Visual + ticket check of sections 4–6 (30 Nov 2026)

The user asked for a visual pass of sections 4–6 and a check that the flows match the tickets. **Jira Westpoint is not reachable from this account** (the Atlassian connector only grants the `bluesilosg` Confluence site), so the ticket check used §3–§4 of this KB and the old Project Info rules. Restore point: "Before Fleet sections 4-6 visual fixes (30 Nov 2026)". All 32 frames were screenshotted (`figma_capture_screenshot`, active file pinned to Fleet).

**Matches the ticket rules:** Edit blocked when Deactivated or Pending Approval (4.1); Edit uses the one-page layout (MOVE-2554); Rejected → Save without Approval / Send for Approval; Suspend needs a reason and is blocked by active trips (MOVE-602); Approve / Reject only on Pending Approval, Reject needs a reason, own vehicle blocked with tooltip (MOVE-670); auto-suspend with expiry tags (MOVE-792 / 790); Change History logs approve / reject / suspend.

**Fixed (own errors):**
- Edit button was enabled on Pending Approval / Deactivated drawers, contradicting 4.1. Set `State=Disabled` on 10 frames: `12021:408933`, `410237`, `411022`, `412342`, `12022:417736`, `418158`, `12018:336651`, `12020:354642`, `357239`, `12021:406111`.
- Approve-disabled frame `12021:411022`: the tooltip covered the Reject item; moved left of the menu (`12034:17356` x 838 y 89).
- Change History `12022:460291`: date range end read "23 Oct 2024"; now "26 Nov 2026".

**Open findings (not fixed, need a decision or more work):**
1. `Fleet/Vehicle Details Drawer` has **no close (×) button** (RPM's COMPASS drawer has one). Needs an icon import, which tends to hang here.
2. Edit pages show **empty upload areas** for an existing vehicle; they should list the uploaded image / documents.
3. Data mismatches drawer vs edit page: GPS "NA" vs "Not installed"; Insurance Provider "NTUC" vs "NTUC Income".
4. After save / status change the drawer still shows the old Chassis Number (4.4 changed it) and the old "Last Updated On".
5. The manually **Suspended** drawer (`12021:399204`) shows no Suspended On / By or reason, while the auto-suspended one does.
6. Edit when Rejected (`12020:382115`) does not show the rejection reason.
7. Save-confirm modal (`12020:383347`) carries the open question "[Open question: does this send the vehicle back for approval?]" inside the UI copy; move it to a Docs note once the PM answers.
8. Auto-suspended frame: Suspended On 02 Nov 2026 is earlier than Created On 25 Nov 2026.
9. Change History sequence: Reject → Approve with no second Send for Approval in between; no Deactivate / Unsuspend rows.
10. The Actions menu repeats Download and Change History, which are already header buttons (reviewer rule: don't repeat).

### 6.6 Open findings fixed (30 Nov 2026)

User: "Ya, perbaiki" (findings #1–5, #8–10 of §6.5; #6 rejection reason and #7 in-UI open question wait for the PM). Restore point: "Before Fleet open findings fixes (30 Nov 2026)".

- **#1 Close button:** added `Button Close (hand-built, COMPASS import hangs)` (22×22, × in #000 45%) at the top-right of all 5 `Fleet/Vehicle Details Drawer` variants (`12022:593745`). The COMPASS `Button Close` set (key `964bded1fcbda0881bb0387048fb0c90e8c3956c`) import hung for 180 s again; swap it in when imports work.
- **#10 Menu:** Download and Change History hidden from the Actions dropdown in both `Actions=Open` variants (plus the trailing divider); every open-menu frame now lists only status actions.
- **#3 Data:** drawer GPS → "Not installed", Insurance Provider → "NTUC Income" in all variants (matches the edit form).
- **#2 Uploads:** new variant `Fleet/Form Section` `Section=Documents, State=Filled` `12038:437778` (upload areas + hand-built uploaded-file rows, fills bound to colorFillAlter / colorTextTertiary; link blue not bound). Applied to the 6 edit frames in section 4; they grew to 2960, and the two modal overlays were resized to match. Set resized to fit.
- **#4 Saved drawer** `12020:384334`: Chassis 1HGCM82633A654321, Last Updated 26 Nov 2026, 11:30am · Just now.
- **#5 Manual suspend** `12021:399204`: drawer swapped to `Record=Auto-suspended` and overridden (expiry cells back to plain sub-lines; Suspended On 26 Nov 2026, 10:12am; Suspended By Heikke Ekkieh with the reason as sub-line; Last Updated updated). Fixed a leftover Select/Icon override on the Approved tag; frame grown to 2472 with its overlay.
- **#8 Auto-suspend dates** (component variant): Road Tax expired 25 Nov 2026 → Suspended On 26 Nov 2026, 12:00am (9 hours ago) → Last Updated 26 Nov 2026, 9:15am by Sing Yeen. Dataset "today" = 26 Nov.
- **#9 Change History** `12022:460291`: rows now Create → Edit Chassis → Send for Approval → Reject → Send for Approval (Rejected → Pending Approval, 26 Nov 8:40am) → Approve → Suspend. The Road Tax edit row was dropped to keep 7 rows.
- Still open: #6 (show rejection reason on Edit when Rejected?) and #7 (in-UI open question in the save-confirm modal) — both wait for PM answers (C4).
