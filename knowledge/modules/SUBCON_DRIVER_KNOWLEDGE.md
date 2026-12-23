# Sub-contractor Driver (Ops module): knowledge

Started 30 Nov 2026. Figma file `9gotNmv8gyNrMbzabQYWjV` ("🧑🏻‍✈️ WLA: Operations - Sub Contrator Driver"). Jira epic MOVE-127.

## 1. User task (30 Nov 2026)
1. New page. 2. Collect every screen on it. 3. Recap all flows using the Jira tickets; ignore duplicate flows. 4. Duplicate everything and rebuild the copy with the **new** components (COMPASS + ATOM Business Component `Library=COMPASS`), not the old ones. Ask the user about anything unclear or missing in the new library.

## 2. Tickets (read 30 Nov 2026)
MOVE-641 create, 642 edit, 643 listing, 644 details, 645 suspend, 646 unsuspend, 647 deactivate, 648 change history (in development), 756 field table, 757 approve/reject, 796 highlights, 1016 licence images, 1701 change history, 2571 duplicate-mobile copy CR (done), 2826 open bug (one suspension reason for several expired licences), 4464 / 4467 CRs with empty descriptions (details drawer/page format; suspend and unsuspend modals).
Statuses: Driver Status active / suspended / deactivated. Approval Status pending information / pending approval / approved / rejected.

## 3. Pages in the file
Release pages used: `10030:135781` (643), `10017:157404` (641), `10017:169957` (642), `10017:182893` (757, 645-648). Four "(on update | Ignore it)" pages were **excluded**, but they hold more screens and extra flows (641: 82 vs 71; 643: 50 vs 27; 642: 21 vs 12; status: 63 vs 29). Ask the user before relying on that exclusion.

Screens are instances of the remote legacy library "🧩 Sub-contractor Drivers Template" (`SCD-Page Wireframes`, `SDC-Page Wireframes`), so a rebuild needs the copy detached.

## 4. Consolidated page (built 30 Nov 2026)
Page `12546:1325923` "🗂️ SCD — All Flows (Consolidated)". Restore point "Before consolidated flow page (30 Nov 2026)". Source pages untouched.
| Section | Id | Tickets |
|---|---|---|
| A Listing, search, filter | `12547:1325924` | 643, 796 |
| B View details | `12547:1342503` | 644 |
| C Create | `12547:1345963` | 641, 756 |
| D Create special cases | `12547:1373958` | 641, 756 |
| E Edit | `12547:1380544` | 642 |
| F Approve / Reject | `12547:1389505` | 757 |
| G Suspend / Unsuspend | `12547:1401199` | 645, 646 |
| H Deactivate | `12547:1413918` | 647 |

139 source screens → 125 copied (skipped: 7 repeats inside a flow, 1 duplicate "Driving Licence Number" flow, 1 duplicate "edit pending approval" flow). Duplicate test = same visible text, component properties and sizes. Routines in file root plugin data: `scdSigCode`, `scdFlows`, `scdPlan`, `scdBuild` (idempotent; clear section plugin data `done` to re-flow).

On-page notes: overview `12547:1420897`, needs confirmation `12547:1420916` (both left of the sections). Sections screenshot-checked (A, C); rows were re-spaced for screens whose content overflows 1024 px.

## 5. Gaps found (design vs tickets)
- No change history screens (648 / 1701).
- No licence image upload/view screens (1016).
- Duplicate mobile copy on screen "Mobile number already exist, please try using another number" ≠ MOVE-2571 "Number already in use by an existing driver. Please check that you are not creating a duplicate record."
- Details drawer sample data shows "Suspended On/By" while the status tag is Active.
- Spelling "Driver License" on the drawer vs "Licence" in tickets.
- Not yet checked: modal copy against 645 / 646 / 647 / 757.

## 6. Migration to new components (not started)
A library import test from this file (BusCom-HeaderWrapper key `ab0c3af2…`) hung the plugin for several minutes and returned no result.

Blocker: ATOM Business Component changes are **not published** (`getPublishStatusAsync`: CHANGED / UNPUBLISHED), and neither ATOM BC nor COMPASS is enabled in this file. The user has to publish and enable them.

Old parts found on 8 sample screens and the likely replacement (to confirm with the user):
| Old | New |
|---|---|
| Breadcrumbs, Title, Header Wrapper, Highlights Card Grid | BusCom-HeaderWrapper (Library=COMPASS) |
| Table Query Searchbar, Date Selector, Table Filter with Buttons | Filter Bar 3.0, Table Filter Dropdown 2.0 |
| Drawers, Detail Header, Details Actions Button | Drawers Template, BusCom-Detail Header Content |
| SCD-Details Content Section / Row | Group Content Cell, Sales/Row Content |
| Button, Select, Input, Tag / Status, Pagination, Avatar, Badge, icons, form labels | COMPASS |
| Side Navbar + menu items | no BC equivalent: COMPASS Menu, or keep |
| SCD/SDC Table Module, header and cell content | no BC equivalent: COMPASS Table (rebuild), or keep |
| SCD-Form Content Wrapper, Form Header / Buttons | no BC equivalent: rebuild with COMPASS Form Item |

