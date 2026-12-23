# HANDOFF: everything a new AI agent (or person) needs to continue this work

Latest session handover: **17 Dec 2026** (§0.1, current). §5-§7 rows were last fully reviewed on 10 Nov 2026 and updated selectively since. Update this file at the end of every session in which something below changes: a module's status, a new Figma file, a rule from the user, an open question.

The user said (10 Nov 2026): *"bangun hand off md … kalau nanti saya pindah AI tidak akan ada masalah yang terjadi … semuanya harus detail sangat detail untuk agent bisa memahami"*. This file is the single entry point. It summarises and points to the detailed docs; it does not replace them.

---

## 0.1 Latest session handover (30 Nov, updated 17 Dec 2026) — read before anything else

This section is the current state. Older sections below are background; where they disagree, this section wins.

### A. Start here

1. Reply to the user in **Bahasa Indonesia**. Repo docs and Figma notes in English.
2. Read `CLAUDE.md`, then `knowledge/process/LESSONS_LEARNED.md`, then the KB of the work you pick (table in B). **For any old-to-new design migration start with `MIGRATION_PLAYBOOK.md`.**
3. **Two places work on this repo:** the user's Mac (`/Users/chandra/WP DS/WP_ATOMS`, Claude Code desktop) and a Claude Code **cloud** session (`session_011roZwwkX9HX4pSJaBhy9so`). Both push to `claude/magical-hamilton-RrDQJ`. **Fetch and fast-forward before reading or editing**, or you work from stale docs (on 16 Dec the Mac was 42 commits behind). See F.
4. Connect Figma (D) before editing, and save a restore point first.

### B. Work in flight

| # | Work | State (latest date in the cell) | Next step | Waiting on | Details |
|---|---|---|---|---|---|
| 1 | **ATOM Business Component → COMPASS** (file `ZpEYnJ4POb86CDMAM3BWCG`) | Built and **published by the user** (checked 30 Nov: 32 CURRENT, 1 UNPUBLISHED) | Apply the answers to C1; 5 technical-pending swaps; **lost component properties on COMPASS variants: marked on canvas (frame `505:110925`) and on affected screens in Sub-con and Fleet; the user checks first, do not fix without a request** (audit doc, 1 Dec) | Answers C1 | `ATOM_BUSINESS_COMPONENT_AUDIT.md` Round 5, `ATOM_BC_SAFE_MIGRATION.md` |
| 2 | **Sub-contractor Driver** (file `9gotNmv8gyNrMbzabQYWjV`, MOVE-127) | **15 Dec: migration complete.** Page `12561:1478093`: key audit **0 old-library components** (modals, toasts, 63 `SCD/Listing Table`, COMPASS Side Navbar ×123, open filters, open pickers). 15 Dec tidy-up: rows Middle (56 px), 4 no-ticket modals in section `Z · Out of ticket scope`, 77 flow arrows. The 4 "(on update | Ignore it)" pages are out of scope (user, 15 Dec) | **16 Dec legacy-alignment audit (SUBCON KB §8.17): 125↔125 screens, same order, but 44 screens differ from legacy** (table behind drawers lost the Jasmine Tan row ×13, open menus/dropdowns lost, empty states filled, expiry date changed, 54 frames clipped at 1024 px). **16 Dec: parity fixes part 1 done (SUBCON KB §8.18); part 2 open: tag/field icons, 🎫 marks, final audit to 0.** Then user review | User review; table row height Default vs Middle; 4 no-ticket modal questions | `SUBCON_DRIVER_KNOWLEDGE.md` §8.13–8.16 |
| 3 | **Route Point Manager** (file `qXIP07mlgJiPFHHmfeONIv`, MOVE-131) | Worksheet `Updated` `14724:113616` (67 screens). **15 Dec key audit:** Button (107), Side Navbar (67), Input, Tag / Basic, Button Close → COMPASS, 0 left of those. **Not yet 0 old:** 5 items sit inside detached ATOM BC copies (drawer header Buttons, Select "Actions", Dropdown items, RT-Section Header; open filter popover on 3 screens) plus 9 "library unknown" items | **16 Dec check (RPM KB):** 36 ticket-added screens not in legacy and 28 note boxes on the worksheet conflict with the user's 16 Dec rule; user decides. Also **user decision** on the 5 "⏸ WAITING FOR DECISION" cards (use real ATOM BC instances vs swap the inner parts); then check the 9 amber cards | User decision + answers C3 | `ROUTE_POINT_MANAGER_KNOWLEDGE.md` "Key audit of section Updated (15 Dec 2026)"; Review notes page `14762:160243` |
| 4 | **Fleet** `Updated` worksheet (file `0wGJrFQ9M5p24utxxvlMY5`) | 1 Dec: done, 137 screens `12055:348724`, ticket audit applied, ATOM BC switched to `Library=COMPASS` on all 207 new frames and verified | Apply the answers to the open questions | User / PM answers | `FLEET_KNOWLEDGE.md` §7.3–7.7 **2 Dec:** side-by-side frames marked ⚫ old (71) / 🟢 new (62); 19 old Create-step frames without reference; new page `Component Issue` `12076:697205` lists 14 differences vs the PD standard (High 4: toast, modal, form inputs, Tag / Status library) — KB §8. **2 Dec, High fixes in progress (KB §8.3):** CI-13 Tag / Status → COMPASS done in 6 components, drawer 92 tags left; CI-02 / CI-03 / CI-05 not started. |
| 5 | **Payroll** (file `BVlJMgTBbvNEKEuL4krzv5`, epic MOVE-3411) | 1 Dec: pattern page `🧩 Payroll Pattern Components` `43212:24665` (13 components) + screens page `🏭 Payroll — Screens (pattern components)` `43212:47162` (10 screens on the components, routine `payrollSwap`, map `payrollScreensMap`). Pending Confirmation tag = **blue** (`Tag / Status` Processing) everywhere, incl. the pattern (product feedback). Production `43004:150983` untouched | User reviews the screens page; then replace Production; fix the 7 findings (orange note `43212:101817`) | User review + C5 | `PAYROLL_KNOWLEDGE.md` "Pattern components (1 Dec 2026)" and "Pending Confirmation tag = blue" **2 Dec:** Bulk Download draft page `43225:8284` (MOVE-4483 §5), 3 open questions on Review notes `43228:259939`. |
| 6 | **Personal Dashboard** (file `1FCRdGhHru6czP5P6h06kH`) | 1 Dec: pattern page `🧩 PD Pattern Components` `41521:212528` (old draft components moved in, ids kept; new PD/Filter Popover, PD/Home Highlights `41524:807288`, PD/Recent Activity Table `41524:807692`, My Next Leave `Style=A`) + screens page `🏭 PD — Screens (pattern components)` `41521:212889` (all frames on the components; Home = **A1–A4** `41524:807794` / `810636` / `813442` / `815431`; Entry "Inside PD" `41521:227439` on Home A). Production section `41091:22331` untouched. Old draft page `41116:149163`: **keep as is** (user, 1 Dec) | User reviews; then replace section `41091:22331` with the screens page | User review + C6 | PD KB "Pattern components page + screens" and "Home: product approved A + 3 notes" **2 Dec:** double check Production vs screens page (38/51 identical, diffs listed) + page `Component issue` `41548:820706`. **15 Dec:** Claims Approvals split into Pending Approval + History (MOVE-3943), section `41691:82629`, **Option A `41691:82630` / Option B `41693:88868` waiting for the user's pick** (data source: Home A1 count 14 vs approver relationship 4). |
| 7 | **Mobile pattern components** (file `IICHGFDHLhKCvE5vMzFokS`, Driver + Passenger apps) | 1 Dec: new page `🧩 Mobile Pattern Components` `9428:23322`, 38 components with `Role` variants where the apps differ (batches 1-4; pilot: tab bar, top bar, notification row, login card, account list, greeting; batch 2: trip tabs, empty state, alert banner, next-trip banner, active card, driver trip sheet, feedback form); production untouched. Restore point "Before mobile pattern components page (1 Dec 2026)" | User reviews; second scan done 1 Dec (KB §8) and batch 4 built from it (KB §3.1, builder `mobBuildLib`); standing rule: applying components must change nothing on the screens (KB §7). Then apply flow by flow, nest components, Bus Booking patterns | User review + questions §6 of the KB | `MOBILE_PATTERN_COMPONENTS.md` |
| 8 | **Driver Leave: balance states** (MOVE-4074, file `IICHGFDHLhKCvE5vMzFokS`, section `Leave` `8515:13884`) | 2 Dec: 3 new Apply Leave frames (2 validity periods; balance negative; both) at y 5029 + green change note, answering Daniel's "missing state" on the two notes | PM: negative-balance emphasis and note copy; user review | User review | `DRIVER_LEAVE_KNOWLEDGE.md` §9 **10 Dec:** 11 Leave icons added to the Icon Set (`9589:5046`); time-off frames for MOVE-2481 (`9598:5169`, `9598:5363`); separate Start/End Time proposal for MOVE-4073 (`9622:5754`). Questions on the Mobile Review notes page `9598:5752`. |
| 11 | **Sub-contractors** (file `akcbDM4gFJpqv2um88fv2k`, MOVE-562/577/578/579/580/583/584/585) | 17 Dec: legacy inventoried (66 screens); one-page RPM format (user); side-by-side page `9018:383098` with 66 OLD clones; 6 pilot NEW screens built and audited (0 old, parity clean) | User reviews pilot, then roll out → user approval → rollout + parity audit | User go-ahead on the pilot | `SUBCONTRACTORS_KNOWLEDGE.md` |
| 9 | **HR Claims listing split** (file `Gp7MfEP0XEv8YqZ9q474sj`, MOVE-3798) | 15 Dec: new section `43310:26658`, frame `43310:26659`: Pending Approval card + History card (PM answer). Production section `29013:27819` untouched | User confirms whether highlights / Search / Last Updated apply to both tables | User | `CLAIMS_KNOWLEDGE.md` 15 Dec |
| 10 | **Mobile: new detail layout** (file `IICHGFDHLhKCvE5vMzFokS`, page 🚌 Production - Driver) | 16 Dec: Leave Details copy `9748:20029` (5 frames) and Claims copy `9748:20876` (7 Claim Details rebuilt, layout from `9734:20869`); routines `lvNewBuild`, `clNewBuild`. 15 Dec: multiple-attachments example `9710:19887` (MOVE-4432). Originals untouched | User review | User | `CLAIMS_KNOWLEDGE.md` 16 Dec |

