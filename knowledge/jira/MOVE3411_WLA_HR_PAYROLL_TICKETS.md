# MOVE-3411 · WLA: HR - Payroll — Jira snapshot

Snapshot of epic MOVE-3411 and all child tickets, fetched 2026-11-26 for sessions without Jira access. Jira stays the source of truth; refresh with `tools/jira-snapshot.py` (see `JIRA_SNAPSHOT_README.md`).

- Epic status: To Do · last updated 2026-11-23
- Child tickets: 15

## Ticket list

| Key | Type | Status | Updated | Summary |
|---|---|---|---|---|
| MOVE-4478 | Story | To Define Tasks | 2026-11-19 | Auto-generate Pay Slip |
| MOVE-4479 | Story | To Define Tasks | 2026-11-19 | Payroll Listing |
| MOVE-4480 | Story | To Define Tasks | 2026-11-18 | [x] Pay Slip Details Drawer |
| MOVE-4481 | Story | To Define Tasks | 2026-11-23 | Pay Slip Details Page |
| MOVE-4482 | Story | To Define Tasks | 2026-11-24 | Edit Pay Slip |
| MOVE-4483 | Story | To Define Tasks | 2026-11-24 | Download Pay Slip |
| MOVE-4484 | Story | To Define Tasks | 2026-11-25 | [Supplementary Info] Calculate Overtime Pay & Rest Day Pay |
| MOVE-4485 | Story | To Define Tasks | 2026-11-11 | [x] [Supplementary Info] Calculate Standby Allowance |
| MOVE-4486 | Story | To Define Tasks | 2026-11-19 | Confirm Pay Slip |
| MOVE-4487 | Story | To Define Tasks | 2026-11-19 | [KIV] Payroll Highlights  |
| MOVE-4488 | Story | To Define Tasks | 2026-11-24 | Pay Slip Change History |
| MOVE-4490 | Story | To Define Tasks | 2026-11-17 | [Supplementary Info] Calculate CPF Contribution |
| MOVE-4493 | Story | To Define Tasks | 2026-11-24 | [Supplementary Info] Calculate Basic Salary |
| MOVE-4494 | Story | To Define Tasks | 2026-11-24 | [Supplementary Info] Calculate Unpaid Leave |
| MOVE-4495 | Story | To Define Tasks | 2026-11-17 | [Supplementary Info] Calculate Self Help Group Contribution Rate |

## Epic description

| **Info Required / Label** | **Pulled from Contract/Profile** | **Remarks** |
| --- | --- | --- |
| Tenant logo | - | Header |
| Hiring Company | Contract | Hiring Company |
| Payslip period | - | Payslip for the period {{payslip period}} |
| Name of Employer: | Profile | Employee’s full name |
| NRIC/FIN: | Profile | Identification Number |
| Job Title: | Contract | Job Title |
| Date of Payment: | - | Date of Payment |
| Mode of Payment: | - | Mode of Payment |
| Date Joined: | Contract | Contract Start Date |
| BREAKDOWN | - | Sub-header |
| Basic Pay | Contract | Basic Salary (On Probation) / Basic Salary |
| Unpaid Leave	 | Leave | Unpaid leave deduction, calculated in payroll from approved unpaid leave days with the payslip period |
| FIXED ALLOWANCES | - | Sub-header |
| Standby Allowance	 | Contract | Standby Amount (fixed allowance) |
| UNFIXED ALLOWANCES | - | Sub-header |
| {{Allowance Type}} | Contract / Payroll | Other fixed allowance name and amount (repeats per allowance in the contract) Or manually added in the payslip |
| Overtime hours worked	 | Payroll | Overtime hours for the period |
| Overtime pay	 | Payroll | Calculated from overtime hours and rate |
| Bonus | Payroll | Bonus amount entered for the period |
| GROSS INCOME	 | - | Calculated: basic pay − unpaid leave + fixed allowances + unfixed allowances |
| DEDUCTIONS | - | Sub-header |
| Employee’s CPF (Deductions) | - | Deduction based on age and nationality   |
| CDAC/MBF/SINDA	 | Profile | Based on Profile |
| Loan Repayment	 | Payroll | Driver’s only |
| Advance Salary Payment	 | Payroll | Driver’s only |
| Other Repayment	 | Payroll | Driver’s only |
| NET INCOME	 | - | Calculated: gross income − total deductions |
| BALANCE LEAVE	 | Leave | Annual Leave balance in days, from the leave module |
| EMPLOYEE’S CPF (CPF summary)	 | - | Same value as the Employee’s CPF deduction |
| EMPLOYER’S CPF	 | - | Calculated in payroll  |
| TOTAL CPF CONTRIBUTION	 | - | Calculated: employee CPF + employer CPF  |
| Employee’s Signature	 | - | Blank signature line, not system-filled  |
| Footer (company name, phone, page no.)	 | - | Static text; page numbers auto-generated |

Payslip PDF layout: <custom data-type="smartlink" data-id="id-0">https://docs.google.com/document/d/1d6YASDAVUVIs4IVVlJDcWR9AVAj7qw_wI_C5RoTrYR4/edit?usp=sharing</custom> 

---

* **~~Full/partial month basic salary~~** ~~= basic salary \*  total no. of days employee worked in the salary period~~

* ~~Employee’s basic salary = $100, working days per week = 5~~ 
* ~~Total no. of days employee worked from 1 - 31 Oct = 31 \* (5 ÷ 7) = 22.1~~
* ~~Salary for Oct = $100 \* 22.1 = **$2210**~~

* ~~Employee’s join date = 5 Oct 2026; basic salary = $100, working days per week = 5~~
* ~~Total no. of days employee worked from 5 - 31 Oct = 27 \* (5 ÷ 7) = 19.3~~
* ~~Salary for Oct = $100 \* 19.3 = **$1930**~~

* **~~Mid-month salary change~~** ~~=~~ 

    * ~~\[Basic salary A \* total no. of days employee worked in the salary A period\] +~~ 
    
        * ~~\[Basic salary B \* total no. of days employee worked in the salary B period\]~~
        
    

* ~~Employee’s original basic salary = $100, changed to $200 effective 20 Oct; working days per weeks = 5 \[no change\]~~
* ~~Total no. of days employee worked from 1 - 19 Oct \[i.e. receive basic salary A\] = 19 \* (5 ÷ 7) = 13.6~~
* ~~Total no. of days employee worked from 20 - 31 Oct \[i.e. receive basic salary B\] = 12 \* (5 ÷ 7) = 8.6~~
* ~~Salary for Oct = ($100 \* 13.6) + ($200 \* 8.6) = **$3080**~~

* **~~Full/partial month basic salary~~** ~~= basic salary \*  total no. of days employee worked in the salary period \* paid working hours per day~~

* ~~Employee’s basic salary = $10, working days per week = 6, working hours = 9:00am - 6:00pm~~
* ~~Total no. of days employee worked from 1 - 31 Oct = 31 \* (6 ÷ 7) = 26.6~~
* ~~Paid working hours per day = 9 - 1 = 8~~
* ~~Salary for Oct = $10 \* 26.6 \* 8 = **$2128**~~

* ~~Employee’s join date = 5 Oct 2026, basic salary = $10, working days per week = 6, working hours = 9:00am - 6:00pm~~
* ~~Total no. of days employee worked from 5 - 31 Oct = 27 \* (6 ÷ 7) = 23.1~~
* ~~Paid working hours per day = 9 - 1 = 8~~
* ~~Salary for Oct = $10 \* 23.1 \* 8 = **$1848**~~

* **~~Mid-month salary change~~** ~~=~~ 

    * ~~\[Basic salary A \* total no. of days employee worked in the salary A period \* paid working hours per day\] +~~ 
    
        * ~~\[Basic salary B \* total no. of days employee worked in the salary B period \* paid working hours per day\]~~
        
    

* ~~Employee’s original basic salary = $10, changed to $20 effective 20 Oct; working days per weeks = 6, working hours = 9:00am - 12:00pm \[no change\]~~
* ~~Total no. of days employee worked from 1 - 19 Oct \[i.e. receive basic salary A\] = 19 \* (6 ÷ 7) = 16.3~~
* ~~Total no. of days employee worked from 20 - 31 Oct \[i.e. receive basic salary B\] = 12 \* (6 ÷ 7) = 10.3~~
* ~~Paid working hours per day = 3~~ 
* ~~Salary for Oct = ($10 \* 16.3 \* 3) + ($20 \* 10.3 \* 3) = **$1107**~~

