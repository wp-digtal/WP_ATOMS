# How the product team documents a module in Figma

Framework for writing and reading design documentation. Learned from the Employees (HR module) file on 1 Dec 2026. Use it when documenting screens, when preparing a hand-off to developers, or when checking a design against what the product reviewer expects.

## 1. Source and limits

| Item | Value |
|---|---|
| File | `👩🏻‍🚀 Employees (HR Module)`, key `HwO8RbO9iUdDxFd9indHTz` |
| Page / section | `🏭 Production` `23691:148675`, section `Production` `29013:27819` |
| Read | Canvas documentation (14 big titles, 24 flow labels, 94 note cards, 4 state sub-sections, pasted reference tables) and about 150 comment entries (newest three pages), read-only |
| Not read | Older comments, images attached to comments, other pages (`Table`, `Wireframes`), Jira tickets |

Statements marked **(inferred)** are our reading of the pattern, not something the team wrote down. Confirm before treating them as rules.

## 2. Documentation lives in four layers

| Layer | Carries | Answers |
|---|---|---|
| **1. Canvas structure** | Big titles, flow labels, layout, connectors | What exists and in which order |
| **2. Behaviour notes** | `Docs/Notes` cards beside the screens | How each field, section and action behaves |
| **3. State evidence** | State sub-sections, small state frames, modals, reference tables | What it looks like in every condition |
| **4. Comments** | Review requests, proposals, notes to developers | Why it changed and what is still open |

## 3. Canvas structure

### 3.1 Components used

| Component | Variants | Used for |
|---|---|---|
| `Docs/Big Title` | Size: Super Big / Big / Medium / Small (file uses Small) | One per feature or page: "Employee Listing", "Create Contract" |
| `Docs/Flow Label` | Size, IsState (file uses Small, False) | One per screen or modal inside a group |
| `Docs/Notes` | Size: Big / Small; Type: Code / Flow / Important (file uses Small, Flow) | One behaviour rule block |

All three are library components (remote). `Docs/Notes` also holds a date layer that is hidden by default.

### 3.2 Reading order

- Groups run **left to right** along a user's journey, and **top to bottom** by object: employee (listing → create → edit draft → actions), then employee details and complete hiring, then contracts (create → actions), then contract details → edit → addendum.
- The big title sits above its group; the flow label sits above each frame.
- Notes sit **next to the part they describe**, in a column, roughly level with that part. A blue arrow connects them when they are far apart.
- A `✅` prefix on some big titles marks groups that others do not have, for example "✅ Create Employee" against "Complete Hiring" **(inferred: reviewed or ready; confirm)**.

### 3.3 Flow label wording

| Pattern | Example |
|---|---|
| `Context --> Step` | `Create Contract --> Default Visible Fields`, `Contract Action --> Mark as Sent` |
| State condition | `Employee status = draft`, `When contract declined` |
| Lifecycle | `When contract accepted --> confirmed --> superseded` |
| Difference pointer | `Same as details page for new contract, EXCEPT:` |

The contract create flow is shown as a set of four: **default visible fields → all conditional fields → filled form → result**. Use the same set for any form with conditional fields.

## 4. Behaviour notes

### 4.1 Anatomy

```
⚡  <Subject: exact field, section or action name>
<rule>
<condition --> result>
```

- One subject per card; the subject is copied from the UI label.
- Short fragments, not sentences. Median body about 100 characters, longest about 460. Bullet lists are common.
- Operators: `-->` (then / shows), `=` (equals), `=/=` (not equal), `≤`.
- Values in quotes (`‘-’`, `“pending information”`), status values in lower case.
- `(if any)`, `else`, `Note:` mark edge cases. A bracket names the section a field lives in: `Probation end date [employment details]`.
- Slash lists group values: `accepted / active / ending`.

### 4.2 Colour

| Colour | Count | Meaning |
|---|---|---|
| Blue `#4384FE` | 87 | Normal behaviour note |
| Orange `#FE6843` | 3 | A card that adds a requirement the standard component may not cover (extra option, multiple upload, extra choice for expiry date) **(inferred)** |
| Blue `#1677FF` | 4 | Same role as blue; a different fill on addendum and probation cards **(inferred: later additions)** |

Orange and the second blue are fill overrides on the `Flow` variant, not the `Important` variant. In our own worksheets orange `Docs/Notes` means an open question (see `PERSONAL_DASHBOARD_KNOWLEDGE.md`).

## 5. What gets documented: the catalogue

Walk through this list for every screen. Each row has a ready pattern.