**Personal Dashboard Home (final, 1 Dec):** product approved **Home A + 3 product notes** (note `41501:149485`: highlights sticky but only shown when they have data; My Next Leave max 2 per page; Recent Activity has no sort). Variation B (titled "Tab State" in section `41495:128636`) is a reference only. Applied on the PD screens page (row 6); **not yet on Production**. The B-states section `41495:142571`, B4/B5, C and the 30 Nov notes were deleted by product. Older history: PD KB "Variation B selected" and "Home B approved request — stopped".

Older backlog, untouched today: PD audit #2 #3 #6 #8 #11 #12 #13 (§7.1), Live Tracking COMPASS conversion, nightly Leave routine without a Jira connector (§3.3).

#### B1. ATOM Business Component: what a new agent must know
- User's goal: business components built from COMPASS, old build kept so nothing breaks. Naming decided: property `Library` = `Old` / `COMPASS`. Old variant content is never edited and stays the default.
- Today (round 5): every remaining component done; info boxes and page layout updated; confirmation frame `497:110771`. Restore points "Before ATOM BC migration round 5 (30 Nov 2026)" and "After …".
- Some COMPASS variants still hold old parts (no equivalent, or waiting for C1).
- Technical pending, needs a fresh plugin session with the import done first: Anchor (Frontend Only App), CarOutlined ×1 (Content Detail Pages), Button Close ×1 + ExpandAlt ×1 (Drawers Template), Slot / Icon ×4 (GPS Tracking/Map).
- Verified at top level only; parts nested inside library components were not checked. Compared by screenshot, not pixel by pixel.
- **Publishing:** the user does it manually (30 Nov). The agent did not publish and must not without a fresh yes. Advice given: publish the 5 new sets (Frontend Only App, Detail Pages Template - Old, Drawers Template, GPS Tracking/Map, GPS Tracking/Bottom Panel); the 3 never-published duplicates (Tab/Tab Item `424:16514`, Tab/Tab Group `424:16506`, Table Filter Dropdown 2.0 `424:16538`) may stay unticked.

#### B2. Sub-contractor Driver: exact next steps
User's task: (1) new page, (2) collect all screens, (3) recap all flows using the Jira tickets, ignoring duplicate flows, (4) duplicate everything and rebuild the copy with **COMPASS + ATOM Business Component (new, not old)**; ask the user about anything unclear or missing. Method (user, 30 Nov): group, duplicate and update components, re-arrange, find repeated patterns, turn them into business components and apply.
- Done: consolidated page `12546:1325923`; pilot (approved); updated page `12561:1478093` with headers / highlights / filter row (125 screens), form fields (61 screens) and details drawer (37), all 1 Dec. Notes frame "📝 Notes — updated screens" left of section A.
- Next, in this order: confirmation modals (14, `SCD/Confirm Modal with Overlay`), toasts (8, COMPASS Message), listing table (new business component on COMPASS Table). Side navbar stays old.
- How: `MIGRATION_PLAYBOOK.md` (import through the official Figma MCP, move with the desktop plugin, resumable per-screen script, verify in a separate call, save a version).
- Still unchecked by eye: only a sample of screens was screenshot-checked.

