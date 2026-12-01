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