~~Edge case: employee’s work schedule type is “shift-based” or “schedule-based”, and does not have any working hours stated in the contract → if salary basis for such employees = hourly, assume paid working hours per day = 0 i.e. calculated basic salary = $0~~   
~~\[HR user to manually compute basic salary and input computed amount by~~ [~~editing pay slip~~](https://westpoint.atlassian.net/browse/MOVE-4482)~~\]~~

* Amount to deduct = basic salary \*  total no. of unpaid leave days in that month
* Display as -ve amount 

    * E.g. amount to deduct based on formula = $100 → unpaid leave = -$100 
    

* Amount to deduct = basic salary \*  total no. of unpaid leave days in that month \* paid working hours per day
* Display as -ve amount 

    * E.g. amount to deduct based on formula = $100 → unpaid leave = -$100

---

## MOVE-4478 · Auto-generate Pay Slip

*Story · To Define Tasks · updated 2026-11-19*

**User Story**

As an HR user, I want employees' monthly pay slips to be auto-generated, so that I know how much to pay each employee and contribute to employees' CPF each month. 

**Business Requirements** 

1. **Auto-generate pay slips every month** 

* All employees should have 1 pay slip per month per active contract 
* Default status of auto-generated pay slip = pending confirmation 

Note: employees unable to see their pay slips pending confirmation on their personal dashboard; only able to view and download their pay slips from personal dashboard [after pay slip has been confirmed](https://westpoint.atlassian.net/browse/MOVE-4486)

* If employee department =/= driver → auto-generate pay slips on 26th of every month (configurable) **for the current month** 

    * E.g. generate pay slip on 26 Nov 2026 → pay slip period = 1 Nov 2026 - 30 Nov 2026
    
* If employee department = driver → auto-generate pay slips on 5th of every month (configurable) **for the previous month**

    * E.g. generate pay slip on 5 Nov 2026 → pay slip period = 1 Oct 2026 - 31 Oct 2026 
    
* If generation date for that month falls on a weekend → auto-generate pay slip on next working day 

* Default pay slip period = 1st of the month to last day of the month (e.g. 1 Oct 2026 - 31 Oct 2026) 
* Exceptions:

    * First month of active contract → if start date is not 1st of the month, then pay slip period = contract start date - last day of the month 
    * Last month of active contract → if end date is not last day of the month, then pay slip period = 1st of the month - contract end date 
    

2. **Calculate gross salary**

* Auto-generated gross salary = 

    * + Basic salary (see [4493](https://westpoint.atlassian.net/browse/MOVE-4493)) 
    * + Monthly performance incentive (see biz req 2.1)
    * + Standby allowance (see 2.2)
    * + Other allowances (see biz req 2.3) 
    * + Overtime pay & rest day pay (see [4484](https://westpoint.atlassian.net/browse/MOVE-4484)) 
    * - Unpaid leave & prior-period adjustments (see [4494](https://westpoint.atlassian.net/browse/MOVE-4494))  
    * + Cash incentive (see biz req 2.4) 
    

Notes: 

1. Final gross salary should include additional payments added when HR user [edits pay slip](https://westpoint.atlassian.net/browse/MOVE-4482), if any (i.e. unfixed allowances such as bonuses, commissions, encashment, etc.)
2. Even though unpaid leave & prior-period adjustments are -ve amounts, they contribute to the gross salary, not deductions

* Based on “monthly performance incentive” as stated in active contract (see [3420](https://westpoint.atlassian.net/browse/MOVE-3420), biz req 2.2, row 5), if any
* Categorised as a allowance type = fixed

* Standby allowance calculated on monthly basis, from 1st of month to last day of month 
* To check roster for ops member(s) assigned to standby duty on each date in the month, as stated in the shift details card (see [3659](https://westpoint.atlassian.net/browse/MOVE-3659), biz req 2, row 1) / roster details drawer (see [3967](https://westpoint.atlassian.net/browse/MOVE-3967), biz req 2, row 2) 

    * Note: should not reference shift pattern, as standby duty assignment might have been edited for individual dates, which differ from the default assignment in shift pattern 
    
* For every employee eligible for standby allowance, sum up the number of weekdays / Saturdays / Sundays & PHs that month that they were assigned to standby duty 

    * Calculate total standby allowance for that month using rate as per table below
    
* Categorised as allowance type = fixed

| **Day on Standby Duty** | **Standby Allowance per Duty Day** |
| --- | --- |
| Weekdays (Monday - Friday) | $15.00 |
| Saturday | $40.00 |
| Sunday & public holidays | $70.00 |

* Comprises monthly fixed allowances & unfixed allowances 
* **Monthly fixed allowances** → based on table of “monthly fixed allowances” as stated in active contract (see [3420](https://westpoint.atlassian.net/browse/MOVE-3420), biz req 2.2, table 2) 

    * Keep line items separate (don’t lump all monthly fixed allowances into one aggregated sum) → to show itemised fixed allowances when [download pay slip](https://westpoint.atlassian.net/browse/MOVE-4483) / on [pay slip details page](https://westpoint.atlassian.net/browse/MOVE-4481)
    * Pro-rated calculation of all allowances 
    
        * Partial month (first/last months of service) = allowance amount ÷ total no. of days in that month \* total no. of days employee was employed in applicable period
        * Mid-month contract addendums with changes to allowance = 
        
            * \[Allowance amount A ÷ total no. of days in that month \* total no. of days employee was employed in allowance A period\] +
            
                * \[Allowance amount B ÷ total no. of days in that month \* total no. of days employee was employed in allowance B period\] 
                
            
        
    

* Allowance amount = as per stated in active contract (see [3420](https://westpoint.atlassian.net/browse/MOVE-3420), biz req 2.2, table 2, row 2) 
* Total no. of days in that month = 1st to last day of month (e.g. Jan has 31 days) 
* Total no. of days employee was employed in applicable period = 

    * For non-full months of service → no. of days that employee is employed 
    
        * E.g. employee’s join date = 5 Oct, then total no. of days employee was employed from 5 - 31 Oct = 27 days
        
    * For mid-month contract addendums with changes to allowance → no. of days that allowance amount A/B is applicable
    
        * E.g. employee originally give $20 mobile allowance, changed to $30 effective 20 Oct 
        * Total no. of days employee was employed in allowance A period (1 - 20 Oct) = 20 days 
        * Total no. of days employee was employed in allowance B period (21 - 31 Oct) = 11 days 
        
    

* **Unfixed allowances** → to be added by HR user when [editing pay slip](https://westpoint.atlassian.net/browse/MOVE-4482) 

    * Applicable only to that month’s pay slip (non-recurring)
    * No pro-rated calculation required for unfixed allowances
    

* Applicable to employees who are the liable party for any incidents, where incident date is within the pay slip period and incident’s performance adjustment type = “incentive” (see [2014](https://westpoint.atlassian.net/browse/MOVE-2014), biz req 3.1, row 4)

    * If incentive is in $ → then cash incentive = $ amount as stated in the incident report (see [2014](https://westpoint.atlassian.net/browse/MOVE-2014), biz req 3.1, row 5)
    * If incentive is in % → then cash incentive = % as stated in the incident report (see [2014](https://westpoint.atlassian.net/browse/MOVE-2014), biz req 3.1, row 6) of gross salary before cash incentive
    
        * Gross salary before cash incentive = all the items as stated in biz req 2, excluding cash incentive 
        
    
* To aggregate all cash incentives from separate incident reports within the pay slip period into one amount 
* Categorised as allowance type = unfixed

3. **Calculate deductions**

* Auto-generated deductions = 

    * + Employee CPF contribution (see [4490](https://westpoint.atlassian.net/browse/MOVE-4490)) 
    * + SHG contribution (see [4495](https://westpoint.atlassian.net/browse/MOVE-4495))
    * + Group medical insurance (see biz req 3.1)
    * + Advance salary payment (see biz req 3.2) 
    * + Incident penalties (see biz req 3.3)
    

Note: final deductions should include additional deductions added when HR user [edits pay slip](https://westpoint.atlassian.net/browse/MOVE-4482), if any

* Applicable only to employees with active contracts that indicate group medical insurance = “included” (see [3419](https://westpoint.atlassian.net/browse/MOVE-3419), biz req 2.2, row 6)
* Amount to deduct dependent on employee’s employment eligibility (see [3416](https://westpoint.atlassian.net/browse/MOVE-3416), biz req 1.1, row 4)

    * If employment eligibility = “citizen” / “permanent resident” → deduction amount = $100.00 
    * If employment eligibility = “work pass holder” → deduction amount = $70.00 
    * If employment eligibility = “work pass not required” → group medical insurance not applicable (display '-') 
    
        * Edge case → extremely unlikely that group medical insurance will be “included” for employees who do not require work pass (e.g. overseas-based contractors) 
        
    

* Applicable only to employees whose department = “driver” (see [3416](https://westpoint.atlassian.net/browse/MOVE-3416), biz req 1.6, row 1)
* Amount to deduct dependent on capacity of driver’s assigned vehicle (see [3416](https://westpoint.atlassian.net/browse/MOVE-3416), biz req 1.4, table 1, row 2)

    * If driver does not have any assigned vehicle → advance salary payment not applicable (display '-')
    

| **Vehicle capacity** | **Deduction amount**  |
| --- | --- |
| 0 - 18 | $600.00 |
| 19 - 29 | $800.00 |
| 30 or more  | $1,000.00 |

* Applicable to employees who are the liable party for any incidents, where incident date is within the pay slip period and incident’s performance adjustment type = “deduction” (see [2014](https://westpoint.atlassian.net/browse/MOVE-2014), biz req 3.1, row 4)

    * If deduction is in $ → then incident penalty = $ amount as stated in the incident report (see [2014](https://westpoint.atlassian.net/browse/MOVE-2014), biz req 3.1, row 5)
    * If deduction is in % → then incident penalty = % as stated in the incident report (see [2014](https://westpoint.atlassian.net/browse/MOVE-2014), biz req 3.1, row 6) of gross salary before cash incentive (if any) 
    
        * Gross salary before cash incentive = all the items as stated in biz req 2, excluding cash incentive
        
    
* To aggregate all incident penalties from separate incident reports within the pay slip period into one amount 

* Driver A incurred a penalty of $100 from an incident that happened on 1 Aug 2026 
* Drive A incurred another penalty of 10% from another incident that happened on 15 Aug 2026 

    * Driver A’s gross salary (assume no cash incentive for Aug) = $5000 → 10% penalty = $500 
    
* Incident penalty reflected in Aug pay slip = $600 (i.e. 100 + 500) 

4. **Calculate net salary** 

* Net salary = gross salary (biz req 2) - deductions (biz req 3) 

---

**Acceptance Criteria**

* 

---

* Pay slip auto-generation dates for drivers & non-drivers 
* Standby allowance rate
* OT pay & rest day pay rate
* Group medical insurance deduction 
* Advance salary payment amount 
* CPF contribution rate for employer & employee by age band 
* CPF contribution annual salary ceiling
* CPF contribution ordinary wage ceiling 
* SHG contribution rate for each group

---

## MOVE-4479 · Payroll Listing

*Story · To Define Tasks · updated 2026-11-19*

**User Story**  
As an HR user, I want to view a list of all employees' pay slip for a specified month so that I can easily find and check the pay slips.

**Business Requirements**

1. **View payroll listing by month**

* Toggle to change the viewing month 

    * Default = latest pay slip period 
    
* Viewing month refers to pay slip period, not pay slip generation date 

    * E.g. pay slip A for the period of 1 Oct 2026 - 31 Oct 2026 was generated in 5 Nov 2026 → able to view pay slip A when toggle to view Oct 2026 
    
* If pay slips for selected month not yet generated → display empty state message (see copy master list – 

2. **View payroll listing table**

| **Label** | **Remarks** |
| --- | --- |
| Employee | Employee’s full name  |
| Employment Eligibility | Employee’s employment eligibility as stated in their employee profile (see [3416](https://westpoint.atlassian.net/browse/MOVE-3416), biz req 1.1, row 4) |
| Basic Salary | Based on basic salary stated in employee’s active contract (see [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.2, table 1, row 1)  Unit: $, 2 decimal places |
| Gross Salary | Sum of all items contributing to gross salary (see [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.2) Unit: $, 2 decimal places |
| Deductions | Sum of all deductions (see [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.3) Unit: $, 2 decimal places |
| Net Salary | Unit: $, 2 decimal places |
| Status | Pending confirmation / confirmed |
| Last Updated On | Date and time that pay slip was last updated |

3. **Sort payroll listing**

* Default sort by last updated on – newest to oldest
* Able to manually sort in alphabetical order by (1) employee (2) employment eligibility, (3) status
* Able to manually sort in chronological order by (1) last updated on

4. **Apply search/filter/query to payroll listing**

| **Query type** | **Label** | **Remarks** |
| --- | --- | --- |
| Search bar | “Search Payroll” (as placeholder text) | Full-text search of the following fields: Employee |
| Filter | Employment Eligibility | **Multi-select** dropdown Options: Citizen Permanent Resident Work Pass Holder Work Pass Not Required |
| Hiring Company | **Single-select** dropdown Options: Westpoint Transit Westpoint Coach Westpoint Tours |
| Department | **Single-select** dropdown with auto-complete search Options: Attendant Digital Driver Facilities Finance Human Resources Operations Sales Workshop Not applicable _Note: want to add a new department ‘Attendant’ to the hard-coded list of departments; will raise CR to align across all modules in ATOMS_  |
| Status | **Single-select** dropdown  Options: Pending Confirmation Confirmed |
| Date range picker | Last Updated On | - |

5. **Access other payroll pages from listing page**

* [Pay slip details page](https://westpoint.atlassian.net/browse/MOVE-4481) - via click on row in listing table

6. **Permissions allowed to view payroll listing**

* Master & Junior System Admin
* Any tenant staff with the permission(s) as listed in [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 3 

* E.g. user A given permission “view & edit pay slip (operations)”
* When user A first loads payroll listing page → able to see list of pay slips for all employees with department = operations

    * Able to click on any visible pay slip to view the details page / edit pay slip 
    
* If user A applies filter → department = sales 

    * No results shown in listing table 
    

---

**Acceptance Criteria**

---

## MOVE-4480 · [x] Pay Slip Details Drawer

*Story · To Define Tasks · updated 2026-11-18*

_(no description)_

---

## MOVE-4481 · Pay Slip Details Page

*Story · To Define Tasks · updated 2026-11-23*

**User Story**  
As an HR user, I want to view an employee's pay slip details, so that I can verify that the pay slip amount is accurate.

All money amounts to be displayed with unit = $, and 2 decimal places 

**Business Requirements**

1. **View pay slip full details** 

* Header:  employee’s full name + pay slip status tag

| **Field Label** | **Field Content** | **Remarks** |
| --- | --- | --- |
| Hiring Company  | Based on hiring company stated in employee’s active contract (see [3420](https://westpoint.atlassian.net/browse/MOVE-3420), biz req 2.1, row 1)  I.e. Westpoint Transit / Westpoint Coach / Westpoint Tours |  |
| Pay Slip Period | First to last date of month that pay slip is for  | E.g. for non-drivers, pay slip generated on 26 Nov 2026 → pay slip period = 1 Nov 2026 - 30 Nov 2026   For drivers, pay slip generated on 5 Nov 2026 → pay slip period = 1 Oct 2026 - 31 Oct 2026  |
| Date of Payment | If employee department =/= driver → default date of payment = 28th of the month that pay slip was auto-generated  If employee department = driver → default date of payment = 10th of the month that pay slip was auto-generated   |  |
| Mode of Payment | Default: “Bank Transfer”  |  |

* In a summary table on the side (similar design to sub-con payment / invoices) :

| **Field Label** | **Field Content** |
| --- | --- |
| Gross Salary | Sum of all items contributing to gross salary (see biz req 1.2) |
| Deductions | Sum of all deductions (see biz req 1.3)  |
| Net Salary  | Gross salary (row 1) - deductions (row 2)  |

* In line with sub-header → display total gross salary in $, 2 decimal places

    * Gross salary = basic salary - unpaid leave + allowances 
    

| **Field Label** | **Field Content** | **Remarks** |
| --- | --- | --- |
| Basic Salary | Based on basic salary stated in employee’s active contract (see [3420](https://westpoint.atlassian.net/browse/MOVE-3420), biz req 2.2, rows 3 & 4)  | During probation period (if any) = “basic salary (on probation)” as stated in active contract (see [3420](https://westpoint.atlassian.net/browse/MOVE-3420), biz req 2.2, row 3)  After probation period = “basic salary” as stated in active contract (see [3420](https://westpoint.atlassian.net/browse/MOVE-3420), biz req 2.2, row 4)  |
| Allowances | Sum of all allowances in allowances table (see below)  | Display '-' if not eligible for any allowances during pay slip period  |
| Unpaid Leave  | Calculated amount to deduct due to unpaid leave & prior-period adjustment (if any) (see [4494](https://westpoint.atlassian.net/browse/MOVE-4494)) | Display '-' if no unpaid leave taken during pay slip period  |

* Expandable table of allowances breakdown 

    * Table default collapsed 
    * Sort by allowance type → “fixed” then “unfixed”
    * If >1 item with same allowance type, sort by item in alphabetical order 
    * If no allowance items for that month’s pay slip → show empty state message (see copy master list – 
    

| **Table columns** | **Description** | **Remarks** |
| --- | --- | --- |
| Item | Name of allowance item | E.g. monthly performance incentive, standby allowance, overtime pay, etc. |
| Allowance Type | Either fixed / unfixed | See table below for categorisation of allowances |
| Amount | Allowance item amount in $ | Amounts of certain allowance items can be edited via [edit pay slip](https://westpoint.atlassian.net/browse/MOVE-4482) |

* Categorisation of allowances 

| **Allowance Item** | **Allowance Type** | **Remarks** |
| --- | --- | --- |
| Monthly performance incentive | Fixed | Part of pay slip auto-generation (see [4478](https://westpoint.atlassian.net/browse/MOVE-4478), biz req 2.1) If no monthly performance incentive (amount = $0 or blank) → monthly performance incentive not shown in table of allowances breakdown |
| Standby allowance | Fixed | Part of pay slip auto-generation (see [4478](https://westpoint.atlassian.net/browse/MOVE-4478), biz req 2.2) If employee not eligible for standby allowance or standby allowance for pay slip period = $0 → standby allowance not shown in table of allowances breakdown  |
| Overtime pay | Fixed | Part of pay slip auto-generation (see [4484](https://westpoint.atlassian.net/browse/MOVE-4484), biz req 1.5) Display overtime worked (hours) together with overtime amount to be paid e.g. “$100.00 (5 hrs)” Overtime worked = excess hours after 44 hours in work week (see [4484](https://westpoint.atlassian.net/browse/MOVE-4484), biz req 1.2, 5a)  If employee not eligible for overtime pay or overtime pay for pay slip period = $0 → overtime pay not shown in table of allowances breakdown |
| Rest day pay | Fixed | Part of pay slip auto-generation (see [4484](https://westpoint.atlassian.net/browse/MOVE-4484), biz req 1.5) If employee not eligible for rest day pay or rest day pay for pay slip period = $0 → rest day pay not shown in table of allowances breakdown  |
| Any other monthly fixed allowance in employee’s active contract  | Fixed | Part of pay slip auto-generation (see [4478](https://westpoint.atlassian.net/browse/MOVE-4478), biz req 2.3) |
| Cash incentive | Unfixed | Part of pay slip auto-generation (see [4478](https://westpoint.atlassian.net/browse/MOVE-4478), biz req 2.4) If employee has no cash incentive for pay slip period → cash incentive not shown in table of allowance breakdown  |
| Any other unfixed allowance manually added by HR user (via [edit pay slip](https://westpoint.atlassian.net/browse/MOVE-4482))  | Unfixed  | Examples of unfixed allowances: sales commission, performance bonus, leave encashment, etc.  |

| **Field Label** | **Field Content** | **Remarks** |
| --- | --- | --- |
| Employee’s CPF Contribution | Calculated amount to deduct for employee’s CPF contribution (see [4490](https://westpoint.atlassian.net/browse/MOVE-4490)) | Display ‘-' if employee does not meet criteria to be eligible for CPF contribution (see [4490](https://westpoint.atlassian.net/browse/MOVE-4490), biz req 1.1) |
| SHG Contribution  | Calculated amount to deduct for SHG contribution (see 4495) | Display '-' if employee does not meet criteria to be eligible for SHG contribution (see [4495](https://westpoint.atlassian.net/browse/MOVE-4495), biz req 1.1) |
| Group Medical Insurance  | Fixed amount ($70 / $100), if employee is eligible for group medical insurance (see [4478](https://westpoint.atlassian.net/browse/MOVE-4478), biz req 3.1) | Display ‘-' if employee’s active contract indicates that group medical insurance = not included (see [3420](https://westpoint.atlassian.net/browse/MOVE-3420), biz req 2.2, row 8) |
| Other Deductions  | Sum of amounts of any other deductions manually added by HR user (via [edit pay slip](https://westpoint.atlassian.net/browse/MOVE-4482))  | Display '-' if pay slip does not have any other deduction items  |
| Advance Salary Payment  | Fixed amount ($600 / $800 / $1000), if employee is a driver (see [4478](https://westpoint.atlassian.net/browse/MOVE-4478), biz req 3.2) | Display '-' if employee does not meet criteria to be eligibel for advance salary payment (see [4478](https://westpoint.atlassian.net/browse/MOVE-4478), biz req 3.2) |
| Incident Penalties  | Penalty incurred, if employee is a liable party of any incidents in pay slip period (see [4478](https://westpoint.atlassian.net/browse/MOVE-4478), biz req 3.3) | Display '-' if employee does not have any incident penalties in pay slip period  |

* In line with sub-header → display deductions in $, 2 decimal places

    * Deductions = employee’s CPF contribution + SHG contribution + group medical insurance + advance salary payment + incident penalties + other deductions
    
* Expandable table of other deductions breakdown 

    * * Table default collapsed 
      * Sort by alphabetical order 
      * If no other deduction items for that month’s pay slip → show empty state message (see copy master list – 
      
    

| **Table columns** | **Description** | **Remarks** |
| --- | --- | --- |
| Item | Name of deduction item | E.g. loan repayment, etc. |
| Amount | Deduction item amount in $ | Amounts of each deduction item can be edited via [edit pay slip](https://westpoint.atlassian.net/browse/MOVE-4482) |

* Display section only if employee has employment eligibility = “citizen” / “permanent resident” (see [3416](https://westpoint.atlassian.net/browse/MOVE-3416), biz req 1.1, row 4)

    * Else, hide section
    

| **Field Label** | **Field Content** |
| --- | --- |
| Employee’s CPF Contribution | Calculated amount to deduct for employee’s CPF contribution (see [4490](https://westpoint.atlassian.net/browse/MOVE-4490)) |
| Employer’s CPF Contribution | Calculated amount to deduct for employer’s CPF contribution (see [4490](https://westpoint.atlassian.net/browse/MOVE-4490)) |
| Total CPF Contribution  | Employee’s CPF + Employer’s CPF  |

| **Field Label** | **Field Content** |
| --- | --- |
| Last Updated On | Date that pay slip was last edited |
| Last Updated By | User who last edited the pay slip |
| Confirmed On | Date that pay slip status changed from pending confirmation to confirmed |
| Confirmed By | User that performed [confirm pay slip action](https://westpoint.atlassian.net/browse/MOVE-4486) |
| Created On | Date that pay slip was auto-generated |
| Created By | System |

2. **Access to other actions**

| **Action type** | **Result when action is selected** | **Allow action when**  | **Access permissions** |
| --- | --- | --- | --- |
| Edit  
(primary CTA)  | Open edit pay slip page  | Pay slip status = pending confirmation | Master & Junior System Admin Any tenant staff with permission to “xx” |
| Confirm Pay Slip  
(under actions dropdown) | Open confirm pay slip modal | Pay slip status = pending confirmation | Master & Junior System Admin Any tenant staff with permission to “xx”  |
| Download  
(under actions dropdown) | Trigger download of pay slip | Any pay slip | Master & Junior System Admin Any tenant staff with permission to “xx” |
| View Change History  
(under actions dropdown) | Open pay slip change history drawer  | Any pay slip | Master & Junior System Admin Any tenant staff with permission to “xx”  |
| Return to Pay Slip Listing | Navigate to back to pay slip listing page | Any pay slip | Master & Junior System Admin Any tenant staff with permission to “xx”  |

3. **Different permissions for viewing pay slip details page** 

| **Permission Title** | **Limited Permission Given** |
| --- | --- |
| View & edit pay slip (Attendant)  | Able to view pay slip in [payroll listing](https://westpoint.atlassian.net/browse/MOVE-4479), view pay slip details page, edit pay slip, and confirm pay slip for all employees with department = attendant  |
| View & edit pay slip (Digital) | Able to view pay slip in [payroll listing](https://westpoint.atlassian.net/browse/MOVE-4479), view pay slip details page, edit pay slip, and confirm pay slip for all employees with department = digital |
| View & edit pay slip (Driver) | Able to view pay slip in [payroll listing](https://westpoint.atlassian.net/browse/MOVE-4479), view pay slip details page, edit pay slip, and confirm pay slipp for all employees with department = driver |
| View & edit pay slip (Facilities) | Able to view pay slip in [payroll listing](https://westpoint.atlassian.net/browse/MOVE-4479), view pay slip details page, edit pay slip, and confirm pay slip for all employees with department = facilities |
| View & edit pay slip (Finance) | Able to view pay slip in [payroll listing](https://westpoint.atlassian.net/browse/MOVE-4479), view pay slip details page, edit pay slip, and confirm pay slip for all employees with department = finance |
| View & edit pay slip (HR) | Able to view pay slip in [payroll listing](https://westpoint.atlassian.net/browse/MOVE-4479), view pay slip details page, edit pay slip, and confirm pay slip for all employees with department = human resources |
| View & edit pay slip (Operations) | Able to view pay slip in [payroll listing](https://westpoint.atlassian.net/browse/MOVE-4479), view pay slip details page, edit pay slip, and confirm pay slip for all employees with department = operations |
| View & edit pay slip (Sales) | Able to view pay slip in [payroll listing](https://westpoint.atlassian.net/browse/MOVE-4479), view pay slip details page, edit pay slip, and confirm pay slip for all employees with department = sales |
| View & edit pay slip (Workshop) | Able to view pay slip in [payroll listing](https://westpoint.atlassian.net/browse/MOVE-4479), view pay slip details page, edit pay slip, and confirm pay slip for all employees with department = workshop |
| View & edit pay slip (dept N.A.) | Able to view pay slip in [payroll listing](https://westpoint.atlassian.net/browse/MOVE-4479), view pay slip details page, edit pay slip, and confirm pay slip for all employees with department = not applicable |

Note: in future MVP, when implement tenant setting modules where tenant able to configure own departments, should ideally auto-create permission for pay slip module based on department, if possible. 

4. **Permissions allowed to view pay slip details page** 

* Master & Junior System Admin
* Any tenant staff with the permission(s) in biz req 3

---

**Acceptance Criteria**

‌

---

* Tenant logo
* Hiring companies & each company’s info (UEN, address, contact, etc.) 
* Default date of payment 
* Department

---

## MOVE-4482 · Edit Pay Slip

*Story · To Define Tasks · updated 2026-11-24*

**User Story**

As an HR user, I want to be able to edit a pay slip in case there are adjustments to the allowances, deductions, or discrepancies in auto-calculated amounts, so that the correct salary can be paid to employee and employee can also receive an accurate pay slip. 

**Business Requirements**

1. **Access edit action for pay slip with status = pending confirmation**

* Edit action (primary CTA) on pay slip details page if pay slip status = pending confirmation

    * Disable edit button with tooltip if pay slip status = confirmed (see copy master list – )
    

2. **Edit limited fields in pay slip**

* Primary CTA: ‘Save’
* Secondary CTA: ‘Cancel’

| **Field Label** | **Required / Optional** | **Editable / Disabled** |
| --- | --- | --- |
| Hiring Company | - | Disabled |
| Pay Slip Period | - | Disabled |
| Date of Payment | Required | Editable → date picker |
| Mode of Payment | Required | Editable → text input |
| Gross Salary | - | Disabled → should auto-update when any amounts contributing to gross salary is changed |
| Deductions | - | Disabled → should auto-update when any amounts contributing to deductions is changed |
| Net Salary  | - | Disabled → should auto-update when any amounts contributing to gross salary and/or deductions is changed |

| **Field Label** | **Required / Optional** | **Editable / Disabled** |
| --- | --- | --- |
| Basic Salary | - | Disabled |
| Allowances | - | Disabled → should auto-update when any amounts contributing to allowances is changed |
| Unpaid Leave  | Optional | Editable  Number input ($, 2 decimal places) Able to accept $0 or blank input → display as '-' on details page, upon saving edits  If original data on details page was already '-' (see [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.2, table 1, row 3) → display as blank input on edit page  |

* In line with sub-header → display gross salary in $, 2 decimal places

    * Amount should auto-update when any amounts contributing to gross salary is changed (should reflect same amount as shown in basic info – see biz req 1.1, row 5)
    
* Within table of allowances breakdown:

    * For existing (auto-generated) items 
    
        * Able to edit amount only i.e. unable to edit item name or allowance type 
        * Unable to remove items that have been auto-generated
        
    * Able to add and remove new items (i.e. additional table rows) as per below
    

| **Table columns** | **Required / Optional** | **Description** | **Remarks** |
| --- | --- | --- | --- |
| Item  | Required | Single-select dropdown Options: Sales commission Performance bonus Leave encashment Others → prompt manual text input (required) | If ‘others’ → upon save, item name appears as “others (manual text input)”  |
| Allowance Type | - | Default: unfixed → disabled | Unable to add fixed allowances to pay slip |
| Amount | Required | Number input  Unit: $, 2 decimal places  |  |

| **Field Label** | **Required / Optional** | **Editable / Disabled** |
| --- | --- | --- |
| Employee’s CPF Contribution | Required, if editable | Editable if existing value =/= '-'  Number input ($, 2 decimal places) Able to accept $0 as an input; display as $0 on details page, upon saving edits  I.e. disable if existing value = '-' |
| SHG Contribution  | Required, if editable | Editable if existing value =/= '-' Number input ($, 2 decimal places) Able to accept $0 as an input; display as $0 on details page, upon saving edits  I.e. disable if existing value = '-' |
| Group Medical Insurance  | Required, if editable | Editable if existing value =/= '-'  Number input ($, 2 decimal places) Able to accept $0 as an input; display as $0 on details page, upon saving edits  I.e. disable if existing value = '-' |
| Other Deductions  | - | Disabled → should auto-update when any amounts contributing to other deductions (in table below) is changed |
| Advance Salary Payment  | Required, if editable | Editable if existing value =/= '-' Number input ($, 2 decimal places) Able to accept $0 as an input; display as $0 on details page, upon saving edits  I.e. disable if existing value = '-' |
| Incident Penalties  | Optional | Editable Number input ($, 2 decimal places) Able to accept $0 or blank input → display as '-' on details page, upon saving edits  If original data on details page was already '-' (see [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.3, table 1, row 6) → display as blank input on edit page  |

* In line with sub-header → display deductions in $, 2 decimal places

    * Amount should auto-update when any amounts contributing to deductions is changed (should reflect same amount as shown in basic info – see biz req 1.1, row 6)
    
* Within table of allowances breakdown:

    * Able to add or remove new items (i.e. additional table rows) as per below
    

| **Table columns** | **Required / Optional** | **Description** | **Remarks** |
| --- | --- | --- | --- |
| Item | Required  | Single-select dropdown Options: Loan repayment Others → prompt manual text input (required) | If ‘others’ → upon save, item name appears as “others (manual text input)”  |
| Amount | Required | Number input  Unit: $, 2 decimal places  |  |

| **Field Label** | **Required / Optional** | **Editable / Disabled** |
| --- | --- | --- |
| Employee’s CPF Contribution | - | Disabled → can only be edited in biz req 2.3, row 1 |
| Employer’s CPF Contribution | Required | Editable → number input ($, 2 decimal places) |
| Total CPF Contribution  | - | Disabled → should auto-update when either employee’s CPF contribution and/or employer’s CPF contribution is changed |

3. **Save edits, or cancel** 

* When user clicks ‘save’:

    * Pay slip edits saved successfully
    * No change to pay slip status (remains as ‘confirmed’) 
    * Redirect to pay slip details page
    * View success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –
    

* When any required fields are missing input → unable to save edits

    * Display error toaster message (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – 
    * Required fields with missing input in error state (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – 
    

* When user clicks ‘cancel':

    * Pay slip is not updated, no edits saved
    * Redirect to pay slip details page
    
* Note: similar outcome (pay slip not updated, no data saved) when user close browser, refresh browser, or select ‘back’ on browser

4. **Permission to edit pay slip**

* Master & Junior System Admin
* Any tenant staff with the permission(s) as listed in [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 3 

    * If user is able to view the [pay slip details page](https://westpoint.atlassian.net/browse/MOVE-4481), then user is able to edit the pay slip
    

---

**Acceptance Criteria**

---

## MOVE-4483 · Download Pay Slip

*Story · To Define Tasks · updated 2026-11-24*

**User Story**  
As an HR user, I want to be able to download the pay slip, so that I can send it to the employee or government when requested.

**Business Requirements**

1. **Access ‘download’ action**

* Download enabled for all pay slips

| **Page** | **‘Download’ button** | **Result of selecting ‘download’** |
| --- | --- | --- |
| Details Page | Under ‘actions’ dropdown | Download individual pay slip (see biz req 4)  |
| Listing | Primary CTA  | Bulk download of selected pay slips (see biz req 5)  |

2. **Download pay slip in PDF with department-dependent format** 

* Naming format for all downloaded PDF files: “{{Employee’s full name}}\_{{pay slip period}}”

* If employee’s department = driver → PDF format that is automatically downloaded should be “driver version” 

    * Mock up reference → <custom data-type="smartlink" data-id="id-0">https://docs.google.com/document/d/1_XVNtsWCwq8x6gJpPcc6PdM3znuci3cd60MEIU4Gxh8/edit?usp=sharing</custom> 
    
* If employee’s department =/= driver → PDF format that is automatically downloaded should be “standard version”

    * Mock up reference →<custom data-type="smartlink" data-id="id-1">https://docs.google.com/document/d/12js1cx9DD8Bbhybkz2msaiEpVKSQbJbBdMLNrn0SUXw/edit?usp=sharing</custom>
    

| **Item in PDF pay slip** | **Pay slip version** | **Source of data / remarks** | **Ticket reference** |
| --- | --- | --- | --- |
| Pay Slip Period   | Standard & driver | Pay slip period as shown on pay slip details page | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.1, table 1, row 2 |
| Name | Standard & driver | Employee’s full name as per recorded in employees module  | [3416](https://westpoint.atlassian.net/browse/MOVE-3416), biz req 1 (page header) |
| NRIC/FIN | Standard & driver | Employee’s identification number as per recorded in employees module | [3416](https://westpoint.atlassian.net/browse/MOVE-3416), biz req 1.1, table 1, row 7 (main text) |
| Job Title | Standard & driver | Employee’s job title as per employee’s current active contract/addendum, that the pay slip was generated from  | [3419](https://westpoint.atlassian.net/browse/MOVE-3419), biz req 1.1, row 6 |
| Date of Payment | Standard | Default for now: last day of pay slip generation month  E.g. generate pay slip on 26 Nov 2026 → date of payment = **30 Nov 2026**  | [4478](https://westpoint.atlassian.net/browse/MOVE-4478), biz req 1.1 & 1.2  |
| Date of Payment | Driver | Default for now: 10th of pay slip generation month  E.g. generate pay slip on 5 Nov 2026 → pay slip period = 1 Oct 2026 - 31 Oct 2026  Date of payment = **10 Nov 2026** | [4478](https://westpoint.atlassian.net/browse/MOVE-4478), biz req 1.1 & 1.2  |
| Mode of Payment | Standard & driver | Default for now: “Bank Transfer”  |  |
| Date Joined | Standard & driver | Contract start date as per employee’s current active contract/addendum, that the pay slip was generated from  | [3419](https://westpoint.atlassian.net/browse/MOVE-3419), biz req 2.1, row 4 |
| Basic Salary  | Standard & driver  | Employee’s basic salary as shown on pay slip details page  | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.2, table 1, row 1 |
| Unpaid Leave | Standard & driver  | Amount to deduct from basic salary for any unpaid leave & prior-period adjustment, as shown on pay slip details page  If unpaid leave on pay slip details page shows '-' → hide field on PDF pay slip  | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.2, table 1, row 3 |
| {Fixed allowance item} | Standard | For every item in the table of allowances breakdown on pay slip details page, with **allowance type = fixed** → display as individual line item under ‘fixed allowances’ section of PDF pay slip. This includes: Monthly performance incentive Standby allowance  Any other monthly allowance item in current active contract/addendum that pay slip was generated from  If table of allowances breakdown on pay slip details page does not have any item with allowance type = fixed → hide fixed allowances section (blue header row) completely  | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.2, tables 2 & 3 |
| Fixed Monthly Allowances | Driver | Sum of amounts of every item in the table of allowances breakdown on pay slip details page, with **allowance type = fixed**  If table of allowances breakdown on pay slip details page does not have any item with allowance type = fixed → hide fixed allowances section (blue header row) completely  | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.2, tables 2 & 3 |
| {Unfixed allowance item} | Standard & driver  | For every item in the table of allowances breakdown on pay slip details page, with **allowance type = unfixed** → display as individual line item under ‘unfixed allowances’ section of PDF pay slip If table of allowances breakdown on pay slip details page does not have any item with allowance type = unfixed → hide unfixed allowances section (blue header row) completely  | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.2, tables 2 & 3 |
| **Gross Salary** | Standard & driver  | Gross salary as shown on pay slip details page  Should tally with \[basic salary (row 9) - unpaid leave (row 10) + fixed allowances (rows 11 & 12) + unfixed allowances (row 13)\] | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.1, table 2, row 1 |
| Employee’s CPF | Standard & driver  | Employee’s CPF contribution as shown on pay slip details page  If employee’s CPF contribution on pay slip details page shows ‘-' → show '-’ on PDF pay slip | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.3, table 1, row 1 |
| CDAC/MBF/SINDA/ECF | Standard & driver  | Employee’s SHG contribution as shown on pay slip details page  If SHG contribution on pay slip details page shows ‘-' → show '-’ on PDF pay slip | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.3, table 1, row 2 |
| Group Medical Insurance | Standard & driver  | Employee’s group medical insurance as shown on pay slip details page  If group medical insurance on pay slip details page shows ‘-' → show '-’ on PDF pay slip | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.3, table 1, row 3 |
| Advance Salary Payment | Standard & driver  | Employee’s advance salary payment as shown on pay slip details page  If advance salary payment on pay slip details page shows '-' → hide field on PDF pay slip | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.3, table 1, row 5 |
| Incident Penalties | Standard & driver  | Employee’s incident penalties as shown on pay slip details page  If incident penalties on pay slip details page shows '-' → hide field on PDF pay slip | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.3, table 1, row 6 |
| {Deduction item}  | Standard & driver  | For every item in the table of deductions breakdown on pay slip details page → display as individual line item under ‘deductions’ section of PDF pay slip | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.3, table 2 |
| **Net Salary Paid** | Standard & driver  | Net salary as shown on pay slip details page  Should tally with \[gross salary (row 14) - deductions (rows 15 - 20)\]  | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.1, table 2, row 3 |
| Annual Leave Balance | Standard & driver  | Employee’s leave balance for leave type = annual leave / annual leave (drivers), as at point of generating pay slip  Unit: days  | [3494](https://westpoint.atlassian.net/browse/MOVE-3494), biz req 2, row 6 |
| Employee’s CPF | Standard & driver  | Employee’s CPF contribution as shown on pay slip details page (should reflect same amount as row 15 above, if any)  Hide field if employee has employment eligibility =/= “citizen” / “permanent resident” | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.4, row 1 |
| Employer’s CPF | Standard & driver  | Employer’s CPF contribution as shown on pay slip details page  Hide field if employee has employment eligibility =/= “citizen” / “permanent resident” | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.4, row 2 |
| Total CPF Contribution | Standard & driver  | Total CPF contribution as shown on pay slip details page  Hide field if employee has employment eligibility =/= “citizen” / “permanent resident” | [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.4, row 3 |

3. **Indicate if downloaded pay slip is pending confirmation**

* If pay slip status at point of download = pending confirmation → PDF pay slip should be downloaded with watermark (as per mock ups in biz req 2.1) 
* If pay slip status at point of download = confirmed → PDF pay slip should be downloaded without watermark 

4. **Download individual pay slip**

* Trigger download of PDF pay slip immediately when user clicks ‘download’ 
* Naming and file format of downloaded PDF as per biz req 2 

5. **Bulk download pay slips in zip folder** 

* When user selects ‘download’ primary CTA on listing page → enter selection mode, select which pay slips to download → select ‘download’ again → trigger download of zip file of selected pay slips

* Each row in the listing has its own selection box → all selected pay slips are downloaded in the same zip folder 
* Disable monthly toggle on listing page 
* Remove filter, search bar, date range selection for last updated on 
* View ‘download’ button (primary CTA) and ‘cancel’ button (secondary CTA) 

    * Select ‘download’ → trigger bulk download of selected pay slips 
    * Select ‘cancel’ → listing page returns to default mode 
    

* Naming format for downloaded zip folder: “Pay Slips\_{{pay slip period}}” 
* Zip file contains individual PDF of selected pay slips 

    * Naming and file format as per biz req 2 (i.e. exactly same as when download pay slip individually via pay slip details page - biz req 4) 
    

5. **Permissions allowed to download payslip**

* Master & Junior System Admin
* Any tenant staff with the permission(s) as listed in [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 3

    * If user is able to view the pay slip on listing / view [pay slip details page](https://westpoint.atlassian.net/browse/MOVE-4481), then user is able to download the pay slip
    

---

**Acceptance Criteria**

---

* Tenant logo (image)
* Date of payment (driver & standard) 
* Mode of payment (driver & standard)

---

## MOVE-4484 · [Supplementary Info] Calculate Overtime Pay & Rest Day Pay

*Story · To Define Tasks · updated 2026-11-25*

Note: 

* Overtime pay awarded only if employee’s active contract states overtime eligible = “yes” (see [3419](https://westpoint.atlassian.net/browse/MOVE-3419), biz req 2.2, row 4)
* Rest day pay awarded to all employees whose department = driver 
* Overtime & rest day pay are categorised as allowance type = fixed 

| **Vehicle Capacity** | **Overtime duration = 15 min** | **Overtime duration = 30 min** | **Overtime duration = 45 min** | **Overtime duration = 60 min** |
| --- | --- | --- | --- | --- |
| 0 - 18 | $7.00 | $9.00 | $10.00 | $11.00 |
| 19 - 29 | $9.00 | $10.00 | $11.00 | $13.00 |
| 30 or more  | $10.00 | $11.00 | $13.00 | $14.00 |

* The same rate is used to calculate overtime / rest day pay 
* Rate is in 15 min blocks 

    * If duration to be paid for overtime / rest day > 60 min e.g. 75 min → use 60 min rate + 15 min rate 
    
* Rate used based on vehicle capacity of driver’s assigned vehicle 

For every employee with department = driver → check driver’s weekly assignment (Mon-Sun) for the previous month : 

1. Check daily schedule → count total duration of trips assigned to driver from Monday - Friday 
2. Check daily schedule → count total duration of trips assigned to driver on Saturday 
3. Check daily schedule → count total duration of trips assigned to driver on Sunday 
4. Compare (2) & (3) → day (Sat/Sun) with lower duration determined to be driver’s “rest day”, other day with higher duration determined to be driver’s “weekend work day” 

    1. **If duration worked on driver’s “rest day” >0 → driver given rest day pay**
    
5. Sum (1) and duration of trips on driver’s “weekend work day” = driver’s total weekly hours  

    1. **If driver’s total weekly hours >44 hours → driver given overtime pay for excess hours, if active contract states overtime eligible = yes** 
    
        1. Excess hours after 44 hours = overtime worked 
        
    2. If active contract states overtime eligible = no → no overtime pay given even if total weekly hours > 44 hours 
    

See example scenarios in biz req 1.3

Same logic applies even if the “rest day” / “weekend work day” is a public holiday → difference for PH is the off-in-lieu \[manually\] added to drivers' leave entitlement, if any 

* For all example scenarios, assume driver’s assigned vehicle has vehicle capacity = 23 

1. Total duration of trips assigned to driver from Mon - Fri = 40 hours 
2. Total duration of trips assigned to driver on Sat = 4 hours 
3. Total duration of trips assigned to driver on Sun = 9.5 hours 
4. I.e. Sat = driver’s “rest day” 

    1. **Rest day pay = 4 hours \* $13 = $52** 
    
5. Driver’s total weekly hours = 40 + 9.5 = 49.5 hours 

    1. Excess hours eligible for overtime pay = 49.5 - 44 = 5.5 hours 
    2. **Overtime pay = (5 hours \* $13) + (0.5 hours \* $10) = $70**
    

1. Total duration of trips assigned to driver from Mon - Fri = 35 hours 
2. Total duration of trips assigned to driver on Sat = 4 hours 
3. Total duration of trips assigned to driver on Sun = 9 hours 
4. I.e. Sat = driver’s “rest day”

    1. **Rest day pay = 4 hours \* $13 = $52** 
    
5. Driver’s total weekly hours = 35 + 9 = 44 hours 

    1. Excess hours eligible for overtime pay = 44 - 44 = 0 hours 
    2. **Overtime pay = $0** 
    

1. Total duration of trips assigned to driver from Mon - Fri = 48 hours 
2. Total duration of trips assigned to driver on Sat = 9 hours 
3. Total duration of trips assigned to driver on Sun = 0 hours 
4. I.e. Sun = driver’s “rest day”

    1. **Rest day pay = 0 hours = $0** 
    
5. Driver’s total weekly hours = 48 + 9 = 57 hours 

    1. Excess hours eligible for overtime pay = 57 - 44 = 13 hours 
    2. **Overtime pay = 13 hours \* $13 = $169** 
    

* Pay for rest day/overtime if the day falls within the pay slip month 

* 1 Oct 2026 = Thursday
* On 5 Oct 2026 → generate pay slip for own drivers for work done in Sep 2027 

    * No need to calculate overtime / rest day pay for 3 & 4 Oct (Sat & Sun) 
    
* On 5 Nov 2026 → generate pay slip for own drivers for work done in Oct 2027 

    * Check total duration of trips assigned to driver from 28 Sep - 2 Oct (Mon - Fri) 
    * Check total duration of trips assigned to driver on 3 Oct (Sat) & 4 Oct (Sun) 
    
        * Determine which is “rest day” / “weekend work day” → calculate rest day pay and overtime pay accordingly as per biz req 1.2 / 1.3 
        
    

* 1 Nov 2026 = Sunday
* On 5 Nov 2026 → generate pay slip for own drivers for work done in Oct 2027 

    * Check total duration of trips assigned to driver from 26 Oct - 30 Oct (Mon - Fri) = 44 hours
    * Check total duration of trips assigned to driver on 31 Oct (Sat) = 3 hours
    * Check total duration of trips assigned to driver on 1 Nov (Sun) = 4 hours 
    * I.e. 31 Oct (Sat) = driver’s rest day 
    
        * **Rest day pay included in Oct pay slip = 3 hours \* $x**
        
    * Driver’s total weekly hours = 44 + 4 = 48 hours 
    
        * Excess hours eligible for overtime pay = 48 - 44 = 4 hours
        * **Overtime pay for 1 Nov not included in Oct pay slip = 4 hours \* $x**
        
    
* On 5 Dec 2026 → generate pay slip for own drivers for work done in Nov 2027 

    * **Includes overtime for 1 Nov = 4 hours \* $x**
    

* Sum of all overtime / rest day pay amounts for all weekends within the pay slip period 
* This total is the amount that is displayed as the overtime pay / rest day pay on pay slip details page

---

## MOVE-4485 · [x] [Supplementary Info] Calculate Standby Allowance

*Story · To Define Tasks · updated 2026-11-11*

Note: standby allowance awarded only if employee’s active contract states standby allowance eligible = “yes” (see [3419](https://westpoint.atlassian.net/browse/MOVE-3419), biz req 2.2, row 3)

| **Day on Standby Duty** | **Standby Allowance per Duty Day** |
| --- | --- |
| Weekdays (Monday - Friday) | $15.00 |
| Saturday | $40.00 |
| Sunday & public holidays | $70.00 |

* Standby allowance calculated on monthly basis, from 1st of month to last day of month 
* To check assigned ops members on each date in the month, as stated in the shift details card (see [3659](https://westpoint.atlassian.net/browse/MOVE-3659), biz req 2, row 1) / roster details drawer (see [3967](https://westpoint.atlassian.net/browse/MOVE-3967), biz req 2, row 2) 

    * Note: should not reference shift pattern, as standby duty assignment might have been edited for individual dates, which differ from the default assignment in shift pattern 
    
* For every employee eligible for standby allowance, sum up the number of weekdays / Saturdays / Sundays & PHs that month that they were assigned to standby duty 

    * Calculate total standby allowance for that month using rate in biz req 1.1

---

## MOVE-4486 · Confirm Pay Slip

*Story · To Define Tasks · updated 2026-11-19*

**User Story**

As an HR user, I want to confirm pay slips that are pending confirmation, so that I know they are accurate and ready for payment to employee. 

**Business Requirements** 

1. **Access ‘confirm pay slip' action**

* Option to ‘confirm pay slip’ under the ‘actions’ button on the [pay slip details page](https://westpoint.atlassian.net/browse/MOVE-4481)
* Action enabled when pay slip status =  pending confirmation

    * Else, disable ‘confirm pay slip’ button with tooltip (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – 
    

2. **Prompt user to confirm action**

* When user click on ‘confirm pay slip’ button → open confirm pay slip modal (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) –

* Result of selecting ‘confirm’ on modal:

    * Confirm pay slip modal closes
    * User remains on pay slip details page
    * Update pay slip status = confirmed
    
        * Employee (that pay slip belongs to) able to view their confirmed pay slip on their personal dashboard
        
    * Display success toaster (see [copy master list](https://cjkzpatv06w.sg.larksuite.com/wiki/Fow2we8Yji8m0Akh5RQlgU8Pgfc?from=from_copylink) – 
    * Reflect ‘confirmed on’ & ‘confirmed by’ in additional information section of [pay slip details page](https://westpoint.atlassian.net/browse/MOVE-4481) (see biz req 1.5)
    

* Result of selecting ‘cancel’ (same as when user clicks on 'x' button or anywhere outside modal) :

    * Confirm pay slip modal closes
    * User remains on pay slip details page
    * No change to pay slip status (i.e. remains as pending confirmation)
    

3. **Permissions allowed to confirm pay slip**

* Master & Junior System Admin
* Any tenant staff with the permission(s) as listed in [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 3

    * If user is able to view the [pay slip details page](https://westpoint.atlassian.net/browse/MOVE-4481), then user is able to confirm the pay slip
    

---

**Acceptance Criteria**

---

## MOVE-4487 · [KIV] Payroll Highlights 

*Story · To Define Tasks · updated 2026-11-19*

**User Story**

As an HR user, I want to be reminded of when a there are pay slips still pending confirmation this month and last month so that I can ensure that all pay slips are eventually confirmed.

**Business Requirements**

1. **View payroll highlights**

| **Highlight** | **Purpose** | **Remarks** |
| --- | --- | --- |
| Pending Confirmation (Previous Month) | To view pay slips with pay slip period = previous month, and status = pending confirmation  | Highlight count should be specific to the list of pay slips that user is permitted to view based on user’s permission (see [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 3 & 4) |
| Pending Confirmation (Current Month) | To view pay slips with pay slip period = current month, and status = pending confirmation  |

2. **Payroll highlights as quick filters**

* Clicking a highlight filters the listing page by its respective condition
* Highlight filter overrides any previously applied filters

---

**Acceptance Criteria**

---

## MOVE-4488 · Pay Slip Change History

*Story · To Define Tasks · updated 2026-11-24*

**User Story** 

As an HR user, I want to view the history of changes made to an employee’s pay slip, so that I can audit who made changes, when, and what was changed.

**Business Requirements**

1. **Access 'view change history’**

* On the pay slip details page → access ‘view change history’ drawer (under ‘actions’ dropdown)

2. **Capture all pay slip edits and actions**

![](blob:https://media.staging.atl-paas.net/?type=file&localId=a0ef86accf17&id=f61d3be7-ec1d-4355-a348-be160c377ad0&&collection=&height=155&occurrenceKey=null&width=499&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)
| **Edit type** | **Field edited** | **Previous input** | **New input** | **Remarks** |
| --- | --- | --- | --- | --- |
| “Edit” \[See biz req 2.2 for details\] | Field label | Previous input of field edited | New input of field edited | When use edit function  One “row” in change history timeline per edited field (even if edited in same session)  See biz req 2.2 for details |

| **Field label to use under “field edited”**  | **Previous input** | **New input** | **Remarks** |
| --- | --- | --- | --- |
| Date of Payment | Previous date of payment | New date of payment | Format: DD MMM YYYY |
| Mode of Payment | Previous mode of payment | New mode of payment | Text input |
| Unpaid Leave | Previous unpaid leave amount | New unpaid leave amount | $, 2 decimal places |
| {Existing Allowance Item} | Previous allowance item amount | New allowance item amount | {Existing Allowance Item} refers to item name of allowance for existing (auto-generated) allowance items (see [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.2, table 2, row 1) If edit existing allowance item → only able to edit $ amount  |
| {New Allowance Item} | - | New allowance item amount | {New Allowance Item} refers to item name of allowance item manually added by HR user when editing pay slip (see [4482](https://westpoint.atlassian.net/browse/MOVE-4482), biz req 2.2, table 2, row 1) If add new allowance item → disabled allowance type = unfixed (no need to show in change history)   |
| Employee’s CPF Contribution | Previous employee’s CPF contribution amount | New employee’s CPF contribution amount | $, 2 decimal places |
| SHG Contribution | Previous SHG contribution amount | New SHG contribution amount | $, 2 decimal places |
| Group Medical Insurance | Previous group medical insurance amount | New group medical insurance amount | $, 2 decimal places |
| Advance Salary Payment | Previous advance salary payment amount | New advance salary payment amount | $, 2 decimal places |
| Incident Penalties | Previous incident penalties amount | New incident penalties amount | $, 2 decimal places Unless amount = $0, or left blank → then amount displayed as '-'  |
| {Existing Other Deduction Item} | Previous deduction item amount | New deduction item amount | {Existing Other Deduction Item} refers to item name of deduction for existing (auto-generated) deduction items (see [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 1.3, table 2, row 1) |
| {New Other Deduction Item} | - | New deduction item amount | {New Other Deduction Item} refers to item name of deduction item manually added by HR user when editing pay slip (see [4482](https://westpoint.atlassian.net/browse/MOVE-4482), biz req 2.3, table 2, row 1) |
| Employer’s CPF Contribution | Previous employer’s CPF contribution amount | New employer’s CPF contribution amount | $, 2 decimal places |

3. **Apply search/filter/query to change history**

| **Query type** | **Label** | **Remarks** |
| --- | --- | --- |
| Search bar |  | Full-text search of Previous input New input |
| Filter | User | Multi-select dropdown with auto-complete search  |
| Field Edited |
| Date range picker | Date of edit | - |

4. **Permissions to view pay slip change history**

* Master & Junior System Admin
* Any tenant staff with the permission(s) as listed in [4481](https://westpoint.atlassian.net/browse/MOVE-4481), biz req 3 

    * If user is able to view the [pay slip details page](https://westpoint.atlassian.net/browse/MOVE-4481), then user is able to view the pay slip change history
    

---

**Acceptance Criteria**

---

## MOVE-4490 · [Supplementary Info] Calculate CPF Contribution

*Story · To Define Tasks · updated 2026-11-17*

* CPF contribution applicable only for employees with employment eligibility = “citizen” / “permanent resident” (see [3416](https://westpoint.atlassian.net/browse/MOVE-3416), biz req 1.1, row 4)

| **Employee’s age (years)** | **EMPLOYEE CPF contribution by % of gross salary** | **EMPLOYER CPF contribution by % of gross salary** |
| --- | --- | --- |
| 55 and below | 20% | 17% |
| Above 55 to 60 | 18% | 16% |
| Above 60 to 65 | 12.5% | 12.5% |
| Above 65 to 70 | 7.5% | 9% |
| Above 70 | 5% | 7.5% |

* **Total CPF contribution** = employee’s CPF contribution + employer’s CPF contribution
* As employee grows older, the new contribution rate will apply from 1st day of the month after employee’s birthday 

    * E.g. employee turns 66 on 20 Oct 2026 → deduct 7.5% of gross salary for CPF contribution from 1 Nov 2026 
    
* Both employee & employer CPF contribution rates are subject to OW & AW wage ceiling (see biz req 1.3 - 1.5) 

Note: only employee CPF contribution is deducted from employee’s gross salary

* Gross salary (“total wages”) comprises items that are categorised as “ordinary wage” or “additional wage” (see table below) 

\[For info only\] definition of ordinary & additional wages: 

* **Ordinary wage** (OW) = wages given to an employee for their employment in that month & payable by 14th of the following month
* **Additional wage** (AW) = wages that are not specifically for employment in that month 

| **Item Contributing to Gross Salary** | **Ordinary/Additional Wage** | **Calculation** |
| --- | --- | --- |
| Basic salary | Ordinary | Auto |
| Unpaid leave (-ve amount) | Ordinary | Auto |
| Prior-period adjustment (-ve amount)  | Ordinary | Auto |
| Monthly performance incentive | Ordinary | Auto |
| Standby allowance | Ordinary | Auto |
| Any other monthly fixed allowance in contract  | Ordinary | Auto |
| Overtime pay | Ordinary | Auto |
| Rest day pay | Ordinary | Auto |
| Sales commission | Ordinary | Manual (via edit pay slip) |
| Performance bonus | Additional | Manual (via edit pay slip) |
| Leave encashment | Additional | Manual (via edit pay slip) |
| Any other allowance manually keyed in  | Additional | Manual (via edit pay slip) |

Note: while **unpaid leave** & **prior-period adjustments** are -ve amounts and no CPF contribution is paid for it, it affects the actual OW paid to employee for that month, which in turn affects utilisation of OW ceiling (see biz req 1.4) & calculation of AW ceiling (see biz req 1.5)

* **Ordinary wage (OW) ceiling**  = $8,000 

    * Ceiling is fixed per month, subject to policy changes by the government 
    
* OW subject to CPF contribution = $8,000 or actual OW paid to employee for that month, whichever is lower 

* Employee’s gross salary for Oct 2026 = $10,000 

    * Of which, no additional wage items (i.e. all items in employee’s gross salary categorised as OW) 
    
* Employee’s age = 40 years 
* Calculated CPF contribution = 20% \* $8,000 = $1,600

    * Remaining $2,000 not subject to CPF 
    

* In one calendar year, the maximum annual salary that can be subject to CPF is **$102,000**
* **Additional wage (AW) ceiling** = $102,000 - total ordinary wage subject to CPF for the year 
* Unlike OW, the additional wage (AW) ceiling is calculated as an annual ceiling (not monthly ceiling)  

    * To estimate AW ceiling at every AW payment (i.e. when gross salary for that month includes any AW item(s)) using estimated monthly OW subject to CPF
    * To re-calculate final AW ceiling in Dec / last month of employment, whichever is earlier, based on actual OW subject to CPF for the year
    
        * Any shortfall in CPF contributions to be paid in Dec / last month of employment 
        
    
* AW subject to CPF contribution = remaining AW ceiling or actual AW paid to employee, whichever is lower 

    * Remaining AW ceiling = AW ceiling - AW that has already been subject to CPF for the year 
    
* No pro-ration of AW ceiling calculation, even if employee join/leave mid month 

    * Once AW ceiling is determined using above formula, any AW paid is assessed against that ceiling in full, up to remaining unused ceiling
    

* **Jan**

    * OW = $5,000, AW = $1,000
    
        * Estimated AW ceiling= $102,000 - ($5,000 \* 12 months) = $42,000 
        * AW subject to CPF contribution in Jan = $1,000
        
    
* **Feb - Nov** → OW = $5,000 per month, AW = $0 → no need to estimate AW ceiling 
* **Dec**

    * OW = $5,000, AW = $2,000 
    
        * Calculate final AW ceiling = estimated AW ceiling in Jan = $42,000 
        * Remaining AW ceiling = $42,000 - $1,000 = $41,000 > $2,000
        * AW subject to CPF contribution in Dec = $2,000
        
    

* **Jan**

    * OW = $5,000, AW = $10,000 
    
        * Estimated AW ceiling= $102,000 - ($5,000 \* 12 months) = $42,000 
        * AW subject to CPF contribution in Jan = $10,000
        
    
* **Feb - May** → OW = $5,000 per month, AW = $0 → no need to estimate AW ceiling 
* **Jun** 

    * OW = $6,000, AW = $20,000 
    
        * Estimated AW ceiling = $102,000 - \[($5,000 \* 5 months)+ ($6,000 \* 7 months)\] = $35,000 
        * Remaining AW ceiling = $35,000 - $10,000 = $25,000 > $20,000
        * AW subject to CPF contribution in Jun = $20,000
        
    
* **Jul - Nov** → OW = $6,000 per month, AW = $0 → no need to estimate AW ceiling
* **Dec** 

    * OW = $6,000, AW = $30,000 
    
        * Calculate final AW ceiling = estimated AW ceiling in Jun = $35,000 
        * Remaining AW ceiling = $35,000 - $10,000 - $20,000 = $5,000 < $30,000
        * AW subject to CPF contribution in Dec = $5,000
        
    

* **May**

    * OW = $5,000, AW = $1,000 
    
        * Estimated AW ceiling= $102,000 - ($5,000 \* 8 months) = $62,000 
        * AW subject to CPF contribution in Jan = $1,000
        
    
* **Jun - Nov** → OW = $5,000 per month, AW = $0 → no need to estimate AW ceiling 
* **Dec** 

    * OW = $5,000, AW = $2,000 
    
        * Calculate final AW ceiling = estimated AW ceiling in May = $62,000 
        * Remaining AW ceiling = $62,000 - $1,000 = $61,000 > $2,000
        * AW subject to CPF contribution in Dec = $2,000
        
    

* **Jan**

    * OW = $5,000, AW = $20,000 
    
        * Estimated AW ceiling= $102,000 - ($5,000 \* 12 months) = $42,000 
        * AW subject to CPF contribution in Jan = $20,000
        
    
* **Feb** 

    * OW = $5,000, AW = $25,000
    
        * Estimated AW ceiling in Feb = estimated AW ceiling in Feb = $42,000
        * Remaining AW ceiling = $42,000 - $20,000 = $22,000 < $25,000
        * AW subject to CPF contribution in Feb = $22,000 
        
    
* **Mar - May** → OW = $5,000 per month, AW = $0 → no need to estimate AW ceiling 
* **Jun → employee’s last month of service**

    * OW = $5,000, AW = $5,000 
    
        * Calculate final AW ceiling = $102,000 - ($5,000 \* 6 months) = $72,000 
        * Remaining AW ceiling = $72,000 - $20,000 - $22,000 = $30,000 > $5,000 (AW paid in Jun) + $3,000 (AW paid in Feb that was earlier not subject to CPF contribution) 
        * AW subject to CPF contribution in Jun = $5,000 + $3,000 = $8,000
        
    

* For more detailed examples, see attached PDF 

![](blob:https://media.staging.atl-paas.net/?type=file&localId=ad4d562faf0c&id=0237d4de-6495-45d2-a22e-6ed6a02f39b4&&collection=&height=null&occurrenceKey=null&width=null&__contextId=null&__displayType=null&__external=false&__fileMimeType=null&__fileName=null&__fileSize=null&__mediaTraceId=null&url=null)---

* CPF contribution rate & age band 
* CPF annual salary ceiling 
* CPF OW ceiling

---

## MOVE-4493 · [Supplementary Info] Calculate Basic Salary

*Story · To Define Tasks · updated 2026-11-24*

Note: have decided to implement only salary basis = monthly for MVP 1; will create CR to remove salary basis = daily & hourly in employees module (contract) 

Note: working days per week as stated in active contract (see [3420](https://westpoint.atlassian.net/browse/MOVE-3420), biz req 2.3, row 3)

* If If employee’s working days per week = n, where n ≤ 4
* Total no. of working days in given period = no. of calendar days in given period \* (n ÷ 7)
* Examples: 

    * Total no. of working days in Dec 2026 = 31 calendar days \* (4 ÷ 7) = 17.7
    * Total no. of working days from 6 -31 Dec 2026 = 26 calendar days \* (4 ÷ 7) = 14.9
    

* Total no. of working days in given period = no. of calendar days in given period - no. of Saturdays - no. of Sundays 

    * I.e. no. of weekdays in given period
    
* Examples:

    * Total no. of working days in Dec 2026 = 31 calendar days - 4 Saturdays - 4 Sundays = 23 
    * Total no. of working days from 6 -31 Dec 2026 = 26 calendar days - 3 Saturdays - 4 Sundays = 19 
    

* Total no. of working days in given period = no. of calendar days in given period - (0.5 \* no. of Saturdays) - no. of Sundays 

    * I.e. no. of weekdays + half Saturdays in given period 
    
* Examples:

    * Total no. of working days in Dec 2026 = 31 calendar days - (0.5 \* 4 Saturdays) - 4 Sundays = 25
    * Total no. of working days from 6 -31 Dec 2026 = 26 calendar days - (0.5 \* 3 Saturdays) - 4 Sundays = 20.5
    

* Total no. of working days in given period = no. of calendar days in given period - no. of Sundays 

    * I.e. no. of weekdays + Saturdays in given period 
    
* Examples:

    * Total no. of working days in Dec 2026 = 31 calendar days - 4 Sundays = 26
    * Total no. of working days from 6 -31 Dec 2026 = 26 calendar days - 4 Sundays = 21
    

* If employee is on probation → basic salary should refer to **“basic salary (on probation)”** (see [3420](https://westpoint.atlassian.net/browse/MOVE-3420), biz req 2.2, row 3)  
* If employee is not on probation (either no probation period, or completed probation period) → basic salary should refer to **“basic salary”** (see [3420](https://westpoint.atlassian.net/browse/MOVE-3420), biz req 2.2, row 4) 

* **Full month basic salary** = basic salary 

* **Partial month basic salary** = basic salary ÷ total no. of working days in that month \* total no. of working days in the salary period
* Example: 

    * Employee’s join date = 6 Dec 2026, working days per week = 5.5, no probation period, basic salary = $1000 
    * Total no. of working days in Dec 2026 = 31 - (0.5 \* 4 Saturdays) - 4 Sundays = 25
    * Total no. of working days from 6 - 31 Dec 2026 = 26 calendar days - (0.5 \* 3 Saturdays) - 4 Sundays = 20.5
    * Pro-rated basic salary for Oct = $1000 ÷ 25 \* 20.5 = **$820**
    

* **Mid-month salary change** =

    * \[Basic salary A ÷ total no. of working days in that month \* total no. of working days in the salary A period\] + 
    
        * \[Basic salary B ÷  total no. of working days in that month \* total no. of working days in the salary B period\]
        
    
* Example

    * Employee’s original basic salary = $1000, changed to $2000 effective 20 Dec; working days per weeks = 5 \[no change\]
    * Total no. of working days in Dec 2026 = 31 - 4 Saturdays - 4 Sundays = 23
    * Total no. of working days from 1 - 19 Dec \[i.e. receive basic salary A\] = 19 - 3 Saturdays - 2 Sundays = 14
    * Total no. of working days from 20 - 31 Dec \[i.e. receive basic salary B\] = 12 - 1 Saturday - 2 Sundays = 9
    * Salary for Oct = ($1000 ÷ 23 \* 14) + ($2000 ÷ 23 \* 9) = **$1,391.30**

---

## MOVE-4494 · [Supplementary Info] Calculate Unpaid Leave

*Story · To Define Tasks · updated 2026-11-24*

Note: when employees take any unpaid leave, their salary has to be deducted accordingly – concept for calculating amount to deduct due to unpaid leave is similar to calculating pro-rated [basic salary](https://westpoint.atlassian.net/browse/MOVE-4493)

* Unpaid leave days = 

    * + No. of days “used” for leave type = unpaid leave (see [3494](https://westpoint.atlassian.net/browse/MOVE-3494), biz req 3.1, row 3) 
    * + Any negative “balance” for all leave types when user applies for leave (see [3777](https://westpoint.atlassian.net/browse/MOVE-3777), biz req 3.3)  
    
* To consider leave applications where

    * Leave dates falls partially/fully within the pay slip period, before pay slip generation date **and**
    * Leave dates falls partially/fully within the previous pay slip period, on/after pay slip generation date **(i.e. prior period adjustment)**
    

* Employee (working days per week = 5, department =/= driver) with annual leave balance = 4, applied for :

    * Annual leave →  1 - 7 Dec 2026 (used = 5 days, balance = -1 days) 
    * Unpaid leave → 23 - 24 Dec 2026 (used = 2 days) 
    
* Then, pay slip for Dec 2026, which will be generated on 28 Dec 2026 (next working day, since 26 Dec 2026 is a Sat) 

    * Deduct salary for 3 days of unpaid leave 
    

* Employee (working days per week = 5, department =/= driver) with annual leave balance = 5, applied for :

    * Annual leave → 23 Nov 2026 - 30 Nov 2026 (used = 6 days, balance = -1 days) 
    
* Then, 

    * Pay slip for Nov 2026, which will be generated on 26 Nov 2026 → no deduction of salary due to unpaid leave
    * Pay slip for Dec 2026, which will be generated on 28 Dec 2026 (next working day, since 26 Dec 2026 is a Sat) 
    
        * Deduct salary for 1 day of unpaid leave (prior-period adjustment for unpaid leave taken on 30 Nov 2026) 
        
    

* Amount to deduct due to unpaid leave = basic salary ÷ total no. of working days in that month \* total no. of unpaid leave days in that month

    * Basic salary should refer to “basic salary (on probation)” if employee is on probation, or “basic salary” if employee is not on probation / completed probation (see [3420](https://westpoint.atlassian.net/browse/MOVE-3420), biz req 2.2, rows 3 & 4) 
    * Formula to calculate total no. of working days in that month → refer to [calculate basic salary](https://westpoint.atlassian.net/browse/MOVE-4493), biz req 1.1 
    
* Calculated amount should be displayed as -ve amount in pay slip

    * E.g. amount to deduct based on formula = $100 → unpaid leave = -$100

---

## MOVE-4495 · [Supplementary Info] Calculate Self Help Group Contribution Rate

*Story · To Define Tasks · updated 2026-11-17*

* SHG contribution applicable only for employees with 

    * Employment eligibility = “citizen” / “permanent resident” (see [3416](https://westpoint.atlassian.net/browse/MOVE-3416), biz req 1.1, row 4) **AND**
    * Race = Chinese / Indian / Eurasian, and/or religion = Muslim (see [3416](https://westpoint.atlassian.net/browse/MOVE-3416), biz req 1.1, row 5)
    
        * If employee meets both the race and religion criteria → SHG contribution = the rate based on race + the rate based on religion (see example below) 
        
    

* Employee race = Chinese **and** religion = Muslim
* Employee’s gross salary = $5,000 
* SHG contribution rate if race = Chinese (see biz req 1.2) = $1.50
* SHG contribution rate if religion = Muslim (see biz req 1.5) = $19.50
* SHG contribution rate to be reflected in employee’s pay slip = $1.50 + $19.50 = $21.00

| **Employee’s gross salary** | **SHG contribution amount** |
| --- | --- |
| ≤ $2,000 | $0.50 |
| > $2,000 to $3,500 | $1.00 |
| > $3,500 to $5,000 | $1.50 |
| > $5,000 to $7,500 | $2.00 |
| > $7,500 | $3.00 |

| **Employee’s gross salary** | **SHG contribution amount** |
| --- | --- |
| ≤ $1,000 | $1.00 |
| > $1,000 to $1,500  | $3.00 |
| > $1,500 to $2,500 | $5.00 |
| > $2,500 to $4,500 | $7.00 |
| > $4,500 to $7,500 | $9.00 |
| > $7,500 to $10,000 | $12.00 |
| > $10,000 to $15,000 | $18.00 |
| > $15,000 | $30.00 |

| **Employee’s gross salary** | **SHG contribution amount** |
| --- | --- |
| ≤ $1,000 | $2.00 |
| > $1,000 to $1,500  | $4.00 |
| > $1,500 to $2,500 | $6.00 |
| > $2,500 to $4,000 | $9.00 |
| > $4,000 to $7,000 | $12.00 |
| > $7,000 to $10,000 | $16.00 |
| > $10,000 | $20.00 |

| **Employee’s gross salary** | **SHG contribution amount** |
| --- | --- |
| ≤ $1,000 | $3.00 |
| > $1,000 to $2,000  | $4.50 |
| > $2,000 to $3,000 | $6.50 |
| > $3,000 to $4,000 | $15.00 |
| > $4,000 to $6,000 | $19.50 |
| > $6,000 to $8,000 | $22.00 |
| > $8,000 to $10,000 | $24.00 |
| > $10,000 | $26.00 |
