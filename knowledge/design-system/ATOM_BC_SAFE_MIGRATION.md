# ATOM Business Component → COMPASS: safe migration method (30 Nov 2026)

File `ZpEYnJ4POb86CDMAM3BWCG` ("💎 ATOM - Business Component"). Status of each component lives in `ATOM_BUSINESS_COMPONENT_AUDIT.md`; this file is the **method** to follow.

**Goal (user, 30 Nov 2026):** the business components must be built from COMPASS (the new DS). Some still use the old ATOM DS. Never break existing screens while migrating, so the old build stays and a COMPASS build is added next to it.

**Naming decision (user, 30 Nov 2026):** use the existing property `Library` with values `Old` and `COMPASS` (not "Old Version / New Version"). Example: set `Style = Pop Up A / Pop Up B` becomes `Style=Pop Up A, Library=Old`, `Style=Pop Up B, Library=Old`, `Style=Pop Up A, Library=COMPASS`, `Style=Pop Up B, Library=COMPASS`. `Library=COMPASS` is what the user calls "version 2.0 / New".

## The rules

1. **Never edit the old variant's content.** Existing instances in other files must look and behave the same after the migration.
2. **Detect first, by key, not by name.** Names lie ("Tag / Status" exists in 5 libraries). For each top-level library instance, compare `mainComponent.parent.key` (component set key) with the COMPASS keys from `search_design_system` restricted to the COMPASS library. Classify: ✅ all COMPASS · 🟡 mixed · ⚠️ no COMPASS · ℹ️ only local BCs or hand-drawn (inherits from its parts).
3. **Only components with ⚠️ or 🟡 get a COMPASS variant.** ✅ components are left alone.
4. **Add the `Library` property once per set**, then rename every existing variant to `…, Library=Old`. Do it in two steps: create the variants, then name them (a stray "=" inside a frame name before `createComponentFromNode` / `combineAsVariants` breaks the variant parse).
5. **Clone each Old variant** under it as `…, Library=COMPASS`, then swap its sub-instances with `swapComponent`, matching by variant name first, then by best-matching property set. Overrides survive the swap.
6. **Order: bottom-up.** Convert atomic parts first (Content Cell, Tab Item…), then components built from them (Group Content Cell, Tab Group…), then composites (HeaderWrapper, Filter Bar, Drawers Template…). A composite that nests a local BC must nest that BC's `Library=COMPASS` variant.
7. **Duplicates:** if two masters share a name (Tab Item, Tab Group, Table Filter Dropdown 2.0), migrate both and note it; do not merge them in this task.
8. **No COMPASS equivalent?** Detach top-level old `Text` / `Sub-header` to plain text; leave nested ones; hand-built parts get COMPASS variables bound; name anything hand-made `(hand-built …)`. Record every case in the audit.
9. **Status tags:** COMPASS `Tag / Status` has only Success / Processing / Error / Warning / Default. Mapping: Active→Success, Suspended→Warning, Pending Approval→Processing, Pending Information→Default, Deactivated→Error. Keep the tag text. Pair layers by **layer path**, not list order.
10. **Info box per component** next to it (red ⚠️ / yellow 🟡 / blue ℹ️ / green ✅ "Library=COMPASS variant added"). Update or delete the box after each swap by re-running the key check.

## Safety procedure (every batch)

1. `figma_diagnose`; confirm the file is the ATOM BC file.
2. `figma.saveVersionHistoryAsync('Before ATOM BC migration <batch> (<date>)', …)`. No AI or tool name in the title. Tell the user the title.
3. One component set per call (heavy swaps freeze the bridge). Import COMPASS sets once: `importComponentSetByKeyAsync` takes ~50 s the first time, ~1 s after. Cached ids are in `figma.root` plugin data `compassSets`.
4. After each component: screenshot Old vs COMPASS side by side; check that Old is untouched (same child count, same instance keys as before).
5. After a timeout, inspect before retrying (half-applied swaps leave duplicates).
6. Write the result into the audit, `HANDOFF.md` §0.1 and `CHANGELOG.md` in the same turn.

## When to switch the library over

A screen moves to the COMPASS variant only when the screen's owner chooses (swap the instance's `Library` property). Remove `Library=Old` variants only after no file uses them, and only with the user's approval.

## Progress

- Done (24–25 Nov): Atomic zone, 13 components (see audit).
- Done (30 Nov): Content Cell (see audit).
- Done (30 Nov, round 2): Group Content Cell link, BusCom-HeaderWrapper, Table Filter Dropdown 2.0, Sales/Row Content (audit 'Round 2' has ids and the pending parts).
- Done (30 Nov, round 3): BusCom-Detail Header Content, Table Filter with Buttons 2.0.
- Done (30 Nov, round 4): GPS Tracking (RightOutlined icons pending an import).
- (Superseded by round 5) Next was: Filter Bar 3.0 (needs 'Table Filter with Buttons/Icons Only/False/Main/Route/Operations' `b6864cc5` first), Date Selector, then `443:73991` Detail Pages & Drawers, `443:73992` Operations; and the pending parts of round 2.