#### B3. Payroll and Personal Dashboard: how to resume (1 Dec)
- **Method (same for every module, RPM / Fleet / Payroll / PD):** 1) pattern components page (only states the screens/tickets need; data = overrides; small components nested in big ones; library instances stay inside; COMPASS-bound colours) → 2) screens page = clones of Production swapped to the components → 3) user review → 4) only then replace Production. **If a change needs a pattern update, update the pattern first** (user, 1 Dec). Production is never edited without a go-ahead.
- **Resume routines** in each file's root plugin data: Payroll `payrollSwap`, `payrollScreensMap`; PD `pdSwap`, `pdFrameSwap`, `pdScreensMap`, `pdVerifyCode`, `pdPosCode`. Fleet `fleetDrawerSwap`, `fleetFormSwap` (Fleet file). Usage is in each module KB.
- **Feedback rounds:** apply to Production, the pattern page AND the screens page (e.g. the Pending Confirmation colour went to all three). A `Tag / Status` variant swap resets the label; set it back, main components first.
- Both screens pages have an orange findings note (Payroll `43212:101817`, PD `41522:806613`); keep them current.

### C. Questions waiting for the user / PM

**C1. ATOM BC** (also on frame `497:110771`)
1. Old table parts (cells, headers, dropdown trigger) in Content Detail Pages and Feedback: COMPASS Table, or keep?
2. Parts without equivalent (Driver Card, Schedule Item 2.0, Trip Form, Section Anchor, `RT-*`, Table Filter Group): keep or rebuild?
3. Date menu with presets (6 Date Selector variants): build a COMPASS business component?
4. Inspection Item: segmented Yes/No "Switch" → COMPASS Segmented, Document Upload → Upload (both change the look)?
5. Filter Bar 3.0: accept the hand-built Date Selector, or add a horizontal variant?
6. Two masters named "Table Filter Dropdown 2.0": merge or rename?
7. "Detail Pages Template - Old": still needed?

**C2. Sub-contractor Driver**
1. The four "(on update | Ignore it)" pages were excluded but hold more screens (Create 82 vs 71, Listing 50 vs 27, Edit 21 vs 12, Status 63 vs 29). **Answered 15 Dec 2026: ignore for good (out of scope).**
2. No design for Change History (MOVE-648 / 1701) or licence image upload (MOVE-1016): design them?
3. Duplicate-mobile copy is old; use the MOVE-2571 copy?
4. Side navbar / menu, listing table and form layout have no business component: rebuild with COMPASS or keep?
5. Closed 1 Dec: "Suspended On / By" on an Active driver is allowed by MOVE-644 test 1.1 (driver was suspended before).
6. MOVE-4464 / 4467 have empty descriptions: include?
7. (1 Dec) Open dropdown / calendar states (13 fields) keep the previous field: build open variants, or keep?
8. (1 Dec) Copy: "Mobile number already exist" → "already exists"? Date format "15 January 2023" or "01 Nov 1993"? Button "Add Additional Licence" or "Add Additional Vocational Licence"? Is "Please enter the vehicle permit type" meant to show while the input already has a value?
9. (1 Dec) Drawer menu vs MOVE-644: some screens offer Approve / Reject / Unsuspend / Edit in statuses where the ticket does not allow them. Fix the sample statuses?
10. (1 Dec) Third drawer block labelled "Traffic Offence Record" lists permit-like values; correct label? "Vocational" → "Vocational Licence"?
11. (1 Dec) Not drawn but in MOVE-644: Change History entry on the drawer, deactivated driver (Deactivated On / By), "unassigned" vehicle.

**C3. Route Point Manager** (orange notes in Figma, KB §3.4)
1. Landing copy: MOVE-967 text (drawn) or MOVE-1332 "Please search or filter to view route points"?
2. Delete on a point in use: disabled button (737 / 738) or "Unable to delete" modal (745, drawn)?
3. Linked Routes as modal (drawn), accordion or links? Route Status values?
4. Keep date filter label "Last Updated On" after the column rename?
5. Copy needed: required fields, image over 2 MB / wrong format, failed save.
6. Edit confirm modal, success copy and landing page come from the old design: keep?
7. "Unable to create duplicate point" toast (MOVE-2868 still Open): confirm; multi-duplicate list / map?
8. Change History: search placeholder; page or drawer tab?
- Not designed until defined: MOVE-936, MOVE-2612; side-nav order from MOVE-2295 not applied. Leftovers: old AM filter bar on `241397` and behind drawers, black modal links, "Linked Routes (15)" vs 12 in the listing, placeholder date-picker months.

**C4. Fleet** (orange boxes in section `Updated`, list in KB §7.5): row actions, side-navigation order, highlight rules, drawer header buttons and Approved On / By, full page, old-screen vs ticket conflicts (safety belt, first aid, payment plan), duplicate-plate and deactivate copy, missing copy, send-from-drawer shortcut, sub-con driver fields. Earlier C4 items (required fields, re-approval, Vehicle Type, highlight count) are answered by the tickets.

**C5. Payroll** (orange note `43212:101817`, KB)
1. Replace Production with the screens page: when?
2. Draw the Breakdown **Collapsed** state and **Allowances · Empty** on screens? (MOVE-4481 says default collapsed; neither is on a screen yet.)
3. Findings to fix after review: summary in Edit 3.1 not synced with Gross header ($3,950 → Deductions $850 / Net $3,100); 3.1 Item fields still dropdown (decision 26 Nov = text input); Mode of Payment still dropdown (MOVE-4482 24 Nov = text input); "(optional)" on Unpaid Leave only in 3.2; filter popover blue border + no Apply; "Item" header cell narrower than the column; 4.1/4.2 toggle label still "Hide allowances breakdown (3)".
4. Older PM items: inline vs collapse, "remains confirmed" typo in MOVE-4482, copy master entries, Mode of Payment options.

**C6. Personal Dashboard** (orange note `41522:806613`, KB)
1. Replace Production section `41091:22331` with the screens page: when?
2. Home A notes: product's "check right screen" example for >2 next leaves does not exist — the pager in A3 is our proposal; does "sticky" mean highlights stay visible on scroll; empty-state copy for Recent Activity / My Next Leave.
3. Apply `PD/Container` to screens? Keep or delete the Claim "Pending Payment" variant (no frame uses it)?
4. Production findings: My Claims Amount column offset 58 px behind drawers (9 frames); modal placeholder copy inconsistent; Leave vs Claims table footer position; two frames without 🟢.

### D. Tools on this Mac (30 Nov)

