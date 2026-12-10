# Driver app (mobile) — Manage Leave: knowledge base

Written 19 Oct 2026 from the Driver Accounts-tab epic **MOVE-4113**. Its leave stories were all edited on 19 Oct 2026:

| Story | Title |
|---|---|
| MOVE-2481 | Manage Leave |
| MOVE-4073 | View Leave Application |
| MOVE-4074 | Apply Leave |
| MOVE-4075 | Cancel Leave |

Read this file before any Driver-app leave work.

**Which design system:** this is the **Mobile Apps Design** file (`IICHGFDHLhKCvE5vMzFokS`). It uses the "🔥🛞 Integral" design system: Roboto, primary `#17334f`, 390-wide frames. That is **not** WP ATOMS / COMPASS / AntD; read `FIGMA_MOBILE_DESIGN_SYSTEM.md`.

**Figma locations:**
- The existing screens are in `🚌 Production - Driver` → section `Leave` (`8515:13884`).
- The update area is section `Fixing` (`8590:7558`).

## 1. Manage Leave page (MOVE-2481)

**Access**
- Account tab → "Manage Leave".
- Own-tenant drivers only. Subcontractor drivers have no access.

**Year dropdown**
- Defaults to this year.
- The first year is when the employee profile was created. The last year is when the profile became inactive; otherwise there is no limit.

**Tab "Leave Applications"**
- 1 card = 1 application, sorted by dates, latest first.
- Empty state text: **"No leave applications."**
- Card fields:
  - Leave Type.
  - Dates, as "start – end". Time off adds a sub-text "start time – end time".
  - Days Used. Time off shows **"-"**.
  - Submitted On.
  - Status: Pending approval / Approved / Rejected / Cancelled.
- Tap a card → View Leave Application.

**Tab "Leave Balances"**
- 1 card = 1 leave type, for the selected year.
- Sort: system leave types first, in the fixed order from MOVE-1977. Then custom leave types, by effective date with the most recent first.
- Card fields:
  - Icon and Leave Type.
  - Validity Period, as "1 Jan 2026 - 31 Dec 2026".
  - Balance = entitlement − used − pending. It shows "-" when the entitlement is not applicable.
- Tap a card → overlay with the balance details (MOVE-3494 biz req 2).
  - Annual Leave and Annual Leave (Drivers) also show Carried Forward, Entitlement This Year and Total Entitlement This Year (MOVE-4137 biz req 1.2).

**Other**
- CTA "Apply New Leave" → Apply Leave.
- Offline handling (every screen):
  - A fixed banner "You are currently offline", hidden again on reconnect.
  - On reconnect, a pop-up "You are back online".
  - Opening another page while offline shows a pop-up "Unable to access due to no internet connection".

## 2. View Leave Application (MOVE-4073)

**Header and basic fields**
- Header: **"Leave Details"**.
- Leave Type and status.
- Dates; time off adds the time sub-text.
- Days Used; time off shows "-".
- Remarks: **hidden if empty**.
- Supporting Document: the file name, tappable to preview and download. **Hidden if there is no file.**

**Additional information**
- Submitted On (date and time), always shown.
- Approved On / Approved By: only when Approved.
- Cancelled On / Cancelled By / Reason for Cancellation: only when Cancelled. The reason shows **"-"** if none was entered.
- Rejected On / Rejected By / Reason for Rejection: only when Rejected.

**Cancel button**
- Shown only when the status is Pending approval or Approved **and the leave dates have not passed**.
- Hidden (not disabled) otherwise.
- Offline banner as in §1.

## 3. Apply Leave (MOVE-4074)

**Page:** header "Apply Leave"; CTAs Cancel / Submit.

**Leave Type**
- Required dropdown.
- Only leave types the employee is eligible for.

**Start Date**
- Required.
- Any date inside the validity period, past dates included.
- **AM/PM selection.**

**End Date**
- Required, ≥ start date, with **AM/PM**.
- Time off: **disabled**, auto-filled = start date.
- Off-in-lieu: **"AM" disabled**.

**Time**
- Required, shown only for time off.
- A start–end time range picker with a max 2 h span.

**Leave Balance box** (Available / Deduction / Balance)
- **Hidden until all required fields are filled.**
- Shows a loading UI while calculating.
- **Not shown** for time off / unpaid / compassionate / NS leave (entitlement not applicable).

**Remarks:** optional, max 120 characters.

**Supporting Document**
- **Required** for Medical / Hospitalisation / Maternity / Paternity / NS leave; optional otherwise.
- PDF/JPG/PNG, max 5 MB, **one file only**.

