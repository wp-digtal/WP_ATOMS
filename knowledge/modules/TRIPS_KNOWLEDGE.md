# Trips (WLA Operations) — knowledge base

Epic **MOVE-129** "WLA: Operations - Trips". Not in the 26 Nov Jira snapshot; read live from Jira on 23 Dec 2026.

## Drawer vs details page: schedules and future edits
- **MOVE-1059 Trip Details Drawer** (Done, updated 21 Mar 2026): shows trip details as on Create Trip (MOVE-1055) **excluding schedule preview, route details and future edits**. "For schedule, show only **current active days rule + drivers assigned under that rule**." Also shows "Date of next future edit" ("-" if none), status, created/updated on/by. Actions: View details page, Edit, Mark as reviewed (non-internal-ops, status "to review"), Delete (internal ops, start date not passed), View change history.
- **MOVE-1060 Trip Details Page** (Done, updated 9 Mar 2026): shows **all schedules (active, upcoming, passed)** with the driver(s) per schedule, schedule preview, linked route details and **future edits**, plus date of next future edit.
- So: multiple schedules → drawer = only the currently active rule (+ its drivers); page = all of them. Future edits → drawer shows only the date of the next one; the edits themselves are on the page.
- Not answered by the tickets (ask PM): what the drawer shows when no rule is active today (trip not started yet / between rules / ended); whether two rules can be active on the same day and, if so, whether the drawer shows both.

## Create Trip rules that answer the drawer questions (MOVE-1055, updated 25 Aug 2026)
- **Linked route: one route per trip at any one time** ("Each trip can be linked to only one route at any one time"; optional). The Route Details table on the details page therefore has one row. Link Route modal shows only Approved routes of the trip's customer code; a linked route is not auto-unlinked if its status changes later.
- **Active days rules:** a trip needs at least one; more than one is allowed but **effective periods must not overlap**, so **only one active-days card is "Active" at any time** (answers the "two rules active on the same day" question: not possible). Cards sorted active → upcoming → inactive.
- **Drivers:** each active days rule can have **one or more** fleet owner / vehicle / driver assignments (split by days, e.g. Mon–Fri vs Sat, or by period); assignments must not overlap in both active days and period; **more than one driver card can be active at once**.
- Still open: what the drawer shows when no rule is active today.
