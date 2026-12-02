# Mobile Apps: pattern components page (started 1 Dec 2026)

File `IICHGFDHLhKCvE5vMzFokS` (🛞📱 Mobile Apps Design), design system **Integral**. New page **`🧩 Mobile Pattern Components`** `9428:23322` (after `⚙️ Production - General Component`). User request (1 Dec 2026): read the Driver page `1305:8643` and the Passenger page `1643:2000`, learn the flows, put the repeated patterns on a new page as components, and use a **`Role` variant (Passenger / Driver)** when both apps have the pattern. Method: `MIGRATION_PLAYBOOK.md` (pilot first, production untouched, notes in the repo). Restore point: "Before mobile pattern components page (1 Dec 2026)".

Official Figma MCP has no edit (or read) access to this file with the current login; use the `figma-console` plugin with `fileKey`. Screenshots follow the *active* file, so `figma_navigate` (lock) first.

## 1. What the two pages contain (read 1 Dec 2026)

**Passenger** page `1643:2000` (49 items): sections `Main Page` `1845:5981` (232 children, the app), `Additional Information` `1845:5982` (Without App), `Assets` `2299:11740` (PA-Home, bottom-sheet gradient, icons), `CR - New` `7961:14928` (map view, active trip card, CR frames), `🔵 Bus Booking` `9065:39462` (enquiry form, see BUS_BOOKING_KNOWLEDGE.md), `Proposal — Option A form` `9046:21027`.
**Driver** page `1305:8643` (57 items): sections `Driver` `2926:9460` (186), `CR - New 1.0 | Last Update 26 Nov` `8428:17692` (52), `Leave` `8515:13884`, `Draft` `8521:9653`, `Claims` `8524:13453`, `Ideation` `8725:7951` (Personal Dashboard styles), `Personal Dashboard` `9400:20779`; component `Trip Details` `5149:9376`.