## 7. Library check (30 Nov 2026, after the user attached the libraries)
- ATOM Business Component and COMPASS are now enabled in the Sub-con file.
- Import works again: BusCom-HeaderWrapper (`ab0c3af2…`) and COMPASS Button (`300259f9…`) in about 13 s.
- **ATOM BC is still not published**: the imported HeaderWrapper has only the old `Type / State / Status / Version` variants (no `Library`); in the source file the sets read CHANGED, Drawers Template UNPUBLISHED. The user must publish from the ATOM BC file, then rebuild can start.

**Publish (30 Nov 2026):** the user will publish ATOM BC manually (the agent did not publish or open the publish dialog). Status before publishing, 33 items: 25 CHANGED, 8 UNPUBLISHED. UNPUBLISHED = 5 single components turned into sets in round 5 (Frontend Only App `497:108924`, Detail Pages Template - Old `496:43340`, Drawers Template `496:46301`, GPS Bottom Panel `497:107765`, GPS Map `497:108426`) and 3 duplicate-name sets that were already sets before this work (Tab/Tab Item `424:16514`, Tab/Tab Group `424:16506`, Table Filter Dropdown 2.0 `424:16538`): publishing those adds duplicate names to the library, so the user may leave them unticked. After publishing: re-import `ab0c3af2…` in the Sub-con file and check for the `Library` property, then build the 3-screen pilot.

## 8. Migration started (30 Nov 2026)
User's method: 1 group, 2 duplicate + update components, 3 re-arrange, 4 find repeated patterns, 5 convert to business components and apply. This answers question 4 of the on-page list in practice: parts without a library equivalent become new business components built from COMPASS.

- **ATOM BC is now published** (32 CURRENT, 1 UNPUBLISHED), checked 30 Nov.
- **Grouping (125 screens, plugin data `scdTypes`):** create form 49 (3 with modal), edit form 11, detail drawer over listing 12 + 8 with modal + 6 with toast, listing 24, SDC detail 7 + 3 with modal + 2 with toast, full detail page 1, other frames 2.
- **Pattern inventory (plugin data `scdInv`, routine `scdInvCode`):** the legacy library already splits screens into repeatable parts.
  - Form (61 screens), 10 field groups and 34 used variants: Fleet Owner 5, Full Name 2, Mobile 3, Date of Birth 3, Driving Licence 6, Vocational Licence 4, Traffic Offence 3, Phone Details 2, Vehicle Permit 4, Remarks 2.
  - Listing (63): highlights (4 cards), filter row, table (frozen + scrollable columns, 6-7 states), footer + pagination.
  - Drawer (36): header + actions, content sections. Modals 14 (5 kinds). Toasts 8 (4 kinds). Header wrapper 84 (create / edit / default / scrolled).
- Old leaf sets inside the form fields are about 25 (form item, label, input, select, date picker, menu items, icons, button, tag).
- **Shared Figma server:** all sessions use one `figma-console` server; the active file changes under you. Always pass `fileKey`; screenshot with `exportAsync` through `figma_execute`.
- Library import of the updated ATOM BC sets into this file is slow (plugin data `scdBC` records the result).
- **Pilot area built:** section `12554:1427780` (x 15200 on the consolidated page), Old / "New (to update)" copies of a listing with filter (`12554:1428715`), a create form (`12554:1430031`) and a detail drawer with approval modal (`12554:1431606`); the New copies are **still unchanged**. Method frame plus blue drop zone `12554:1427788`. Restore point "Before new component pilot (30 Nov 2026)". Screenshot-checked.
- **Blocked:** every library import from this file hung (updated ATOM BC sets, then four single variants; plugin data `scdBC`, `scdBC2` stayed empty after several minutes). Do not retry in a loop. Next session: either the user drags one instance of each part into `12554:1427788` (list is written there), or reopens the plugin in this file and the first call imports one key. Variant keys (ATOM BC, Library=COMPASS): HeaderWrapper Default `059de7aa9c5176cfe3fc60db69e72274f6ed73c2`, Create `1fbb2278ff8a67318f44a1e132f3906156311166`, Edit `f5ddc8acff0d6946c99ea1670f3677c360d904e7`, Detail `a2455b6391f0a2e353cde6e8f238704a8c78ebac`, Scrolled `020cca96b06e06b071846ea447bc9d9d2af36f3a`; Filter Bar 1.0 `bfc40a8235db474a954ab65439f97fd627ccdc3f`; Drawers Template `316594616e1df812a8ab9b471bd55b9a7b80b240`; Detail Header Content Drawer `c7bdb2537abe8e1066805dafd0eb0b24bc83bd41`, Page `937541afc6d256b677acc8e144f3bd25c6008171`; Table Filter Dropdown New `dc8ed86b25857500eb160e114745064d4862ef86`.
- Check before using them: ATOM BC's own open items (audit Round 5) apply, e.g. HeaderWrapper has three highlight cards while this listing needs four.

