# Japan Trip Reserve Fund Guide (Traditional UI Walkthrough)

This directory contains the step-by-step traditional UI screenshots for the website Guide (`/en/accounted-for/guide/`). They share the exact same seeded ledger baseline as the AI Advisor walkthrough video (`website/en/videos/japan_trip_goal.mp4`), illustrating the underlying mechanics behind the scenes: **monthly unallocated room → reserve allocation → dedicated reserve pool → planned bills drawing from the pool**.

---

## Seeded Ledger Baseline (December 2026)

| Item | Amount | Notes |
| --- | --- | --- |
| Planned monthly income | `$5,600` | Monthly cashflow baseline |
| Category budgets | `$3,500` | Fixed bills (rent/utilities/subscriptions) + flex categories |
| Active reserve allocations | `$1,200` | Emergency Fund `$700/mo` + Laptop Upgrade `$500/mo` |
| **Current unallocated room** | **`$900`** | Safe monthly ceiling for a new reserve fund without trimming budgets |

---

## Phase 1: Plan & Create the Reserve Fund (December 2026)

### 01. Check Monthly Unallocated Room
- **Image**: `light/01_budget_cashflow.png`
- **Where**: Budget tab overview
- **Caption**: Before starting a large reserve fund, check how much unallocated cashflow room remains this month. After category budgets and existing reserve allocations, **`$900/mo`** is available—this is the ceiling a new reserve fund can reserve without squeezing everyday spending.

### 02. Test a Tight Timeline: April 2027 Exceeds Headroom
- **Image**: `light/02_goal_draft_conflict.png`
- **Where**: Budget → Reserve funds → tap `+` to open the reserve fund form
- **Caption**: Enter **Japan Trip** with a `$5,500` target (a comfortable 7-day solo Osaka & Kyoto budget) and pick **April 2027** (5 budget months inclusive). The form computes a suggested pace of **`$1,100/mo`**, which exceeds the `$900/mo` unallocated room by `$200/mo`.

### 03. Extend to October 2027: Monthly Pace Fits Comfortably
- **Image**: `light/03_goal_draft_fit.png`
- **Where**: Same reserve fund form, updated to **October 2027**
- **Caption**: Shifting the target month to **October 2027** (11 budget months inclusive—crisp autumn weather in Kansai, past summer heat and typhoon peak) lowers the suggested monthly allocation to **`$500/mo`**, leaving `$400/mo` inside the `$900/mo` buffer. Tap Save to create the reserve fund.

### 04. Reserve Fund Persisted in Budget → Reserve Funds
- **Image**: `light/04_budget_goals_list.png`
- **Where**: Budget → Reserve funds horizontal strip
- **Caption**: **Japan Trip** now lives alongside Emergency Fund and Laptop Upgrade, reserving `$500/mo` automatically from your monthly cashflow plan.

---

## Phase 2: 7 Months Later — Book Flights & Hotel from the Reserve Pool (July 2027)

> Across **8 budget months** (`2026-12` through `2027-07` inclusive), the **Japan Trip** reserve pool has accumulated **`$4,000`** (`8 × $500`). When booking flights and hotels 2–3 months ahead, link those planned bills straight to the reserve pool.

### 05. Create a Planned Expense Bill Linked to the Reserve Fund
- **Image**: `light/05_planned_bill_create.png`
- **Where**: Ledger `+` → future date (`2027-07-15`, planned expense mode)
- **Caption**: Enter **Japan Trip Round-trip Flights** (`$1,500`, Transport, manual confirm / auto-post off) and select **Japan Trip** in the **Reserve fund** picker row right inside the form. Repeat for **Kyoto Hotel Booking** (6 nights, `$1,500`, Travel & Lodging).

### 06. Inspect or Change the Reserve Fund Link Inside the Receipt
- **Image**: `light/06_pending_bill_goal_link.png`
- **Where**: July 2027 Ledger → tap **Japan Trip Round-trip Flights** → expand the **Reserve fund** row
- **Caption**: Any planned bill (or posted expense) can be linked, switched, or unlinked inline inside its receipt sheet. Once linked, the expense draws from the **Japan Trip** reserve pool instead of double-counting against July's regular category budget.

### 07. Reserve Fund Detail: Pool Balance & Linked Planned Drawdowns
- **Image**: `light/07_goal_detail_drawdown.png`
- **Where**: July 2027 Budget → tap **Japan Trip**
- **Caption**: The reserve fund detail sheet gives bidirectional visibility: **`$4,000`** funded across 8 budget months (`2026-12`–`2027-07`), with both planned drawdowns listed below (Flights `$1,500` + Kyoto Hotel `$1,500` = **`$3,000`**), leaving **`$1,000`** in the pool right now—plus 3 more monthly allocations (`3 × $500 = $1,500`) over Aug–Oct for **`$2,500`** in on-the-ground dining, local rail, and sights.

---

## Side-by-Side with the AI Advisor Video

| Step | Traditional UI (These Screenshots) | AI Advisor (Video Walkthrough) |
| --- | --- | --- |
| Feasibility check | Check budget headroom → switch target months manually | Ask naturally; Advisor reads live local budgets & computes the exact gap and earliest affordable month |
| Create reserve fund | Fill name, target amount, target month & save | Confirm the native `SavingsGoalProposalCard` in one tap |
| Booking plan | Create planned bills and pick the reserve fund | Schedule a date reminder with the Advisor, then batch-create flight + hotel planned bills and link both to the reserve pool |