- **Figma:** `figma-console` MCP, **Local Mode**, several files at once. The user opens the Desktop Bridge plugin in each file; check with `figma_list_open_files`. `figma_execute` takes `fileKey`; screenshots use the **active** file, so `figma_navigate` with `lock: true` first. §3.1 and `CLAUDE.md` still describe the old Southleft / Cloud Mode setup and are out of date on this point.
- Publishing a library is not possible through the plugin.
- **Plugin pitfalls:** pass `timeout` up to 300000; a timed-out script keeps running and blocks later calls, so wait and inspect before retrying (if stuck, ask the user to reopen the plugin). Library imports and some swaps hang for minutes (workaround used 30 Nov: import with the official Figma MCP `use_figma`, KB Sub-con §8.1); a timer inside the script may not fire during an import. Cached ids of imported components can become null after a reconnect. If several `figma-console` servers run, see "Tool setup" in `ATOM_BC_SAFE_MIGRATION.md`.
- Official Figma MCP: usable for reading (`create_session`, `get_metadata`, `get_libraries`) when the bridge is busy.
- **Jira:** worked for an earlier agent (cloud `e42e860c-a0bf-47e3-8f55-c39fb332b7c5`, read-only), but on 30 Nov later in the day the account `ai1@…` only reached the `bluesilosg` Confluence site — Westpoint Jira was NOT granted (same on 1 Dec for this account: only the `bluesilosg` Confluence site). Check `getAccessibleAtlassianResources` first; when Jira is missing, use the ticket summaries in the module KBs and say so. The connector still uses the V1 endpoint, removed on 1 Mar 2027: tell the user to re-add it.
- `node_modules` is absent: run `npm install` before `npx tsc --noEmit`.

### E. Fleet resume point

**30 Nov:** the single `Updated` worksheet is built and checked against the live tickets (`FLEET_KNOWLEDGE.md` §7.3–7.6). **1 Dec:** ATOM BC `Library=COMPASS` switch done and verified (KB §7.7). Remaining: PM / user answers, COMPASS swaps for locally built parts. Notes from 30 Nov – 1 Dec are committed (1 Dec). Rules from the user: UI follows the old screens; if no ATOM BC equivalent, leave it; mark anything to confirm.

### F. Git

- Branch `claude/magical-hamilton-RrDQJ` (default). The cloud session also pushes to its working branch `claude/frontend-duplication-export-ltxm0m`; both were level at `2b26728e` on 16 Dec. Push to both (§2.1).
- **17 Dec:** everything up to the Sub-contractors pilot is committed and pushed to both branches (this commit). Before working, `git fetch` and fast-forward: a cloud session also pushes here.
- Push as GitHub account **sandmanz26** over SSH: host alias `github-sandmanz` in `~/.ssh/config`, key `~/.ssh/id_ed25519_sandmanz` (passphrase; load once per boot with `ssh-add --apple-use-keychain ~/.ssh/id_ed25519_sandmanz`). Remote `origin` = `git@github-sandmanz:wp-digtal/WP_ATOMS.git`. Do NOT use `mrsandmanzz` or HTTPS user `sandmanzz` (403). Check: `ssh -T git@github-sandmanz` → `Hi sandmanz26!`. **17 Dec:** `~/.ssh/config` alias `github-sandmanz` now points to `id_ed25519_sandmanzz` (account sandmanzz, no access → push fails). Push with the sandmanz26 key directly, without touching the user's config: `GIT_SSH_COMMAND="ssh -F /dev/null -o IdentitiesOnly=yes -i ~/.ssh/id_ed25519_sandmanz" git push git@github.com:wp-digtal/WP_ATOMS.git HEAD:<branch>`.

### H. Next agent: pick up here (17 Dec 2026)
1. **Sub-contractors** (`SUBCONTRACTORS_KNOWLEDGE.md` §3–4): waiting for the user's OK on the 6 pilots, then roll out the other 60 screens with `deepMigrate.js` (swap map `scSwap`, navbar `9022:145304`), section by section, each followed by `parityAudit` + key audit + icon diff. Ask about the Edit Image modal icons; remind the user to enable COMPASS / ATOM BC in the file.
2. **Sub-con Driver part 2** (SUBCON KB §8.18): Valid/Expired tag icons, field icon differences, 🎫 marks + memos on ticket-backed frames, final audits to 0.
3. **Route Point Manager:** pair Updated screens with legacy through the side-by-side page, run the same parity fixes, mark the 36 ticket-added screens 🎫, move the 28 worksheet note boxes to Review notes, then the 5 ATOM BC decisions.
Tools: Figma Desktop Bridge in Local Mode (pass `fileKey`); imports through the official Figma MCP `use_figma` (desktop import hangs). Parity routines live in each file's root plugin data and in `tools/figma/routines/`.

### G. Standing rules from this user

- Always write notes: every decision, state and next step goes into the repo docs in the same turn, so another agent can take over at any time (26 Nov, repeated 30 Nov).
- Ask when something is unclear or has no component, instead of guessing.
- **Migration scope (16 Dec):** legacy pages are never edited; our work lives on 1–2 new pages; those pages must match legacy flows exactly (screens, order, states, copy), only DS parts swapped (`MIGRATION_PLAYBOOK.md` §1).
- Keep Figma pages tidy (30 Nov).
- Never put "Claude" or another tool name in Figma version titles or descriptions.
- Publishing a library, committing and pushing need the user's yes.

---

## 0. Read this first: the 15-minute start

1. Read this file top to bottom.
2. Read `CLAUDE.md` (repo root). It is the binding working agreement; the tooling and the nightly routine also read it.
3. Read `knowledge/README.md`, then `knowledge/process/LESSONS_LEARNED.md`. The lessons are the reviewer's preferences and every mistake made so far.
4. Before touching a module, read its KB in `knowledge/modules/` (table in §6).
5. **No Jira access in this session?** Read the tickets from the offline snapshot in `knowledge/jira/` (index: `JIRA_SNAPSHOT_README.md`). Say in your report that you worked from the snapshot and give its date. With Jira access, refresh it with `tools/jira-snapshot.py`.
5. Before touching Figma, read:
   - `knowledge/design-system/COMPONENT_MAP.md` for which component to use;
   - `FIGMA_DESIGN_SYSTEM.md` §4 (web) or `FIGMA_MOBILE_DESIGN_SYSTEM.md` §5 (mobile) for how to build without breaking the bridge.
6. Run `python3 -I tools/check-knowledge.py`. It must print `OK`.

**Language:** the user writes in Bahasa Indonesia (often informal, with typos). **Always reply in Bahasa Indonesia.** Repo docs, commit messages and Figma notes are written in English.

---

## 1. Who is who

| Person | Role | How they show up |
|---|---|---|
| **The user** (roy.technubi@gmail.com; works as "Daniel Roy" in Figma / Jira) | Product designer / design ops. Owns this repo and the Figma working files. | Sends Figma links, screenshots of comments, Jira keys, short instructions in Indonesian. |
| **Daniel** (PM / reviewer) | Leaves Figma comments ("#CR", "#Data", "squeezy", "missing filter"…) | Comments arrive as screenshots from the user. They can be stale or made on the wrong file (see §8). |
| **Denise T.** (product) | Sends product notes that can override tickets (e.g. PD notes of 16 Oct 2026). | Forwarded as screenshots. |
| **Westpoint Digital** (Jira account) | Edits the tickets. | Visible in the Jira changelog. |

The product is **ATOMS / WLA** (White-Label App) by Westpoint: bus operations, HR modules (Leave, Claims, Personal Dashboard, Account Management), Live Tracking, and the mobile Driver / Passenger apps.

---

## 2. What this repo is

