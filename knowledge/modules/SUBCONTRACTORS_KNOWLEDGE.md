# Sub-contractors (web, Operations): knowledge base

Figma file **WLA: Operations – Sub-contractors** `akcbDM4gFJpqv2um88fv2k` (legacy). Different module from Sub-contractor *Driver* (`SUBCON_DRIVER_KNOWLEDGE.md`), but built from the same legacy template, so the SCD migration recipe and routines apply (`MIGRATION_PLAYBOOK.md`).

## 1. Legacy inventory (17 Dec 2026, read-only)
| Page | Ticket | Screens (1440 wide) |
|---|---|---|
| `8001:29` ✏️ MOVE-583 View Sub-contractors Details | MOVE-583 | 4 |
| `4001:7` ✏️ MOVE-562 Create Sub-contractor | MOVE-562 | 7 |
| `8001:9` ✏️ MOVE-577 Edit Sub-contractor | MOVE-577 | 13 |
| `8001:14` ✏️ MOVE-579 Approve/Revert Creation | MOVE-579 | 8 |
| `8052:568789` ✏️ MOVE-584 Suspend | MOVE-584 | 5 |
| `8052:574479` ✏️ MOVE-585 Unsuspend | MOVE-585 | 4 |
| `8001:19` ✏️ MOVE-578 Deactivate | MOVE-578 | 6 |
| `8001:24` ✏️ MOVE-580 View List | MOVE-580 | 19 |
Total 66 screens (before de-duplication). Every screen is a `Page Wireframes` instance (key `fcb234ab…`) holding `Page Interaction Section` + `Side Navbar` (all 66), `Toaster Pop-up Message` (10), `Table Modal with Overlay` (4), `Drawers` (1).
- No ticket snapshot for this epic in `knowledge/jira/` yet: read tickets in Jira when available, else ask the user.

## 2. Plan (user rule 16 Dec: legacy untouched, flows identical, only DS changes)
**Format decided by the user (17 Dec 2026): follow the Route Point Manager file, all on ONE page.** RPM page `14708:496103`: one white section per flow (`<n> · <flow> (MOVE-…)`), each row = `OLD · <n.m> <state>` clone at x 100 and `NEW · <n.m> <state>` at x 1740, rows 1800 apart; on the right of the same page a dark `Updated` worksheet section and a white `🧩 <Module> Pattern Components` section.
1. New page `🧭 Sub-contractors — COMPASS side by side`: one section per ticket, OLD clones of every legacy screen (`src` plugin data = legacy id), in legacy order.
2. NEW column: pilot one screen per type (listing, details drawer, create/edit form, modal, toast) → user approval.
3. Roll out with local `SC/…` pattern components (reuse SCD routines), then `parityAudit` (text, states, render height, on-screen, icons) + key audit = 0 old components.
Status: inventory only; nothing created in the file yet.

## 3. Side-by-side page built (17 Dec 2026)
Restore point "Before Sub-contractors COMPASS side-by-side page (17 Dec 2026)". Page `9018:383098` `🧭 Sub-contractors — COMPASS side by side` (after the MOVE-580 page). Sections, OLD clones at x 100, rows 1800 apart, NEW column (x 1740) empty for now:
`9019:383099` 1 · Listing (19) · `9019:432002` 2 · Details (4) · `9019:442261` 3 · Create (7) · `9019:456024` 4 · Edit (13) · `9019:486180` 5 · Approve / Revert (8) · `9019:509768` 6 · Suspend (5) · `9019:524528` 7 · Unsuspend (4) · `9019:536305` 8 · Deactivate (6). Each OLD clone is named `OLD · <n.m> Page Wireframes` and carries plugin data `src` = legacy id (66/66). Empty `Updated` (dark) and `🧩 SC Pattern Components` sections at x 3800. Legacy pages verified unchanged (66 screens). Plan + order in root plugin data `scPlan`.
Next: pilot NEW screens (one per type), user approval, then rollout and parity audit.

## 4. Pilot (17 Dec 2026)
Libraries: COMPASS and ATOM Business Component are **not enabled** in this file (enabled: "ATOMS Design System (DO NOT TOUCH)", "Components and styles", "Subcontractor Templates"). Importing by key still works through the official Figma MCP `use_figma` (`importComponentSetByKeyAsync`); the desktop plugin import timed out. Imported sets are parked as `IMPORT · <name>` at x -6000 on page `9018:383098` (keep them: swaps reference their set ids).
Method: clone OLD → `detachInstance()` the clone → `deepMigrate.js` (repo `tools/figma/routines/`, root plugin data `deepMigrate`, swap map `scSwap`, navbar `9022:145304` = COMPASS Side Navbar with the "Route Point Manager" item hidden).
Pilot NEW frames (x 1740 next to their OLD): 1.1 listing `9023:798961`, 2.3 details drawer `9023:821910`, 2.4 full details page `9023:844407`, 3.2 create form `9023:852549`, 3.4 listing + toast `9023:861173`, 6.4 suspend modal `9023:883917`. Pairs in root plugin data `scPilotPairs2`.
Checks after fixes: key audit **0 old-library components**; unknown-library parts: only 4 `_Image / Operation Icon` (Edit Image modal, 3.2: no COMPASS equivalent, ask the user); `parityAudit` (text on screen, control states, render height): **6/6 clean**; icon diff: equal; screenshots compared for 1.1, 2.3, 2.4, 3.2, 6.4.
Fixes found during the pilot (now in the routine or listed): ATOM BC sets default to `Library=Old` → set COMPASS; match the target variant by property values; ATOM BC Date Selector `Type=Last Updated` stacks its label (64 px) → use one-line `Type=Date` and write the texts back; legacy first-column notes ("Need to …", "Currently managed …") are hidden in legacy and must stay hidden; Website `Input / Pre Post Tab` prefix "https://"; old `Button Close` (`a04688f1`) → COMPASS Button Close `9027:16` (added to `scSwap`).
Restore points: "Before Sub-contractors listing pilot (17 Dec 2026)", "Sub-contractors pilot screens on COMPASS + ATOM BC (17 Dec 2026)".
Next: user approval of the pilot, then roll out to the other 60 screens with the same routine + parity / key / icon audits per section.
