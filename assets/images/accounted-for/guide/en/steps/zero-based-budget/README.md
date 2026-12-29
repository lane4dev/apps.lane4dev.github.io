# Payday Zero-Based Budget Planning Guide (Dual-Track Walkthrough)

This folder holds the step-by-step traditional UI screenshots and dual-track walkthrough for the website Guide (`/en/accounted-for/guide/`): **balancing next month's (`2027-01`) budget around real one-off plans without disturbing your reserve funds or February's baseline**. It shares the exact same seeded ledger baseline (`2026-12-26` planning `2027-01`) as the paired AI Advisor walkthrough (`../../videos/zero_based_budget.mp4`), illustrating: **start from your steady monthly baseline → check January bills & reserve allocations → catch overshot plans early → balance with trims + trade-offs down to `unallocated == $0`, scoped to January only**.

> Default screenshots live in `light/`. If dark-mode screenshots are added later, they keep the exact same filenames and ordering.

---

## Seeded Ledger Baseline (January 2027 Plan View)

| Layer | Details | Amount | Notes |
| --- | --- | --- | --- |
| **1. Expected Monthly Income** | Planned income baseline | **`$5,600`** | Total paycheck pool to assign |
| **2. Scheduled January Bills** | Monthly Apartment Rent `$1,850` (Jan 2) + 4 subscriptions `$65.99` (Spotify Duo `$11.99` Jan 4, iCloud+ `$2.99` Jan 9, Equinox App & Gym `$37.02` Jan 13, YouTube Premium `$13.99` Jan 22) | `$1,915.99` | Covered by Rent (`$1,850`) & Subscriptions (`$60` → bump `+$10` to `$70` so renewals fit)—never double-subtracted from income |
| **3. Reserve Allocations** | Emergency Fund `$700` + Kyoto Trip `$500` | **`$1,200`** | Reserved before discretionary categories |
| **4. Inherited Monthly Budgets** | Rent `$1,850` + Groceries `$520` (3-mo avg `$421`) + Dining Out `$380` + Shopping `$260` + Transport `$160` + Utilities `$150` + Entertainment `$120` + Subscriptions `$60` | **`$3,500`** | Established baseline carried forward from December |
| **Unallocated Headroom** | `$5,600 - $3,500 - $1,200` | **`$900`** | Dollars still waiting for a job |

---

## Part 1: Traditional UI Path (Step-by-Step)

This walkthrough brings together all four layers of Accounted For's budgeting system:

- **Cashflow layer tracks where every dollar goes**: `Expected Income = Total Budget + Reserve Allocations + Monthly Savings Target + Unallocated`. Zero-based budgeting brings **Unallocated** to `$0` so no dollar sits unassigned.
- **Hero card tracks what is free to spend**: `Total Budget = Committed Fixed Bills + Available`. Scheduled bills live inside their category caps (never double-subtracted), so the hero **Available** figure shows total flexible spending room after rent and subscriptions.
- **Reserve funds lock in before discretionary wants**: Reserving `$1,200` for reserve funds narrows unallocated headroom to `$900`; when one-off plans exceed that, you balance across categories using 3-month averages instead of quietly raiding your reserves.
- **Carried-forward baseline + single-month scope**: Routine budgets roll forward automatically each month, while one-off spikes stay isolated via **This month only** so next month resets cleanly.

### 01. Swipe to Next Month (Plan Mode) to See Both Layers
- **Screenshot**: `light/01_next_month_plan_overview.png`
- **Where**: Budget tab → swipe to **January 2027**
- **How it works**: Future months open in **Plan mode** carrying your baseline forward. The hero card shows `$3,500` in budgets (`$1,584.01` available after `$1,915.99` in fixed bills); tapping the cashflow strip shows **`$900`** unallocated after `$1,200` in reserve allocations.

### 02. Check Every Fixed Bill & Renewal Inside Its Category Cap
- **Screenshot**: `light/02_recurring_january_bills.png`
- **Where**: **Settings → Recurring & Planned Bills**
- **How it works**: Fixed bills count inside their category budgets without double-counting. Checking January's `$1,915.99` bill list flags that 4 subscriptions total **`$65.99`**—`$5.99` over the inherited `$60` Subscriptions cap—ready to top up first.

### 03. Lock Reserve Funds Before Expanding Flexible Categories
- **Screenshot**: `light/03_sinking_funds_check.png`
- **Where**: January 2027 Budget → scroll to **Reserve funds**
- **How it works**: Keeping **Emergency Fund (`$700/mo`)** and **Kyoto Trip (`$500/mo`)** intact (`$1,200/mo`) fixes your true unallocated room at `$900` so one-off January purchases never erode long-term reserve funds.

### 04. Balance Trims & Raises Using 3-Month Averages (`This month only`)
- **Screenshot**: `light/04_edit_variable_category_budget.png`
- **Where**: January 2027 Budget → edit **Subscriptions**, **Groceries**, **Shopping**, **Dining Out**, and **Entertainment**
- **How it works**: Top up **Subscriptions** (`+$10 → $70`), trim `$70` of slack from **Groceries** (`$520 → $450`, still above its `$421` 3-month average), then fund the vacuum (**Shopping `+$600`**), friend dinners (**Dining Out `+$200`**), and one show (**Entertainment `+$160`**)—all set to **This month only** so February stays untouched.