- Done (30 Nov, round 5): all remaining components have `Library` variants; open items in audit "Round 5".

## Round 5 routines and lessons

Root plugin data: `atomAddVariants(id)` (adds Old/COMPASS to a set, or turns a component into a set), `atomMigrate2(root)` (swap old top-level parts, switch local BCs, detach old Text, restore texts), `atomRestoreDeep(pairs)` (copy nested props, visibility, text from Old twin). Imported ids in `compassExtra`.

20. Pass `timeout` up to 300000 to `figma_execute`; a timed-out script keeps running, so inspect before retrying.
21. A cached id of an imported but unused remote component can return null after the plugin reconnects: re-import by key.
22. Underscore-prefixed COMPASS parts are not published; take them from a nested instance of the parent component.
23. Swapping a dropdown `Form Item` (Type=Select) can take minutes; swap one, then clone it for the others.
24. Same name does not mean same job: old "Switch" is a segmented control, old DatePicker has a preset menu, remote "Date Selector" differs in layout from the local one. Screenshot before accepting a swap.

## Tool setup (learned 30 Nov)

Several `figma-console-mcp` servers (one per Claude session) can listen on ports 9223-9232; the plugin connected to a stale server on IPv6 while this session's server listened on IPv4, so `figma_list_open_files` stayed empty. Fix: stop stale `figma-console-mcp` node processes, reopen the plugin. Screenshots use the *active* file: `figma_navigate` (lock) to the ATOM BC file first.

## Reusable routines (stored in the ATOM BC file's root plugin data)

Run with `(new Function('root','figma','return (async()=>{'+figma.root.getPluginData(NAME)+'})()'))(root,figma)` (plain `new Function` + async IIFE; the `AsyncFunction` constructor is not available).
- `atomSwapLib`: for every top-level instance (id not starting with `I`) in `root`, swap old library sets to COMPASS by key prefix (map inside; Tag / Status mapped by the status table). Uses cached COMPASS nodes first (`compassSets`, `compassIcons`, `compassExtra`), imports only when missing, with a 90 s timeout. Add entries to its `MAP` as keys are found. Returns what it swapped and what it skipped (skipped = no mapping yet).
- `atomRestoreLib2`: `pairs=[[oldVariantId,newVariantId],…]`. Copies text, text fills (colours such as red Delete) and visibility of nested instances from the Old twin to the COMPASS variant by node order. **Run it after every `setProperties({Library:'COMPASS'})`** on a local instance.

## More rules learned (30 Nov)

11. **Switching `Library` on a nested local instance resets the overrides of the instances inside it** (they become different nodes). Re-apply from the Old twin (`atomRestoreLib2`) and compare screenshots.
12. **Clone variants, never edit Old; place the COMPASS clones in the same grid, shifted down, and resize the set** (layoutMode NONE does not grow by itself). The set does not need a layout change.
13. **A timed-out call can still finish in Figma**: take the screenshot after the plugin answers `return 1`, not right after the timeout.
14. **A library import that hangs blocks later imports** until the plugin reconnects. Prefer components already in the file (cached ids), import in separate small calls with a timeout, and never batch imports in a long loop.
15. **Compare structure, not names:** old and COMPASS sets can share a name and differ only in key (`Button` `da2f6b04` vs `300259f9`). Look up the COMPASS key in the COMPASS file.
16. After swapping, check **visibility bindings** of the COMPASS variants against the Old twin (found missing in `BusCom-Header Text`).

## Per-component recipe (fast path, 30 Nov)

1. Inventory top-level instances by set key (`id` not starting with `I`): which are old (not COMPASS key), which local BCs already have `Library=COMPASS`.
2. Add `Library` variants (rename to `…, Library=Old`; clone as `…, Library=COMPASS`, shift down, resize set).
3. Run `atomSwapLib` on each COMPASS variant (add new old→COMPASS keys to its `MAP` first; cached targets only if imports hang).
4. Local nested BCs: `setProperties({Library:'COMPASS'})`, then `atomRestoreLib2` with `[oldId,newId]` pairs.
5. Detach old `Text` instances that have no COMPASS equivalent (top-level only).
6. Screenshot Old vs COMPASS; check Old keys unchanged; update the info box; write audit row, HANDOFF, CHANGELOG, lessons.

17. **Pure-local composites are the fast case** (no imports): clone variants, `setProperties({Library:'COMPASS'})` on each local instance, `atomRestoreLib2`, screenshot. Do these first; leave composites that need old remote parts (Filter Bar, Detail Pages, Operations) for when imports work.
18. The restore routine pairs nested instances by node order; when the structure differs (`mism` > 0 in its result) check that instance by eye and fix the few differences by name (colour, visibility).
19. **Imports can stay stuck for the whole session** (an icon import still timed out hours later). Do not retry in a loop: do the import-free part, record the COMPASS key and node id in the audit, and finish the swap in a session where the plugin was just reconnected (first call of the session: import all needed keys one by one, then swap).
