# ATOM Business Component file audit (24 Nov 2026)

File `ZpEYnJ4POb86CDMAM3BWCG` ("💎 ATOM - Business Component"). Pages:
- Tidy Up On Progress `0:1`
- Table `168:5996`
- Sidebar `215:1085` (empty)
- Guidance `34:12163`

**User rules for this round:**
- Change no component. Only tidy the layout.
- Merge the 4 pages into 1.
- Isolate the components that don't use COMPASS so the user can audit them.
- Call out the atomic ones.

## Inventory (33 components / sets)
**Atomic (small, single purpose):**
- Tab/Tab Item `240:15025` and `424:16514`
- Tab/Tab Group `240:15032` and `424:16506`
- Detail Drawer Status `42:12620`
- Content Type `68:22361`
- Title Detail Pages `31:25533`
- Content Cell `240:14314`
- Group Content Cell `240:14278`
- BusCom-Header Text `1:5560`
- BusCom-Details Button 2.0 `1:5676`
- BusCom-Details Action Button 2.0 `1:5656`
- Filter Selected 3.0 `40:15976`
- Table Header Buttons `44:28754`
- Custom Component `27:99304`

**Composite:**
- BusCom-HeaderWrapper `143:5467`
- BusCom-Detail Header Content `1:5587`
- Filter Bar 3.0 `21:9490`
- Table Filter Dropdown 2.0 `44:15720` and `424:16538`
- Table Filter with Buttons 2.0 `44:15777`
- Content Detail Pages `27:99317`
- Detail Page Template 2.0 `240:14948`
- Detail Pages Template – Old `27:101141`
- Drawers Template `240:14993`
- Sales/Row Content `240:14372`
- Date Selector `293:12713`
- Inspection Item `114:4957`
- Feedback `117:4961`
- GPS Tracking `136:5461`, GPS Tracking/Map `119:5562`, GPS Tracking/Bottom Panel `133:6423`
- Frontend Only App `227:16626`

**Duplicates (same name, two masters):**
- Tab/Tab Item
- Tab/Tab Group
- Table Filter Dropdown 2.0

## Library check (method)
For every top-level library instance inside each component, the component (set) **key** was compared with COMPASS keys returned by `search_design_system` restricted to the COMPASS library (`lk-d71fb0e8…`).
- Names alone are not enough: e.g. "Tag / Status" exists in 5 libraries.
- The file mostly uses same-named components from other libraries: "Components and styles", "ATOMS Design System (DO NOT TOUCH)", "Table Templates", "Details Templates".
- Examples:
  - Tag/Status `f3f4d98…` (not COMPASS `20e2672c…`)
  - Icon/EditOutlined `243ab6b3…` (not `caeae4e1…`)
  - Form Label Vertical `910d6343…` (not `d2001aa9…`)
  - Text, Button `da2f6b04…`, Avatar, Badge, Title, Input, Select Menu, Radio, Checkbox, Switch
- COMPASS keys found in use:
  - Form/Form Item/Vertical `0c33a938…`
  - Breadcrumb `545741c7…`
  - Button `300259f9…`
  - Icon/QuestionCircle `be46587c…`
  - Tag/Status `20e2672c…`
  - BC/Group Content Cell `3ea3fe2e…`

**Result (COMPASS / other-library top-level instances):**
- Mostly COMPASS: only **Frontend Only App** (30/2).
- Partly COMPASS:
  - Content Cell (9/6)
  - Sales/Row Content (30/220)
  - Table Filter Dropdown 2.0 `44:15720` (16/41)
  - BusCom-HeaderWrapper (7/24)
- **No COMPASS at all:** every other component that holds library instances.

## Tidy-up done (24 Nov 2026; user chose "3 zones by status")
Restore point: "Before tidy-up: merge pages + COMPASS zones (24 Nov 2026)". **No component was edited**; nodes were only moved.