### 8.1 Components in the file and first pilot screen (30 Nov 2026, afternoon)
- **Working import path:** library imports hang through the desktop plugin, but run quickly through the official Figma MCP `use_figma` (server side). Use it only to `importComponentByKeyAsync(...).createInstance()` and leave the instance on the page (appending needs SF Pro Text, which the server does not have); then move it with the plugin. A user drag was not needed (nothing dragged was found in the file).
- Library parts section `12557:1438253` (inside the pilot section): BusCom-HeaderWrapper Create/Default/Edit, Filter Bar 3.0, Drawers Template, Table Filter Dropdown, COMPASS form items (Text, Select, DatePicker, Phone, Textarea), Modal / Information, Buttons, Group Content Cell ×2.
- **Pattern section** (`🧩 SCD Pattern Components`, plugin data `patterns`): 10 `SCD/Field · *` components for the create form default state, built from COMPASS form items (routine `scdFieldsCode`). Only the default variants; filled / open / error variants are still to add.
- **Create form pilot done and screenshot-checked:** `12560:1439223` (was `12554:1430031`). Header = HeaderWrapper **Edit** variant. Differences from old: no chevron on the primary button, no delete icon on the offence card, old Side Navbar kept.
- **Library naming issue to confirm:** in ATOM BC the HeaderWrapper variant `Type=Create` shows a detail-page header (statuses, Change History, Actions, Edit); `Type=Edit` is the one with Cancel / Save.
- The timed-out listing run left nothing behind; redone in small timed steps and finished.

### 8.2 Pilot complete, waiting for the user's review (30 Nov 2026)
| Screen | New frame | Built with |
|---|---|---|
| Listing with filter | `12560:1455567` | `SCD/Listing Header` `12560:1455566`, Filter Bar 3.0, Table Filter Dropdown 2.0 (`12560:1462415`) |
| Create form | `12560:1439223` | HeaderWrapper Edit, ten `SCD/Field · *` |
| Drawer + approval modal | `12560:1470699` | `SCD/Details Drawer` `12560:1470671`, `SCD/Confirm Modal with Overlay` `12560:1470672` |
Screenshot-checked; blue note beside each pair lists changes and open points; no overlaps. Pattern section sits right of the pilot.

**Open points (ask the user):** HeaderWrapper variant names in ATOM BC (Create shows a detail header); table rebuild with the library table; side navbar (no equivalent); drawer Additional Information rows (library sample data now); modal without close button; one-line offence / vocational rows; primary button arrow and offence delete icon.

**Next after approval:** add the missing field variants (34 in `scdInv`), listing table component, modal and toast variants, then apply per screen group to the 125 screens on a clean worksheet.

**How to work in this file without timeouts:** small steps with time marks; fonts needed: SF Pro Text Regular / Semibold, SF Pro Semibold (loading other SF Pro styles hung a script); `detachInstance` of a listing screen takes up to 13 s; after switching a nested `Library` / `Line` variant, re-apply text.

### 8.3 Pilot approved; rollout started (30 Nov 2026)
The user approved the pilot ("Oke, lanjutkan semua"). Plan: new page "🆕 SCD — Updated (COMPASS + ATOM BC)" with copies of sections A-H (clone one section per call, plugin data `upd` = section code), then headers / highlights / filter bar, field variants, drawer / modal / toast, table component. Restore point "Before applying new components to all screens (30 Nov 2026)".
**State:** the first clone call disconnected the plugin (several large sections in one call). Check which sections exist on the new page before cloning more.

### 8.4 Rollout wave 1 done (30 Nov 2026)
- New page `12561:1478093` "🆕 SCD — Updated (COMPASS + ATOM BC)": copies of sections A-H (plugin data `upd`), all 125 screens.
- **Headers, highlight cards and filter row applied to all 125 screens** (routine `scdConvH`, about 2 minutes, no errors). Per screen plugin data `v2h` and `flags`. Kept old on purpose where a popover is open in the filter row (`filter-row-kept-popup-open`), where the header menu is open, and on the full-details page (`header-kept-special`). Checked by screenshot on a listing with filter and a create form only.
- **Not yet applied:** form fields (the pilot default fields exist; other states need variants), drawer, modals, toasts, listing table. Side navbar stays old.
- Exporting a whole large section with `exportAsync` disconnected the plugin: screenshot one screen or a few clones at a time.
- Next: reconnect the plugin, read the flag summary, then form fields.

### 8.5 Wave 1 redone and verified (1 Dec 2026)
- A later check showed only 2 of the 125 screens had persisted from 30 Nov (the plugin crashed after the batch), although the batch had returned success. Rerun in batches; **verified 125 / 125** (`v2h=1`) in a separate call, restore points "After headers and filter rows on all screens (1 Dec 2026)" and "Filter row and spacing fixes on updated page (1 Dec 2026)".
- Fixed after screenshots: 13 SDC screens had double 24 px padding (header shifted, filter row clipped); 4 filter rows showed the edge of a hidden popover. `scdConvH` patched for both.
- Flags kept for review: filter popover open 14 (old filter row kept), header menu open 2, special header 2 (full details page and one hand frame), typed search text 2.
- Screenshot-checked on a sample of screens, not all 125.

