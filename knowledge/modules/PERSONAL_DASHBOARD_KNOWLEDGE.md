# Personal Dashboard (epic MOVE-3412): knowledge base

Read this before any Personal Dashboard work, in code or in Figma.

- **Business rules after the 12–13 Oct 2026 rewrite:** `CLAUDE_SESSION_CONTEXT.md` §10.
- **Code:** `src/components/employeeportal/`.
- **Figma:** "👩🏻‍🚀 Personal Dashboard (HR Module)" (`1FCRdGhHru6czP5P6h06kH`), page `🏭 Production`, `Section 7` (`41091:22331`).
  - It's a web (WP ATOMS / COMPASS) file, so use the Desktop Bridge. See `CLAUDE.md`.

## 1. Tickets (checked 19 Oct 2026)

| Ticket | Title | Last edit | Notes |
|---|---|---|---|
| MOVE-3949 | Personal Dashboard Homepage | 13 Oct | Home = default view: Apply Leave + Submit Claim CTAs, Recent Activity (last 7 days), annual + medical balances with "View more". Side nav: Home / Leave / Claims / Pay Slip. |
| MOVE-3948 | Leave Details Page | 13 Oct | Year toggle. My Leave / Approvals tabs only for approvers. **Every table max 5 per page.** Empty states: "There are currently no leave applications pending your approval" / "You have not rejected or approved any leave applications". |
| MOVE-4351 | Leave Balance Details Drawer | 13 Oct | Same as the Leave module drawer (MOVE-4137); View change history. |
| MOVE-3946 | Apply Leave | 13 Oct | Header "Apply Leave"; CTAs "Send for Approval" / "Cancel"; same as MOVE-3777. |
| MOVE-3965 | Leave Application Details Drawer | 13 Oct | Header = leave type + status tag. Own: Cancel (secondary). Approver: Actions → Approve / Reject plus an Employee field. No primary CTA. |
| MOVE-3950 | Cancel Leave Application | 13 Oct | Enabled only for pending/approved leave **whose dates have not started**; otherwise disabled + tooltip. Reason optional, max 120. |
| MOVE-3952 | Approve/Reject Leave Application | 13 Oct | Enabled only while pending approval; otherwise disabled + tooltip. Same modals as MOVE-3893. |
| MOVE-3943 | Claims Details Page | **16 Oct** | **16 Oct edit: Remarks column removed from the own-claims ("My Claims") table only.** The Approvals table keeps Remarks. Search still covers Remarks. |
| MOVE-3776 / 3964 / 3958 / 3945 | Submit / details / cancel / approve-reject claim | 13 Oct | Same as the HR Claims module. |
| MOVE-3953 / 3954 | Pay Slip details / download | 13 Oct | **Description empty.** Nothing to build yet (open item). |
| MOVE-3947 | [KIV] Leave Entitlement Change History | 15 Oct | KIV. |
| MOVE-3959–3963 | [MVP2] notifications | 13 Oct | MVP2, out of scope. |

## 2. Figma audit of Section 7 (19 Oct 2026)

The user said Section 7 "doesn't match the tickets yet, and has no notes". They asked to match the other sections, with information and documentation.

What was wrong, and what was done:

| # | Gap | Fix |
|---|---|---|
| 1 | Approve / Reject **Leave** modals still had the placeholder "{See copy master list}" as title and body. The Actions menu was still open behind the modal. | Titles are now "Approve leave?" / "Reject leave?" and bodies `{{copy to master}}` (house rule, `FIGMA_DESIGN_SYSTEM.md` §4.8). Menu closed with `BusCom-Details Action Button 2.0` → `Property 1=Normal`. |
| 2 | Leave approver row had no outcome frames. | Added: Approved result (`41099:154273`); Rejected result with Reason for Rejection (`41099:161302`); not-pending Approve/Reject disabled + tooltip (`41099:169816`). |
| 3 | Leave tables had no pagination (ticket: max 5 per page). | Added a `Table Footer` with "5 / page" to Leave Applications, Pending Approval and History in the full-page frames (`357820`, `364801`, `374451`, `396180`, `399456`, `421184`). The frames now hug their content. |
| 4 | Balance numbers didn't agree. Apply Leave showed Available 8 / Deduct 8 / Balance 0 while the balance table said Annual 15.5. | Apply Leave box is now Available 15.5 / To Deduct 8 / Balance 7.5. On the "Sent for approval" frame: the new row is 8 days, Annual Pending Approval 8.5, Balance 7.5, and the table has 5 rows. |
| 5 | Leftover "1 month ago" under Reason for Rejection in the claim disabled frame (`41092:330231`). | Hidden. |
| 6 | No Home (MOVE-3949) row. | To do. |
| 7 | No Approvals empty states. | To do. |
| 8 | No docs layer: row titles, notes, captions, arrows. | To do, with this file's own `Docs/Big Title` (pink) + `Docs/Notes` (blue, ⚡ title + bullets), the same as the Production section `29013:27819`. |

The My Claims frame in Figma already had no Remarks column, so it matched the 16 Oct edit before the code did. The code was fixed on 19 Oct.

## 3. Figma techniques for this file

- **Docs components** (local, used in Production `29013:27819`):
  - `Docs/Big Title` (`Size=Small`, title text `Title`, `Brief#4:18` off): pink pill, one per flow.
  - `Docs/Notes` (`Size=Big, Type=Flow`): the ⚡ heading is the nested `Important` text; the bullets are the `Information#22:0` text prop (newline = bullet). Example instance `39324:88813`.
- **PD frames are horizontal auto-layout** (`PD Side Navbar` + `HR General Screen`). An overlay, tooltip or toast added to the frame must be `layoutPositioning='ABSOLUTE'`, or it lands to the right of the page (x=1440+).
- **Growing a page** (e.g. after adding a pagination footer): set `HR General Screen.layoutSizingVertical='HUG'`, the frame's `counterAxisSizingMode='AUTO'`, and the side nav's `layoutAlign='STRETCH'`.
- **Actions dropdown:** the outer `BusCom-Details Button 2.0` has `Show Action#11657:6`. That hides the **whole** button, not the menu, so don't use it to close the menu. Open or close the menu with the inner `BusCom-Details Action Button 2.0` `Property 1` = `Active` / `Normal`. Disable an item with `_Dropdown Menu / Dropdown Menu Item` `State=Disabled`.
- **Tooltip:** there is no Tooltip component in this file. Clone the hand-built `Tooltip - Approve/Reject disabled` (`41092:332706`); it sits directly in the section, not inside a frame.
- **Toast:** clone `Toaster Pop-up Message (success)` (e.g. `41092:472907`); its text is `{{refer to copy}}`.
- Hidden rows in the drawer's `RT-Details Content Sub-Section` are leftovers from the template (Suspension, Approved On …). Unhide and relabel them; don't add new ones.
- **`findAll` over the 174-child Production section times out and hangs the bridge.** Search inside one frame, or use a known id.

## 4. Product-team notes, 16 Oct 2026 (Denise T. → Daniel Roy; screenshot from the user, 19 Oct)

These come from product, not a ticket. Apply them in Figma; the tickets lag behind.

**Home (MOVE-3949)**
- An upcoming-leave card **"My Next Leave"** is optional ("if you want, low effort for devs").
- Pay slips already appear in Recent Activity: a new pay slip generated in the past 7 days.
- Add more sample data to Recent Activity to see how it looks. An ops manager who approves drivers' leave and claims could get a lot of items.
  - Consider a max height / max number of rows, or a collapsible / expandable section.
- Don't add non-essential info just to fill the page: every addition is dev work, and the team deadline is **end Jan 2027** for all HR modules + live tracking.
- Daniel will make a sample first for product to review.

**Leave details page (MOVE-3948)**
- The **year toggle** should look like the one on the Leave module's employee leave profile page, and sit **above the tabs**.
- Align the Leave Applications and Leave Balances tables with the Leave module (check its Figma). The only differences:
  - Leave Applications shows max **5** records per page (Leave module: 10).
  - **Leave Applications table above, Leave Balances below.** The Leave module has them the other way round.

**Claims details page (MOVE-3943)**
- **Remove the Remarks column from the table.** The claims module ticket was updated; product forgot the PD ticket.

**Entry to the dashboard (MOVE-3949 biz req 1 + 4)**
- User profile dropdown in the top header bar → "Personal Dashboard"; the default view is Home.
- Inside the dashboard, the same dropdown has "Work space" → back to the main workspace (ops, sales, HR modules …).
- The main app's header bar (from the user's screenshot, Operations Calendar), left to right:
  - collapse icon;
  - Search…;
  - language select "English";
  - help (?);
  - bell;
  - divider;
  - avatar + chevron.

## 5. Decisions from the user (19 Oct 2026)

- **Personal Dashboard ≠ HR module.** Read only the MOVE-3412 children for PD rules; never the HR Claims / Leave module tickets (user: "jangan baca yang HR lho ya, ini beda ya"). Where a PD ticket says "same as leave/claims module", follow that pointer only as far as the PD ticket says.
  - Example: **Remarks** — the PD ticket MOVE-3943 (16 Oct) removes it from **My Claims only**. The **Approvals** table keeps Remarks, even though product's chat note said "remove remarks column from table".
  - **Superseded 6 Nov 2026:** MOVE-3943 was edited again (6 Nov, 13:26) and the Remarks row was removed from the Approvals column table too. The Approvals table now has no Remarks column (built 10 Nov, §13.2). Search still covers Remarks.
- **Header bar like the main app (SS1).**
  - Top header bar over the content column: collapse icon, Search…, English, ?, bell, avatar + chevron.
  - The profile dropdown holds "Personal Dashboard" (from the workspace) and "Work space" (from inside PD).
  - The PD sidebar becomes logo + menu only (Home / Leave / Claims / Pay Slip); avatar and notifications move to the header bar.
  - Built as local components `Header Bar` + `Profile Dropdown`.
- **Recent Activity:** max **6 cards** (2 rows of 3) + **"View all (N)"** to expand. Show both the collapsed and the expanded state, with lots of data, including approver-side items.
- **"My Next Leave" card on Home:** yes. Next approved upcoming leave (type, dates, days), with an empty state.
- **When unsure, ask.** The goal is that a Jira → Figma request is understood without hand-holding.

## 6. Build log, 19 Oct 2026 (Section 7)

- **Local components** (in Section 7, top-left):
  - **`Header Bar`** `41104:372264`, 1204×56, white with a bottom stroke. Left: `Sidebar Icon` (collapse). Right: search `Input` "Search…", language select "English", help "?" (hand-built: no QuestionCircle icon in the file and the COMPASS import timed out), `Icon / BellOutlined`, divider, `Avatar` "CD" + `Icon / DownOutlined`.
  - **`Profile Dropdown`** set `41104:372371`, `Context` = `Workspace` (item "Personal Dashboard") / `Personal Dashboard` (item "Work space"), plus "Log out". User block: Avatar + Citra Dewi + email. Items are `_Dropdown Menu / Dropdown Menu Item` (the first one `State=Hover`).
- **Applied to all 39 PD frames:**
  - a `Header Bar` instance as the first child of the content column;
  - `HR General Screen.paddingTop=0` on leave frames; claims frames use `RT-Page Interaction Section`, padding already 0;
  - the sidebar's `Navbar Items` (avatar + Notifications) hidden;
  - the sidebar's `Sidebar Icon` hidden, because it moved to the header.
- **Year toggle moved above the tabs** (product note) on every Leave frame: `Form` children reordered `Frame 194` → `Tab/Tab Group (My Leave / Approvals)`.
  - It is also shown on the Approvals-tab frames; it was hidden there before.
  - Reading: the year toggle is a page-level control above both tabs.
- **Gotcha:** `form.insertChild(1, form.children[0])` is a no-op, because the index is resolved before the node is removed. To move child 0 below child 1, use `insertChild(2, …)`.
- **Approvals empty states** `41107:264186`. Approvals tab with both tables empty:
  - Pending Approval: "There are currently no leave applications pending your approval".
  - History: "You have not rejected or approved any leave applications".
  - The tab badge is hidden.
  - The empty block is hand-built (text only), because the COMPASS `Empty / Image` import times out in this file.
- **Home** (MOVE-3949), default frame `41107:267249`, built from the Leave page clone:
  - Nav "Home" active; breadcrumb Personal Dashboard / Home; title "Home".
  - CTAs Apply Leave + Submit Claim, both primary (ticket: both "Primary CTA").
  - **Recent Activity** card: "Last 7 days" sub-header, "View all (12)" link, and a grid of 6 local `Activity Card` component instances (`41107:271227`, props Card Title / Line 1 / Line 2 / Show status).
    - Includes approver items "Leave pending your approval" / "Claim pending your approval". These come from product's 16 Oct comment (ops managers will receive all drivers' leave and claims).
    - **The ticket's activity table has no approver-side card titles yet. Those card titles are our wording, to confirm with product.**
  - **Leave Balances:** Annual + Medical only (detached table, columns refit), with "View more" (→ Leave page, scrolled to Leave Balances).
  - **My Next Leave:** next upcoming leave (type, dates · days, "Starts in N days", status tag).
    - Pending is shown because Citra has no approved upcoming leave in the data.
    - Whether pending leave counts as "next leave" is to confirm with product.
- Home expanded frame `41107:271607`: clone of default; "View all" → "Show less" and 12 cards. Interrupted by a bridge drop; finish it on reconnect.

## 7. Section 7 layout + documentation (finished 19 Oct 2026)

Restore point before the relayout: "Before PD Section 7 relayout + docs layer (19 Oct 2026)". The section is 11700×23700.