- **A front-end-only prototype ("vibe coding") of ATOMS screens.** React 18 + TypeScript + Vite + Ant Design 5. There is no backend; data is in-memory mock data. Package name is `customer-contracts`.
- **The knowledge base for the design work.** Most recent work is in **Figma**, not code. The repo holds the docs, the rules and the record of what was done.
- Code layout: `src/components/<module>/`. Structure reference: `DEVELOPER_GUIDE.md`. Business rules per module: `knowledge/modules/CLAUDE_SESSION_CONTEXT.md`.
  - Modules in code include: `leave`, `hrclaims`, `claims`, `employeeportal` (Personal Dashboard), `personaldashboard`, `roster`, `livetracking`, `driverleave`, `invoice`, `contracts`, `notification`, `sales-module`.

### 2.1 Git rules (from `CLAUDE.md`, do not deviate)

- **Default branch:** `claude/magical-hamilton-RrDQJ`. There is no `main` or `master`.
- **Working branch:** `claude/frontend-duplication-export-ltxm0m`.
- After every commit, push to **both**:
  ```
  git push -u origin HEAD:claude/frontend-duplication-export-ltxm0m
  git push origin HEAD:claude/magical-hamilton-RrDQJ
  ```
- No pull requests unless the user asks.
- Commit trailer used in this project:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: <session url>
  ```
- **Every commit that changes something** carries:
  - a `CHANGELOG.md` entry, newest first under `## [Unreleased]`, with the ticket key and the *why*;
  - a dated row in the `LESSONS_LEARNED.md` log (one lesson per task);
  - a module KB update when frame ids or decisions changed.
- After editing docs: `python3 -I tools/check-knowledge.py`. After editing `COMPONENT_MAP.md`, add `--write`.

### 2.2 Code verification (only when code changes)

1. `npx tsc --noEmit` must be clean.
2. Verify in a browser:
   - start `npx vite --port 5199 --strictPort`;
   - drive it with a throwaway Playwright script, using `chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })`;
   - read the screenshots;
   - delete the script and kill the server.
3. Sweep for dead imports by hand. `noUnusedLocals` is off, so the compiler won't catch them.

---

## 3. Tools and access (what works, what breaks)

### 3.1 Figma: two MCP servers

> Out of date for this Mac: since 26 Nov the bridge is the `figma-console` MCP in Local Mode (§0.1 D). The survival rules below still apply.

| Server | Use it for | Notes |
|---|---|---|
| **Figma Desktop Bridge** (`mcp__Figma_Southleft__*`: `figma_execute`, `figma_capture_screenshot`, `figma_diagnose`, `figma_pair_plugin`) | **All writes and all screenshots.** Renders the user's live document. | **Cloud Mode: one file per pairing.** Always run `figma_diagnose` first and check the "Active file". If it's the wrong file or disconnected, call `figma_pair_plugin` and give the user the 6-character code (expires in 5 min). They open the target file in Figma Desktop → MCP Bridge plugin → ▶ Cloud Mode → enter code → Connect. The user often just says "generate pairing code". |
| **Official Figma MCP** (`mcp__Figma__*`: `get_metadata`, `get_screenshot`, `create_session`) | **Read-only** inspection, especially of big legacy files, or when the bridge is busy. | Call `create_session` with the fileKey first. Its screenshots can be stale; trust the bridge for current state. The REST token of the Southleft server is expired (403), so `figma_get_file_data` does not work. |

**Bridge survival rules.** These are learned the hard way; full list in `CLAUDE.md` and `FIGMA_DESIGN_SYSTEM.md` §4.14.
- **One small step per call:** one frame, one component, 2–3 frames for read-only text dumps.
- Never run `findAll` over a big section. In the PD file, Production has 195 children. Use `findAllWithCriteria({types:['TEXT']})` inside one frame, with `figma.skipInvisibleInstanceChildren = true`.
  - That flag is global and persists between calls. Set it to `false` when you need hidden layers.
- **Fonts:** load once as plain `{family, style}`. Never call `loadFontAsync(t.fontName)` per node; variation settings hang the plugin.
  - PD / AM files use: SF Pro (Regular, Semibold), SF Pro Text Regular, Inter (Regular, Semi Bold, Bold) and 42dot Sans Regular.
- `importComponentByKeyAsync` (library import) times out in the PD file. Clone an instance already in the file, or hand-build and name it `(hand-built, no <X> component found)`.
- **After a timeout, inspect before retrying.** The call often half-applied. Send `return 1` to see whether the bridge is alive.
- **`getNodeByIdAsync` on a node that was deleted from the canvas can hang the bridge** (PD file, 10 Nov 2026). If an id from the docs suddenly hangs, list the section's children by name instead.
- Before bulk edits: `figma.saveVersionHistoryAsync(title, description)`, then tell the user the title. Title format `Before <change> (<date>)`; **never the word "Claude"** in the title or the description (user, 10 Nov 2026). Saved versions can't be renamed via the API.
- Frames in HR / PD files are horizontal auto-layout. Overlays, toasts, tooltips and moved buttons need `layoutPositioning = 'ABSOLUTE'`.

### 3.2 Jira (Atlassian Rovo MCP)

- **30 Nov 2026: access works again from this Mac** (see §0.1 D).
- Site **westpoint**, cloudId **`e42e860c-a0bf-47e3-8f55-c39fb332b7c5`**. `technubi.atlassian.net` does **not** resolve. If unsure, call `getAccessibleAtlassianResources`.
- **Read-only. Never edit, comment on or transition tickets.**
- Ticket edits are mostly Jira reflowing its tables. To see real edits:
  - fetch `getJiraIssue` with `expand: changelog` (the result is saved to a file);
  - run `python3 -I tools/jira-desc-diff.py <file> <YYYY-MM-DD>`, which prints only real description edits.
- Many tickets show "updated" because of Sprint field moves (e.g. 6 Nov 2026 09:32–09:37: Sprint 28 ↔ 30). Those aren't requirement changes.
- **Copy master list** (Lark wiki) is not reachable. Copy that a ticket points to is written in Figma as `{{refer to copy}}` / `{{Refer to copy masterlist}}`; that is the house rule, not a gap.
- Jira attachments return 403. Ask the user for screenshots.

### 3.3 Scheduled routine (nightly Leave Jira watch)

- Scheduled task `trig_018QHwpUxTeLJFzyR8Twr95m` "WLA Leave — nightly Jira watch". It runs at 15:00 UTC (23:00 SGT) and starts a fresh session.
  - It reads the Leave epic MOVE-3410 and builds edits into `src/components/leave/`.
  - Watermark: latest `on:` in `src/components/leave/WhatsNew.tsx`.
- **Known problem (found 10 Nov 2026):** the task has **no connectors attached** (`mcp_connections: []`), and its last run finished in 12 seconds. Its preflight stops when Jira tools are missing, so it most likely does nothing every night.
  - Fix, if the user wants: re-create it from the claude.ai Routines UI with the Atlassian connector attached.
  - This is not fixed yet. Tell the user.

### 3.4 GitHub

- Repo `wp-digtal/wp_atoms` (also written `WP_ATOMS`). There is no `gh` CLI; use `mcp__github__*` tools if ever needed. Normally only `git push` is used.