### 05. Zero-Based Check: `$0` Unallocated, February Untouched
- **Screenshot**: `light/05_zero_based_balanced_overview.png`
- **Where**: Return to January 2027 Budget Overview
- **How it works**: The net `+$900` brings January budgets to **`$4,400`** (with `$2,484.01` shown as flexible **Available** after fixed bills), plus **`$1,200`** in reserve allocations = **`$5,600`**; tapping the cashflow strip confirms **Unallocated `$0`** and **Funding gap `$0`**, while February stays unchanged.

---

## Part 2: AI Advisor Path (5-Turn Baseline → Gap → Trade-Off → Scope Guard → Confirm)

Balancing a month with both trims and raises manually means checking 3-month averages, recurring renewals, and five edit sheets with a calculator. Tapping the **compass handoff** on January's Budget screen walks through the trade-offs in 5 conversational turns and confirms everything in one card:

> **Native Handoff**: Swipe to **January 2027** on the Budget tab and tap the overview compass icon (or the **Plan with Advisor** starter card on a blank month). The Advisor opens with `2027-01` already targeted.

- **Turn 1 · Baseline Inventory & Renewal Check (Read-Only)**
  - **Advisor** (calls `get_month_budget_overview("2027-01")` + `get_recurring_bills_summary(month: "2027-01")` + `get_reserve_funds(2027-01)`):
    - Audits `$5,600` expected income, `$3,500` inherited budgets, `$1,200` reserve allocations, and **`$900`** unallocated—flagging that January's 4 subscriptions (`$65.99`) exceed the `$60` cap by `$5.99` without double-counting fixed categories;
    - Asks what one-off purchases or extra plans are coming up in January (quick chips express direction only, never pre-packing amounts).

- **Turn 2 · Real Plans Overshoot → Advisor Flags Funding Gap + 3-Month Slack (Read-Only)**
  - **User**: *"My vacuum broke and needs replacing (~$600), plus a few friend dinners (~$350) and two shows (~$300) in January. Don't touch my reserve funds—does that fit?"*
  - **Advisor**:
    - Highlights the reserve constraint and flags the exact overshoot: income could absorb this if reserves were ignored, but keeping `$1,200` in reserve allocations intact means `$1,250` in plans plus `+$10` for subscriptions (`+$1,260`) leaves a **`$360` funding gap** against `$900` unallocated;
    - Checks 3-month averages to surface a practical lever: **Groceries** carries `$520` against a `$421` 3-month average (`$322` last month), so trimming **`$70`** (to `$450`, still above average) shrinks the gap to `$290`, leaving a clean choice on dialing back dinners and shows while keeping the essential vacuum and reserve funds intact.

- **Turn 3 · User Trade-Off → Balanced Text Draft First (Read-Only)**
  - **User**: *"Sure, trim $70 from Groceries. Keep reserve funds untouched—I'll stick to one show and rein in dinners to +$200."*
  - **Advisor**:
    - Recalculates a balanced **1-trim, 4-raise** text draft (Subscriptions `+$10`, Groceries `-$70`, Shopping `+$600`, Dining Out `+$200`, Entertainment `+$160`; net `+$900`, **Unallocated `$0` · Funding gap `$0`**) and checks in before emitting a card.

- **Turn 4 · Guardrails Against February Spillover & Overspending (Read-Only)**
  - **User**: *"If we bump Shopping and Dining Out like this, won't February stay high too? I don't want higher caps making me overspend."*
  - **Advisor**:
    - Clarifies **`This month only`** (`thisMonthOnly`): February automatically resets to your normal baseline (Shopping `$260`, Dining Out `$380`, Groceries `$520`);
    - Frames the higher caps as ceilings tied to concrete plans—not spending targets—so unspent dollars roll cleanly into your reserve funds at month-end.

- **Turn 5 · One Batch Card Balances January; Native Check Proves February Stays Clean**
  - **User**: *"Sounds good—draft the card for January only."*
  - **Advisor** (calls `propose_category_budget_plan` with `scope: "thisMonthOnly"`):
    - Emits one **`CategoryBudgetPlanCard`** showing the `-$70` Groceries trim (with its live `$421` 3-month average right on the row) alongside the 4 raises;
    - Footer displays deterministic totals: **New Total Budget `$4,400` · Unallocated `$0` · Funding Gap `$0`**;
    - After tapping **Confirm**, returning to the Budget tab shows **January 2027 total budget at `$4,400`**; opening the bottom cashflow strip displays **`Unallocated $0`**, and stepping one month forward to **February 2027** confirms your normal baseline stayed untouched.

> **Why income or monthly savings target changes confirm in a separate step**: If you also want to change expected monthly income or your monthly savings target, the Advisor proposes a standalone `CashflowPlanProposalCard` first and waits for confirmation before drafting the category split—ensuring every card's unallocated preview stays exact and independently undoable.

---

## Side-by-Side Comparison

| Step | Traditional UI (Step-by-Step) | AI Advisor (5-Turn Dialogue) |
| --- | --- | --- |
| Catch overshot plans | Tally every one-off wish and subtract unallocated room by hand | Immediately flags the exact funding gap (`$360`) and separates essential vs flexible items |
| Find safe slack to trim | Open category histories one by one to check 3-month averages | Reads live 3-month averages to pinpoint Groceries (`$520` cap vs `$421` avg) for a safe `-$70` trim |
| Balance trims & raises | Edit 5 sheets one by one and sum net deltas manually | One `CategoryBudgetPlanCard` applies trims and raises together, verifying `Unallocated $0 · Gap $0` |
| Protect next month's baseline | Remember to select "This month only" on every sheet | Applies `thisMonthOnly` cleanly to the entire batch so February resets automatically |