Every group has:
- a pink `Docs/Big Title` (clone of `39082:10687`) at x=1755, above the frames;
- blue `Docs/Notes` (clone of `39324:88813`) in the left column, x=100, w=1550. After setting `Information#22:0`, re-apply `setRangeListOptions(…,{type:'UNORDERED'})` on the `Description` text, or the bullets are lost.

Frames sit at x = 1755 + i·1640.
- Red 4px arrows join consecutive states.
- In the approver rows, an elbow arrow under the frames shows the Reject branch.
- Grey dashed connectors at x=1700 lead from one group to the next.

| Row y | Big Title | Frames, left → right |
|---|---|---|
| 500 | Personal Dashboard — Local Components | `Header Bar` 41104:372264 · `Profile Dropdown` 41104:372371 · `Activity Card` 41107:271227, with their notes underneath |
| 1400 | Entry – Profile Dropdown | 41108:278794 workspace → "Personal Dashboard" · 41108:283731 inside PD → "Work space" |
| 3200 | Personal Dashboard Homepage | 41107:267249 default · 41107:271607 View all expanded · 41108:274758 empty |
| 5150 | Leave Details Page | 41092:364801 non-approver · 357820 approver My Leave · 374451 filter · 385461 balance drawer |
| 7650 | Leave Details Page – Approvals Tab | 396180 · 399456 filter · 41107:264186 empty |
| 9950 | Apply Leave Drawer | 414340 empty · 414579 filled · 421184 sent · 414815 time off · 415054 insufficient |
| 12450 | Leave Application Details Drawer (Own) + Cancel | 450009 · 464616 modal · 465601 cancelled · 457308 started → Cancel disabled |
| 14350 | … (Approver) + Approve / Reject | 475837 · 485616 approve · 41099:154273 approved · 489811 reject · 41099:161302 rejected · 41099:169816 disabled |
| 16250 | Claims Details Page | 111950 non-approver · 109304 My Claims · 113871 Approvals · 116474 filter |
| 18150 | Submit Claim Drawer | 300597 missing fields · 299784 filled · 303206 sent |
| 20050 | Claim Details Drawer (Own) + Cancel | 305164 · 307743 · 307953 · 309614 · 312075 |
| 21950 | Claim Details Drawer (Approver) + Approve / Reject | 314570 · 316841 · 324952 · 319302 · 327572 · 330231 |

(Bare numbers are `41092:` ids.)

**Open with product:**
1. Approver-side Recent Activity card wording.
2. Whether pending leave counts as "My Next Leave".
3. Home empty-state copy (`{{refer to copy}}`).
4. Pay Slip tickets (MOVE-3953/3954) are still empty.

## 8. Pre-handoff review, 22 Oct 2026 (in progress)

The user asked for one more full check before handing the file to product: match every ticket, check the attachments, check states, and add the missing red arrows.

- Restore point: "Before PD Section 7 final review (22 Oct 2026)".
- **Tickets edited on 20 Oct** (MOVE-3945, 3950, 3952, 3958): only copy-key names were added (`Tooltip: disable approve/reject button`, `Tooltip: disable cancel button`, `Modal: cancel leave application`, `Modal: cancel claim`). No rule changes.
- **Attachments:** only MOVE-3949 has images (3 PNGs: entry via profile dropdown, side-nav navigation, activity-card layout). The Jira attachment API returns 403 from this session, so ask the user for screenshots.
- **MOVE-3777** (the pointer from MOVE-3946) says:
  - AM/PM "hide if leave type = time off";
  - only Leave Type is enabled until it is chosen;
  - the balance box shows "-" until dates are entered;
  - missing required fields show an error toast plus field errors.

### Fixed so far

| Fix | Frames |
|---|---|
| Confirm disabled while a required reason is empty | Reject Leave `41092:489811`, Reject Claim `41092:319302`, Cancel Claim `41092:307743` |
| New "reason filled, Confirm enabled" states, stacked under the empty modal | `41114:124024` (leave), `41114:125100` (claim) |
| Room for the new states: section children with y ≥ 21000 moved down 1400 | section |
| Cancelled leave drawer gains "Reason for Cancellation: -" | `41092:465601` |
| Time Off apply drawer: AM/PM hidden; Time filled 10:00 AM → 12:00 PM | `41092:414815` |
| Leftover "1 month ago" under Reason for Rejection hidden | `41092:327572` |

**Annual balance data was inconsistent.** The 3–5 Nov application (3 days) is pending, but the table showed Pending 0.5. Changed across every Home and Leave frame:

| Field | Before | After |
|---|---|---|
| Pending | 0.5 | 3 |
| Balance | 15.5 | 13 |
| After sending 8 days: Pending | 8.5 | 11 |
| After sending 8 days: Balance | 7.5 | 5 |
| Apply box: Available / Deduct / Balance | | 13 / 8 / 5 |

### Done after re-pairing (22 Oct, round 2)

- **Leave Approvals tab badge:** now 7 on every frame, and 6 on the Approve/Reject result frames.
- **Home expanded:** the "Claim rejected" card is now "Leave rejected – Time Off – 1 Oct 2026 · 10:00 AM – 12:00 PM" (`41108:273317`), which matches the Leave Applications data.
- **New frame `41116:48919`** at (9955, 14482): Apply Leave sent with Leave Type empty.
  - The Select is `Status=Error` and the caption reads "{{refer to copy}} – Leave Type is required". The Form Item had to be set to `layoutSizingVertical='HUG'`, otherwise the caption overlaps the next field.
  - The error toast is cloned from Submit Claim `41092:300747` and set to `layoutPositioning='ABSOLUTE'`.
- **`Docs/Flow Label` on all 48 frames:** cloned from `39311:53804`, prop `Current Flow#44:4`, placed 30px above each frame.
- **Removed:**
  - the 10 grey "next screen group" connectors, which the red trigger arrows replace;
  - 3 stale arrows: filter → balance drawer, and the two reject → rejected arrows that skipped the new reason-filled step.
- **Moved:** the stacked reason-filled frames, with their labels, down 120 so they clear the reject-branch elbow.

### Round 3 (22 Oct): red trigger arrows and open questions

**20 red trigger arrows**, named `Arrow — …`. Each starts at the trigger element, marked with a 14px red dot named `Arrow start — …`.
- **Routing:**
  - Long routes run down the left gutter on lanes x = 1660, 1684, 1696, 1708, 1720, 1732, 1744.
  - Across a group they run in the band between the Big Title bottom and the Flow Labels (frameTop − 140 … −100).
  - Within a row they go through the 200px gutters between frames.
- **Entry and Home:**
  - "Personal Dashboard" item → Home; "Work space" item → workspace.
  - Home Apply Leave / Submit Claim → the drawers.
  - View more → Leave page; activity card → leave drawer.
- **Leave:**
  - Apply Leave button → drawer; Applications row → own drawer.
  - Approvals tab → Approvals; Pending row → approver drawer.
  - Balances row → balance drawer.
  - Send with Leave Type empty → error state.
  - Reject modal → reason filled → Rejected.
- **Claims:**
  - Submit Claim → drawer; My Claims row → own drawer.
  - Approvals row → approver drawer; Approvals tab → Approvals.
  - Reject modal → reason filled → Rejected.

**Orange `Docs/Notes`** (`Type=Important`) for open questions:
- `41116:147347` Home (y = 7420):
  - approver activity cards are not in the ticket;
  - does pending count as My Next Leave;
  - empty-state copy;
  - the pay slip card's "Generated on" line is not in the ticket;
  - the Pay Slip tickets are empty.
- `41116:147362` Apply Leave (y = 14960):
  - the Time Off End Date lock is not explicit in MOVE-3777;
  - missing-fields copy.

**Blue notes rewritten** in the last call before a bridge drop: Apply Leave `41108:314324`, Leave approver `41108:314345`, Claim approver `41108:314373`. Verified after reconnecting: the text and bullets applied. The orange Apply note moved to y = 15121, below the blue note, which is now 609 tall.

**Status: the review is finished and ready to hand off to product (22 Oct 2026).** Product's open questions are in the two orange notes.

### Still to do

- Leave Approvals tab badge (done, see above) "5" → "7" (Pending Approval shows "1–5 of 7"). Frames: `357820`, `374451`, `385461`, `396180`, `399456`, and the apply-leave frames.
- Apply Leave "missing required fields" state (error toast + field errors).
- Home expanded: the "Claim rejected – Others (printer ink) 10 Oct" card contradicts My Claims (that claim is cancelled, Dec 2025). Replace it with "Leave rejected – Time Off 1 Oct".
- `Docs/Flow Label` on every frame.
- Red trigger arrows (element → target):
  - Home CTAs → drawers; card → drawer; View more → Leave;
  - profile dropdown item → Home / workspace;
  - table row → details drawer; Apply Leave / Submit Claim buttons → drawers;
  - balance row → balance drawer.
  - Also fix the wrong arrow from filter-open → balance drawer.
- Orange notes for the open questions.

### Bridge lessons (22 Oct)

- `figma.skipInvisibleInstanceChildren` is **global and persists across calls**. Reset it to `false` before inspecting hidden layers (e.g. hidden Form Items), or `children` comes back empty.
- Text in this file also uses "SF Pro" and "SF Pro Text" Regular. Load them in a try/catch along with Inter before setting characters.
- Creating 4 long vectors (up to 20,000px) plus dots in one call hung the bridge. Draw **one arrow per call**.

- Set `figma.skipInvisibleInstanceChildren = true` and use `findAllWithCriteria({types:['TEXT']})`. A text search in one 1440 frame then takes 30–150 ms; plain `findAll` timed out.
- **Never `await figma.loadFontAsync(t.fontName)` per node.** The fontName carries `variationSettings` and it hung the plugin. Load `{family:'Inter', style:'Regular'}` once.
- Loops over 10 frames still dropped the bridge. Keep it to 2–3 frames per call.


## 9. PD business components, draft (22 Oct 2026)

The user asked:
1. Save the PD patterns so the next request goes fast.
2. Find the repeated, near-identical elements in Section 7 and turn them into business components with variants. Put them on another page and **don't replace anything yet**, because the user wants to review them first.

**Page:** `🧩 PD Business Components (draft)` (`41116:149163`). Restore point: "Before PD business components draft (22 Oct 2026)".

| Component | Id | Variants | Cloned from (Section 7) |
|---|---|---|---|
| `PD/Recent Activity Card` | `41116:150492` | State = Collapsed / Expanded / Empty | Home frames `267249`, `271607`, `274758`. Uses the `Activity Card` instances. |
| `PD/My Next Leave Card` | `41116:153455` | State = Upcoming / Empty | Home `271298` and the empty Home frame |
| `PD/Home Leave Balances Card` | `41116:153606` | none | Home `267384` |
| `PD/Leave Balance Preview` | `41116:156629` | State = Empty / Filled / Negative balance / Time Off | Apply Leave drawers `414340`, `414579`, `415054`, `414815` (`Frame 2608997`) |
| `PD/Confirm Modal` | `41116:156869` | Action = Approve / Reject / Cancel × Record = Leave / Claim × State = Default / Reason empty / Reason filled (9) | `Modals` frames in the approve, reject and cancel modal frames |
| `PD/Empty State (text)` | `41116:162406` | Message = Pending Approval / Approval History / Recent Activity / My Next Leave | Approvals empty `41107:264186` and the Home empty frame |
| `PD/Tooltip` (was `PD/Tooltip (hand-built)`) | `41116:162409` | text prop `Text` | `41092:332706` |
| `PD/Leave Date Range + Half Day` | `41116:162548` | State = Disabled (no leave type) / Filled AM → PM / Time Off (AM/PM hidden) | Apply Leave `Frame 2608964` |

Existing local components (`Header Bar`, `Profile Dropdown`, `Activity Card`) stay in Section 7 and are nested inside these.

**Next step, once the user approves:** swap the Section 7 frames to instances of these. One frame per call, and clone the frame first if unsure.

### 12 Nov 2026: tidy-up to the design system