**Pages:** one page left, renamed `💎 Business Components` (`0:1`). The Table, Sidebar (empty) and Guidance pages were removed after their content moved.

**Sections, stacked top to bottom with a 600 px gap:**
1. `443:73986` ✅ COMPASS · Composite: Frontend Only App.
2. `443:73987` 🟡 Mixed · Atomic: Content Cell.
3. `443:73988` 🟡 Mixed · Composite: HeaderWrapper, Table Filter Dropdown 2.0 `44:15720`, Sales/Row Content.
4. `443:73989` ⚠️ Non-COMPASS · Atomic. 14 components, including both duplicate Tab sets.
5. `443:73990` ⚠️ Non-COMPASS · Header, Filter & Date. Includes the duplicate Table Filter Dropdown `424:16538`.
6. `443:73991` ⚠️ Non-COMPASS · Detail Pages & Drawers.
7. `443:73992` ⚠️ Non-COMPASS · Operations: Inspection, Feedback, GPS.
8. `443:73993` 📎 Usage examples & working frames. Holds the non-component instances and sample screens from the old sections and from the Table and Guidance pages.

The 4 old sections (Business Component, Sales, Individual Component, Header Set Component) were emptied and removed.

## Additional-info frame (24 Nov 2026)

At the user's request, a reading frame `445:73994` ("🟢 ℹ️ Additional info — Components not using COMPASS") sits on page `0:1`, 400 px to the right of the zone sections. It is a plain frame, not a component.
- It lists the 33 components that are not fully COMPASS: ⚠️ 22 with no COMPASS, 🟡 5 mixed, ℹ️ 6 built only from local BCs or by hand.
- Each entry gives the non-COMPASS sub-components with instance counts, the COMPASS instance count, and the local BCs it is built from.
- It was generated from the key-based check (`mainComponent.parent.key` against COMPASS keys). Re-run that check before you trust it after library changes.
- Note: by key, Frontend Only App is mixed (it uses Anchor and Trip Form from another library), not fully COMPASS.

## Per-component info boxes (24 Nov 2026)

The user asked for a note next to every component that still uses an old library, so they don't have to inspect each one by hand. Restore point: "Before info boxes next to non-COMPASS components (24 Nov 2026)".

- **28 boxes**, each a frame named `ℹ️ Info — <component>`. Each box sits 40 px to the right of its component, inside the same section.
  - Red ⚠️: the component uses no COMPASS at all.
  - Yellow 🟡: the component mixes COMPASS with other libraries. Frontend Only App is one of these, even though it sits in the ✅ zone.
  - Blue ℹ️: the component is built only from local business components, or drawn by hand. It inherits the status of its parts.
- **What each box lists:**
  - the non-COMPASS sub-components, with instance counts;
  - the number of COMPASS instances;
  - the local business components it is built from;
  - a "Fix:" hint.
- **Layout changes:**
  - Each zone section was re-flowed into rows: component, box, then a 200 px gap. Rows wrap at 9200 px.
  - The sections were re-stacked with a 600 px gap.
  - The summary frame `445:73994` was moved to the right of the widest section.
- The boxes are a snapshot. After swapping a sub-component, re-run the key-based check and update or delete the box.

## COMPASS variants: ⚠️ Atomic section `443:73989` (24–25 Nov 2026)

The user asked for a new variant on each component, with the old sub-components swapped for COMPASS. They also wanted the old version kept.

**The pattern:**
- Every set gets a new variant property, `Library`.
- Each existing variant is renamed to `…, Library=Old` and left unchanged, so existing instances keep working.
- Each variant is cloned below as `…, Library=COMPASS`. Its sub-instances are swapped with `swapComponent`, matching by variant name first, then by the best-matching property set. Overrides survive the swap.