### 8.6 Form fields applied to all form screens (1 Dec 2026)
- **61 form screens** on page `12561:1478093`: the legacy `SCD-Form Content Wrapper` is replaced by a clipped `Form` frame (title "Basic Information" + `Fields` list). **597 field instances**, verified in a separate call (61 / 61, no old wrapper left). Screen plugin data: `fscan`, `fscan2` (full source texts), `fapplied`.
- Components: 11 sets `SCD/Field · Fleet Owner / Full Name / Mobile Number / Date of Birth / Driving Licence / Vocational Licence / Traffic Offence / Phone Details / Driver Permit / Remarks` (sets `12568:1142169`-`12568:1142178`), 44 variants, in the pattern section `12557:1438588`. Root plugin data: `scdFieldMap2` (state hash → component), `scdFieldVariants` and `scdFieldApply` (routine code).
- **13 open-picker states** (fleet owner, date of birth, driving licence, vocational licence, driver permit) keep the previous field, detached, layer name "Legacy field (open picker) — …".
- Multi-select values use COMPASS Select `Type=Multiple`; character counters use Input `Show Count`; clear and delete icons are COMPASS `CloseOutlined` / `DeleteOutlined`.
- Copy corrected: "Driving License Number" → "Driving Licence Number"; "Demerit point" → "Demerit Points"; "Eg. Speeding" → "e.g. Speeding"; "Select license type" → "Select licence type"; vocational button "Add Additional Traffic Offence Record" → "Add Additional Vocational Licence".
- Visible differences: control height 32 (was 40), so more of the form shows on a screen; one create screen had double 24 px padding, fixed.
- First build had truncated texts (source scan cut at 40 characters) and missing "Valid" tags (text inside nested instances missed by `findAll`); all variants were rebuilt in place from a full walk, then compared by text: only the intended copy change differs.
- Restore points: "Before rebuilding field component variants", "Before applying field components to forms", "Form fields verified on updated page" (all 1 Dec 2026).
- Open questions: notes frame on the page and `HANDOFF.md` §0.1 C2 items 7-8. Next: drawer, modals, toasts, table.

### 8.7 Details drawer applied (1 Dec 2026)
- **37 drawers** on page `12561:1478093` (36 in listing screens + the full-length frame in section B) are instances of `SCD/Details Drawer` `12560:1470671`; verified in a separate call (tags and menu match, no legacy drawer left). Screen plugin data `dscan`, `dapplied`; routine `scdDrawerApply`.
- Component rebuilt from the real legacy content (the pilot version was condensed and used library sample rows): sections "Basic Information" and "Additional Information" built with ATOM Group Content Cell / Content Cell (`Line=3` for sub lines). Content is the same on every drawer; only status tags and the open Actions menu differ (instance overrides). Tag mapping: Active / Approved → Success, Pending Information → Default, Pending Approval → Processing, Suspended → Warning.
- Changes against the old drawer: licence spelling; "Reason for Suspension" (previously outside the visible width) on its own row; offence "8pt · 15 January 2024" on one line; menu item "Select menu item" → "Approve".
- Ticket check (MOVE-644, read 1 Dec): status-dependent actions and missing states are listed in `HANDOFF.md` C2 9-11 and on the notes frame.
- ATOM Content Cell COMPASS variants do not connect Label / Value to component properties: text is typed on the layers.
- Restore points "Before detail drawer rollout", "Detail drawer applied on updated page" (1 Dec 2026). Next: confirmation modals, toasts, listing table.

### 8.8 Markers for the ATOM component defect (1 Dec 2026)
58 screens / components badged ("⚠️ Check ATOM…"), list frame `12576:1732593` on page `12561:1478093`; 51 differ from the panel setting (hand-hidden secondary button in the filter bar; 5 drawer menus). Details: ATOM audit doc. Delete the badges after the user's check.

### 8.9 Confirmation modals and toasts applied (14 Dec 2026)
- **User decision (14 Dec):** for the open C2 questions, follow the default proposals as in the other modules and log them; the user confirms later. Defaults:
  1. "(on update | Ignore it)" pages stay excluded.
  2. Listing table rebuilt with COMPASS Table; side navbar kept old.
  3. Open-picker states kept.
  4. No new designs for Change History or licence upload.
  5. MOVE-4464/4467 skipped.
  6. Copy kept as is, except the obvious fixes.
  7. Drawer menus aligned to MOVE-644.
- **Modals:** `SCD/Confirm Modal with Overlay` is now a set `12591:108433` with 4 variants:
  - `Kind=Confirm` (COMPASS Modal / Information);
  - `Kind=Confirm + Link` (+ Link button);
  - `Kind=Reason` (+ COMPASS textarea form item, counter 100, junk caption hidden);
  - `Kind=Unsaved` (Warning; Back to editing / spacer / Exit without saving / primary with DownOutlined).

  The last three detach Modal / Information inside the component; their buttons stay COMPASS instances. All **14 visible legacy modals** on page `12561:1478093` are replaced. Texts are copied verbatim (the source is in root plugin data `scdModalSrc`). Status comes from the legacy icon: Exclamation → Warning, Info → Info, CloseCircle → Error. Routine `scdModalApply`; each new instance carries plugin data `modalFrom`.
- **Toasts:** COMPASS `Message` was imported through the official MCP `use_figma` (the instance must be left on the page: appending fails on SF Pro Text). Set `SCD/Toast (COMPASS Message)` `12593:178070` has `Type=Success` / `Info`. All **8 visible legacy toasts** are replaced, centred at the same y, with the text in the `Text` property. Routine `scdToastApply`; plugin data `toastFrom`.
- Verified: 0 visible legacy modals or toasts left; screenshots checked for reason, link, unsaved, error and long two-line toast.
- Restore points:
  - "Before confirmation modals rollout (14 Dec 2026)";
  - "Confirmation modals applied on updated page (14 Dec 2026)";
  - "Toasts applied on updated page (14 Dec 2026)".