---

## 4. Design systems: never mix them

| Surface | Design system | Docs |
|---|---|---|
| **Web** (HR modules, Ops, Account Management, Personal Dashboard, Live Tracking web, Fleet rebuild) | **COMPASS** (AntD-based, file `gbSCJ7q9FcMZsZ6d5dbrRN`) + **💎 ATOM – Business Component** library (`ZpEYnJ4POb86CDMAM3BWCG`: Side Navbar, Tab/Tab Group, FilterBar 3.0, HeaderWrapper …) | `FIGMA_DESIGN_SYSTEM.md`, `COMPONENT_MAP.md` §A (rows W01…) |
| **Mobile** (Driver app, Passenger app) | **🔥🛞 Integral** (`sTpe9MCcI0HQJMmzJnXKRl`). Roboto, primary `#17334f`, 390-wide frames, bottom tab bar | `FIGMA_MOBILE_DESIGN_SYSTEM.md`, `COMPONENT_MAP.md` §B (rows M…) |
| **Legacy** (e.g. WLA Fleet file) | Old system (`Page Wireframes` instances) | `COMPONENT_MAP.md` legacy → replacement table |

Component priority when building:
1. Clone a finished Production screen in the same file.
2. Use a local or business component in the file.
3. Use the library component.
4. Hand-build only as a last resort, and name it `(hand-built …)`.

---

## 5. Figma file registry

| File | Key | Where the work is | Status (10 Nov 2026) |
|---|---|---|---|
| 👩🏻‍🚀 Personal Dashboard (HR Module) | `1FCRdGhHru6czP5P6h06kH` | Page `🏭 Production` `23691:148675`. Section **Personal Dashboard** `41091:22331` (the PD build, 51 frames). Section `Old Leave` `29013:27819` holds the Leave-module reference drawers. **Exploration** section `41195:245231` (tab layout V1/V2/V3). | Comment rounds 1 + 2 done 10 Nov; full audit 10 Nov (§7.1). **V1 tabs applied 11 Nov** (46 frames); long arrows replaced by 15 numbered links (§13.5). |
| Account Management – HR Module | `kI1rSu1FAsPpV5K1EI2HvM` | Production 3.1 section `41137:17061`; exploration section `41137:62068`; 3.6 Deactivated drawer `41138:99426` | Full audit done 9 Nov. **V1 tabs applied 11 Nov** (31 frames, §16.1.1). PM questions open (MOVE-4458 / 4451). |
| 👩🏻‍🚀 Claim (HR Module) | `Gp7MfEP0XEv8YqZ9q474sj` | `🏭 Production` section `29013:27819` | Built and reviewed (Oct). |
| 👩🏻‍🚀 Leave – HR Module | `VYGulw8yaudo3FRAWh4sEh` | Real Leave epic screens | Reference. |
| 🛞📱 Mobile Apps Design | `IICHGFDHLhKCvE5vMzFokS` | Driver app (Leave, Claims, Account/Profile); Passenger app (Bus Booking `8763:16472`, reference `1643:2000`) | Bus Booking PM rounds 3–6 done (11 Nov: 3.4b moved next to 3.4; trip-card exploration section `8915:20266` V1/V2/V3, Trip Summary per ticket `8926:21322`, and stepper exploration `8926:21800` V1/V2/V3. **12 Nov: PM picked stepper V3, now applied to all 12 Production form frames**; the trip-card exploration was tidied (Sub-total per ticket). Trip card + Trip Summary still wait for a PM pick; counter outside, Submit, alignment, label consistency; 10 Nov: Next button, no price on step 1, even stepper, Add-ons field, time picker, price on 3.1, collapsed 3.4 + 3.4b, ticket edits); Driver profile ideation done. |
| Live Tracking 2.0 – Ops Module | `XKD77FPEWx0wfQxxCWelfM` | Section `39646:74664` (web tracking links) | **Not started:** convert from mobile DS to COMPASS (asked 9 Nov). Needs pairing on that file. |
| 🚍 WLA: Operations – Fleet | `0wGJrFQ9M5p24utxxvlMY5` | Legacy. Only page `✏️ MOVE-600 Create Vehicle` has real UI; the other ticket pages are copied Sub-contractor placeholders. | Studied read-only 10 Nov. **26 Nov: COMPASS side-by-side page `12014:293731` + pattern components built; swap 61/71 (§0.1, `FLEET_KNOWLEDGE.md` §6).** |
| 🧭 COMPASS DS 2.0 | `gbSCJ7q9FcMZsZ6d5dbrRN` | Library | Read-only reference. |
| 🚏 WLA: Operations – Route Point Manager | `qXIP07mlgJiPFHHmfeONIv` | Page `🧭 Route Point Manager — COMPASS side by side`; worksheet `Updated` `14724:113616` | 30 Nov: ticket flows covered, 67 screens; questions open (§0.1 C3). |
| 🧑🏻‍✈️ WLA: Operations – Sub Contrator Driver | `9gotNmv8gyNrMbzabQYWjV` | Consolidated page `12546:1325923` | 30 Nov: 125 screens collected; new-component copy not started (§0.1 B2). |
| 💎 ATOM – Business Component | `ZpEYnJ4POb86CDMAM3BWCG` | Library, page `💎 Business Components` | **Edited 24-30 Nov**: `Library=Old\|COMPASS` variants; not yet published (§0.1 B1). |
| 🔥🛞 Integral (mobile DS) | `sTpe9MCcI0HQJMmzJnXKRl` | Library | Read-only reference. |

Node ids go stale when people move or delete frames. **Resolve the user's link and list children before trusting an id from the docs.**

---

## 6. Module status board