**Importing COMPASS sets:**
- `importComponentSetByKeyAsync` takes about 50 s the first time. Once one set is cached, the others take about 1 s.
- Set ids are saved in `figma.root` plugin data `compassSets`:

  | Set | Id |
  |---|---|
  | Button | `225:6126` |
  | Badge / Basic | `240:13049` |
  | Tag / Basic | `448:74203` |
  | Tag / Status | `240:10366` |
  | Avatar | `240:13061` |
  | Title | `225:5999` |
  | Dropdown Menu | `448:74230` |
  | Dropdown Menu Item | `240:11377` |
  | Dropdown Divider | `448:74222` |
  | Select Input | `227:12640` |

**Done:**
- Table Header Buttons
- Tab/Tab Item ×2
- Tab/Tab Group ×2: uses the local Tab Item with `Library=COMPASS`
- Detail Drawer Status
- Content Type
- Title Detail Pages
- Group Content Cell
- BusCom-Header Text
- BusCom-Details Action Button 2.0
- BusCom-Details Button 2.0
- Filter Selected 3.0

Custom Component is hand-built and has nothing to swap.

**Rules decided along the way:**
- The old `Text` and `Sub-header` components have no COMPASS equivalent. When they are top-level they are detached to plain text. Nested ones are left alone.
- The `Buttons` and `Table Header Button` wrappers are replaced by their inner Button, swapped to COMPASS Button.
- COMPASS `Tag / Status` only has Success / Processing / Error / Warning / Default. The mapping used is:

  | Old status | COMPASS status |
  |---|---|
  | Active | Success |
  | Suspended | Warning |
  | Pending Approval | Processing |
  | Pending Information | Default |
  | Deactivated | Error |

  The tag text is kept. Pair Old and COMPASS layers by **layer path**, not by list order: hidden tags shift the order, and the first attempt mislabelled the tags and an avatar.

**Open:** Group Content Cell still uses the local Content Cell from the 🟡 zone. Convert Content Cell next, then set it to `Library=COMPASS` here.

The info boxes in this section are now green ("✅ Library=COMPASS variant added"). Each box sits next to its set, and the section has been re-flowed.

## Content Cell `240:14314` → Library=COMPASS (30 Nov 2026)

Restore point: "Before ATOM BC composite migration to COMPASS (30 Nov 2026)". Section `443:73987` (🟡 Mixed · Atomic).
- 8 existing variants renamed `…, Library=Old` (content untouched); 8 clones `…, Library=COMPASS` placed as the lower half of the set (same grid, shifted 300 px). Set resized to 903×578. Screenshot-checked: both halves look identical.
- **Only real old DS part:** 2 *hidden* `Text` instances ("1 month ago", "Item expired…") in the Line=3 Text / Empty / Status variants (`Sub-body content wrapper`), no property bound. Detached to plain text in the COMPASS variants (rule 8 in `ATOM_BC_SAFE_MIGRATION.md`). Label / Value are plain text nodes bound to the `Label` / `Value` props: nothing to swap.
- Icons (`QuestionCircleOutlined` `be46587c…`, `SyncOutlined` `c569c029…`) and `Tag / Status` were **already COMPASS keys**; the first check wrongly flagged icons because it only compared with the cached `compassSets`. COMPASS icon keys are now cached in `figma.root` plugin data `compassIcons` (ids `227:11497`, `240:10345`). **Lesson: build the COMPASS key list from the COMPASS file itself (`importComponentByKeyAsync` + key) before classifying.**
- Info box `447:74030` turned green. Next: Group Content Cell `Library=COMPASS` should nest Content Cell `Library=COMPASS`, then the composites (HeaderWrapper, Table Filter Dropdown 2.0, Sales/Row Content, then the ⚠️ zones).

## Round 2 (30 Nov 2026): Group Content Cell link + 3 composites

All with `Library=Old` (untouched) / `Library=COMPASS` (new, lower half of each set, same grid shifted down; set resized). Screenshot-checked Old vs COMPASS.