**Submit**
- Creates the application as Pending approval.
- Success toaster "Leave submitted successfully." → back to Manage Leave.

**Missing required fields**
- Error toaster "Some required fields are missing. Please check and try again."
- Each field shows the error "[Field label] is required."

**Cancel:** nothing saved, back to Manage Leave.

## 4. Cancel Leave (MOVE-4075)

**Confirmation overlay**
- Text: "Are you sure you want to cancel this leave? You will not be able to revert this action."
- Buttons: Cancel / Confirm.

**Confirm**
- The user stays on Leave Details.
- Status becomes **Cancelled**.
- Cancelled On / By are added, and Reason for Cancellation shows **"-"**.

**Balance:** the days come off Pending Approval or Used.

## 5. Audit of the existing `Leave` section (`8515:13884`) against the 19 Oct tickets

Apply Leave, Time off frame (`8484:6623`):
- End Date is editable and set to a different date. The ticket says it must be disabled and equal to the start date.
- The leave balance box shows for time off. The ticket says it must not.
- There is no AM/PM control on Start/End Date.

Apply Leave, empty form:
- The balance box is visible before the required fields are filled. The ticket says it should be hidden.

Missing states:
- Apply Leave error state (field errors + error toaster).
- Success toaster back on Manage Leave.
- "No leave applications." empty state.
- The time-off card or detail with Days Used "-".
- An approved leave whose dates have passed (Cancel hidden).
- The cancelled result screen (status Cancelled, reason "-").
- The offline banner and pop-ups.

To check, not yet verified:
- Cancelled detail shows "Not inputted"; the ticket says **"-"**.

Figma comments on this section could not be read: the REST API returns 401, the same as before. Ask the user for the comment text instead of guessing.

## 6. User comments on the Leave section (read from the user's screenshots, 19 Oct 2026)

1. Leave Details, Time-off frame (`8484:6706`), from Westpoint Digital: "Daniel can show a example if there is time? so leave type is time off".
   - The time-off detail needs a time-range example: Dates sub-text "10:00 AM - 12:00 PM".
   - Days Used should be **"-"** (MOVE-4073), not "1 Days".
2. Apply Leave, Annual frame (`8484:6541`), from Westpoint Digital: "Daniel missing AM/PM option".
3. Apply Leave – Annual with AM/PM (`8600:143870`), 21 Oct: "Daniel this mean it is selected by default?"
   - **Answer:** no. The frame is a filled example (24 Jan AM → 25 Jan PM = 2 days). MOVE-4074 sets no default AM/PM.
   - **Proposal (pending PM):** default Start = AM and End = PM, i.e. a full day, like the web leave module (`LeaveApplicationDrawers.tsx`). If agreed, the Empty frame (`8613:8089`) should show AM/PM preselected instead of empty.
   - Default rules proposed to the user on 22 Oct (all pending PM):
     - Start = AM and End = PM are preselected but disabled until a Leave Type is chosen. Changing the Leave Type resets them.
     - On the same day: AM→PM = 1 day, AM→AM or PM→PM = 0.5 day. PM→AM is impossible, so End "AM" is disabled when the start is that day's PM.
     - Off-in-lieu: End is locked to PM because the ticket disables "AM". Proposed: also lock Start to AM, because Start PM would still create a half day. The ticket only mentions End, so this is a question for PM.
     - Time off: AM/PM is hidden, and the Time field sets the hours.
     - Deduction recalculates every time AM/PM changes.
4. Apply Leave – Time Off (`8600:144068`), 21 Oct: "Daniel no need for here?"
   - **Answer:** right, AM/PM is not needed for time off. The Time range field (max 2 h) already says which part of the day, and End Date is locked to Start Date. The web module also disables it.
   - **Proposal:** hide the AM/PM radios entirely for time off instead of showing them disabled.
   - **Ticket wording to confirm:** MOVE-4074's End Date row still says "Select AM/PM" right after the time-off rule. Read it as applying to non-time-off types only.
   - **Supporting rule found on 22 Oct:** the web Leave module ticket MOVE-3777 (biz req 2, Start/End Date) says "Select AM/PM (radio) –> hide if leave type = time off". Cite it when asking PM to align MOVE-4074.

## 7. Fixes built in `Fixing` (`8590:7558`)

Restore point: "Before Driver Leave fixes in Fixing section (19 Oct 2026)" (version id `2411969985763602919`).