| Module | Epic | KB file | Where | State and next step |
|---|---|---|---|---|
| **Personal Dashboard (web)** | MOVE-3412 | `PERSONAL_DASHBOARD_KNOWLEDGE.md` (§10 playbook, §13 comment rounds, §13.3 audit) | PD Figma section `41091:22331`; code `src/components/employeeportal/` | Audit 10 Nov found the items in §7.1. V1 tabs + numbered flow links done 11 Nov (§13.5). 12 Nov: draft business components page `41116:149163` bound to COMPASS. **15 Nov: rebuilt per the user's definition: `PD/Table` (9), `PD/Container`, `PD/Drawer` (25) in sections** (KB §9) (`COMPASS_TOKENS_KNOWLEDGE.md`); text styles and radius 24/12 wait for the user. **Next:** the user decides which remaining audit findings to fix. Pay Slip tickets (3953/3954) are empty, so there is nothing to design. |
| Personal Dashboard (mobile ideation) | — | same KB §11 | Mobile Apps Design | Style 2 chosen; review rounds done. |
| **Account Management** | MOVE-4449 | `ACCOUNT_MANAGEMENT_KNOWLEDGE.md` §15–16 | AM file | Audited 9 Nov. Open PM questions: MOVE-4458 (tab label, sort, Before/After format) and MOVE-4451. |
| **HR Claims (web)** | MOVE-4021 | `CLAIMS_KNOWLEDGE.md` (**§6 = current file layout + fast path**), `CLAUDE_SESSION_CONTEXT.md` §9 | Claim file + `src/components/hrclaims/` | 10 Nov: empty-state comment solved, Remarks / Others ticket edits applied in Figma and code. Open: submit-success frame, disabled + tooltip example, highlight-active (ask first; the user removed some by hand). **Different module from PD Claims, never mix them.** |
| **HR Leave (web)** | MOVE-3410 | `CLAUDE_SESSION_CONTEXT.md`, `src/components/leave/WhatsNew.tsx` | Code + Leave file | Maintained by the nightly routine (see §3.3 problem). |
| Driver app Leave / Claims / Profile | MOVE-4113 | `DRIVER_LEAVE_KNOWLEDGE.md`, `CLAIMS_KNOWLEDGE.md` | Mobile Apps Design | Built. |
| Route Point Manager (web, Operations) | MOVE-131 | `ROUTE_POINT_MANAGER_KNOWLEDGE.md` | Figma `qXIP07mlgJiPFHHmfeONIv`, worksheet `Updated` | 30 Nov: all clearly defined ticket flows covered (KB §3), 67 screens. Next: apply PM answers (§0.1 C3). |
| Sub-contractor Driver (web, Operations) | MOVE-127 | `SUBCON_DRIVER_KNOWLEDGE.md` | Figma `9gotNmv8gyNrMbzabQYWjV` | 1 Dec: new-component page has headers, filter rows, form fields and details drawer; modals, toasts, table next (§0.1 B2). |
| ATOM Business Component migration | — | `ATOM_BUSINESS_COMPONENT_AUDIT.md`, `ATOM_BC_SAFE_MIGRATION.md` | Figma `ZpEYnJ4POb86CDMAM3BWCG` | 30 Nov: all variants built, unpublished (§0.1 B1). |
| Passenger app Bus Booking | MOVE-1963 (4569/4581/4582) | `BUS_BOOKING_KNOWLEDGE.md` | Mobile Apps Design `8763:16472` | Round 3 done 10 Nov (🟢 frames). 12 Nov: stepper V3 rolled out; the ticket check found gaps (3.1 price format, missing toasters, copy), which were reported and are waiting on the user (KB round 8). Open: add-ons ticket conflict, Refund Policy + offline banner not designed. |
| Live Tracking 2.0 | MOVE-3676 (FMS MOVE-1685) | `LIVE_TRACKING_KNOWLEDGE.md` | Live Tracking file + `src/components/livetracking/` | Code done; Figma COMPASS conversion pending. |
| **Fleet** | MOVE-125 (+ CR MOVE-2543) | `FLEET_KNOWLEDGE.md` | Fleet file | 26 Nov: COMPASS side-by-side page `12014:293731`, phases 1–3 done (Listing, Details, Create, Update, Fleet Status, Change History; KB §6–§6.2); pattern components section `12022:591644` built (KB §6.3); swap of NEW frames to instances 61 / 71 done; 10 section-5 frames left (KB §6.3 lists ids and the stored routines). Old Figma predates MOVE-797 (listing) and MOVE-2554 (one-page form). |
| Roster | MOVE-3608 | `CLAUDE.md` Roster section | Code: `Roster4Page.tsx` is the PRD one | Stable. |

---

## 7. Open items (keep this list honest)

### 7.1 Personal Dashboard audit, 10 Nov 2026