| Component | Id | Done | Still pending |
|---|---|---|---|
| Group Content Cell | `240:14278` | COMPASS variants now nest Content Cell `Library=COMPASS` (11 instances) | — |
| BusCom-HeaderWrapper | `143:5467` (COMPASS variants `484:40871`, `484:40902`, `484:40905`, `484:40914`, `484:40943`) | Breadcrumb, Title, Button → COMPASS in all 5; local Header Text + Details Action Button → `Library=COMPASS` | ArrowLeft / Home icons, Breadcrumb Link + Separator, `Breadcrumbs` (715466d3), `RT-*` template parts, BusCom-Detail Header Content (not migrated yet) |
| Table Filter Dropdown 2.0 | `44:15720` (COMPASS `485:42216`, `485:42223`, `485:42254`) | Button, Tag / Basic, old Form Item / Vertical → COMPASS | Form Label Vertical / Horizontal, Table Filter Group + Header, Activity Table DatePicker |
| Sales/Row Content | `240:14372` (COMPASS `487:55898` … `487:56716`, 10) | 208 old `Text` detached; Title Detail Pages, Detail Drawer Status, Group Content Cell, Content Cell → `Library=COMPASS` | remote Group Content Cell ×9, Content Cell ×1, Schedule Item 2.0 ×2 |

**Defect found and fixed in earlier work:** `BusCom-Header Text` (`1:5560`) COMPASS variants had lost the visibility bindings (`Avatar`, `Sub-header`, `First/Second Status`, `Show Status`, `Expired Credentials`), so an instance with Avatar=false still showed the avatar and website line. Bindings copied from the Old twin (15 nodes).

**Gotchas hit this round** (details in `ATOM_BC_SAFE_MIGRATION.md`): switching `Library` on a local instance resets the overrides of its nested instances (Sales/Row Content lost all sample data); a library import stuck after one call timed out and blocked later imports until the plugin reconnected.

## Round 3 (30 Nov 2026): BusCom-Detail Header Content + Table Filter with Buttons 2.0

| Component | Id | COMPASS variants | Done |
|---|---|---|---|
| BusCom-Detail Header Content | `1:5587` | `487:70693`, `487:70696` | Header Text ×2 and Details Button 2.0 ×2 → `Library=COMPASS`; overrides restored (15 red-Delete fills) |
| Table Filter with Buttons 2.0 | `44:15777` | `487:71537`, `487:71540`, `487:71542`, `487:71545` | Table Header Buttons ×4 and Table Filter Dropdown 2.0 ×2 → `Library=COMPASS` |

- Both were pure "local BC" composites, so the whole job was `setProperties({Library:'COMPASS'})` + restore; no imports.
- BusCom-HeaderWrapper Create variant `484:40902` now points to Detail Header Content `Library=COMPASS` (HeaderWrapper pending list shrank to icons, Breadcrumb Link/Separator, Breadcrumbs, RT-*).
- Filter Bar 3.0 `21:9490` is next: it nests Table Filter with Buttons 2.0 and Table Filter with Buttons/Icons Only… (local, ids `b6864cc5`, not yet migrated) plus old remote Date Selector, Input, Select Menu, Button.

## Round 4 (30 Nov 2026): GPS Tracking

GPS Tracking `136:5461` (variants `Property 1=Panel` / `Variant2`): `Library=Old` untouched, COMPASS clones `490:89562`, `490:89755` (shifted 536 px down, set resized). Done: 78 old `Text` detached (39 per variant), `Detail Drawer Status` ×8 → `Library=COMPASS`, text overrides re-applied (4 changed). Screenshot matches Old.
**Pending:** `Icon / RightOutlined` ×10 (old key `dd0f6b08`; COMPASS key `2adf2a9d96cbbbb51aa297fe15298cbc5557d083`, COMPASS node `351:2255`). The library import timed out again (60 s) after the earlier hang, so it needs the plugin to be reconnected first; then add the key to `atomSwapLib` `MAP` ('dd0f6b08' → that key, 'C') and run it on the two COMPASS variants.
Siblings `GPS Tracking/Map` `119:5562` and `GPS Tracking/Bottom Panel` `133:6423` are single components, not done.
Candidates for next: Content Detail Pages `27:99317` (Text ×103, many old remote parts), Detail Page Template 2.0 `240:14948` (needs Content Detail Pages first), Inspection Item / Feedback (old Form / Table parts, no COMPASS keys mapped yet), Filter Bar 3.0 `21:9490`, Date Selector `293:12713` (Form Label Horizontal, Activity Table DatePicker: not mapped).