- Legacy copy kept and flagged (Review notes):
  - the creation modal titled "…without approval" whose button says "Send for approval";
  - the unsuspend body asks for a reason but has no field;
  - the reason labels have no required "*";
  - the legacy unsaved modal had a close X, which COMPASS Modal / Information has none of.
- Next: the listing table as a COMPASS Table business component.

### 8.10 Modal copy aligned to tickets (14 Dec 2026)
User: "ikuti sesuai tiket saja" (follow the tickets). Tickets read from Jira on 14 Dec: MOVE-641, 645, 646, 647 and 757 (all Done).
- 10 modals rewritten with the ticket header and body. "[action]" becomes the button name; "[fleet owner]" becomes Westpoint Transit.
  - Create with an expired licence: "Suspension of …" (MOVE-641).
  - Approve and approve-expired: "Approve …" (MOVE-757). The "See … details" link is hidden because the ticket has Cancel + Approve only.
  - Reject: "Reject …".
  - Suspend and Unable to Suspend: "Suspend …" / "Unable to Suspend …" (MOVE-645).
  - Unsuspend: "Unsuspend …" (MOVE-646). This also fixes the reason text that had no field.
  - Deactivate and Unable to Deactivate: "Deactivate …" / "Unable to Deactivate …" (MOVE-647).
- The reason modals (Reject, Suspend, Deactivate) show the primary **disabled** while the reason is empty (MOVE-645 test 2.1, and the ticket rule that the reason is required).
- Kept as drawn, with no ticket basis; listed on the file's `📝 Review notes` page `12593:187721`:
  - the valid-licence "Confirm creation … without approval" modals (`12567:727681`, `12567:766767`);
  - "Cannot Unsuspend" (`12567:1069243`);
  - the unsaved-changes modal;
  - the toast copy.
- Tickets are not in the offline Jira snapshot (the Sub-con Driver epic is missing from `knowledge/jira/`); add it at the next refresh.

### 8.11 Listing table component (14 Dec 2026, in progress)
- Inventory: 51 legacy `SCD-Table Module` tables on page `12561:1478093`. 49 are State=Default, 1 is "Filtered One" (section A) and 1 is "Created" (section C). The legacy table has an empty first column (136 px, no header or content) and an "Updated By" column. Neither is in MOVE-643.
- Columns per MOVE-643 (read 14 Dec):
  - Full Name + mobile (fixed left);
  - Fleet Owner(s) + numbers;
  - Assigned Vehicle (link, blue);
  - Remarks;
  - Driver Status (header kept as in legacy; the ticket says "Sub-contractor Driver Status");
  - Approval Status;
  - Last Updated On.

  All columns are sortable. "Updated By" and the empty column are dropped.
- COMPASS Table cell (`34a6803e…`), Header Item Sort=Yes (`8f6cc335…`) and Pagination Basic (`66b94f14…`) were imported via official MCP `use_figma`.
- Component `SCD/Listing Table` `12597:416144` sits in the pattern section below the toast set.
  - Header Row: 7 COMPASS Header Items. Widths 140/300/152/128/130/146/160 = 1156.
  - Body: 10 rows of COMPASS Table cells with the avatar off.
    - Text frames are set to FILL so long text wraps; rows are about 80 px tall (COMPASS line height).
    - Status cells use `Type=Tag` with `Tag 2` off. Mapping: Active → Success, Suspended → Warning, Deactivated → Error, Pending Information → Default, Pending Approval → Processing, Approved → Success, Rejected → Error.
  - Footer: "You are now viewing Sub-contractor Drivers 1 – 10 of 19" + COMPASS Pagination with pages 3–5 hidden. The legacy "10 / page" select has no equivalent in Pagination Basic.