| # | Frame | Position | What it shows | Source |
|---|---|---|---|---|
| 1.1 | `8600:143870` Apply Leave – Annual with AM/PM | (80, 500) | AM/PM under Start and End Date (24 Jan AM – 25 Jan PM). To Deduct 2 days, Balance 6 days. | Comment 2, MOVE-4074 |
| 1.2 | `8600:144068` Apply Leave – Time Off | (600, 500) | End Date `State=Disable` = Start Date; AM/PM disabled; Time "10:00 AM - 12:00 PM"; balance box hidden. | MOVE-4074 |
| 1.3 | `8613:7774` Leave Details – Time Off | (1120, 500) | 30 Oct 2026 + sub-text "10:00 AM - 12:00 PM"; Days chip "-"; Cancel Leave shown (pending, date not passed). | Comment 1, MOVE-4073 |
| 2.1 | `8613:7888` Leave Details – Approved, dates passed | (80, 1550) | 6 Oct 2026, no Cancel button (hidden, not disabled). | MOVE-4073/4075 |
| 2.2 | `8613:7992` Leave Details – Cancelled result | (600, 1550) | 3–5 Nov 2026, Cancelled By Aldi Iksandar, Reason for Cancellation "-". | MOVE-4075 |
| 2.3 | `8613:8089` Apply Leave – Empty | (1120, 1550) | Balance box hidden until required fields are filled; AM/PM disabled. | MOVE-4074 |
| 3.1 | `8613:8276` Apply Leave – Missing required fields | (80, 2650) | Leave Type / Start Date / End Date in `State=Error` with "X is required." + Danger toast "Some required fields are missing. Please check and try again." | MOVE-4074 |
| 3.2 | `8613:8843` Manage Leave – Submitted | (600, 2650) | Success toast "Leave submitted successfully." | MOVE-4074 |
| 3.3 | `8613:9111` Manage Leave – Empty | (1120, 2650) | Integral Empty State "No leave applications." | MOVE-2481 |
| 4.1 | `8613:9554` Manage Leave – Offline | (80, 3750) | Fixed red bar "You are currently offline" under the status bar; content pushed down 40. | MOVE-2481/4073/4074 |

**Technique:** see `FIGMA_MOBILE_DESIGN_SYSTEM.md` §4.1 (RadioButton Atom / ToastContainer / Empty State keys and props) and §5.1 (offline banner, locked field, AM/PM wrapper, Leave detail without a bottom button → `Frame 43196` `primaryAxisAlignItems='MIN'`).

## 8. Still to do

- Apply comments 3 and 4 (§6) in Figma once PM agrees: hide AM/PM on `8600:144068`, and preselect AM/PM on the Empty frame if the default is accepted. This needs pairing to the Mobile file.
- Docs layer in `Fixing`: section title, row titles, captions 1.1–4.1, arrows; resize the section (it was 1677×4616). This was interrupted by a bridge disconnect.
- Not built yet: the "You are back online" / "Unable to access due to no internet connection" pop-ups, the Leave Balances overlay with Carried Forward (MOVE-4137), and a time-off card on the Manage Leave list with Days "-".
- Not checked: whether the original Cancelled detail in `8515:13884` still says "Not inputted" (the ticket says "-"). The fix frame 2.2 uses "-".
- The Mobile Claims tickets (MOVE-4431–4434) were also edited on 19 Oct; they need a separate check.

## 9. Leave Balance states: 2 validity periods and negative balance (2 Dec 2026)

**Request:** the Figma comment from Westpoint Digital "Daniel missing state" on two business-requirement notes of MOVE-4074 (Apply Leave), both in section `Leave` `8515:13884`: note `9399:19607` "If leave application period span across 2 diff validity periods" and note `9399:19608` "If balance = -ve". Jira could not be read (Atlassian connector needs authorisation); the notes in the file were the source.

**Rules from the notes**
- Application spans 2 different validity periods: **2 leave balance sections**, one per period; Available / To Deduct / Balance are calculated and shown per period.
- Balance = -ve: show the balance as a negative number; the note goes under it as sub-text (copy master list, so `{{refer to copy master list}}` in Figma); that number of days is taken as unpaid leave; after the Personal Dashboard is implemented an unpaid-leave record is created automatically when the application is approved (no UI in this screen).