## Verification scan (30 Nov 2026, read-only; no Figma change)

Method: top-level remote instances per component, set keys checked against every component in the COMPASS file. Nested instances and local nested `Library` settings were not checked.
- 33 components. 20 have `Library=Old|COMPASS`; 16 of them have no old top-level part left in COMPASS variants.
- 4 still have old parts in COMPASS variants: HeaderWrapper `143:5467` (RT-Detail Header Text 1, RT-Details Action Button 1, ArrowLeft 1, Breadcrumb Link 4, Separator 4, Breadcrumbs 1), Table Filter Dropdown 2.0 `44:15720` (Group Header 3, Group 1, Form Label Horizontal 2, Activity Table DatePicker 5, Form Label Vertical 3), Sales/Row Content `240:14372` (Schedule Item 2.0 ×2, remote Group Content Cell ×9, Content Cell ×1), GPS Tracking `136:5461` (RightOutlined 10). HomeOutlined `4b6b7b75` in HeaderWrapper is a COMPASS key (no longer pending).
- 13 have no variant: Frontend Only App (mixed: Anchor, Trip Form), Custom Component (hand-built), Filter Bar 3.0, Table Filter Dropdown 2.0 `424:16538`, Date Selector, Content Detail Pages, Detail Page Template 2.0, Detail Pages Template - Old (no top-level remote part), Drawers Template, Inspection Item, Feedback, GPS Tracking/Map, GPS Tracking/Bottom Panel.

## Round 5 (30 Nov 2026): everything left + confirmation notes + layout

Restore points "Before ATOM BC migration round 5 (30 Nov 2026)" and "After …". All 32 component sets have `Library=Old` / `Library=COMPASS`; Custom Component is hand-drawn. Old variant content was not edited (in Sales/Row Content and Detail Page Template 2.0 the variants were only re-positioned inside the set). Screenshot-checked per component; nested parts of library components not checked.

Components that became sets (new set ids): Detail Pages Template - Old `496:43340`, Drawers Template `496:46301`, GPS Tracking/Map `497:108426`, GPS Tracking/Bottom Panel `497:107765`, Frontend Only App `497:108924`. Original component ids and keys are kept as the `Library=Old` variant.

Hand-built in COMPASS variants: Table Filter Group Header (detached), Date Selector inside Filter Bar 3.0 (detached to keep one-line layout). A hidden instance of a deleted master (`b6864cc5`) was removed from Filter Bar COMPASS variants. Detail Pages Old and Drawers use local `Library=COMPASS` parts.

### Needs user confirmation
| Component | Item |
|---|---|
| Frontend Only App | Trip Form: rebuild or keep |
| Table Filter Dropdown 2.0 `44:15720` | Table Filter Group: keep or rebuild |
| Table Filter Dropdown 2.0 (two masters) | merge or rename |
| Sales/Row Content, Content Detail Pages | Schedule Item 2.0: keep or rebuild |
| Date Selector | 6 open-menu variants keep old Activity Table DatePicker (presets): build a COMPASS BC? |
| Filter Bar 3.0 | hand-built Date Selector, or add horizontal variant to local Date Selector |
| Content Detail Pages, Feedback | old table cells/headers/dropdown trigger: COMPASS Table or keep |
| Content Detail Pages, Template 2.0, Drawers | Driver Card, Section Anchor, RT-* parts: keep or rebuild |
| Inspection Item | segmented "Switch" ×8 → Segmented? Document Upload ×8 → Upload? |
| Detail Pages Template - Old | still needed? |

