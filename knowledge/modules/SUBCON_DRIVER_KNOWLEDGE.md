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