**Built** (restore point "Before Leave balance states (2 Dec 2026)"), clones of `Account -> Apply Leave` `8484:6541`, placed right of the notes at y 5029:
| Frame | Id | Position | Shows |
|---|---|---|---|
| 🟢 Apply Leave – leave spans 2 validity periods | `9434:34412` | (1500, 5029) | 30 Dec 2026 AM → 4 Jan 2027 PM; box 1 `1 Jan 2026 - 31 Dec 2026` 8 / 2 / 6 days; box 2 `1 Jan 2027 - 31 Dec 2027` 14 / 2 / 12 days |
| 🟢 Apply Leave – balance negative | `9435:34618` | (2040, 5029) | 24 → 30 Jan 2026; Available 3, To Deduct 5, Balance -2 days + sub-text note |
| 🟢 Apply Leave – 2 validity periods, 2nd balance negative | `9435:34739` | (2580, 5029) | 29 Dec 2026 → 6 Jan 2027; box 1 8 / 3 / 5; box 2 1 / 3 / -2 days + note |
Green change note `🟢 Change note — Leave balance states` below the frames (plugin data `note=green`).

**How:** the balance box `Frame 2608997` already held a hidden second column (laid out side by side, clipped). The clone changes that container to vertical (gap 12), removes the hidden column and clones box 1 for each extra period; the note is a clone of the value text at 12 px in the box's blue. The screen is grown to fit (838 → 865 / 993 / 1023). Existing frames were not touched.

**Open (PM):** colour or emphasis of a negative balance (ticket gives none; normal style kept); the copy of the note; whether the Leave Balance tab `9400:20494` (Manage Leave, one card per type) needs anything — the notes do not say so.

## Icon Set: Leave Application icons (10 Dec 2026)
Dev feedback while building the manage-leave ticket: the Leave Application icons were missing from the 🪞 Icon Set page (`3546:2733`) of Mobile Apps Design.
- New section `Icon Set — Leave Application (10 Dec 2026)` (`9589:5046`), next to the old `Icon Set` section. Same red background, a white "UPDATE 10 DEC 2026 - Leave Application" header, and a column of white 20×20 frames, like the old section.
- 11 icons: wind, chevron-down, beach, stethoscope, building-hospital, cake, heart-plus, medal-2, empathize, clock-minus, message-2. Taken from the library components the Driver Leave screens use (section `8515:13884`). Each is instanced, scaled to 20, detached, its stroke outlined and filled white. The layer name is the icon name.

## Time off in Manage Leave (MOVE-2481, 10 Dec 2026)
Dev question: how does time off (e.g. 10:00 AM - 12:00 PM) show in the leave list and the leave balance? The rules come from the MOVE-2481 card tables.
- Leave Application card: the date is the main text, with a sub-text "start time – end time" only for time off, and a Days chip "-".
- Leave Balance: time off has entitlement N/A, so Balance is "-".
- New frames, 🟢 prefixed, in section Leave (`8515:13884`), cloned so the originals are untouched:
  - `9598:5169` `🟢 Manage Leave - Leave Application: Time Off card with time sub-text (MOVE-2481)`. A Time Off row was added (30 Oct 2026, "10:00 AM – 12:00 PM", chip "-", Pending Approval). The Medical row was dropped to keep the list inside the frame.
  - `9598:5363` `🟢 Manage Leave - Leave Balance: Time Off tapped, balance "-" (MOVE-2481)`. A bottom sheet "Time Off" shows the validity "-", Entitlement "-", Used "- 4 hrs", Pending "- 2 hrs" and Balance "-". It reuses the existing "Time-off" sheet values (`9442:19456`).
- The balance tab card was already right in `9400:20494` (Time Off "-").
- Open questions are on the Mobile file's `📝 Review notes` page (`9598:5752`):
  - Is a chip "-" enough, or should it show hours?
  - Is the hours unit right in the sheet?

## Time off: separate Start Time / End Time fields (MOVE-4073 dev question, 10 Dec 2026)
Dev asked: "is it okay if we use separate fields for the start and end times for time-off leave?" MOVE-4074 defines one Time range picker (two time pickers inside one field, max 2 hrs apart).
- Proposal built in its own section on page 🚌 Production - Driver: `9622:5754` `🟢 MOVE-4073 · Time off: separate Start Time / End Time fields (10 Dec 2026)`. It is placed right of all page content, with no overlap.
  - `9622:5755` filled: Start Time "10:00 AM", End Time "12:00 PM".
  - The second frame is empty: "Select time" placeholders.
- Built from a clone of `8600:144068`. The Start/End Date row is duplicated and relabelled, the clock icon is swapped in, the red "*" is kept, and the old single Time field is hidden. The rules stay the same: shown only for time off, End Date locked, max 2 hrs.
- Not built: the time-picker sheet itself and a >2 hrs error state.