### Technical pending
Anchor (Frontend Only App), CarOutlined ×1 (Content Detail Pages), Button Close ×1 + ExpandAltOutlined ×1 (Drawers), Slot / Icon ×4 (GPS Map). Keys are in `ATOM_BC_SAFE_MIGRATION.md` routines' maps; import them first in a fresh session.

## Defect found 1 Dec 2026: COMPASS variants lost component property connections (not fixed yet)
**Marked on canvas 1 Dec; the user will check it. Do not fix without a new request.**

**Impact in working files (checked 1 Dec by script; pages with new work only)**

| File | Screens / components using an affected variant | Screen differs from the panel (may change after a fix) | List frame |
|---|---|---|---|
| Sub-contractor Driver `9gotNmv8gyNrMbzabQYWjV` (pages `12561:1478093`, `12546:1325923`) | 58 | 51: Filter Bar `Secondary Button` on but hidden (all 51); Action Button `Additional 1` off but shown (5 of them) | `12576:1732593` |
| Fleet `0wGJrFQ9M5p24utxxvlMY5` (page `12014:293731`) | 172 | 1: Details Button `Show Action` on but hidden (`12055:348900`) | `12074:1476636` |
| Route Point Manager, Personal Dashboard | 0 | 0 | none |

Not covered: legacy pages, files not open in the bridge, slot properties, 6 layers replaced in COMPASS (no matching path), a few instances whose properties could not be read (55 Sub-con, 16 Fleet). Before fixing the library, compare the red screens after publishing. Routines `atomImpactScan.js`, `atomImpactMark.js`.
 List frame `505:110925` ("⚠️ Check — list", right column, links to each set, per-variant detail); a red outline and numbered badge sit beside each set (layers "⚠️ Check…", delete them when done). Restore points "Before property check markers" / "Property check markers added (1 Dec 2026)".
Read-only check of the 32 sets that have `Library` = Old / COMPASS on `💎 Business Components`: in **16 sets** the COMPASS variants have fewer layer-to-property connections than their Old twin (text, show / hide, slot). Introduced when the COMPASS variants were built; the library has been published since, so consumers who switch `Library` can lose overrides and toggles. Some gaps may be intentional where a part was replaced: check each.

| Set | Node | Properties affected |
|---|---|---|
| Content Cell | `240:14314` | Label, Value (text), Hover Icon |
| Table Filter Dropdown 2.0 | `44:15720`, `424:16538` | Apply Button / Apply Filter, Action Button, additional filters and content |
| Sales/Row Content | `240:14372` | additional rows, Active Days cards |
| Tab/Tab Item | `240:15025`, `424:16514` | Text, Counter |
| Content Type | `68:22361` | Secondary Content |
| BusCom-Header Text | `1:5560` | Action Button, Sub-header |
| BusCom-Details Button 2.0 | `1:5676` | Show Action |
| BusCom-Details Action Button 2.0 | `1:5656` | Divider, Additional 1 / 2 |
| Filter Selected 3.0 | `40:15976` | Item 2-4 |
| BusCom-Detail Header Content | `1:5587` | Action Area, Collapse Icon |
| Filter Bar 3.0 | `21:9490` | search, filter icons, download, secondary button / datepicker, menu |
| Content Detail Pages | `27:99317` | status / image / special-case toggles |
| Detail Page Template 2.0 | `240:14948` | slots, tab, header, side-by-side toggles |
| GPS Tracking | `136:5461` | counters, basic information, additional time |

Fix: for each COMPASS variant, set `componentPropertyReferences` on the matching layers as in the Old twin, verify per set, then the user publishes. Content Cell sub-line text (`Text#1233:72`) is also unconnected on COMPASS.