**Fixed on 10 Nov (user picked #4, #5, #7, #9, #10, the ones that could mislead devs about logic):** see `PERSONAL_DASHBOARD_KNOWLEDGE.md` §13.4. Fixing #10 also fixed #1 ("31 Sep"). **Still open:** #2, #3, #6, #8, #11, #12, #13.

The user asked to re-check every screen against the tickets. Details are in `PERSONAL_DASHBOARD_KNOWLEDGE.md` §13.3. Short list:

**Bugs on the canvas**
1. Leave Balances shows "1 Sep 2026 – **31 Sep** 2026" (Custom Leave Type). The date is invalid, and it appears on every Leave page frame.
2. Cancelled leave drawer `41092:465601` has a leftover "1 month ago" under Reason for Cancellation.
3. Reject Leave, reason filled `41114:124024`: the label reads "Days Used"; everywhere else it is "Used".
4. Apply Leave Medical Leave `41195:181488` (made 10 Nov) shows Available **14** / Balance 12. The balances table says Medical has 9 left, so it should be 9 / 2 / 7.
5. Approved leave 18–22 Oct (`41092:457308`) is not in the Leave Applications table, and Annual "Used 3" doesn't include it.
6. Submit Claim filled (Toll 3 Oct, $3.50, SBS9012C, WP 7) doesn't match the resulting claim CL20260016 (19 Oct, $2.60, SBS5678B, WP 3).
7. Docs notes still say "Approvals keeps Remarks" (`41108:314352`). MOVE-3943's 6 Nov edit removed Remarks from both tables.
8. 18 `Docs/Notes` instances still carry the component's default date "24/04/2024".

**Missing coverage**
9. **"Claim Details (own) – Pending Payment, Cancel disabled + tooltip" (`41092:312075`) is gone from the canvas**, together with its flow label and change note. It existed on 10 Nov morning. Was it deleted on purpose? MOVE-3958 requires the disabled + tooltip state.
10. No example of a leave type with more than one validity period in the year (MOVE-3948 3.3: "1 validity period = 1 sub-row").
11. No empty state for the own Leave Applications table, nor for the My Claims / Claims Approvals tables. The tickets give no copy; it's a house-standard gap.

**Style inconsistencies**
12. The claim drawer's Cancel is red / danger; the leave drawer's Cancel is a grey secondary. Both tickets say "secondary CTA".
13. Claims tables write dates with a leading zero ("05 Oct 2026"); Leave and drawers write "5 Oct 2026".

**Decisions pending (from the user / product)**
- Tab layout: V1, V2 or V3 (exploration section `41195:245231`). Production currently has the CTA in the page header (V2 style) but the tabs still stretch.
- Orange notes `41116:147347` and `41116:147362`:
  - approver cards on Home;
  - whether a pending leave counts as My Next Leave;
  - empty-state copy;
  - the pay slip "Generated on" line;
  - the Time Off End Date lock.

**Confirmed OK in the audit:**
- Remarks removed from Approvals (MOVE-3943 6 Nov edit).
- Submit Claim CTA in the page header.
- Upload standard on Apply Leave and Submit Claim.
- Every filter popover has the ticket's fields.
- Leave Approvals empty-state copy matches MOVE-3948 exactly.
- Balance drawer has View Change History and no Edit.
- Approve / Reject disabled + tooltip states.
- Confirm stays disabled until a required reason is entered.
- 5 / page (Leave) and 10 / page (Claims).
- Tabs only for approvers.

### 7.2 Other modules

- **Fleet:** rebuild in progress since 26 Nov; remaining swap + open PM questions in §0.1 and `FLEET_KNOWLEDGE.md` §6.3.
- **Live Tracking:** COMPASS conversion of section `39646:74664` not started.
- **AM:** PM questions on MOVE-4458 and MOVE-4451 (`CHANGELOG.md` Open items).
- **Nightly routine:** no Jira connector (§3.3).
- `CHANGELOG.md` has further "Open items" sections per module. Search for "Open item".

---

## 8. How the user wants work done (consolidated standing rules)

All of these come from the user and are binding. Sources: `CLAUDE.md` and `LESSONS_LEARNED.md`.

1. **Figma work means Figma deliverables.**
   - When the user gives a Figma link or says "kerjakan di figma", do the work in Figma, with no code substitute.
   - If the bridge isn't on that file, give a pairing code first and wait.
2. **Learn = write it down.** "pelajari / simpan / ingat" means write it into a repo `.md` in the same turn, then commit and push. Session memory doesn't count.
3. **Every task ends with a lesson** in `LESSONS_LEARNED.md` (dated log row, newest first).
4. **Change notes on every revision round.** **Since 10 Nov 2026 (user): mark every updated frame with a 🟢 prefix in its name, and use a GREEN note** (fill rgb(.9,.97,.92), stroke rgb(.13,.64,.35), plugin data `note=green`), so product can spot updates. The team deleted the earlier yellow notes after reading them, so don't recreate old notes. Yellow-note spec, kept for reference: Put a yellow `📝 Change note` frame directly under every changed or added frame, at y = frame bottom + 24.
   - Style: fill rgb(1, .957, .8), stroke rgb(.98, .68, .08), 2px, radius 10, padding 14/18, width 1440.
   - Text: Inter Semi Bold 20 title, Inter Regular 18 body.
   - Set plugin data `note=1`.
   - If a note already exists, append a dated block to it instead of stacking a second one. Also check for older notes that have no plugin data.
5. **Update flow labels and frame names** to match any change.
6. **End every round with a table** in Indonesian: what was updated, which frame, what changed. Also list comments that were already done and so ignored.
7. **Comments can be stale or on the wrong file.**
   - Check each comment against the current ticket and the current frame.
   - Done already → ignore it and report it.
   - New ticket edit → build it.
   - Valid miss → fix it.
8. **Re-read the tickets every time** (changelog diff, §3.2). Check related screens: a text or field change usually touches the page behind every drawer and modal too (e.g. 20 frames, not 4).
9. **Know what is standard.** House patterns:
   - upload stack = label + `Upload / Button` + "Maximum file size / Accepted file types" + uploaded-file card;
   - filter popovers;
   - page-level CTA in the page header;
   - drawers on a 40% overlay;
   - `{{refer to copy}}` for copy;
   - every filtered table gets a "filter open" frame;
   - every status gets its drawer state.
   If unsure, ask.
10. **"Same as module X" means clone X**, then remove what this context doesn't allow.
11. **Exploration goes in its own section**, with 2–3 variations, a pro/con note on each, and production left unchanged until the user picks.
12. **Save a restore point before bulk edits** and tell the user its title.
13. **Don't build a substitute and offer the real thing "next".** Ask instead.
14. **Every revision is standardised across all frames** that use the element, not just the one commented on.

Reviewer (Daniel) preferences are in `LESSONS_LEARNED.md` → "Review preferences". Examples:
- don't repeat information;
- drop squeezy columns;
- tabs hug their labels when there are only two short tabs;
- CTA outside the tabs;
- show the example state, not just the field.

---

## 9. Playbooks

### 9.1 Figma comment round (most common request)
1. `figma_diagnose`. If needed, `figma_pair_plugin` and give the code.
2. Read the module KB plus the latest tickets (diff since the last round).
3. Triage each comment: done / new edit / valid miss / unclear → ask.
4. Save a restore point.
5. Edit one frame per call, then screenshot and verify.
6. Apply the same change to every related frame.
7. Add change notes; update labels and names.
8. Update the KB section, `CHANGELOG.md` and the lesson; run the checker; commit; push both branches.
9. Report to the user in Indonesian with a table.

### 9.2 Ticket-vs-Figma audit
1. JQL `parent = <EPIC>`. For every ticket updated since the last audit, run the changelog diff.
2. Save the current descriptions (`getJiraIssue`, markdown) and make a requirement checklist.
3. List the section's frames by name (no deep `findAll`).
4. Dump the visible texts per frame, 2–3 frames per call, and check data consistency across frames.
5. Screenshot anything doubtful. Hidden layers inside instances can show up in text dumps (false positives).
6. Report findings grouped as bugs / missing / inconsistent / pending decisions. Fix only after the user agrees, unless the error is your own.

### 9.3 New module from a legacy file (e.g. Fleet)
- Study read-only first and write the KB.
- Send a plan.
- Build on a new page with COMPASS + ATOM components, one flow row at a time, following the `code-to-figma` skill's coverage checklist.

### 9.4 Code change
- Apply ticket edits to code first, then to Figma.
- Follow `CLAUDE.md` verification (§2.2).

---

## 10. Skills in this repo

- `.claude/skills/code-to-figma/SKILL.md`: the user's standard for pushing code or HTML into Figma. Covers:
  - coverage checklist;
  - layout as rows per flow, with captions and arrows;
  - docs and the report.
- `.claude/skills/figma-fidelity/SKILL.md`: checklist for building, editing or auditing against Figma. "Apply pattern X" means a full structural match, not a spacing tweak.

---

## 11. Glossary

| Term | Meaning |
|---|---|
| PD | Personal Dashboard: the employee's own Leave, Claims and Pay Slip area (MOVE-3412). |
| AM | Account Management (MOVE-4449). Replaces the old "staff" module. |
| HR module | The HR-side Leave / Claims modules (HR staff act on employees). Not PD. |
| Approver | An employee listed as someone's leave or claims approver. Only approvers see the "Approvals" tabs in PD. |
| COMPASS | Westpoint's AntD-based web design system. |
| ATOM Business Component | Shared web business components (nav, header, filter bar, tabs). |
| Integral | The mobile apps' design system. |
| Bridge / pairing | The Figma Desktop Bridge plugin connection (§3.1). |
| Restore point | A named Figma version made via `saveVersionHistoryAsync`. |
| `{{refer to copy}}` | Placeholder for copy owned by the Lark copy master list. |
| CR | Change request (ticket prefix, or a "#CR" comment). |
| KIV | "Keep in view": deferred, not to build. |
| MVP2 | Out of current scope. |

---

## 12. End-of-session checklist

- [ ] Figma changes verified by screenshot; change notes added; labels and names updated.
- [ ] Module KB updated (frame ids, decisions, open questions).
- [ ] `CHANGELOG.md` entry (ticket key + why).
- [ ] `LESSONS_LEARNED.md` log row.
- [ ] **This file updated** (status board §6, open items §7, file registry §5).
- [ ] `python3 -I tools/check-knowledge.py` → OK.
- [ ] Commit, then push to both branches.
- [ ] Reply in Indonesian with a summary table.