The user said: tidy the PD business components, use the existing design system for colours and everything else, and **no text on the canvas** (the product team will review it, and the user doesn't want it to look AI-made). Restore point: "Before PD business components DS binding (12 Nov 2026)".

- **Colours:** every raw SOLID fill and stroke outside instances is now bound to a COMPASS variable. Instances were skipped; library table cells keep their own colours. The mapping is in `COMPASS_TOKENS_KNOWLEDGE.md` §1.
  - Visible change: black 100% text became colorText / colorTextHeading (88%).
  - Visible change: the #ddd lines became colorBorder #d9d9d9.
- **Radius:** 8 → borderRadiusLG, 6 → borderRadius, 4 → borderRadiusSM. The 24 radius on the card components and the 12 radius on the preview boxes stay raw because no token exists for them (open question).
- **Text styles were not applied.** COMPASS text styles use SF Pro Text, while Production uses Inter (open question, see `COMPASS_TOKENS_KNOWLEDGE.md` §4).
- **Canvas:**
  - All 10 TEXT labels were removed: the 8 labels, the page title and the description.
  - The components are stacked with a 160 px gap: Home → Apply Leave → Modal → Empty / Tooltip.
- **Names and descriptions:**
  - The tooltip was renamed from `PD/Tooltip (hand-built)` to `PD/Tooltip`.
  - Component descriptions were rewritten as short product notes with ticket keys, without tool or process remarks.
- **Production is untouched.**

### Rule for what becomes a business component (user, 22 Oct)

Anything that is **repeated and near-identical across frames, and is still a plain frame**, becomes a component; its differences become variants. Examples: a card shown in several states, a modal type reused across Leave and Claim, the same field group in several drawer states. Library instances that already exist (COMPASS buttons, inputs, table, `Drawers Template`) are left alone.

### What a business component set must cover (user, 15 Nov 2026)

The user taught this with four screenshots: the HR Employee leave table, PD Home, the PD Leave page and the Apply Leave drawer. **A module's business components are not just loose cards.** The set must cover:

1. **Tables and their states.** Each business table (for example Leave Applications, Leave Balances, the Employee balance list) becomes one component. It holds the module's own columns, cell content (date + "x days ago" sub-line, status tag, "+2" overflow tag, two-line Dates cells) and the pagination footer ("You are now viewing … 1 – 5 of 12", pager, "5 / page").
2. **Containers and their state variants.** The white page cards and bars that frame content: the Recent Activity card, the Leave Balances card with "View more", My Next Leave, the year picker bar, a table card with a title + filter icon, and the filter bar with date range + search + filter + CTA.
3. **Sets of tables and their states.** The same table pattern reused across pages and roles (Leave vs Claims, My vs Approvals vs History), so the table family is consistent.
4. **The set of drawers.** Every drawer the module has (Apply Leave, Submit Claim, leave / claim details, balance drawer …), each with the states it needs.

**States only where they are needed (user's words: "berbagi state itu tidak harus dilakukan, lihat lihat dulu seperti apa kebutuhannya").** First look at which states the Production frames and the tickets really use: default / empty / filled / error / loading / per status. Make only those variants. Don't add a state no screen or ticket asks for.

Procedure:
- Inventory Production first: list each table, container and drawer, the frames it appears in, and the states those frames show.
- Then build or extend the components on the draft page. Library instances (COMPASS table cells, buttons, inputs, `Drawers Template`) stay instances *inside* them.
- Bind colours and radius to COMPASS (`COMPASS_TOKENS_KNOWLEDGE.md`). Keep the canvas free of helper text, and leave Production untouched until the user approves.

### 15 Nov 2026: draft page rebuilt around tables, containers and drawers

Restore point: "Before PD business components: tables, containers, drawers (15 Nov 2026)". Production is untouched.

The page `41116:149163` is now grouped into sections, top to bottom: **Tables → Containers → Drawers → Fields → Modals & Feedback**.

**`PD/Table`** `41269:69469`, properties Type × State. It holds the table plus its pagination footer, cloned from Production.

| Type | State | Source |
|---|---|---|
| Leave Applications | Default | Leave non-approver `364856` + footer |
| Leave Balances | Default (all types) | Leave `41217:261382` |
| Leave Balances | Home (Annual + Medical) | Home card |
| Leave Approvals · Pending | Default / Empty | Approvals tab `396235`; empty `41107:264242` |
| Leave Approvals · History | Default / Empty | `398480`; empty `41107:264338` |
| My Claims | Default | Claims `109317` + footer |
| Claim Approvals | Default | `113884` + footer |

The Claims tables have no Empty variant, because no Production frame or ticket shows one.

**`PD/Container`** `41269:72348`, properties Type × Filter, plus a **Title** text property:
- Table Card with Filter = On or Off. It is the white card with title + filter icon, and nests a `PD/Table` instance (swap the variant per use).
- Year Bar.
- Tab Row + CTA (My Leave / Approvals tabs + Apply Leave).
- The Home cards also sit in the Containers section: `PD/Recent Activity Card`, `PD/My Next Leave Card`, `PD/Home Leave Balances Card`.

**`PD/Drawer`** `41269:106145`, properties Type × State, 25 variants. Each is the drawer frame from inside a Production frame's `Drawer overlay`:

| Type | States |
|---|---|
| Apply Leave | Empty / Filled (balance preview) / Time Off / Insufficient balance / Missing required fields / Document uploaded |
| Submit Claim | Empty / Filled (Toll ERP) / Missing required fields |
| Leave Details (Own) | Pending Approval / Approved · Cancel disabled / Cancelled |
| Leave Details (Approver) | Pending Approval · Actions open / Approved / Rejected / Not pending · actions disabled |
| Claim Details (Own) | Pending Approval / Pending Payment · Cancel disabled / Cancelled |
| Claim Details (Approver) | Pending Approval · Actions open / Approved / Rejected / Not pending · actions disabled |
| Leave Balance Details | Used by month (Option 1) / Used by application (Option 2). This wraps an instance of the Leave module's `Employee` drawer component `39372:48350`, so it stays linked to it. |

**Not part of the drawer variants:**
- Frame-level toasts and tooltips that sit outside the drawer frame.
- Cancel / Approve / Reject confirm modals, which already live in `PD/Confirm Modal`.

**Fields section:** `PD/Leave Date Range + Half Day` and `PD/Leave Balance Preview`.

**Modals & Feedback section:** `PD/Confirm Modal`, `PD/Empty State (text)` and `PD/Tooltip`.

**Design system binding:**
- All raw fills and strokes in the new sets are bound to COMPASS (mapping in `COMPASS_TOKENS_KNOWLEDGE.md`). This pass added `#f0f0f0` fills → colorBorderSecondary, and icon vectors at #000 45% → `colorIcon` `VariableID:ed255aaf…/5006:7909`.
- Radius 8 / 4 is bound. Radius 16 / 12 / 24 stays raw: there is no token, and the user agreed to keep it.

**Gotchas:**
- **A comma inside a variant value breaks the set.** "State=Approved, Cancel disabled" became "Property 1=…" and the set reported "existing errors". Use " · " inside values.
- A component set with auto-layout WRAP kept a fixed 120 px height and clipped its children. Switch the set to `layoutMode NONE` and place the variants by hand.
- Cloning a node while `currentPage` is Production puts the clone on Production. Move it into the draft section straight away (or clone into the section) and check Production's last children afterwards.

### Gotchas found while extracting

- A layer name is not unique. Every Apply Leave drawer carries a **hidden** template `Frame 2608997` (an old grey "2026 / Available 8 Days" box). `findOne(name)` returned that one, not the visible blue preview. Pick from the known container's direct children with `visible === true`.
- When climbing from a text node to "its card", check the size. The first climb stopped at the 1144×25 header row; the card is the 1146-wide parent.
- Filled textareas need the variant `State=Filled`. Setting only `Text#533:4` leaves the text grey, like a placeholder. This was fixed in the two reason-filled frames in Section 7 too.
- `combineAsVariants` then `layoutMode` / `itemSpacing` / padding on the set lays variants out cleanly. Use `layoutWrap='WRAP'` with a fixed width for 9 variants.

## 10. PD playbook: how this module is built in Figma (read this first next time)

- **File and section:** `1FCRdGhHru6czP5P6h06kH`, page `🏭 Production`, `Section 7` (`41091:22331`). Work through the Desktop Bridge with small calls (CLAUDE.md; `FIGMA_DESIGN_SYSTEM.md` §4.14).
- **Tickets:** only the MOVE-3412 children. PD ≠ the HR module. When a PD ticket says "same as leave/claims module ticket X", read X only for what the PD ticket points at (e.g. MOVE-3946 → MOVE-3777 for the Apply Leave fields and logic).
- **Frames:** 1440 wide.
  - Pages: `PD Side Navbar` + `HR General Screen` or `RT-Page Interaction Section`, with a `Header Bar` instance at the top.
  - Drawers: in context, page + 40% overlay + drawer at x = 756.
  - Modals: a second overlay with `Modals` (now `PD/Confirm Modal`).
  - The frames are horizontal auto-layout, so overlays, toasts and tooltips need `layoutPositioning='ABSOLUTE'`.
- **Data set:** Citra Dewi is the employee and an approver; today is about 19 Oct 2026.
  - Annual leave: 19 entitlement, 3 used, 3 pending (3–5 Nov), balance 13.
  - Leave approvals: 7 pending. Claims approvals: 14, 10 per page.
  - Keep every number consistent across Home, Leave and Apply Leave.
- **Docs grammar per group:**
  - one pink `Docs/Big Title` with the surface name;
  - blue `Docs/Notes` (Type=Flow) in the left column, x = 100, w = 1550, one rule per bullet;
  - orange `Docs/Notes` (Type=Important) for open questions;
  - a `Docs/Flow Label` 30px above every frame (`Current Flow#44:4`);
  - red trigger arrows from the clicked element, routed through gutters (§8).
- **State checklist** used in the 22 Oct review: empty, filled, error (toast + field), disabled + tooltip, required-reason modal (empty → Confirm disabled, filled → enabled), result (toast + updated drawer or page), approver vs non-approver (tabs or no tabs), and empty tables.

## 11. Mobile ideation (Driver app), 29 Oct 2026

The user asked for ideation of the Personal Dashboard on **mobile**, in the 🛞📱 Mobile Apps Design file, area `Section 1` `8725:7951` (page Production - Driver): **4 styles × 3 screens**.
- **Rule repeated by the user:** mobile and web are different design systems. Use Integral only (`FIGMA_MOBILE_DESIGN_SYSTEM.md`), never COMPASS.

**Screens per style:** Home / Leave / Claims, from MOVE-3949 / 3948 / 3943.
- Pay Slip has no spec (MOVE-3953 / 3954), so it only appears as an entry / badge.
- Sample driver: John Mit.

**The four styles:**
1. **Brand Hero:** the app's gradient hero cards.
2. **Widget Grid:** a light background with metric tiles.
3. **Activity Feed:** a timeline, plus status trackers on leave and claims.
4. **Minimal List:** the Account page's row pattern.

Frame ids are in `FIGMA_MOBILE_DESIGN_SYSTEM.md` §5.1.

**Open questions** (orange note in Figma):
- Does PD sit under the Account tab or get its own tab?
- Pay Slip has no spec.
- Are approver items needed on mobile (ops managers)?

### 11.1 Styles 5–6: Stretch break (user request, 29 Oct 2026)

The user wants a stretch-break feature: seated exercise cards with an illustration, name, duration and how-to, after a reference screenshot. The placement was left to us ("on a page, an expandable section, or a pop-up; you're the product designer").

**Style 5 · Wellness Page** (Brand Hero look):
- Home `8725:10938` with a Stretch break entry card.
- Stretch Break page `8725:11360`: a safety banner, a 2×2 grid of exercise cards, and "Start guided session".
- Exercise detail bottom sheet `8725:11494`: illustration, steps, timer ring, Skip / Start timer.

**Style 6 · Inline + Pop-up** (Minimal List look):
- Home `8725:11706` with a collapsible "Daily Stretch" section showing a carousel.
- A reminder pop-up after a trip ends `8725:11865`: Start / Remind me after next trip / Don't remind me today.
- Guided session in focus mode `8725:12072`: no tab bar, segment progress, timer, Previous / Next.

**Product rules we added** (to confirm with product):
- Show stretching only while the bus is parked / no trip is active, never while driving.
- The reminder is triggered by trip end or a long wait / layover.

**Exercises** (copy from the user's reference):
- Neck tilt: 15 sec each side.
- Chin tuck: 8 slow reps.
- Wrist stretch: 15 sec each hand.
- Seated twist: 15 sec each side.

**Illustrations:** local component set `Stretch Illustration (hand-built)` `8725:10906`.
- `Pose` = Neck tilt / Chin tuck / Wrist stretch / Seated twist.
- 160×100 vectors in Integral colour variables.
- There is no illustration in Integral.

**Docs:** the user removed every `Docs/Notes` card in this section (including the read-me) while styles 5–6 were being built. Don't re-add them; keep the explanations in this file and in the chat report.

## 12. Review round, Daniel (29 Oct 2026): Home

Restore point: "Before Home greeting + no status tag + View more button (29 Oct 2026)".

| Comment | Tag | Fix |
|---|---|---|
| "'Hello, XXX' — can we do like greeting?" (on the page title "Home"). Daniel: "Can no problem". | #Copy | The page title is now **"Hello, Citra Dewi"** (the `Title` instance's `Text#1233:64`). The breadcrumb and side-nav item stay "Home". |
| "no need for status tag" (on the Recent Activity cards) | #UI/UX | `Show status#41107:3 = false` on every `Activity Card` instance. The **component default** is now false too, and the 15 cards inside `PD/Recent Activity Card` (draft page) are switched off. |
| "can this be a button?" (on "View more", Leave Balances) | #UI/UX | The link text is replaced by a COMPASS `Button` with `Type=Default`, `Size=Small`, text "View more" (cloned from the Apply Leave button). Also changed in `PD/Home Leave Balances Card`. |

- **Frames updated:** Home Default `41107:267249`, Expanded `41107:271607`, Empty `41108:274758`, and Entry "Inside PD" `41108:283731`.
- **Code** (`EmployeePortalPage.tsx`):
  - the greeting is `Hello, {fullName(self)}` (it was "Hi, givenName");
  - View more is `<Button size="small">` instead of a link;
  - activity cards never had status tags.
- **Checked:** `tsc` is clean; Playwright at 1440 shows "Hello, Citra Dewi" and a default small button, with no errors.
- **Left as-is:** "View all (12)" / "Show less" stay links, because the comment was only about View more. Ask if they should match.

### 11.2 Entry from Account; PD screens are pushed pages (user, 30 Oct 2026)

**User rule:** on mobile, the Personal Dashboard is entered from **Account → Personal Dashboard**. So the PD screens have **no bottom tab bar**; they are pushed pages with a back arrow.
- The section was renamed "Personal Dashboard Mobile" by the user. The style frames now sit at x = 1274 / 2174 / 3074, and the Account screen `8751:9010` (current, no entry) sits in the left column.
- **All 18 PD frames:** the tab bar (`Frame 1410126735`) was removed and the bottom padding cut to 40.
  - Every Home got a top bar `Top bar · back to Account` (back arrow + "Personal Dashboard"), and the duplicate "Personal Dashboard" label in its content was removed.
  - The overlay frames (Style 5 sheet, Style 6 pop-up) had their overlay / sheet / modal repositioned.
  - Restore point: "Before PD entry points + remove tab bar (30 Oct 2026)".

**Entry-point versions** (Account clones in the left column; the Sidebar Menu is detached; Account tab active; Tabler `dashboard` icon `1213:1301`):
- **V1** `8751:34735`, Quick Actions row: "Personal Dashboard" + an Info "New" chip as the first Quick Actions row.
- **V2** `8751:34910`, Highlight card: a gradient card under Overview, "Personal Dashboard" + "Annual leave 9.5 days · 1 claim pending · new pay slip".
- **V3** `8751:35085`, My HR section: a new "My HR" section (Personal Dashboard with "Leave · Claims · Pay Slip", Manage Leave moved here, Manage Claims). Quick Actions keeps Trips History + Contact Us.
- **V4** `8751:35260`, Profile card: a card at the top with avatar, name, company / plate, two stats, and "View Personal Dashboard ›". The header name is hidden.

**Open question:** once PD exists, do Manage Leave / Manage Claims stay as separate Account rows? V3 groups them; V1, V2 and V4 keep them.

### 11.3 Review round on Style 2 + Account quick actions (Figma, 3 Nov 2026)

Comments on Style 2 Widget Grid, applied directly to the screens (not the work sheet). Restore point "Before PD Style 2 comment fixes + Account quick actions (3 Nov 2026)".

**Leave (`8725:8905`)**
- "missing rejected status / cancel also": the filter chips are now All (5) · Pending (1) · Approved (2) · Rejected (1) · Cancelled (1), in a horizontally scrolling row that runs to the screen edge. A Cancelled application row was added (grey `Neutral_2` / `Default` chip) so the counts add up.
- "remove" on "+ Apply": removed. The bottom **Apply Leave** button is the only apply entry.
- "more than 3 leave balances?": the balance tiles are a horizontal carousel. Tiles are a fixed 124 px, and the row runs to the screen edge, so the third tile is cut off and signals a swipe. A 4th tile (Compassionate 3 of 3 days) shows the case.

**Claims (`8725:9123`)**
- "filter by year, like the leave at the side": a "Claim Applications" heading with the `2026 ▾` year chip on the right, the same pattern as Leave Balances.
- "no need [summary tiles], do the counter in the tab like leave": the three summary tiles were removed. The chips carry counts: All (5) · Pending (2) · Paid (2) · Rejected (1) · Cancelled (0). Pending covers Pending Approval + Pending Payment.

**Account quick actions** (user's Account page `8757:18508`; work sheet `8763:20219`)
- The problem: each quick-action column hugged its 48 px circle, so every label wrapped to two lines. There were also typos: "Contract Us" → **Contact Us**, "Trips History" → **Trip History**.
- **V1 `8763:20311` (recommended):** same layout, but four equal FILL columns with labels on one line (HUG, 12 px, centred).
- **V2 `8763:20468`:** 2×2 action tiles, each a 36 px circle plus a 14 px one-line label on a grey card. The frame is 48 px taller.
- Open point: Apply Leave / Submit Claim in the quick actions duplicate the Manage Leave / Manage Claim rows below. One of the two could go.

### 11.4 Claims Style 2: no row icons (Daniel, 5 Nov 2026)

- "no need icon since it will be the same anyways": the receipt icon tile was removed from every claim row in `8725:9123`. The text column now fills the row.
- The older pin "no need this, do the same as leave, the counter in the tab" is about the summary tiles. Those were already replaced by tab counters on 3 Nov (§11.3); nothing more to change.
- Restore point "Before PD Claims icon removal (5 Nov 2026)".

### 11.5 Style 2 Leave / Claims: content aligned to the reference (10 Nov 2026)

Xing Yun (reply to Daniel's question of 5 Nov): "we can use the design on the left but it should align on what we have on the right, in terms of the content". The right side is the reference frame `8757:19735`, with the existing Manage Leave and Manage Claims screens. The layout stays the Style 2 one (grouped white cards and tab chips). Each row now carries the reference's content:
- **Claims `8725:9123`:**
  - Each row shows the claim type in grey 13 px Medium, then the amount in 18 px Bold next to a claim-ID chip, then "Submitted on Mon, 5 Oct 2026 06:00 PM" in 11 px grey. The status chip sits on the right.
  - Data follows the reference:
    - Toll (ERP) S$2.10, Pending Approval;
    - Carpark S$4.80, Pending Payment;
    - Toll (ERP) S$1.80, Paid;
    - Others (car wash) S$12.90, Rejected;
    - Toll (ERP) S$1.80, **Cancelled**.
  - The Cancelled row answers "missing cancel status".
  - Rows are grouped October (2) and September (3). Tabs read All (5) · Pending (2) · Paid (1) · Rejected (1) · Cancelled (1). The CTA is "Submit New Claim". The frame is now 882 px tall.
- **Leave `8725:8905`:** each row shows the leave type, then the date range in 18 px Bold next to a day-count chip ("3 days"), then "Submitted on …". The CTA is "Apply New Leave". The frame is now 964 px tall.
- **Status colours follow the reference:**
  - Pending Approval: blue (`Info`);
  - Pending Payment: orange (`Warning`);
  - Paid / Approved: `Success`;
  - Rejected: `Danger`;
  - Cancelled: `Neutral_2` / `Default`.
  The old frames had Pending Approval and Pending Payment swapped.
- The ID and day chips are hand-built (`Claim ID chip (hand-built)`, `Days chip (hand-built)`), because no outline mini-chip was found in Integral.
- Amounts keep the **S$** prefix, as everywhere else in the app; the reference shows "$".
- The old pin "no need this, counter in the tab" was already done on 3 Nov (§11.3).
- Green notes: `8880:18555` (Leave) and `8880:18558` (Claims).

## 13. Daniel's comment round on the web PD (Production section `41091:22331`, 10 Nov 2026)

Restore point: "Before PD comment round: balance drawer, history filter, upload (10 Nov 2026)". Every changed frame has a yellow `📝 Change note` under it.

| Comment | Ticket | Change |
|---|---|---|
| "wrong drawer used here, should be same as the leave module" | MOVE-4351 → "exact same as" MOVE-4137 | `41092:385461`: the overlay was replaced with a clone of the Leave module drawer (Old Leave section `29013:27819` → `39300:75269`, Option 1, Used by month). `41195:166114` is **new**: Option 2 (Used by leave application), cloned from `39300:54826`. Both: Edit hidden (PD has only View Change History); values matched to the PD Leave Balances row (Annual Leave 19 / 3 / 3 / 13; Carried Forward 5 + This Year 14 = 19; Used Apr 2026 = 3 days / "1 Apr 2026 - 3 Apr 2026"); Added By = System. |
| "missing filter for history … + Status" | MOVE-3948 biz req 4.3 | `41195:176264` is **new**: History filter open. Popover moved under the History filter icon (active), Status multi-select inserted after Leave Type. Order: Employee, Leave Type, Status, Leave Application Period, Applied On. |
| "missing max file size, accepted file format" | MOVE-3946 → MOVE-3777 | Apply Leave filled `41092:414579`, Time Off `41092:414815`, Insufficient balance `41092:415054`: Supporting Document replaced with the standard stack already used in the Empty / error frames (label + `Upload / Button` + 12px helper "Maximum file size: 5MB / Accepted file types: .jpg, .jpeg, .png, .pdf"). The Upload button is set to Default (it was Disabled in the Empty frame source). |

- **Reference locations:** the Leave module's Leave Balance Details drawers are in this same file. They sit in section `Old Leave` (`29013:27819`), under the big title `39222:22525` at 10573,7715.
- **Open:**
  - PD **Submit Claim** frames (MOVE-3776) still use `Upload / Drag and Drop` ("PNG, JPG/JPEG or PDF, up to 2MB each"), not the house pattern. Asked the user whether to standardise them too. **Resolved in §13.2: yes.**
  - None of the PD forms shows an uploaded-file row (thumbnail + name + "File size" + delete), as in the HR Claims reference. **Resolved in §13.2.**

### 13.1 Follow-up comments (10 Nov 2026)

- **"missing showing the filter for history"** (MOVE-3948 4.3): already built in §13 (`41195:176264`). No change.
- **"missing showing the filter for own claims"** (MOVE-3943 biz req 2.3): `41195:180732` is **new**, "My Claims, filter open (approver)", at 8315,23659 next to the Approvals filter.
  - It is a clone of the My Claims tab frame (`41092:109304`) with the Approvals popover (`41092:117104`) cloned in, minus the Employee item.
  - The popover holds Claim Type, Status and Submitted On. The filter icon is set to `Active=True`.
  - The same filter applies to the non-approver page (no tabs); no separate frame was drawn.

### 13.2 Round 2: upload standard on Claims, CTA out of the tabs, Remarks column, tab exploration (10 Nov 2026)

The user's answers to §13's open questions: "upload sama kan" (yes, same pattern) and "ya boleh" (yes, show an uploaded file).

| Comment / answer | Ticket | Change |
|---|---|---|
| Upload the same as Leave | MOVE-3776 / 3777 | Submit Claim filled `41092:299784` and missing-fields `41092:300597`: drag-and-drop replaced by the standard stack. Label "Attachments" (Required) + `Upload / Button` + "Maximum file size: 2MB / Accepted file types: .jpg, .jpeg, .png, .pdf". The missing-fields frame also has an error caption; its inner frame is now vertical auto-layout, gap 4. |
| Show an uploaded file | MOVE-3946 / 3777 | Uploaded-file card (hand-built: paperclip thumbnail, blue file name, "File size : 0.12MB", trash icon; width 620) in Submit Claim `41195:181461`. **New** frame `41195:181488` "Apply Leave – Medical Leave with supporting document uploaded": Medical Leave 2–3 Dec 2026, preview 14 / 2 / 12, Supporting Document = Required, card "medical-certificate.pdf" (`41195:187605`), flow label `41195:187616`. |
| "Submit Claim should be outside the tabs, like Leave" | MOVE-3943 | On all 20 Claims frames (listing, both tabs, filter frames, and the page behind every drawer / modal), the `BusCom-HeaderWrapper` was replaced with a clone of the Leave page header (`41092:361854`, Type=Detail). It has the title "Claims", breadcrumb "Claims" and a primary "Submit Claim" in the header button group. The old header and the filter-bar Submit Claim button are hidden, not deleted. The two filter popovers (`41092:117104`, `41195:180863`) were re-anchored to 744,286 because the filter bar shifted. |
| "Approvals table looks squeezy, remove Remarks" | MOVE-3943 | Remarks column hidden on the Approvals table in 9 frames: `113871`, `116474`, and the approver drawer / modal frames `314570`, `316841`, `319302`, `324952`, `327572`, `330231`, `41114:125100`. Widths: Employee 180 / Claim No. 140 / Submission Date 150 / Claim Type 160 / Amount 110 / Status 175 / Last Updated On 240 (total 1155). Remarks stays in Claim Details. The Leave tables never had Remarks. |
| Tabs not stretched (Roles on UAT) | — | **Exploration section** `41195:245231`, to the right of the PD section (48537,-34758). V1 `41195:245232`: tabs hug left, CTA at the right of the tab row. V2 `41195:247591`: tabs hug left, CTA in the page header. V3 `41195:249937`: tabs and filters on one row, CTA in the header. Plus V1 on Leave, `41195:252283`. Each has a pro/con note. Production stays on V2's header without tab hugging until the user picks. |

- **How to move a CTA into the page header:** clone the Leave header, insert it at the old header's index, hide the old one, and change the texts "Leave"→"Claims" and "Apply Leave"→"Submit Claim". After that, hide only the filter-bar child whose id ends `21:47309`. Its siblings `21:9496` (Filter) and `21:9497` (Download Trip) are hidden in the source already.
- **Moving a CTA onto the tab row:** clone the header's button into the tab group as `ABSOLUTE`. Set `Type=Primary` (the clone came out Default). Set the header's `RT-Detail Header Content` to `primaryAxisAlignItems=MIN`, or the title centres once the button group is hidden.
- **Open:** the user is to pick V1, V2 or V3; then apply tab hugging to every Claims and Leave frame.

### 13.3 Full audit against the tickets (10 Nov 2026)

The user asked: "cek kembali semua screen disini … compare dengan tiket. apakah ada yang terlewatkan". Read-only; nothing was changed in Figma during the audit.

**Tickets.** All 22 MOVE-3412 children were re-read. Edits since 17 Oct:

| Ticket | Edit | Effect |
|---|---|---|
| MOVE-3943 | 6 Nov 13:26 | Remarks row removed from the columns table. Approvals has no Remarks (already built 10 Nov). |
| MOVE-3776 | 30 Oct | Submitted claims go to the employee's **claims** approver (was "leave approver"). Wording only; no screen shows it. |
| 3945 / 3950 / 3952 / 3958 | 20 Oct | Copy-key names added to the tooltips and modals. No rule change. |
| Every other ticket | 6 Nov 09:32–09:37 | Sprint field moved (HR Module → Sprint 30 → 28 → 30). Not a requirement change. |

MOVE-3953 / 3954 (Pay Slip) descriptions are still empty.

**Section inventory.** Section `41091:22331` has 195 children and 51 frames. Rows:

| Row | Frames |
|---|---|
| Entry | `41108:278794`, `283731` |
| Home | `41107:267249`, `271607`, `41108:274758` |
| Leave page | `41092:364801`, `357820`, `374451`, `385461`, `41195:166114` |
| Leave approvals | `41092:396180`, `399456`, `41107:264186`, `41195:176264` |
| Apply Leave | `41092:414340`, `414579`, `421184`, `414815`, `415054`, `41116:48919`, `41195:181488` |
| Own leave drawer | `41092:450009`, `464616`, `465601`, `457308` |
| Approver leave | `41092:475837`, `485616`, `41099:154273`, `41092:489811`, `41099:161302`, `169816`, `41114:124024` |
| Claims page | `41092:111950`, `109304`, `113871`, `116474`, `41195:180732` |
| Submit Claim | `41092:300597`, `299784`, `303206` |
| Own claim | `41092:305164`, `307743`, `307953`, `309614` |
| Approver claim | `41092:314570`, `316841`, `324952`, `319302`, `327572`, `330231`, `41114:125100` |

**Findings** (the same list is in `HANDOFF.md` §7.1):

| # | Type | Finding | Frames |
|---|---|---|---|
| 1 | Bug | "1 Sep 2026 – 31 Sep 2026" (invalid date) for Custom Leave Type in Leave Balances | every Leave page frame |
| 2 | Bug | Leftover "1 month ago" under Reason for Cancellation | `41092:465601` |
| 3 | Bug | Label "Days Used" (elsewhere "Used") | `41114:124024` |
| 4 | Bug (own, 10 Nov) | Medical Leave preview 14 / 2 / 12; should be 9 / 2 / 7 (Medical: 14 entitlement, 5 used) | `41195:181488` |
| 5 | Data | Approved annual leave 18–22 Oct is not in Leave Applications; Annual Used 3 doesn't include it | `41092:457308` |
| 6 | Data | Submit Claim filled (Toll, 3 Oct, $3.50, SBS9012C, WP 7) ≠ result CL20260016 (19 Oct, $2.60, SBS5678B, WP 3) | `41092:299784` vs `303206` / `305164` |
| 7 | Docs | Claims note says Approvals keeps Remarks (outdated since 6 Nov) | `41108:314352` |
| 8 | Docs | 18 `Docs/Notes` still show the default date "24/04/2024" | section notes |
| 9 | Missing | "Claim Details (own) – Pending Payment, Cancel disabled + tooltip" `41092:312075` is gone, with its flow label and note. It existed on 10 Nov morning; `getNodeByIdAsync` on it hangs the bridge. MOVE-3958 needs this state. | — |
| 10 | Missing | No example of a leave type with more than one validity period in the year (MOVE-3948 3.3 sub-rows) | Leave page |
| 11 | Missing (house standard) | No empty state for own Leave Applications, My Claims, or Claims Approvals | — |
| 12 | Style | Claim drawer Cancel is red / danger, leave drawer Cancel is grey; both tickets say "secondary CTA" | `41092:305164` vs `41092:450009` |
| 13 | Style | Claims tables use "05 Oct 2026", Leave and drawers "5 Oct 2026" | Claims tables |

**Confirmed OK:**
- Entry via the profile dropdown and back to Work space.
- Home:
  - Recent Activity "Last 7 days", 6 cards + View all / Show less;
  - balances Annual + Medical + View more;
  - both CTAs.
- Leave:
  - year toggle above the tabs; tabs only for approvers;
  - Applications above Balances; 5 / page;
  - Approvals columns and filters (History adds Status);
  - both empty-state copies match MOVE-3948 exactly;
  - badge 7.
- Balance drawer: Option 1 / 2, View Change History, no Edit.
- Apply Leave: upload standard; error state; Time Off; insufficient balance.
- Own leave drawer: Cancel enabled / disabled + tooltip; optional reason.
- Approver leave and claim drawers:
  - Employee field;
  - Actions Approve / Reject, disabled + tooltip when not pending;
  - reason required → Confirm disabled until filled;
  - result drawer + toast.
- Claims:
  - columns per the 6 Nov ticket; 10 / page;
  - search placeholder "Search Claims", Last Updated On range;
  - filters (Employee only on Approvals);
  - Submit Claim in the page header; no Employee field in Submit Claim.

**Still waiting on the user:**
- ~~tab variant V1 / V2 / V3~~ → **V1 picked 11 Nov** (§13.5);
- the orange-note questions (`41116:147347`, `41116:147362`);
- whether to fix findings 1–13.

### 13.4 Audit fixes #4, #5, #7, #9, #10 (10 Nov 2026, done)

The user chose to fix these five (the ones that could mislead devs about logic). **New marker rule from the user:** every updated frame gets a **🟢** prefix in its name, and a **green** update note (fill rgb(.9,.97,.92), stroke rgb(.13,.64,.35), plugin data `note=green`). The yellow 📝 notes from earlier rounds were deleted from the canvas by the team (only 1 is left), so don't recreate them.

Restore point: "Before PD audit fixes 4/5/7/9/10 (10 Nov 2026)".

| # | Fix | Frames |
|---|---|---|
| 4 | Medical Leave preview set to Available 9 / To Deduct 2 / Balance 7 | `41195:181488` (🟢) + green note `41214:256290` |
| 5 | Drawer data changed to the approved Medical Leave in the table (6–7 Oct 2026, 2 days, applied 8 Oct, remark "Fever, MC from clinic"). Approved On / By rows unhidden: 8 Oct 2026 2:10 PM, Heikke Ekkieh. | `41092:457308` (🟢) + note `41214:258820` |
| 7 | Claims note: Approvals has no Remarks (6 Nov edit). Submit Claim note: the claim goes to the **claims** approver (30 Oct edit); added the upload standard. Both notes dated 10/11/2026. | `41108:314352`, `41108:314359` (🟢) |
| 9 | Re-created "🟢 Claim Details (own) – Pending Payment, Cancel disabled + tooltip". It was cloned from `305164`. Data: CL20260013, Carpark, $6.50, receipt 7 Oct 6:15 PM, plate SBS5678B. The Trip row is hidden because Trip is Toll-only. Approved 10 Oct 11:20 AM by Heikke Ekkieh. Tag Status=Processing; Cancel State=Disabled; tooltip cloned from the leave frame. | `41214:258823` at 8315,28971, flow label `41217:261373`, note `41217:261379` |
| 10 | Validity sub-row example. The balances table is an instance of `Leave Detail Table Listing` (`39009:61976`, 52 instances incl. Old Leave), so it was **detached** only in the 4 Leave page frames, then the row was cloned. Example: Custom Leave Type, 1 Mar–31 Aug 2026 (1 / 1 / 0 / 0) plus a sub-row (name blank) 1 Sep 2026–28 Feb 2027 (1 / 0 / 0 / 1). Green notes are on the 4 page frames. The invalid "31 Sep" is fixed in 10 more background frames (`385461`, `166114`, `414340`, `414579`, `414815`, `415054`, `41116:48919`, `450009`, `464616`, `465601`, plus `181488` and `457308`), which now read 1 Sep 2026 – 28 Feb 2027 (same numbers as the sub-row) and carry the 🟢 prefix. | `364801` (table `41217:261383`), `357820` (`41217:262147`), `374451` (`41217:262966`), `421184` (`41218:263496`); notes `41218:263970`, `263973`, `263976`, `263979` |

Bridge gotchas:
- Right after `detachInstance()`, the lower rows' texts read as empty (lazy-loaded). A `figma_capture_screenshot` of the detached frame forces them to load; then set the texts.
- With `skipInvisibleInstanceChildren=false`, a `findAllWithCriteria` over a detached 18-row table timed out and dropped the bridge. Address rows by id, and keep the flag `true`.

The Leave Balances arrow (`Arrow — Leave Balances row → …`) crosses the green note under `374451`, so it was moved to the top of the z-order.

### 13.5 V1 tabs applied + flow arrows cleaned up (11 Nov 2026)

Restore point: "Before V1 tabs on PD Leave/Claims + arrow cleanup (11 Nov 2026)".

**PM (Westpoint Digital) on the exploration section:**
- "i think v1 is preferred. clearer hierarchy of info. can apply same to account management module". V1 is now applied to **46 Production frames**: every Leave and Claims frame whose page has the My Leave / My Claims | Approvals tabs, including the page behind each drawer and modal.
  - **Recipe, per frame (4–5 frames per call is safe):**
    1. In the first `Tab/Tab Group…`, set `primaryAxisAlignItems='MIN'` and set every tab item to `layoutSizingHorizontal='HUG'`.
    2. Clone the exploration button (Claims `41195:247578` "Button — Submit Claim (on tab row, right)"; Leave `41195:256256` "Button — Apply Leave (on tab row, right)") into the tab group, `ABSOLUTE` at x = tabGroup.width − button.width, y = −3.
    3. Hide `RT-Details Button Group` inside the page header, and set `RT-Detail Header Content` to `primaryAxisAlignItems='MIN'`.
    4. Prefix the frame name with 🟢.
  - **Not changed:** the non-approver frames (`364801`, `111950`) have no tab row, so their CTA stays in the page header.
  - **Bug found and fixed:** Submit Claim missing-fields `300597` had **two** copies of the cloned page header (a duplicate from round 2), so "Claims" showed twice. The duplicate `41195:207342` was removed. A sweep of all 50 Leave/Claims frames found no other frame with more than one visible header.
- "the red arrows … so cluttered … overlap and cut across each other … pls try to clean up". The **15 long trigger arrows** that ran down the left gutter (lanes x 1660–1744) and across rows were deleted, along with their 14 px start dots. They are replaced by **numbered links**:
  - a red numbered badge (`Link N · trigger badge`, 28 px) on the trigger element;
  - a red pill `Link N · goes to` ("N · trigger → destination") in a strip 48 px above the source frame's flow label;
  - a white, red-outlined pill `Link N · comes from` ("← N · from screen: trigger") above the target frame's flow label;
  - all three carry plugin data `link=N`.
  - **They are wrapped in groups** (`Flow links · 4, 6, 8, 9`, one per strip; `Flow link badge N`, one per badge). A frame placed directly in a section shows its layer name on the canvas ("Link 6 · goes to" appeared above every pill, user asked "apa maksudnya ini?"). A group does not show its name.
  - **Kept as arrows:** the short "→ next state" arrows inside a row, the two reject-branch elbows, Type reason, Confirm → Rejected, and "Work space" → workspace.
  - **Links:**
    1. Workspace "Personal Dashboard" → Home
    2. Home Apply Leave → Apply Leave drawer
    3. Home Submit Claim → Submit Claim drawer
    4. Home View more → Leave page
    5. Home activity card → Leave Details (own)
    6. Leave Apply Leave → Apply Leave drawer
    7. Leave Applications row (non-approver) → Leave Details (own)
    8. Leave Approvals tab → Leave Approvals
    9. Leave Balances row → Balance Details
    10. Pending Approval row → Leave Details (approver)
    11. Send for Approval (empty) → missing-fields error
    12. My Claims Submit Claim → Submit Claim drawer
    13. My Claims row (non-approver) → Claim Details (own)
    14. Claims Approvals row → Claim Details (approver)
    15. My Claims Approvals tab → Claims Approvals
- **Notes:**
  - A legend note `41237:52672` and a V1 note `41237:52675` sit at 5400,170, to the right of the first Big Title.
  - The stale flow label "Approvals tab (with Remarks)" now reads "Approvals tab".
- **Checking a region that includes section-level overlays:** a frame screenshot doesn't show sibling arrows or badges. Create a temporary `figma.createSlice()` over the area, screenshot the slice, then delete it.

### 13.6 Submit Claim empty state (11 Nov 2026)

- PM: "can show an empty state screen without the error states?" (Daniel: "can can").
- **New frame** `41244:54599` "🟢 PD - Submit Claim - Empty, drawer just opened (MOVE-3776)" at 1755,26647, with flow label `41244:54757` and green note `41244:55202`. Restore point: "Before Submit Claim empty state + link spacing (11 Nov 2026)".
  - The rest of the row moved one column right: missing-fields `300597` → 3395, filled `299784` → 5035, sent `303206` → 6675, together with their labels and arrows.
  - A new short arrow `41244:55201` (Empty → missing fields) sits at 3215.
- **How it was made:** clone the missing-fields frame. Screenshot it first so that the cloned texts load. Then:
  1. Hide the 4 `_Input / Input Caption` (Status=Error) instances.
  2. Set `_Select / Select Input` and `_DatePicker / DatePicker Input` to `Status=Default`.
  3. Reset the Amount `InputNumber` stroke (a direct red override) to #D9D9D9.
  4. Hide the error toast.
- **Open (11 Nov):** 12 of the 16 link-pill strips from §13.5 were gone from the canvas. Someone deleted them after they were grouped; the 15 badges and the strips for 1, 9, "8, 10" and 11 remain. The user was asked before recreating them.

### 13.7 Standard page header on the V1 frames (11 Nov 2026)

- **User:** "untuk bagian header harusnya kamu menggunakan ini" (the header should use this one). They pointed at `41244:55205`, a `BusCom-HeaderWrapper` with Type=Default, State=Scrolled, Status=Default: 1204×124, breadcrumb at 24,24, title at 24,62. "tetap ganti text nya, breadcrumb nya": keep each page's own texts, but take the padding and sizes from this one.
- **Why:** after V1 moved the CTA to the tab row, the frames still used the Leave header (Type=Detail, 152 tall, with an extra 20 px above the title).
- **Done on all 46 V1 frames:** a clone of the standard header, named `BusCom-HeaderWrapper (PD standard header)`, is inserted at the old header's index. The old header is hidden, not deleted.
  - **Breadcrumb recipe:** in the `Breadcrumb` (Type=Icon) instance:
    1. Set link 2 (`376:10808`) to State=Default and its text to "Personal Dashboard". After the State change, its text id becomes `…;376:10739`.
    2. Unhide separator `376:10809` and link `1233:48281`.
    3. Set that link to State=Current, Icon=false, with text "Leave" / "Claims".
  - **Title:** `…;143:5533;1233:44525`.
  - **Absolute parents:** some Leave frames' `HR General Screen` has layout NONE (e.g. `399456`). There, the clone keeps its source coordinates, so copy the old header's x/y/width and move everything below it up by 28.
  - **Knock-on fixes:**
    - The content moved up 28 px, so the 5 filter popovers (`374451`, `399456` ×2, `180732`, `116474`) and badges 6, 8, 9, 10, 12, 14 and 15 also moved up 28.
    - Non-approver frames (`364801`, `111950`) keep the old header, because their CTA is still in it.
- The user's reference instance `41244:55205` stays on the canvas, next to the Claims Big Title.

### 13.8 Link numbers removed; every page header is 124 px (11 Nov 2026)

- **User:** "angka angka ini, bisa di remove saja ya agar tidak membingungkan" (please remove these numbers, they are confusing). All numbered link badges and the remaining pills (19 groups) were deleted. §13.5's numbered-link system is withdrawn for this file. The remaining flow docs are:
  - the short in-row red arrows;
  - row titles and notes.
- The legend note `41237:52672` was rewritten to match, and the empty-state note `41244:55202` no longer mentions link numbers.
- **User:** Home's header `41107:267278` "ini adalah sample component yang benar … secara size" (this is the correct sample size). It is `BusCom-HeaderWrapper` Type=Detail at **124 px**, so its `RT-Detail Header Content` has padding 0/0/0/0.
  - The older 152 px headers had padding 20/0/8/0 on that frame; that is the only difference.
  - **Fix:** set `paddingTop` / `paddingBottom` to 0 on that frame in the 5 headers still at 152 px (non-approver Claims `111950` and Leave `364801`, Home "View all" `271607`, Home Empty `274758`, Entry inside PD `283731`). The parents are vertical auto-layout, so the content reflows on its own.
  - A sweep of all 54 frames now finds no visible page header other than 124 px.
- **Rule for this file:** the page header is always 124 px, with breadcrumb at 24,24 and title row at 24,62. Detail type (title + buttons, as on Home) and Default type (title only, as on the V1 frames) are both allowed.


### Check: "Remarks beside Trip" on the own Claim Details drawer (19 Nov 2026, report only)
- Done on the 4 own-drawer frames for Toll (ERP) CL20260016: Trip at x788 and Remarks at x1108, on the same row (y450).
  - `41092:305164`
  - Cancel modal `41092:307743`
  - Reason filled `41092:307953`
  - Cancelled `41092:309614`
- `41214:258823` (Pending Payment, Carpark) has no Trip field, so Remarks keeps its own row.
- The approver drawers `41092:314570` and `41092:330231` still have Trip (right column) and Remarks (left, next row) on separate rows. That is outside the comment's scope ("own"); ask whether to align them.

## Pay Slips listing (MOVE-3953) — built 20 Nov 2026
Row "Pay Slips Listing (MOVE-3953)" at the bottom of section `41091:22331`. All three frames were cloned from `🟢 PD - Claims - My Claims, filter open` (`41195:180732`):
- `41299:65948` Default: nav "Pay Slip" is active, there are no tabs or Submit Claim button, and the Last Updated date range and search are hidden. The filter button is kept. Columns: Pay Slip Period 210, Basic 150, Gross 150, Deductions 150, Net 150, Confirmed On 190 (date + relative time), Download 155 (`Table / Table cell` Type=Icon with COMPASS `Icon / DownloadOutlined`). Sort=No on every header.
- `41299:69425` Filter open: the popover shows Month and Year (multi-select). The third filter item is hidden.
- `41299:69896` Empty: COMPASS `Empty / Image` (Image=2) above the copy-master text.
- Restore point: "Before PD Pay Slips listing (20 Nov 2026)".
- Gotcha: `importComponentByKeyAsync` for DownloadOutlined timed out at 25 s and 45 s, but the swap was still applied afterwards. Screenshot before retrying.
- Open item: the ticket's own Year filter question ("indefinite options?") is still with the PM.

## 24 Nov 2026: pagination, Recent Activity ideation, BC audit
- **Pagination rule (user):** match Pay Slips `41299:65948`: `< [1] > 10 / page`. Only the **current** page is the bordered `InputNumber`. Other pages are plain `_Pagination / Pagination Item / Number` (no border). The wrapper holding Pagination Wrapper + `10 / page` Select must be **HUG, MIN, spacing 16**, so `>` sits close to the select. 107 wrappers were FIXED + SPACE_BETWEEN, which left a wide gap; fixed 24 Nov.
  - Fixed 70 footers in section `41091:22331` and 8 in `PD/Table`: extra InputNumbers hidden, Number items shown with the value.
- **Ideation section** `41351:304995` (Daniel's comment: differentiate leave / claims / pay slip / action):
  - A `41351:304996` icon + colour (tinted card, coloured icon badge).
  - B `41351:305306` icon only (grey badge).
  - C `41351:305616` colour only.
  - Palette (AntD presets): leave blue, claims purple, pay slip cyan, action ("pending your approval") orange.
  - Icons come from instances already in the file: Calendar `3022:47731`, Mail `3076:115919`, ExclamationCircleFilled `3004:4551`. Claims is a hand-built "$", because COMPASS imports (Wallet/Dollar) time out at 55 s in this file.
  - The Activity Cards in the idea frames are detached.
- **BC audit before duplicating section 41091:22331:**
  - PD/Table columns and footers match Production. Remarks is hidden in both.
  - PD/Drawer text content matches Production for Apply Leave Empty, Submit Claim Empty and Claim Details (Own) Pending.
  - Gaps: no **Pay Slips** table variant (Default / Empty), and no Claims Empty variants. Recent Activity Card is waiting on the ideation decision.
- **BC duplicate (24 Nov, user chose "add Pay Slips, then duplicate"):**
  - Added `PD/Table` variants Type=Pay Slips Default `41352:307019` and Empty `41352:307212`, cloned from Production.
  - New section `41352:307466` "🟢 Personal Dashboard — rebuilt with PD business components" sits below the original. All 152 children were cloned in batches. The 3 local components ("Local Components" row: Header Bar, Profile Dropdown, Activity Card) were removed from the copy, so no main components are duplicated.
  - **Tables:** 44 hand-built tables replaced with `PD/Table` instances. The variant was picked from the header columns (first column + Claim No. / Validity Period), the card title (Pending Approval / History), and Empty when no rows are visible. The original sibling footer was removed. 39 tables inside other instances were skipped because they are already component-driven.
  - **Drawers:** 31 drawers inside `Drawer overlay` replaced with `PD/Drawer` instances, matched by visible-text Jaccard ≥ 0.9. Skipped "Reject Leave (approver) – Reason …" (0.81, no matching variant).
  - Restore point: "Before PD section duplicate with business components (24 Nov 2026)".
  - Visual check pending (the bridge dropped).
  - Visual check (24 Nov): Claims Approvals filter-open, Apply Leave Empty, Leave Approvals tab, Pay Slips and Home look right.
  - Fix after the check: 8 old footers named "Table Footer (pagination, 5 per page – …)" were not direct siblings of the table, so they showed a second pagination row. Removed them; the PD/Table instance footer stays.
- Ideation round 2 (user: "colours too loud, keep colour but less intense"). Second row in `41351:304995`, all on white cards with a softer palette (AntD 5/6: #4096FF, #9254DE, #13A8A8, #FA8C16):
  - D `41356:72219`: colour only on the icon, 8% tint badge.
  - E `41356:72613`: 3 px left accent bar plus grey icon.
  - F `41356:73007`: 8 px colour dot before the title, no icon.

### Recent Activity ideation: product team decision (25 Nov 2026)
The product team kept **D** (white card, colour only on the icon, 8 % tint badge) and **E** (white card, 3 px colour accent on the left, grey icon). A, B, C and F were removed from section `41351:304995`. D and E moved up to the first row. Restore point: "Before trimming Recent Activity ideation to D + E (25 Nov 2026)".

**Final rules from product, to merge into one design:**
1. **The icon depends on the activity type only.**
   - Leave: calendar. Claims: $. Pay slip: document.
   - The icon is the same for your own activity ("Leave approved") and for "Leave pending your approval".
2. **The left accent only appears when the item is pending your approval.** Your own activity has no accent.
3. **The colour depends on the type and on the approval state:**

   | Item | Colour |
   |---|---|
   | Own leave | Blue |
   | Own claim | Purple |
   | Own pay slip | Green |
   | Any leave / claim / pay slip pending your approval | Orange |

- **Next step, not done yet:** build the merged variant on the D/E base. The icon uses its type glyph with the colour tint; the accent applies only to pending-your-approval items.

**New ideas G / H / I (25 Nov 2026).** All three follow the product rules. They sit in row 2 of section `41351:304995`, below D and E.
- **G `41386:149448`: rules applied to the grid.**
  - Type icon in a 24 px badge with a 10 % tint. The icons are COMPASS CalendarOutlined (local copy `3022:47731`), DollarOutlined `41386:149446` and FileTextOutlined `41386:149444`. Both COMPASS icons were imported with `importComponentByKeyAsync`; a retry took 31 s.
  - Colours: leave `#1677FF`, claim `#722ED1`, pay slip `#52C41A`, pending your approval `#FA8C16`.
  - Pending-your-approval items get a 3 px orange `Accent` rectangle (absolute, left, stretch).
- **H `41386:152661`: purpose first.** Two groups: "Needs your action" (orange count badge), then "Your activity" (grey count badge). Each group is its own wrap grid.
- **I `41386:156919`: readability.**
  - One-line list rows: icon + title (300 px), subject (300 px), date (fill), then a "Review" link on pending rows.
  - Pending rows are sorted to the top. Rows have a 1 px bottom divider and no card borders.
- The pay slip icon was changed from MailOutlined to FileTextOutlined to match the "document" rule.

**Layout concepts J / K / L (25 Nov 2026).** The user asked to explore other layouts, thinking about purpose and readability. They sit in row 3 of section `41351:304995`, at y 3600.
- **J `41386:160134`: two columns.**
  - Left: "Needs your action", stacked cards with a Review link and the status tag hidden.
  - Right: "Your activity".
  - Both columns are visible at once.
- **K `41386:163325`: tabs.** "Needs your action (6)" is open by default, with "Your activity (6)" as the second tab. Each tab holds one I-style list. The tabs are hand-built in COMPASS Tabs style (blue 2 px underline, count badge).
- **L `41386:167457`: summary tiles as quick filters.**
  - Tiles: Needs your action 6 (selected, orange), My leave 3, My claims 2, My pay slips 1.
  - Under the tiles, an I-style list filtered by the selected tile.
- **Gotcha:** count badges built as auto-layout frames stretch to the row height. Set `primaryAxisSizingMode` and `counterAxisSizingMode` to `AUTO` (HUG) on the badge and on its parent.

## Ticket change 25 Nov 2026: MOVE-3949 rewritten + new MOVE-3956 Highlights
**MOVE-3949 (edited 25 Nov 16:06):**
- **Recent Activity is now a TABLE, not cards.** Columns: Activity | Description | Status.
- **Status values:**
  - Leave: Approved / Rejected / Cancelled.
  - Claim: Approved / Rejected / Cancelled.
  - Pay slip: New.
- **Removed from Recent Activity:**
  - Leave pending approval, Claim pending approval, Claim pending payment, Claim paid.
  - Every "pending your approval" item. These move to MOVE-3956 Highlights.
- **Description formats:**
  - Leave: "[Annual Leave] 1 Dec 2026 - 5 Dec 2026".
  - Claim: "[Carpark] 1 Dec 2026 - $5.60".
  - Pay slip: the pay slip **period**, "1 Dec 2026 - 31 Dec 2026", instead of "Month Year".
- **Visibility:** an item shows for 7 days from the date it reached the shown status. A pay slip shows for 7 days from when it was **confirmed** (MOVE-4486), not from when it was generated.
- **Row click:** leave or claim opens the details drawer. A pay slip opens the pay slip details page (MOVE-3953); this is no longer KIV.
- **Section order in the ticket:** Leave balances, then My next leave, then Recent activity.
- The old activity-card table and the UI reference image were removed.

**MOVE-3956 Personal Dashboard Highlights (new, "To Define Tasks"):**
- Two highlights: "Leave pending my approval" and "Claims pending my approval".
- Each is shown only if the user is a listed approver of that type for another employee. With no approver role, there are no highlights.
- Click a highlight to open the Leave or Claims details page on the **Approvals tab**.

**Impact on the ideation:** ideas D–L, which mix pending-your-approval items into Recent Activity, are superseded. The product colour/accent rules for "pending your approval" now belong to the Highlights tiles. The closest concept is L: tiles on top, then a list. Recent Activity becomes a plain table of own finished activity.

### Home v2 page built per MOVE-3949 (25 Nov) + MOVE-3956 (25 Nov 2026)
The user asked for a new page at the bottom of the file, with all the work done there. Page `41406:31411`, "🏠 Home v2 — MOVE-3949 + MOVE-3956 (25 Nov 2026)". It was cloned from Idea G and restructured.

**Frames, 1640 px apart:**

| Frame | Id | State |
|---|---|---|
| A | `41406:31412` | Approver of leave and claims: 2 highlights |
| B | `41406:39161` | Leave approver only: 1 highlight |
| C | `41406:40372` | Not an approver: no highlights row |
| D | `41406:41582` | No recent activity: text-only empty state "No recent activity in the last 7 days" (copy is a placeholder; the copy master list is not accessible) |

**Order in each frame:**
1. Highlights.
2. Leave Balances + My Next Leave.
3. Recent Activity table.

**Highlights row (hand-built):**
- Each tile is a white card (radius 16) with a 40 px orange-tint icon badge. The icons are COMPASS Calendar and Dollar.
- Each tile has a label, a count (28 Semi Bold) and a "View approvals →" link to the Approvals tab.
- Tiles are FILL, so one tile spans the full width when the user approves only one type.

**Recent Activity table:**
- It reuses the hidden detached Leave Applications table.
- Columns: Activity 200 px | Description FILL | Status 200 px. The status is a COMPASS Tag / Status:

  | Status | Tag colour |
  |---|---|
  | Approved | Success |
  | Rejected | Error |
  | Cancelled | Default |
  | New | Processing |

- The descriptions use the ticket formats.
- The card grid and the "Show less" link are hidden.

**Gotchas:**
- The rows of the copied table had different cell counts. Address cells as first, second and last, not by index.
- The table frame had a fixed height, which clipped row 6. Set it to HUG.
- The side nav needs FILL height after the frame height changes.

### Sidebar = Side Navbar component `41412:54544` (user, 26 Nov 2026)
The user pointed to `Side Navbar` `41412:54544` (🏭 Production) as the correct sidebar component. The PD frames used **detached** `PD Side Navbar` frames, copies of that component with overrides.
- Restore point: "Before PD sidebar swap to Side Navbar component (26 Nov 2026)".
- **Replaced with instances: 67 frames.**
  - 51 in section `41091:22331`.
  - 4 on the Home v2 page `41406:31411`.
  - 12 in the ideation section `41351:304995`.
- **Overrides on each instance:**
  - Hide the Navbar Items (profile/notifications) block, the 5 submenus and the first Menu Items group. Show the second Menu Items group.
  - Set its first 4 Navigation Items from the old frame: Text, Icon Name, State (Active on the current page), name, visibility. Hide the rest.
  - Copy the Sidebar Icon visibility from the old frame.
- **Other frames:**
  - "PD Entry - Workspace" `41108:278794` used another component (`3076:116632`). It was swapped to `41412:54544` and keeps its workspace menu.
  - The 2 filter-popover frames have no sidebar, which is correct.
- **Rule:** never detach the sidebar again. Use an instance of `41412:54544` and set the Navigation Item props.

### Home v2: "View more" on Leave Balances, 2 proposals (26 Nov 2026)
The user asked for two proposals for what "View more" opens: a drawer or a modal. Both sit next to Home v2 `41412:48458`, in row y 6900 of section `41351:304995`.
- **Ticket note:** MOVE-3949 says "View more" navigates to the Leave page and auto-scrolls to Leave Balances. Both proposals keep a "Go to Leave page" exit, so the ticket path stays possible.
- **Option A, Drawer `41412:119810`:**
  - The `Employee` balance drawer (from 41195:165899) is detached. Title "Leave Balances" with subtitle "1 Jan 2026 - 31 Dec 2026". The header buttons and the old sections are hidden.
  - Table: the home Leave Balances table cloned, with 6 leave types (Annual, Medical, Childcare, Hospitalisation, Compassionate, Marriage). Validity Period is hidden (shown in the subtitle and a note). Leave Type column is 176 px.
  - A "Go to Leave page →" link sits under the table.
- **Option B, Modal `41412:128720`:**
  - The same content in an 880 px centred modal (overlay centred, radius 8), with the Validity Period column shown.
  - Footer: Close (Default) and "Go to Leave page" (Primary), both COMPASS Buttons cloned from the header CTA.
- The leave figures beyond Annual and Medical are sample data.

## Ticket change 30 Nov 2026: MOVE-3949 edited twice + product feedback (applied in the exploration section below)

Context: the user proposed a Home view where an employee's own pending leaves sit in a separate "Pending Approval (n)" block under My Next Leave. Denise T. disagreed (pending approval should not be shown separately) and updated MOVE-3949 (30 Nov 09:54 and 10:09), "read biz req 4 again". This replaces the 25 Nov rules above where they differ.

**Biz req 4 now:**
- Columns: Activity | Description | **Update** | Status (Update is new).
- Statuses: leave = pending approval / approved / rejected / cancelled; claim = pending approval / pending payment / paid / rejected / cancelled; pay slip = confirmed (was "New").
- Update text: "Submitted on [date]" (pending approval), "Approved on" (leave approved, claim pending payment), "Rejected on", "Cancelled on", "Paid on"; pay slip "New pay slip available for download".
- 7 days from the date the status was reached.

**Biz req 3:** My next leave shows type, dates and status for any future-dated application, regardless of status.

**Denise's chat notes (30 Nov):** no manual sorting on any Recent Activity column; status colours as in the module drawers: pending approval = blue, approved / paid = green, rejected = red, cancelled = grey, claim pending payment = yellow, pay slip confirmed = green.

**Gaps raised to the user:**
- A request still pending after 7 days drops off Home, which is the user's concern. Left on Home: My next leave (nearest only) and the Pending Approval column in Leave Balances (annual / medical days). Suggested to product: keep pending items in Recent Activity until the status changes.
- "Regardless of leave status" would show a rejected or cancelled future leave as the next leave: confirm.
- Pay slip window example "10 - 17 Dec" is 8 days; other examples are 7: confirm.

**Design changes needed on the proposal frames:** remove the Pending Approval block and its empty state; add the Update column and rows for pending approval, pending payment and paid; remove sort icons; recolour tags (pending approval yellow → blue, pay slip New → Confirmed green); future dates for My next leave (3-5 Nov is past); fix the wrapped "Entitlement" header and truncated leave type names; MOVE-3956 highlight tiles (unchanged, 25 Nov) are not visible on the "Approver" proposal frame.

The user's proposal frames are in section **Idea** `41494:36015` on `🏭 Production` (`41412:48458`, `41424:138225`, `41443:139254`, `41480:140290`, `41480:141003`).

## Home exploration, 30 Nov 2026: 3 variations (user picked B; product approval pending)

The user asked: "coba buatkan UI nya dulu buat 2 - 3 variasi" (make 2–3 UI variations first). MOVE-3949 (30 Nov 10:09) and MOVE-3956 (25 Nov) were re-read in Jira before building; no change since the analysis above.

**Section** `41495:128636` on `🏭 Production` (x 55000, y -22500, 4140×7120), below the Idea section. Production design frames, the Idea frames and the Home v2 page are unchanged. Restore point: "Before PD Home variations (30 Nov 2026)".

| Variation | Frames | Answer to "what is still pending?" | Status |
|---|---|---|---|
| A · strictly per ticket | A1 approver `41495:128637`; A2 not an approver `41495:132819` | Pending Approval rows (7 days from submission), Pending Approval days in Leave Balances, status on My Next Leave | Ships if both proposals are declined |
| B · pending stays until the status changes | B1 `41495:133706` | Same table keeps older pending rows; sub-header says so | **Recommended.** Proposal, needs product approval |
| C · tab "My pending requests (n)" in Recent Activity | C1 default tab `41495:135090`; C2 tab open `41495:136320` | All own pending approval requests, any age, one click away; default tab per ticket | Proposal, needs product approval |

- **Notes on canvas:** shared rules `41495:137947`; open questions (orange) `41495:137950`; pro / con A `41495:137953`, B `41495:137964` (proposal flag `41495:137961`), C `41495:137974` (flag `41495:137971`). They are hand-built: no `Docs/Notes` instance was found on the pages checked.
- **Pros / cons in one line:** A = exactly the ticket, but older pending items disappear. B = one rule change and no new UI, but "Last 7 days" is no longer true for every row and the list can grow. C = default stays per ticket, but product may read it as a separate pending view and it is the most build work.
- **Shared by all frames:** Activity | Description | Update | Status; `Sort=No`; status colours via `Tag / Status` (Processing = pending approval, Success = approved / paid / confirmed, Warning = pending payment, Error = rejected, Default = cancelled); My Next Leave shows type, dates, status only ("Starts in … days" removed, not in the ticket); Side Navbar is an instance of `41412:54544`.
- **Sample data (today = Mon 30 Nov 2026; window 24–30 Nov):** next leave Annual 7–8 Dec, pending. Own pending approval: leave 7–8 Dec (submitted 27 Nov) and 21–23 Dec (12 Nov); claims Carpark $5.60 (28 Nov) and Toll (ERP) $8.20 (16 Nov). Annual 19 / used 8 / pending 5 / balance 6; Medical 14 / 5 / 0 / 9. Highlights: 4 leave, 2 claims.
- **Judgment calls:** default order is newest update first; C's tab is labelled "My pending requests" (not "Pending approval") so it is not confused with the "pending my approval" highlights; claims in Pending Payment are not kept beyond 7 days in B or C.
- **Open questions:** (1) may pending items stay after 7 days (B or C)? (2) keep Pending Payment claims too? (3) rejected / cancelled future leave as next leave? (4) default order and row limit? (5) pay slip window 7 or 8 days? (6) empty-state copy, C's tab label and empty tab; (7) highlight with 0 pending: show or hide?
- **Build notes:** base = clone of Home v2 `41406:31412`. The balances table mixed `Table / Table cell` and `_Table / Table cell` (2 px text offset): swapped to the `_Table` one in the new frames only. The cloned `Tab/Tab Group` collapsed to 1 px high inside a vertical card until `layoutSizingVertical='HUG'`.

### Variation B selected: all states (30 Nov 2026)

The user: "Lanjut B". **B still needs product approval** (it goes beyond MOVE-3949), so Production Home frames are unchanged. If product declines, A applies. MOVE-3949 and MOVE-3956 had no further edit when this was built.

**Section** `41495:142571` on `🏭 Production` (x 55000, y -14980, 4920×4920). Restore point: "Before PD Home variation B states (30 Nov 2026)". The B title in the exploration section now reads "(selected)".

| Frame | Id | State |
|---|---|---|
| B1 | `41495:142572` | Approver of leave and claims |
| B2 | `41495:142695` | Leave approver only (1 highlight). Claims approver only mirrors it; not drawn |
| B3 | `41495:143593` | Not an approver, no highlights |
| B4 | `41495:144490` | Nothing in the last 7 days; only older pending rows. Next leave 21–23 Dec; annual pending 3, balance 8 |
| B5 | `41495:145995` | Empty: no activity, nothing pending, no upcoming leave; non-approver, 0 used / 0 pending |

- **Notes:** proposal status `41496:147040`; rules `41496:147044`; open questions `41496:147047` (this list is the current one; it adds the sub-header wording and "pending first" order).
- **Empty copy:** reused from the existing frames ("No recent activity in the last 7 days", "No upcoming leave"); placeholders until the copy master list is updated.
- **Rule detail drawn in the notes:** an old pending item that gets approved shows for 7 days from the approval date.
- **Next:** product approves or declines B. If approved, replace the Home frames in section `41091:22331` (`41107:267249`, `41107:271607`, `41108:274758`; they still show the old activity cards) after the user's go-ahead, and update `PD/Recent Activity Card` on the draft components page.

## Pattern components page + screens on the components (1 Dec 2026)

User (1 Dec): "lakukan hal yang sama" as Payroll for the Production section `41091:22331`: collect the patterns on a new page, then a new screens page that uses them, to later **replace** the section. Production untouched. Restore points: "Before PD pattern components page (1 Dec 2026)", "Before PD screens on pattern components page (1 Dec 2026)".

### Pattern page `🧩 PD Pattern Components` `41521:212528` (placed before the old draft page)
The existing draft components were checked against the current Production frames (visible-text Jaccard per table / drawer / modal block, ancestor-aware visibility) and **moved, not copied**, so their ids and every existing instance stay valid.

| Section | Component | Id | Status |
|---|---|---|---|
| 1 · Tables `41521:212530` | PD/Table (11 variants) | `41269:69469` | Reused. Footer spacing aligned to Production: My Claims / Claim Approvals / Pay Slips item spacing 0 → 12; Leave footers padding 16 → 0. My Claims Default got 3 more hidden spare rows |
| 2 · Containers `41521:212531` | PD/Container (4) | `41269:72348` | Reused, not applied to screens (Table Card / Year Bar / Tab Row stay plain in screens) |
| | PD/Recent Activity Card (3) | `41116:150492` | Reused, applied on Home |
| | PD/My Next Leave Card (2) | `41116:153455` | Reused, applied on Home (instance height follows the layout: 251 vs 211 in the component) |
| | PD/Home Leave Balances Card | `41116:153606` | Reused, applied on Home |
| 3 · Drawers `41521:212532` | PD/Drawer (25) | `41269:106145` | Reused. **Updated**: Claim Details (Own) Pending Approval `41269:94800` and Cancelled `41269:94914` rebuilt from Production (Remarks beside Trip). Stale: Claim Details (Own) Pending Payment · Cancel disabled (no Production frame). Hidden template leftovers remain inside Claim Details (Approver) Pending · Actions open (not visible) |
| 4 · Forms & Fields `41521:212533` | PD/Leave Date Range + Half Day (3), PD/Leave Balance Preview (4) | `41116:162548`, `41116:156629` | Reused (inside the Apply Leave drawer variants) |
| | **PD/Filter Popover** (new) | `41521:212888` | Type = Leave Applications / My Claims, from the 2 Production popovers |
| 5 · Modals & Feedback `41521:212534` | PD/Confirm Modal (9), PD/Empty State (text) (4), PD/Tooltip | `41116:156869`, `41116:162406`, `41116:162409` | Reused. Production copy placeholders differ ("{{Refer to copy master}}" / "masterlist") and are kept as overrides |

The "Building blocks" section was removed (nothing new needed: Header Bar, Profile Dropdown and Activity Card are main components in Production section `41091:22331` and stay there). The old draft page `41116:149163` keeps its 24 Nov rebuilt section `41384:71643` (stale since the 26 Nov sidebar swap); it was **not renamed or deleted** — ask the user.

### Screens page `🏭 PD — Screens (pattern components)` `41521:212889`, section `41521:212890`
- All 133 non-component children of `41091:22331` cloned at the same positions (section moved 400 px up to fit the note; absolute positions unchanged). Frame map in root plugin data `pdScreensMap` (Production id → new id).
- Swapped on all 54 frames (107 `PD/…` instances): every hand-built table + its footer → PD/Table, every hand-built drawer in a Drawer overlay → PD/Drawer, every hand-built `Modals` → PD/Confirm Modal (variant from the frame name), Home cards → Recent Activity / My Next Leave / Home Leave Balances, 2 popovers → PD/Filter Popover. Data carried as overrides.
- Still plain or library on purpose: Side Navbar instance, header, tabs / year bar / table card shells, Leave Balance Details drawer (already the Leave `Employee` component), drawers that were already instances.
- Routines (root plugin data): `pdSwap` (OLD, MAIN, NAME, PRE, MODE; `PAIRONLY` copies texts / visibility / props onto an existing node), `pdFrameSwap` (per frame), `pdVerifyCode` (visible-text diff vs Production), `pdPosCode` (text position diff). Scan data: `pdCompSigs`, `pdScan`, `pdVarSigs`.
- **Verified:** heights / positions unchanged on all 54 frames; text diff OK on all 54; position diff OK on 45; the other 9 differ only by the My Claims Amount column (finding 1). Screenshots: Submit Claim Toll, Home Default, Reject Leave reason filled, Claim Details (own) Pending.
- Fixes during the swap: Home Leave Balances header "Entitlement" was overwritten by a mis-paired text (fixed on 4 frames); 5 own-claim frames had an extra top row (two rows named "Row 1") lost by name pairing — rows re-paired by order.

**Findings (orange note `41522:806613`, hand-built because no Docs/Notes instance exists in this file):**
1. My Claims table behind the claim drawers (9 frames) has the Amount column 58 px off the My Claims tab; the component puts it in line.
2. Confirm modal copy placeholders differ between frames and the component.
3. Leave tables put the footer at card width beside the table; Claims / Pay Slips inside.
4. "PD - Home - Default" and "PD Entry - Workspace" have no 🟢 prefix.
5. Home = current Production Home; Variation B (`41495:142571`) still waits for product approval.

**Open:** replace section `41091:22331` with this page after review; delete or rename the old draft page; PD/Container not yet applied; Pending Payment variant has no screen.

- **1 Dec 2026, user decision:** keep the old draft page `41116:149163` (and its 24 Nov rebuild section `41384:71643`) as it is for now — no delete, no rename. Ask again before touching it.

### Home "B approved" request — stopped, section changed (1 Dec 2026)

Request (via coordinator): product approved Home variation B; apply B to the screens page `41521:212889`. Step 1 was to confirm in section `41495:128636`. **Stopped before any change** (no restore point, nothing edited) because the canvas does not confirm B:
- Section `41495:128636` was reorganised by someone else: Big Title A now reads **"A · Same as Ticket"**; the B Big Title (`41496:147050`) now reads **"Tab State"** (was "Home B: pending stays until updated (selected)").
- Kept frames: A1 `41495:128637`, A2 `41495:132819`, B1 `41495:142572`, B2 `41495:142695`, B3 `41495:143593` (B1–B3 moved here from the B-states section).
- Gone: section `41495:142571` (B states), B4 `41495:144490`, B5 `41495:145995`, variation C frames, the 30 Nov notes `41496:147040` / `147044` / `147047`, the old B1 `41495:133706`.
- New orange note under A (`41501:149485`, Important): "Sticky highlights, but only show if have data · Next leave max 2 per page (check right screen for example if more leave) · Recent Activity no sort".
- Reading: this looks like product feedback on A ("same as ticket") with B kept as a "tab state" reference, not a clear approval of B. Ask the user which one is approved and whether B4 / B5 (nothing in 7 days, empty) are still wanted before building.

### Home: product approved A + 3 notes; applied to the screens page (1 Dec 2026)

**Decision (user, 1 Dec, after the stop above):** approved = **Home A ("Same as Ticket") + the 3 product notes** on note `41501:149485`: (1) highlights are sticky and show only when they have data; (2) My Next Leave shows max 2 leaves per page, with paging ("check right screen" — **no such example screen exists**, flagged); (3) Recent Activity has no sort. **B is only a "Tab State" reference** (B1–B3 kept in `41495:128636`). Restore point: "Before PD Home A on screens page (1 Dec 2026)". Production untouched.

**Pattern changes first** (`🧩 PD Pattern Components`, Containers `41521:212531`):
| Component | Id | Change |
|---|---|---|
| PD/Home Highlights (new) | `41524:807288` | Approver = Leave · Claims / Leave only / Claims only; from A1 highlights. Sticky + "only with data" in the description; no highlights row at all for a non-approver |
| PD/Recent Activity Table (new) | `41524:807692` | State = Default (A1 table: Activity / Description / Update / Status, "Last 7 days", no sort) / Empty ("No recent activity in the last 7 days", placeholder copy) |
| PD/My Next Leave Card | `41116:153455` | New property **Style**: old variants renamed `Style=Cards (old), State=…` (ids kept); new `Style=A, State=Upcoming` `41524:807719`, `Two leaves · Pager` `41524:807731` (2 leaves + pager 1 2, hugs height — our proposal), `Empty` `41524:807761` |
| PD/Home Leave Balances Card | `41116:153606` | **Rebuilt from A1** (same id): `_Table / Table cell` cells; the old cells broke text pairing (values doubled) |
| PD/Recent Activity Card | `41116:150492` | Unchanged; no longer used on the screens page (A uses the table) |

**Screens page** `41521:212890`, Home row (y 4134):
| Old (removed) | New | State |
|---|---|---|
| Home Default `41521:226582` | A1 `41524:807794` | Approver of leave and claims (highlights Leave · Claims) |
| Home "View all" expanded `41521:226861` | A2 `41524:810636` | Not an approver: no highlights |
| Home Empty `41521:227146` | A3 `41524:813442` | More than 2 upcoming leaves: Two leaves · Pager (proposal) |
| — | A4 `41524:815431` | Empty: no activity, no upcoming leave, no highlights; balances 0 used / 0 pending |
- Old arrow `41521:212980` removed; Flow Labels updated (States Name) and one added for A4. Each new frame holds only PD/ instances for highlights, balances, next leave and activity (verified, no plain block). A1 / A2 screenshots match Production A1 / A2.
- "PD Entry - Inside PD" screens copy `41521:227439` (Production `41108:283731`): rebuilt 1 Dec on Home A1 (its `HR General Screen` replaced by A1's, all PD/ instances); Side Navbar, Profile Dropdown (abs 1176,60), name and label kept; height 808 → 1190; the "Work space → main workspace" arrow still starts at the dropdown item. Restore point "Before PD Entry frames on Home A (1 Dec 2026)". "PD Entry - Workspace" `41521:227429` shows the workspace, not Home: left as is.
- State in root plugin data `pdHomeA`.

**Open:** a real reference for >2 upcoming leaves (pager position, page size control?); copy for the empty Recent Activity / My Next Leave; whether "sticky" means pinned on scroll.

### Double check: Production vs screens page (2 Dec 2026, read-only)

User asked to confirm the pattern-component page `41521:212889` did not change anything unnoticed versus legacy 🏭 Production `23691:148675` (section `41091:22331`).

**Method:** the frame map `pdScreensMap` was used to pair 51 frames, each compared on four things:
- every visible text: characters, relative position, colour, size and style;
- every visible fill or stroke box: position, size and colour;
- frame size;
- the position of every doc, label and arrow.

Routine kept in root plugin data `cmpCode` and `cmpPairs`. #fafafa equals black 2 % on white, and #8c8c8c equals black 45 %; both pairs were treated as equal.

**Result:**
- **38 frames identical.**
- All nodes shifted +400 px uniformly (the section was moved). Flow order, labels and arrows are unchanged outside Home.

**Intended differences:**
- Home Default / View all / Empty were replaced by Home A1–A4 (product approved 1 Dec).
  - The 3 Home flow labels changed and one Home arrow was removed.
  - Entry "Inside PD" was rebuilt on Home A1, so it is taller (808 → 1190).

**Unintended small differences:**
1. Amount column in My Claims behind the claim drawers is 58 px further left: 9 frames (Submit Claim ×4, Claim Details own, Cancel Claim ×3). This is old finding 1; mostly hidden behind the drawer.
2. My Claims row 1 is 54 px tall instead of 58 behind the own-claim drawers (6 frames). The old row was taller.
3. The footer of the Leave tables is now inside the card (x 287, w 1112) instead of card width (x 271, w 1144): 6 Leave frames. This is old finding 3.
4. The form label required-asterisk icon moved 1 px vertically in the Apply Leave and Submit Claim drawers (10 frames). The status tag in the own-claim drawer header moved 1 px (4 frames). Not visible.

**Checked, no difference:** data/copy, colours, tag colours, sizes of all other frames.

#### Page `Component issue` (`41548:820706`, 2 Dec 2026)
At the user's request, issues 1–4 and the "Inside PD" case are laid out on their own page. Each row has a title and notes, then OLD (Production clone, left) and NEW (pattern clone, right) side by side, with red highlight boxes.
- **Correction to issue 1:** in Production the amount values ($18.40 at x 924) did not sit under their "Amount" header (x 866). The pattern version aligns them, so issue 1 is a fix, not a regression.
- Inside PD case: Production shows the old Home layout with the Profile Dropdown open. The pattern version is Home A1 with the same dropdown ("Ya, update juga", 1 Dec), which is why the frame is taller.

## PD Claims Approvals split: Pending Approval + History (15 Dec 2026)
Same request as HR Claims (product: "pending approval at the top, the rest below under history"). New section `41691:82629` "PD Claims Approvals — Pending Approval & History (MOVE-3943)" on 🏭 Production at x 21500, y -400 (right of the pattern-screens section `41521:212890`, untouched).
- Frame `41691:82630` (clone of Approvals tab `41521:213606`), 1440×1258: tabs, Submit Claim, Last Updated On + Search (top filter button hidden), then two white cards built from `PD/Table` (Type=Claim Approvals) clones with rows hidden by status:
  - **Pending Approval** `41691:85223`: rows 2–6 (CL…11–07), footer "1 – 5 of 5", one page, 5 / page.
  - **History** `41691:86193`: rows 1, 7–10 (Rejected, 3× Pending Payment, Paid), footer "1 – 5 of 9", 2 pages.
- Big Title `41691:88442`. Restore point "Before PD Claims Approvals split into Pending Approval and History (15 Dec 2026)". No tool/AI names.
- Open (same as HR Claims, user will confirm): whether Search / Last Updated apply to both tables.
- **Correction pending (user, 15 Dec):** "datanya masih salah, harusnya disesuaikan dengan claim yang ada di personal dashboard". The cloned Approvals frame carried HR-listing sample data (Lukman, Irfan, Kartika…). Fix: use the PD claims data (approver Citra Dewi `lv-3`; approvees Hendra, Joko, Lukman, Cahya, Krisna per `employeePortalIdentity.ts` / `claimsApproveeIds`) and match the claims shown in the PD approver drawer frames. Waiting for bridge re-pair.
- Checked 15 Dec: the split frame's rows are the same as every PD approver frame in `41521:212890` (Approvals tab, filter, approver drawers/modals: CL20260012…02, 14 claims, 5 pending; drawer = CL20260011 Irfan Maulana). Mismatch found elsewhere: Home A1 `41524:807794` says **14** "Claims pending my approval" and lists Carpark 27 Nov $5.60 / Toll 20 Nov $12.40 / Carpark 10 Nov $8.00 / Taxi 19 Nov $18.40, while the Approvals tab badge says 5. The code (`employeePortalIdentity.ts`) makes Citra Dewi approver for Hendra, Joko, Lukman, Cahya, Krisna. Asked the user which source is the reference before changing data.
- **Two data options built (user, 15 Dec: "buat 2 2nya saja, nanti saya tentukan")** in section `41691:82629`:
  - **Option A** `41691:82630` — counts follow Home A1: Approvals badge 14, Pending Approval footer "1 – 5 of 14", pages 1–3; rows unchanged (the PD approver data used by the drawers/modals). History 1 – 5 of 9.
  - **Option B** `41693:88868` — only Citra Dewi's team per the prototype's approver relationship (`claimsApproveeIds`): badge 4; Pending Approval CL20260011 Irfan, 09 Hendra, 08 Dedi, 07 Cahya (1 – 4 of 4); History CL20260012 Lukman Rejected, 04 Nadia Pending Payment, 03 Joko Cancelled, CL20250041 Eka Paid, CL20250042 Lukman Rejected (1 – 5 of 5). Data from `hrClaimsData.ts`.
  - Captions `41694:92474` / `41694:92475`. Waiting for the user's choice; the drawer/modal approver frames were not changed.