| # | Topic | Pattern | Real example (shortened) |
|---|---|---|---|
| 1 | **Conditional display** | `If <field> = <value> --> show / hide / disable <fields>` | `Select no --> other fields hidden` |
| 2 | **Conditional required** | `If X = Y --> fields required; if X =/= Y --> optional`, then list the fields | Passport fields depend on employment eligibility |
| 3 | **Input limits** | `Must be future date`, `> contract start date`, `increments of 0.5, min 0.5, max 7` | Date rules relative to another date |
| 4 | **Format and validation** | State what is and is not validated | `Mobile number: no need to validate any format`; `Email: validate email format` |
| 5 | **Files** | type, size, count, hover and delete behaviour | `On hover --> view option to delete` |
| 6 | **Defaults** | `Default <value>`; `Default collapsed`; `default status = draft` | Status after create |
| 7 | **Auto-filled and read-only** | `Disable with auto-filled input if ...`; list the read-only fields | End date from start date + period |
| 8 | **Option lists** | `Options: a / b / c` plus what is excluded and why | `unlike extend contract, no ‘contract expired’ option` |
| 9 | **Repeatable rows** | default rows, add / delete rules, minimum, when "add" is disabled | `Require min 1 data, so default shows 1 row, unable to delete` |
| 10 | **Action availability** | `<Action> --> enabled only when <status>`; name the main CTA, or `NO MAIN CTA` | One card per status group |
| 11 | **Action side effects** | what the save changes elsewhere, automatic transitions | `Auto-unsuspended after end date`, `overrides contract end date` |
| 12 | **Display mapping** | `Main text --> A; Sub-text 1 --> B; Sub-text 2 --> C if any` | Table and detail cells |
| 13 | **Multiple values** | `show most recent, hide rest under “+n”`, or comma separated; maximum shown | Eligible leave types: up to 3, then `+x` |
| 14 | **Missing values** | `display ‘-’` | `Fields with no input --> ‘-’` |
| 15 | **Derived and cross-module data** | source, qualifying statuses, where a link opens | `Pull info from leave module ... opens in a new tab` |
| 16 | **Counting rules** | exact filter per highlight card | `Draft Employees --> count status = draft` |
| 17 | **Permissions** | `When user permission is “<name>”` with a frame of what that user sees | "You do not have access to view this information" |
| 18 | **Empty and not-required states** | frame per case: `No dependants have been added`, `Not Required` | Slot frames beside the section |
| 19 | **Tags** | when a tag appears, colour, whether save is still allowed | `expired` tag, still able to save |
| 20 | **Reuse** | `Similar to <form>: same layout, fields, validation` | Edit forms |
| 21 | **Difference only** | `Same as X, EXCEPT:` then **Additional fields**, **Omitted fields**, **Read-only fields**, **Default input** | Addendum vs new contract |

## 6. State evidence

- **State sub-section** (dark background, one per complex block: dependants, work pass, driver profile, assets): the same section drawn once per condition, stacked top to bottom, each with its note on the right. Order: nothing selected / no → yes → default rows → special values → filled.
- **Small state frames** beside the main screen for empty, not-required and no-access variants.
- **Action groups:** one flow label plus the confirmation modal per action; notes under the modal explain each modal field.
- **Copy placeholders:** modal title and body may read `{{refer to copy}}`; the real text is kept outside the frame **(inferred: in the ticket)**.
- **Reference tables pasted as images** next to the flow they govern:

| Table | Columns |
|---|---|
| Status model (employee, contract, probation) | Status · Status tag colour · Trigger(s) · Remarks |
| Action matrix | Contract status · Probation status · Primary CTA · Action dropdown (red = disabled) · Description of state |

## 7. Comments: the review loop

Comments are pinned on the exact spot and are part of the documentation.

| Type | Typical wording |
|---|---|
| Missing field or information | "missing field: date of birth, add as first field, before gender" |
| Wrong value, colour or field type | "wrong status color should be red"; "text input field, not dropdown" |
| Consistency across screens | "same comment as above"; "for ALL ... sections in ALL screens" |
| Requirement change | "made a few last min changes", fields removed or renamed |
| Design request with reason | numbered reasons, a reference screen, "can we try this UI instead?" |
| UX risk with evidence | feedback from a testing session, with steps to reproduce on the test site |
| Check against requirements | "was checking against the requirements ..." |
| Note to developers | "note to devs: by default no selection", "can potentially have multiple documents" |
| Note to self | open point the reviewer will return to |
| Designer proposal | numbered: what changes, how it works, its weakness |

How a thread runs: the reviewer tags the designer (often with a screenshot) → the designer answers "done", asks "is it the correct order?", or proposes an alternative → the reviewer reacts → the thread is resolved after checking. When the reviewer has already fixed one screen by hand, the request is "copy from there".

## 8. Writing documentation the same way

**Per module**
1. Big title per feature or page, ordered by journey.
2. Flow label per frame, using the wording in §3.3.
3. Draw the state set: default, all conditional fields, filled, result; plus empty, not-required, no-access, and each status.
4. For each action: modal, success state, and availability rules.
5. Paste or build the status table and the action matrix next to the flow.
6. Walk the catalogue (§5) and write one card per subject.
7. For edit / variant pages, write only the differences.
8. Move any rule that only exists in a comment ("note to devs") onto a card.
9. Put open questions on orange cards (our convention) and keep them until answered.

**Card templates**

```
⚡ <Field name>
Display only if <field> = <value>
Required
Able to select date > <other date>
```
```
⚡ <Column or cell name>
Main text --> <data>
Sub-text 1 --> <data>
If no data --> display ‘-’
```
```
⚡ Actions --> when <object> status = <a / b>
MAIN CTA = <NAME> --> enabled only when <status>
<Action> --> enabled only when <status>
```
```
⚡ Omitted fields
<field> [<section>]
```

**Check before hand-off**
- [ ] Every conditional field has its rule and a drawn state.
- [ ] Every action says when it is enabled and what it changes.
- [ ] Every table cell says what each text line holds and what shows when empty.
- [ ] Permission, empty and not-required states exist.
- [ ] Variant pages say what is reused and what differs.
- [ ] No rule lives only in a comment or in chat.

## 9. Gaps seen in this file (watch for them)

- Rules split between cards and comments: developer notes in comments are easy to miss.
- Reference tables are images: not searchable, and links inside them do not work.
- Copy placeholders leave modal text outside the design.
- `✅` and the second card colours have no legend.
- Cards carry no ticket key, so a rule cannot be traced back from the canvas.
