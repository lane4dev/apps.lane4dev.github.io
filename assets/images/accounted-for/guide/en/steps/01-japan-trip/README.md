# Japan Trip Sinking Fund Guide (Traditional UI Walkthrough)

This directory contains the step-by-step traditional UI screenshots for the website Guide (`/en/accounted-for/guide/`). They share the exact same seeded ledger baseline as the AI Advisor walkthrough video (`website/en/videos/japan_trip_goal.mp4`), illustrating the underlying mechanics behind the scenes: **monthly unallocated room → sinking fund monthly allocation → dedicated goal pool → planned bills drawing from the pool**.

---

## Seeded Ledger Baseline (December 2026)

| Item | Amount | Notes |
| --- | --- | --- |
| Planned monthly income | `$5,600` | Monthly cashflow baseline |
| Category budgets | `$3,500` | Fixed bills (rent/utilities/subscriptions) + flex categories |
| Active sinking fund allocations | `$1,200` | Emergency Fund `$700/mo` + Laptop Upgrade `$500/mo` |
| **Current unallocated room** | **`$900`** | Safe monthly ceiling for a new goal without trimming budgets |

---

## Phase 1: Plan & Create the Sinking Fund (December 2026)

### 01. Check Monthly Unallocated Room
- **Image**: `light/01_budget_cashflow.png`
- **Where**: Budget tab overview
- **Caption**: Before starting a large savings goal, check how much unallocated cashflow room remains this month. After category budgets and existing goals, **`$900/mo`** is available—this is the ceiling a new goal can reserve without squeezing everyday spending.

### 02. Test a Tight Timeline: April 2027 Exceeds Headroom
- **Image**: `light/02_goal_draft_conflict.png`
- **Where**: Budget → Savings Goals → tap `+` to open the goal form
- **Caption**: Enter **Japan Trip** with a `$5,000` target and pick **April 2027** (5 months inclusive). The form computes a suggested pace of **`$1,000/mo`**, which exceeds the `$900/mo` unallocated room by `$100/mo`.

### 03. Extend to October 2027: Monthly Pace Fits Comfortably
- **Image**: `light/03_goal_draft_fit.png`
- **Where**: Same goal form, updated to **October 2027**
- **Caption**: Shifting the target month to **October 2027** (11 months inclusive—right in Kansai autumn foliage season) lowers the suggested monthly allocation to **`$455/mo`**, well inside the `$900/mo` buffer. Tap Save to create the goal.

### 04. Goal Persisted in Budget → Savings Goals
- **Image**: `light/04_budget_goals_list.png`
- **Where**: Budget → Savings Goals horizontal strip
- **Caption**: **Japan Trip** now lives alongside Emergency Fund and Laptop Upgrade, reserving `$455/mo` automatically from your monthly cashflow plan.

---

## Phase 2: 7 Months Later — Book Flights & Hotel from the Goal Pool (July 2027)

> After 8 months of steady saving (`2026-12` through `2027-07`), the **Japan Trip** pool holds **`$3,640`** (`8 × $455`). When booking flights and hotels 2–3 months ahead, link those planned bills straight to the goal pool.

### 05. Create a Planned Expense Bill Linked to the Goal
- **Image**: `light/05_planned_bill_create.png`
- **Where**: Ledger `+` → future date (`2027-07-15`, planned expense mode)
- **Caption**: Enter **Japan Trip Round-trip Flights** (`$1,500`, manual confirm / auto-post off) and select **Japan Trip** in the sinking-fund picker row right inside the form. Repeat for **Kyoto Hotel Booking** (`$1,300`).

### 06. Inspect or Change the Goal Link Inside the Receipt
- **Image**: `light/06_pending_bill_goal_link.png`
- **Where**: July 2027 Ledger → tap **Japan Trip Round-trip Flights** → expand the Savings Goal row
- **Caption**: Any planned bill (or posted expense) can be linked, switched, or unlinked inline inside its receipt sheet. Once linked, the expense draws from the **Japan Trip** pool instead of double-counting against July's regular category budget.

### 07. Savings Goal Detail: Pool Balance & Linked Planned Drawdowns
- **Image**: `light/07_goal_detail_drawdown.png`
- **Where**: July 2027 Budget → tap **Japan Trip**
- **Caption**: The goal detail sheet gives bidirectional visibility: **`$3,640`** funded so far, with both planned drawdowns listed below (Flights `$1,500` + Kyoto Hotel `$1,300` = **`$2,800`**), leaving **`$840`** in the pool for on-the-ground expenses.

---

## Side-by-Side with the AI Advisor Video

| Step | Traditional UI (These Screenshots) | AI Advisor (Video Walkthrough) |
| --- | --- | --- |
| Feasibility check | Check budget headroom → switch target months manually | Ask naturally; Advisor reads live local budgets & computes the exact gap and earliest affordable month |
| Create goal | Fill name, target amount, target month & save | Confirm the native `SavingsGoalProposalCard` in one tap |
| Booking plan | Create planned bills and pick the goal pool | Schedule a date reminder with the Advisor, then batch-create flight + hotel planned bills and link both to the goal pool |