**Flows (screen name = frame name, ×count of states):**
| Flow | Passenger | Driver |
|---|---|---|
| Auth | Login Default/Filled/Error, Register (5), Register/Setup Account (4) + /Trip (13), Verify Email (3), Expired Verify Email (2), Forgot Password (6) | Login Default/Filled/Error (5), Forgot Password (2) + Submitted |
| Home / dashboard | Home (8), Home/Card Clicked (2), …/Expanded Point (3), Active Trip Card, active trip/mapview, Map Clicked | `Trip` (9, greeting + Today's Trips + trip card), `v2 With wait time` (7, in-app navigation map), `Active` (2), iPhone 16 Pro - 33…59 (route-point states) |
| Trips | Trip (9: Active / Upcoming tabs, empty states), Trip Details (2), Detail Trip (9, feedback) | Trip list, Detail Trip (9, feedback), Map Clicked |
| Account | Account (12), Account/enabled, /disabled, Account - selected (Account Information, Edit) | Account (13), Account -> Manage Leave (3), Apply Leave (8) |
| Notifications | Notifications (5), Notifications Details (5), iOS Push | Notifications (3), Notifications Details (7), iOS Push |
| Driver only | | Leave (39), Claims (42), CR trip details, Own Driver / Subcon Driver, Personal Dashboard ideation |
| Passenger only | Bus Booking enquiry + form, Register trip setup, Without App | |

## 2. Repeated patterns found (candidate components)

| # | Pattern | Roles | Notes |
|---|---|---|---|
| 1 | Bottom Tab Bar (gradient, 4 tabs) | both | tab 2 label differs: Passenger "Trips", Driver "Schedule" (but Driver Notifications screens say "Trips") |
| 2 | Top Bar (back arrow + title + optional right action: Edit / Mark all as read) | both | |
| 3 | Login card (Email vs Phone with country code) | role differs | Default / Filled / Error |
| 4 | Account Information list (Company, Email/Name, Full Name, Phone, License Plate) + Delete Account | role differs | |
| 5 | Notification row (icon tile, title, body, date/time, unread dot, chip icon) | both | identical in both apps |
| 6 | Greeting header (weather icon, Good Morning, name) | both | Driver adds "Today's Trips n of m Completed" strip |
| 7 | Trip card (status tag, customer pill, route timeline, warning banner) | both | |
| 8 | Route timeline (numbered stops, address, time) | both | Driver shows Arrive At / Move-off At |
| 9 | Trip tabs (Active / Upcoming chips) + empty state | both | |
| 10 | Feedback block (stars, experience chips grid, textarea, Submit) | both | chip labels differ by role |
| 11 | Next-active-trip banner ("Your Next Active Trip") | both | |
| 12 | Driver map controls (mute, recentre, SOS), route-point cards | Driver | |
| 13 | Leave Card, Status chips, Claim detail rows | Driver | already local: `Leave Card` `8197:21416`, `Status` `8197:21408` |

## 3. Built so far (pilot, 1 Dec 2026)
All from clones of production nodes (production untouched). Sections on the page have a light fill.

| Component | Id | Variants / props | Source |
|---|---|---|---|
| `Nav/Bottom Tab Bar` | `9428:23606` | `Role` Passenger / Driver × `Active` Dashboard / Trips / Notification / Account (8) | Passenger: the 4 production tab bars (`1643:10849`, `1647:25440`, `1643:13236`, `3973:10789`); Driver: Dashboard `2337:19644` + Schedule `2341:20210`; Driver Notification / Account = Passenger bars with "Trips" → "Schedule" |
| `Nav/Top Bar` | `9428:23650` | `Type` Back / Title × `Right` None / Edit / Link (3 variants); text props `Title`, `Right label` | Driver `1929:6536`, Passenger `1643:12903`, Notifications header `1643:13228` |
| `Notifications/Row` | `9428:23760` | `State` Read / Unread × `Type` Notice / Trip (chip icon); text props `Title`, `Body`, `Date`, `Time` | Passenger `1643:13157` / `13183` / `13195` (Unread+Trip = Trip row with the unread fill and red dot copied) |
| `Auth/Login Card` | `9428:23838` | `Role` Passenger (Email, "Register here") / Driver (Phone with country code) × `State` Default / Filled / Error (6) | `Frame 1410126649` inside the 6 Login screens (`1643:11224` / `11254` / `22779`, `2396:24089` / `24121` / `24152`) |
| `Account/Info List` | `9429:24112` | `Role` Passenger (Company, Email, Full Name, Phone) / Driver (Name, Company, Phone, License Plate) | `Container` `1643:12872`, `1929:6503` |
| `Header/Greeting` | `9429:24120` | text props `Greeting`, `Name`; same in both apps; white text on the gradient, shown on a dark preview backdrop | `1643:10780` |

| `Trip/Tabs` | `9429:24192` | `State` Active / Upcoming (chips row, Passenger Trip screens) | `1839:22384`, `1844:4687` |
| `Trip/Empty State` | `9429:24197` | `Type` Active / Upcoming (grey centred text) | `1844:4512`, `1844:4694` |
| `Trip/Alert Banner` | `9429:24208` | `Placement` Card / Map; text prop `Message` (Driver "Please arrive 5 minutes before trip start time") | `2818:9351`, `2789:9194` |
| `Trip/Next Trip Banner` | `9429:24239` | single ("Your Next Active Trip", gradient banner at the bottom of Driver Detail Trip) | `5197:8571` |
| `Trip/Active Card` | `9429:24328` | `Role` Passenger (map card with ETA, customer pill, plate, driver) / Driver (Active tag, customer pill, route timeline, alert) | `3060:10020`, `1992:6520` |
| `Trip/Driver Trip Sheet` | `9429:24335` | single (Driver bottom sheet: customer pill, pax count, route-point card, View All Points); includes the floating recentre button | `2426:6400` |
| `Feedback/Form` | `9429:24428` | `Role` Passenger (Experience + Bus Condition chips, no Submit) / Driver (Experience chips, Submit button) | `1643:12320`, `2526:4175` |

Sections `6 · Trips` and `7 · Feedback` (x 6500 / 8200). Note: the local `Trip Details` set `5149:9376` (text prop `Driver`) already covers the Detail Trip route list + vehicle + company; it was not copied.

| `Driver/Map Control` | `9430:24614` | `Type` Mute / SOS / Recenter (round 48 px buttons on the navigation map) | `2786:16235` / `16237` / `16239` |
| `Driver/Navigation Header` | `9430:24624` | single (turn arrow + distance + street) | `2786:16171` |
| `Trip/Route Timeline` | `9430:24667` | `Role` Passenger (stops + times) / Driver (stops + Arrive At / Move-off At) | `1852:6551`, `1992:6533` |
| `Trip/Upcoming List` | `9430:24698` | single (Passenger Home: "Upcoming Trips / View more", date, timeline, bus tag, plate) | `1852:6580` |
| `Claims/Month Group` | `9430:24723` | single (Driver Manage Claims: month label + claim rows with status chips) | `9397:19144` |
| `Claims/Detail Body` | `9430:24763` | single (Driver claim details: title, id, status chip, fields, remarks, attachments, audit) | `8524:14037` |

Section `8 · Driver map, timeline, lists` (x 9600). **Not copied on purpose:** `Leave Card` `8197:21416` and `Status` `8197:21408` already are local components (Component-temp page); `Trip Details` `5149:9376` likewise.

### 3.1 Batch 4 (1 Dec 2026, from the scan in §8): 19 more, all clones of production nodes
Builder: root plugin data `mobBuildLib` (copy: `tools/figma/routines/mobBuildLib.js`): give it `SPEC={name, x, sets:[{name, variants:[[variantName, sourceId]]}]}` and it clones, makes components, combines variants, names them afterwards and sizes the section. Sections `9 · Auth & Account` (x 11600), `10 · Trip details` (13600), `11 · Leave & Claims` (15600).

| Component | Id | Variants | Source |
|---|---|---|---|
| `Auth/Terms Row` | `9431:33828` | single (checkbox + "By submitting this form…") | `1643:11298` |
| `Auth/Footer` | `9431:33837` | `Role` Passenger / Driver ("Need help? Contact support." + version) | `1755:29530`, `2396:24105` |
| `Auth/Register Form` | `9431:33846` | single (Company, Full Name, Phone, Email, Password, Confirm Password, Select Trips) | `1643:11369` |
| `Auth/Return to Login` | `9431:33850` | single | `1859:6853` |
| `Account/User Header` | `9431:33867` | `Role` Passenger / Driver (title "Account" + user name) | `3973:10711`, `2351:22554` |
| `Register/Trip Time Options` | `9431:34050` | `Selected` No / Yes (8:30AM / 5:30PM list in the Register trip setup) | `1643:11459`, `2092:9444` |
| `Account/Menu Group` | `9431:34075` | single (Driver Account: Password / Log out rows) | `2351:22515` |
| `Home/Quick Actions` | `9431:33931` | single (Bus Booking / Contact Us tiles) | `1643:10826` |
| `Trip/Route Point Row` | `9431:34105` | `State` Middle (time + pax) / Finish ("Finish point") / Wait ("Wait time 10 min") | `1816:18485`, `1816:18512`, `1816:18465` |
| `Feedback/Tile` | `9431:34118` | `Role` × `State` (Driver Selected / Default, Passenger Default) | `3048:9878`, `2526:4209`, `1643:12512` |
| `Feedback/Rating` | `9431:34143` | `Rating` 0 / 4 | `1643:12337`, `2526:4187` |
| `Register/Select Trip Row` | `9431:34152` | `Width` 358 / 390 (white text, shown on a dark preview backdrop) | `7132:6246`, `1643:11389` |
| `Trip/Customer Pill` | `9431:34156` | single | `8428:19563` |
| `Driver/Map Status Row` | `9431:34164` | single ("Estimate arrived in 10 mins" between two round buttons) | `2786:16162` |
| `Nav/Date Header` | `9431:34179` | single (back arrow + date) | `3653:22952` |
| `Detail/Header` | `9431:34200` | single (title + id chip + status chip) | `8524:14038` |
| `Detail/Attachment Row` | `9431:34206` | single | `8524:14393` |
| `Leave/Action Bar` | `9431:34210` | single (Cancel + Submit) | `8484:6602` |
| `Leave/Validity Card` | `9431:34241` | single (date range, Available, To Deduct, Balance) | `8570:7780` |

Mistakes caught by screenshot and fixed: the frame name `ManageAccount` is reused by the Register trip-time list (so a scan signature by name is not proof of the same pattern: always look at the screenshot before naming); `Frame 1410126664` "Pax Row" is really the map status row; `Account/Header` is a title + name block (renamed User Header).
Total on the page: 19 + 19 = **38 components**. Not built from the scan (§8 #16, #18-20): Home hero shell, Today's Trips strip (question), Driver Trip Card 358×234 vs `Trip/Active Card`, Passenger image trip cards.

Sections: `1 · Navigation` `9428:23345`, `2 · Notifications` `9428:23656`, `3 · Auth`, `4 · Account`, `5 · Home`. Yellow notes frame "📝 Notes — pattern components" above the sections.
Known limits: a text-bound variant shows the property default in the main component (Top Bar "Title Link", Notification "Trip" row show the default text; instances override); the Login Card has no Remember-me toggle in the Default variants (only in Passenger Filled).

## 4. How it is built (fast path)
1. Clone the production node onto the page (`clone()` then `section.appendChild`), `createComponentFromNode`, `combineAsVariants`, and **rename the variants afterwards** (`Role=…, Active=…`). The set does not grow by itself: check its size.
2. Text props: `set.addComponentProperty('Title','TEXT',default)` then `textNode.componentPropertyReferences={characters:key}` on every variant.
3. **Do not preload fonts you do not edit.** A loop of `loadFontAsync` over guessed names (`Roboto` + `Semi Bold`) hung the plugin for 120 s; clones need no font. When you do edit text, load that node's own font (the tab labels are **Inter**, not Roboto).
4. Screenshot after every component (the plugin screenshots the *active* file: `figma_navigate` with `lock` first; the target was set back to the PD file afterwards).

## 5. Next steps (not done)
Apply the components to production screens flow by flow (production only after the user approves the pilot); nest small components in bigger ones (route timeline inside the trip cards, tab bar and top bar inside screens); Bus Booking patterns; screen shell (status bar, home indicator); Driver route-point cards.

Old note, superseded: Driver map controls, route timeline, Upcoming list, Claims rows (Driver only; reuse `Leave Card` `8197:21416` and `Status` `8197:21408`). Then, **only after approval**, swap production screens to the components (routine pattern as in the other modules).

## 6. Questions for the user
1. Driver tab 2 label: "Schedule" (most screens) or "Trips" (Notifications screens, one Account)? The component uses "Schedule" for Driver.
2. Keep the Role differences in the Login card (Register link only for Passenger; Phone vs Email)?
3. Should the Driver Home "Today's Trips n of m Completed" strip be part of `Header/Greeting`, or a separate component?
4. Driver Account screens show "Dashboard" active on the tab bar (no Account-active Driver screen exists): confirm Account should be active there.

## 7. Applying the components to screens: NO CHANGES allowed (user rule, 1 Dec 2026)

"Pastikan ketika component dipasangkan ke screen tidak boleh ada changes." Applying a component must leave the screen **identical**: same look, text, size, position, spacing, order of layers that matter.
- Work on a **clone** of the screen first; the original stays until the clone is proven identical.
- Identical = the exported PNG of the clone equals the original's: in `figma_execute`, `exportAsync({format:'PNG',constraint:{type:'SCALE',value:2}})` for both and compare the bytes (length and a simple checksum). If they differ, look at the difference by screenshot.
- If a component cannot reproduce a screen exactly (different spacing, text, hidden layer, content override), **do not swap that part**: fix the component (add a variant or property) or leave the screen as is, and list it for the user.
- Overrides (text, visibility, colours inside nested instances) must be copied after the swap (see the ATOM migration routines `atomRestoreLib2`), then the check above.
- Never replace production in place without the user's go-ahead (standing rule for all modules).

## 8. Scan of repeated patterns (1 Dec 2026, second pass)

Routine: `tools/figma/routines/mobScanLib.js` (also in the file's root plugin data `mobScanLib`). It signs every sub-frame by name, size, child count and first child names and counts in how many screens it occurs (clones share names, so equal signature = copy). Scanned: Passenger `Main Page` (101 screens), Driver `Driver` (72), Driver `CR - New` (29), Passenger `CR - New` (11), Driver `Claims` (13), `Leave` (14), `Onboarding` (11). Takes about 2 s per section.

**Already covered by the 19 components** (count = screens containing the copy): tab bar `Frame 43251` 31 + 15 + 13 + 6; greeting 8 + 9 + 5 + 4; route timeline `Frame 1410125510` 10 + 8 + 5; upcoming list 7; alert banner 8 + 9; feedback chips and star row 7 + 6; notification row 5; login card 4 + 5; account info 5 + 4; claim header / attachment rows 6 + 6 (partly).
**Already local components in the file (keep as is):** `Trip Details` (16 uses), `Component 21` home trip card (11), `Driver - Sidebar Menu` (4), `Pass - Sidebar Menu` (3), `Bottom Sheet Detail` (2), `Leave Card`, `Status`.

**New candidates, most repeated first** (id = an example node):
| # | Pattern | Screens | Roles | Example | Recommendation |
|---|---|---|---|---|---|
| 1 | Register terms row (Checkbox Atom + "By submitting…") 320×60 | 17 | Passenger | `1643:11298` | keep |
| 2 | Login / Register footer ("Need help? Contact support." + version) 352×68 | 14 + 5 | both | `1755:29530`, `2396:24105` | keep, `Role` (version text differs: v1.4.1A / Version 1.0.1A) |
| 3 | Home quick actions (Bus Booking / Customer Line tiles) 358×97 | 13 | Passenger | `1643:10826` | keep |
| 4 | Register Setup Account form (7 inputs) 320×578 | 13 | Passenger | `1643:11369` | keep, state variants as in the Login card |
| 5 | Account menu rows (`ManageAccount` / `EditProfile`, row 350×36 + IconRight; groups 374×104 / 350×44) | 10 + 6 + 4 / 4 + 4 | both | `1643:11459`, `2351:22480` | keep: `Account/Menu Row` + `Account/Menu Group` (`Role`) |
| 6 | Account header "User Information" 390×78 | 5 + 7 | both | `3973:10711`, `2351:22554` | keep (may be the Top Bar with a title only) |
| 7 | Driver route-point rows (301×78 rows with time, "Finish point", "Wait time") | about 30 | Driver | `1816:18485`, `1816:18512` | keep: `Trip/Route Point Row` (State: first / middle / finish / wait) |
| 8 | Feedback tile (icon + label; 171×70 Driver, 86×88 Passenger) | 9 + 5 | both | `3048:9878`, `1643:12512` | keep as the nested tile of `Feedback/Form`; `Role`, `State` selected / default |
| 9 | Star rating row 266×47 (5 stars) | 7 + 6 | both | `1643:12337` | keep (`Rating` 0-5) |
| 10 | "Select Trip(s) / 16 Trips Available" row 390×52 / 358×52 | 9 + 6 | Passenger | `7132:6246` | keep |
| 11 | Claim / Leave detail header (title + status chip) 350×52 and attachment row 350×52 | 6 + 6 / 6 | Driver | `8524:14038`, `8524:14393` | keep (nest in `Claims/Detail Body`) |
| 12 | Leave action bar (two buttons) 358×44 | 5 | Driver | `8484:6602` | keep |
| 13 | Leave validity / date-range card 358×146 | 5 | Driver | `8570:7780` | keep |
| 14 | Customer pill (Icon Wrapper + "Dyson Jurong") 125×32 and pax row 358×32 | 7 + 8 + 6 | both | `8428:19563`, `2786:16162` | keep (nested in trip cards and sheet) |
| 15 | Return to Login button row 320×64 | 6 | Passenger | `1859:6853` | keep (small) |
| 16 | Home hero shell (gradient rectangle + content) 390×803 | 13 | Passenger | `1643:10786` | check: layout only, may stay a screen part |
| 17 | Page header with date (vuesax arrows + "15 Aug 2025") 390×48 | 6 | Driver | `3653:22952` | keep (Top Bar variant) |
| 18 | Today's Trips strip 176×63 + 108×38 | 6 | Driver | `2944:5091` | **question** (part of Greeting?) |
| 19 | Driver `Trip Card` 358×234 | 5 | Driver | `6737:11345` | check against `Trip/Active Card` (sizes differ: 358×234 vs 376) |
| 20 | Passenger trip card image cards `Frame 1410126480` 358×126 and `Frame 43245` 358×94 | 9 + 6 | Passenger | `1837:21122` | check (Passenger CR / map card) |

**Frames repeated only 3-4 times** (Leave 'Remark' row 350×46, key/value rows 350×114, Own / Subcon driver blocks) are left for the next scan after the first batch is applied.

**Watch for the no-change rule:** several patterns come in two or three sizes (timeline 326×128 vs 326×200 vs 326×143; account groups 374×104 vs 374×156 vs 374×496; trip card 358×234 vs 358×242). The component needs a variant or a property for each size actually used, otherwise that screen must not be swapped.