- Root plugin data:
  - `scdTableCols` (columns + widths);
  - `scdTableRead` (reads a legacy table's rows);
  - `scdTablePilotData` (pilot rows);
  - `scdTableRows` (row builder).
- **Next:** pilot on listing `12561:1478102` (legacy table `12561:1478108`): place an instance with the screen's data as overrides and remove the legacy table. Show the pilot to the user, then roll out to the other 50.
- **Pilot done (14 Dec):** listing `12561:1478102` now uses an `SCD/Listing Table` instance `12601:417136`, with data copied from the legacy table (routine `scdTableApply`, plugin data `tableFrom`). Restore point "Before listing table pilot (14 Dec 2026)".
- **Correction: the side navbar is NOT without an equivalent.** COMPASS has `Side Navbar` (set key `e9906585…`, variants `Collapsed=False` `5063a03d…` / `True` `a1079297…`, on the COMPASS page "Create Quotation"). The old one here was key `97e5d782…`, which is in neither catalog. It was imported via `use_figma` (master instance `12602:107438`, root plugin data `scdNavMaster`) and swapped on the pilot. It adds the real "Route Point Manager" menu item.
- **Pilot audit method:** list the top-level instances of the screen, then check each set key with `tools/find-component.py` / `migration-catalog.json`. Result after the fix:
  - SCD/Listing Header (local, COMPASS inside);
  - Filter Bar 3.0 (ATOM BC);
  - SCD/Listing Table (local, COMPASS inside);
  - Side Navbar (COMPASS).

  No old-library component is left on the pilot.

### 8.12 Full-page legacy audit (14 Dec 2026) — what is still old and why
The user found an "Open Filter" screen still on the old `Table Header`. Root cause: the 30 Nov–1 Dec rollout **skipped screens on purpose** (filter popover open, header menu open, special header, open pickers) and flagged them "for review". Nobody went back, and no report listed them. In those 14 screens the filter row and popover sit **inside the old `SCD-Table Module`**.

Audit method: every visible top-level instance on the 125 screens, with its set key checked against `migration-catalog.json`.

Still old (not COMPASS / ATOM BC):

| Old component | Count | Replace with |
|---|---|---|
| `SCD-Table Module` / `SDC-Table Module` (`b93d03d6…`) | 51 tables; 14 include the open filter popover (`Table Header` `a74163ac…`) | `SCD/Listing Table` (COMPASS). Open-filter screens: ATOM BC `Filter Bar 3.0` + `Table Filter Dropdown 2.0` (already in file `12556:153870`) |
| Side Navbar (`97e5d782…`) | ~124 | COMPASS `Side Navbar` (`e9906585…`) |
| Header Wrapper (`cd3f44aa…`), Details Content Full page (`552d9218…`), Form Header (`559a598e…`) | 3 + 1 + 1 | ATOM BC `BusCom-HeaderWrapper` (Detail / Create) + Detail Page Template |
| Breadcrumbs (`715466d3…`) | 1 | COMPASS `Breadcrumb` (catalog: swap) |
| Open-picker fields (`SCD-Fleet Owner Input`, `SCD-Date of Birth Input`, `SCD-Driving Licence`, `SCD-Vocational Licence Input`, `SCD-Vehicle Permit`) | 13 | COMPASS form items with open Select / DatePicker dropdowns |

Rule from now on: a "kept / flagged" item is not done. List it in the report and finish it in the same migration.

### 8.13 Listing tables + open filters: progress (14 Dec 2026, in progress)
- Routines in root plugin data:
  - `scdListingFix`: per frame, insert ATOM BC Filter Bar 3.0, replace the old table with `SCD/Listing Table`, and flag `needsFilterSync` when the old table had an open popover.
  - `scdTableApply`: skips the cell overrides when the rows equal the default data, which avoids the 60 s timeouts.
  - `scdFilterSync`: copies the popover state from the untouched source frame (frame plugin data `src`) into the **Filter Bar's own built-in Table Filter Dropdown 2.0**. It sets `Active=True`, hides the date selectors and the first two fields, and relabels to Full Name / Fleet Owner / Sub-contractor Driver Status / Approval Status. Per field it copies the menu-open state with items, Basic vs Multiple, Filled values, multi-select tags and the placeholders (grey), plus the Apply button where visible.
  - `scdTableTodo`: the remaining frames.
- **Lessons:**
  - Setting the Filter Bar's `Table Filter with Buttons 2.0` to `Active=True` shows ATOM's own popover. Use that, not a separate instance; the separate `SCD/Filter Dropdown` instances were removed.
  - `figma.skipInvisibleInstanceChildren` stays true across calls and hides instance children. Reset it to false in routines that read instances.
  - Visibility must be checked up the ancestors (`vis0`), not on the node only.
- **Done (10 frames):** `12564:1571520`, `12567:446318`, `453059`, `459800`, `466581`, `473362`, `480095`, `486828`, `493561`, `500302`.
  - Table replaced.
  - Filter Bar added.
  - Popovers synced. Re-check all but `500302` with the final routine: they were synced with the separate-instance version and need a rerun of `scdFilterSync`.
- **Still missing:** the **applied-filter tags row** ("Full Name: Marcus Lee, Ryan Tan,… | Fleet Owner: … | Sub-contractor Driver Status: Suspended | Clear All") under the filter bar. It was in the old `Table Header` (`Table Header Filter Tags Row Wrapper`) and is lost on the migrated frames that had it. Plan: build `SCD/Filter Tags Row` from COMPASS `Tag / Basic` Variant=Closeable (imported, instance `12604:107307`) + COMPASS Button "Clear All", the same as RPM; then add it to every frame whose source has a visible tags row.
- Remaining: 51 frames in `scdTableTodo`, then the Side Navbar on all frames, the full-details header (5), Breadcrumbs (1), the open pickers (13), and the final key audit.
- **Scope (user, 14 Dec):** the only worksheet to edit is `🆕 SCD — Updated (COMPASS + ATOM BC)` `12561:1478093`. Using parts from the `🧩 SCD Pattern Components` section and other pages is fine. The one hard rule is that nothing comes from the old design system / old library: only COMPASS, ATOM BC (`Library=COMPASS`), or local patterns built from them.

### 8.14 Migration completed on the updated page (14 Dec 2026)
Final key audit of `🆕 SCD — Updated` (`12561:1478093`), local components walked into: **0 old-library components**. Remote keys now only COMPASS / ATOM BC (`Library=COMPASS`).
- **Tables:** all 63 listing tables are `SCD/Listing Table` (`12597:416144`). Read routine fixed to skip hidden layers (it had picked up avatar "LL" text). Rows with no data are hidden (e.g. `12567:519882` shows 2 rows, as in its source).
- **Open filters:** 10 + 3 screens use ATOM BC Filter Bar 3.0's built-in popover, synced from each frame's `src`. `Content Wrapper.itemReverseZIndex=true` so the popover sits over the table. The applied-filter row is the new local `SCD/Filter Tags Row` (`12608:559578`, COMPASS Tag/Basic Closeable + Button "Clear All"); it is on `12567:500302` and `12567:507017`, the only screens whose source shows it.
- **Side Navbar:** 123 old navbars → COMPASS Side Navbar (clone of `12601:418048`).
- **Headers:** Create header on `12561:1478300`, `12567:708113`, `12567:821389` and Edit header on `12567:577810` → ATOM BC `BusCom-HeaderWrapper` (clones of `12564:1574067` / `12567:800938`). The full-page detail body on `12567:577810` is COMPASS Anchor (vertical) + the drawer's ATOM BC Group Content Cells (data now matches the drawer; the old body used slightly different sample data).
- **Drawer component:** Button Close + Icon/ExpandAltOutlined inside `SCD/Details Drawer` swapped to COMPASS.
- **Open pickers:** 13 `Legacy field (open picker)` instances → `SCD/Field · …` with the inner COMPASS Select/DatePicker set `Active=Yes`, menu items copied from the old field.
- **Removed:** 397 hidden old layers (Highlights Card Grid, Table Modal with Overlay, Toaster Pop-up Message, File Selection Modal, Modal/With Overlay) and the off-canvas import instances. The two note boxes that sat on the worksheet moved to the Review notes page.
- **Gotcha:** awaiting `figma.loadFontAsync` per text inside long routines hung the bridge (SF Pro Text). Preload fonts once at the start with a timeout race and only write text that differs. Background (non-awaited) jobs stall; run awaited batches with a ~12 s time budget per call.
- Restore points: "Before removing hidden legacy layers (14 Dec 2026)", "Sub-con Driver migration complete on updated page (14 Dec 2026)".
- Still open for the user: replace Production with the updated page after review; table row height Default vs Middle; the 4 no-ticket modal questions.

### 8.15 Follow-up requests (15 Dec 2026) — done
User asked: (1) make listing table rows tighter (COMPASS cell size Middle); (2) move the 4 no-ticket modals (create-without-approval for a valid licence ×2, Cannot Unsuspend, Unsaved changes; toast copy noted) out of the flow rows to a separate area on the worksheet; (3) add arrows between consecutive steps so the flows read cleanly. Done:
- **Table density:** all Header/Cell instances in `SCD/Listing Table` set to COMPASS `Size=Middle`. Rows 80 → 56 px, table 918 → 670 px; every listing now fits header to footer inside the 1024 frame.
- **Out-of-scope modals:** frames `12567:727681`, `12567:766767`, `12567:789737`, `12567:1069243` moved to new section `Z · Out of ticket scope` (`12619:216684`) below H, each with a caption naming where it came from and why it has no ticket. The Cannot-Unsuspend note box went with its frame. Remaining frames in those rows were shifted left to close the gaps, and the emptied Cancel row in C was closed up (sections below moved up 1472 px).
- **Arrows:** routine `scdArrows` (root plugin data) adds a grey 4 px arrow (`Flow arrow`, plugin data `flowArrow`) between consecutive frames in each row; rerunning it replaces them. 77 arrows across A–H.
- Moved 49 leftover "⚠️ Check ATOM" labels from the worksheet to the Review notes page (no-findings-on-design-pages rule).
- Restore points: "Before table density, modal area and arrows (15 Dec 2026)", "Table density, out-of-scope modals and flow arrows (15 Dec 2026)".

### 8.16 Re-audit after the 15 Dec tidy-up (15 Dec 2026)
Key audit re-run on all 9 sections of `12561:1478093` (A–H + Z), local components walked into, hidden layers counted: **0 old-library components**. Remote sets present: Breadcrumb, Title, Button, Header Item, Table cell, Pagination, Side Navbar, Tag/Basic, Tag/Status, Button Close, Icon ExpandAlt / Delete / Info / Exclamation / CloseCircle, Anchor, Form Item Vertical, Modal/Information, Message (COMPASS); Filter Bar 3.0, BusCom-HeaderWrapper, BusCom-Detail Header Content, Group Content Cell (ATOM BC). No loose nodes outside sections. Decision (user, 15 Dec 2026): the 4 "(on update | Ignore it)" pages are out of scope. **Sub-con Driver migration is complete**; next step is the user's review and making the Updated page the reference.

### 8.17 Legacy-alignment audit (16 Dec 2026, read-only, no Figma change)
User rule (16 Dec): legacy stays untouched; our work lives on our own pages; the new pages must match legacy flows exactly (same screens, order, states, copy), only DS parts swapped. Audit compared `🗂️ SCD — All Flows (Consolidated)` `12546:1325923` (clones of legacy) with `🆕 SCD — Updated` `12561:1478093`, paired by each frame's `src` plugin data. Results stored in root plugin data `auditCons`, `auditUpd`, `auditTxt` (routine `auditTxtCode`, visible-text multiset diff per pair).
- **Legacy pages untouched:** General Flow + the 4 ✏️ MOVE pages hold no SCD/ components, no 🟢 frames, no plugin data.
- **Screens and order: OK.** 125 ↔ 125, no missing / duplicate, same order in every section A–H. Only change: 4 no-ticket modals moved to section Z (user request 15 Dec), so row C "Subcon Driver › Cancel" label is gone.
- **Text: 0 of 125 pairs identical; 44 pairs have meaningful differences.** Grouped:
  1. Ticket / user-approved (keep unless the user says otherwise): modal copy per MOVE-641/645/646/647/757 (F, G, H, C `12567:719871`, `755101`; 14 Dec "follow the tickets"); note the Unsuspend modal now asks to "select Unsuspend" instead of giving a reason. Listing columns "Last Updated" / "Updated By" dropped (MOVE-643 / MOVE-1828) in 63 tables. Breadcrumb "Fleet" → "Sub-contractor Driver" (legacy copy bug).
  2. **Regression: listing table behind drawers / modals lost the Jasmine Tan row** (rows shift up, Koh Yi Feng added at the end) while the open drawer is Jasmine Tan's: B `12567:569973`, C `712034`, `719871`, `732024`, `739427`, `747264`, `759444`, `774577`, `781900`, E `875904`, G `1004147`, Z `766767`, `1069243`. Also A `12567:549791` (drawer/row data changed person and status), A `12567:507017` (filter-result data and filter tags differ).
  3. **Regression: open states lost.** Create split-button menu "Without approval / Send for approval" and open Permit Type dropdown missing on C `12567:708113` and D `12567:821389`; date preset menu missing on A `12567:543630`; "Apply Filter" missing on A `12567:480095`; "+ Add Additional Licence" disabled on `708113` (enabled in legacy).
  4. **Regression: empty / helper states became filled.** DOB placeholder → "01 Nov 1993" (C `617199`, D `851494`); licence class "Select licence class / Please select a licence class first" → "3CA, 4" (C `627351`, D `801021`, `807817`); placeholder "e.g. S4567890T" gone (C `630735`, D `804405`); "Select licence type" → "Taxi Driver" (C `640987`); "Select permit type" → value (C `708113`, D `842989`). Expiry "Dec 2035" → "Dec 2020" on C `690989` (valid → expired changes the scenario). Full-page detail B `12567:577810` content differs from legacy (extra blocks, label "Traffic Offence Record" on a permit block).
  5. Cosmetic / global: COMPASS Side Navbar adds "Route Point Manager" under Operations on all 125 screens (legacy has Fleet Owners, Fleets, Drivers); "10 / page" selector gone from 63 footers; copy "Driver License" → "Driving Licence", "Demerit point" → "Demerit Points", "Add …" → "+ Add …" (icon as text).
- Verdict: **DS migration done (0 old components), but not yet aligned with legacy.** Groups 2–4 need fixing on the Updated page; group 5 needs the user's decision; group 1 needs the user's confirmation that ticket copy over legacy is wanted.
- **Added 16 Dec (screenshot pass): 54 Updated frames clip their content at 1024 px** (`clipsContent=true`) while the legacy instances show the full height, so the lower part is hidden: long forms (C/D, content to ~1300–1700 px, e.g. Driver Permit with the open calendar on `12567:690989`, the open Permit Type dropdown on `708113`) and every drawer frame in B/E/F/G/H/Z (~1384 px). Fix: match the legacy display (unclip or grow the frame to the content), then re-check the open states.

### 8.18 Legacy-parity fixes, part 1 (16 Dec 2026, user: "screen masih sama, hanya DS yang berubah")
Restore points "Before legacy-parity fixes on SCD Updated (16 Dec 2026)" / "SCD Updated: legacy-parity fixes, part 1 (16 Dec 2026)". Pairs in root plugin data `scdPairs`; audit `parityAudit` (repo `tools/figma/routines/parityAudit.js`), results `parity:scd`.
- Done: clip behaviour matched to legacy render (frame + inner `Form` frames); "Route Point Manager" nav item hidden ×125; breadcrumb "Fleet" restored ×13 (legacy copy bug, kept for parity); `SCD/Listing Table` footer → Pagination `More` with "10 / page" (main component); tables re-filled column by column from legacy (`scdTableParity.js`, 23 screens, filtered tables keep blank rows); field variants matched (`fieldVariantParity.js`); Fleet Owner / Licence Class chips + placeholders; caret ⌄ on 63 Create / Save buttons; Create options menu on `708113`, `821389`; 51 "+ Add …" buttons re-enabled; Actions / Edit / 10-per-page disabled where legacy is; Apply Filter shown; filtered screen `507017` header + alignment; date-preset picker rebuilt from COMPASS DatePicker Menu + Dropdown Menu on `543630`; calendar Dec 2035 on `690989`; permit menu on top + unselected; full detail page `577810` rebuilt to the legacy 3-column content; Reason for Suspension row hidden on `1478155`; modal × added (COMPASS Button Close overlay) on 13 modal screens, counter 0 / 100 on 3 reason modals; Cancel hidden on `1069243`.
- **Still open (part 2):** icon diff (`scdIconDiff`): "Valid"/"Expired" tags lack the check / close-circle icon (~31 screens), input clear × / calendar icon differences on Create/Edit forms (~15 screens); "+" icon now a text glyph (accepted as DS). Mark ticket-backed differences 🎫 + memo (modal copy C `719871`, `755101`, F/G/H modals, primary disabled until reason (14 Dec rule), Actions item "Approve" vs legacy "Select menu item", dropped Updated By column, Licence spelling). Then re-run `parityAudit` + icon diff to 0.
- **17 Dec 2026 re-check (read-only):** legacy pages still clean (0 SCD/ components); no stray nodes; key audit of the Updated page 0 old-library keys (2,451 instances + 54 local mains walked); `parityAudit` unchanged from 16 Dec (13 screens left, all ticket-backed or explained). Part 2 still open.
