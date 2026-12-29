# Category Budget Rebalance Guide (Dual-Track Walkthrough)

This folder holds the step-by-step traditional UI screenshots and dual-track walkthrough for the website Guide (`/en/accounted-for/guide/`): **handling a category overrun while protecting pending bills and month-end living costs**. It shares the exact same seeded ledger baseline (`2026-12-26`) as the paired AI Advisor walkthrough (`../../videos/budget_rebalance.mp4`), illustrating: **overrun alert → spotting pending-bill occupancy → zero-sum transfer from a healthy buffer → this-month-only commit with one-tap Undo**.

> Default screenshots live in `light/`. If dark-mode screenshots are added later, they keep the exact same filenames and ordering.

---

## Seeded Ledger Baseline (December 2026)

| Category / Metric | Budget | Spent | Pending Bills | Safe Room | Notes |
| --- | --- | --- | --- | --- | --- |
| **Entertainment (Overrun)** | `$120` | `$135` | `$0` | **`-$15`** | Cinema `$38` + Indie Jazz Night `$62` + Weekend Steam Bundle `$35` (`112.5%`) |
| **Utilities (Trap Source)** | `$150` | `$78` | **`$65`** | **`$7`** | Looks like `$72` left, but **Mobile Phone & Data (`$65`)** is due `Dec 28`—only `$7` is truly free |
| **Groceries (Candidate Source)** | `$520` | `$322` | `$0` | **`$198`** | Shifting `$15` leaves `$183`, above the `$170` living reserve explicitly supplied by the user |
| **Total Monthly Budget** | **`$3,500`** | `$3,073.50` | `$65` | — | Stays strictly flat at `$3,500` after the zero-sum shift |

---

## Part 1: Traditional UI Path (Step-by-Step)

### 01. Spot the Overrun on the Budget Tab
- **Screenshot**: `light/01_budget_overrun_overview.png`
- **Where**: Budget tab → Category Budgets list
- **How it works**: Late in December, 7 of 8 budgeted categories are on track while **Entertainment** flags over budget (`$135 / $120`, `$15` over).

### 02. Open Entertainment Detail to Verify the Charges
- **Screenshot**: `light/02_entertainment_category_detail.png`
- **Where**: Tap **Entertainment** to open Category Detail
- **How it works**: The detail view lists all three December transactions (Alamo Drafthouse `$38`, Indie Jazz Night `$62`, Weekend Steam Bundle `$35`), confirming a real discretionary spike rather than a miscategorized charge. The top compass button also offers a one-tap handoff to the AI Advisor carrying `2026-12 / Entertainment / -$15`.

### 03. Inspect a Candidate Source: Catching Utilities' Pending Bill
- **Screenshot**: `light/03_utilities_pending_bill.png`
- **Where**: Budget tab → tap **Utilities**
- **How it works**: **Utilities** shows only `$78` spent out of `$150`, making it tempting to borrow `$15`. Look at the **Pending** line, however: **Mobile Phone & Data (`$65`)** is scheduled for `Dec 28`. That leaves only **`$7`** of safe room—borrowing `$15` here would cause Utilities to overrun two days later.

### 04. Trim Groceries for This Month Only
- **Screenshot**: `light/04_groceries_budget_edit_this_month.png`
- **Where**: Budget tab → edit **Groceries**
- **How it works**: Pick **Groceries** (`$198` free) and lower December's budget by `$15` from `$520` to **`$505`**, setting scope to **This month only** so January's baseline stays untouched.

### 05. Top Up Entertainment for This Month Only
- **Screenshot**: `light/05_entertainment_budget_edit_this_month.png`
- **Where**: Budget tab → edit **Entertainment**
- **How it works**: Raise December's **Entertainment** budget by `$15` from `$120` to **`$135`**, again scoped to **This month only**.

### 06. Balanced Month with Flat Total Budget
- **Screenshot**: `light/06_budget_rebalanced_overview.png`
- **Where**: Return to December Budget Overview
- **How it works**: All 8 categories are back in the green, total monthly budget remains strictly **`$3,500`** (no silent budget inflation), and swiping to January 2027 still shows your original `$120` Entertainment and `$520` Groceries caps.

---

## Part 2: AI Advisor Path (Back-and-Forth Dialogue Script)

The manual path checks pending bills and month-end needs before editing two budgets. The Coach walkthrough takes four turns to gather the same information. The first three turns only query and discuss; the final turn produces one suggestion.

> **Native Handoff**: Open Coach from Entertainment Detail with `2026-12`, `Entertainment`, and the `$15` shortfall already supplied. The date is December 26, 2026; this is neither mid-month nor a closed month.

- **Turn 1 · Separate a balance on paper from money available to move**
  - **User**: *"Help me figure out how to handle Entertainment being over budget in December 2026."*
  - **Coach** reads the current overview and rebalance evaluator: Entertainment is `$135 / $120`, Groceries has `$198` left, and Shopping has `$72` left.
  - These are candidate sources, subject to the user's remaining plans. Quick replies offer keeping the total flat, checking Utilities, or leaving budgets unchanged. No adjustment card appears.

- **Turn 2 · Challenge the Utilities balance and uncover the pending bill**
  - **User**: *"Keep the total budget and reserve fund plans unchanged. No more entertainment this month. Could Utilities cover it?"*
  - **Coach** refreshes the budget and reads December's bills: Utilities has a `$150` budget and `$78` spent, but Mobile Phone & Data (`$65`) is due `2026-12-28`, leaving only `$7` safe to shift.
  - `$7` cannot cover `$15` alone. A partial shift remains possible; Coach does not call the entire balance unavailable or silently select another source. Instead, it asks how much Groceries and Shopping still need through month-end.

- **Turn 3 · Protect the user's living reserve before comparing sources**
  - **User**: *"Keep at least $170 for Groceries through month-end. No more Shopping planned."*
  - **Coach** refreshes the figures: shifting `$15` from Groceries leaves `$183`, above the `$170` reserve. Shopping is also a feasible alternative.
  - The user chooses the source. Raising the reserve to `$190` makes Groceries unsuitable; the script offers Shopping or no adjustment rather than forcing its original plan.

Turn 3 explains the tradeoff in a fuller reply, for example:

> Your **$170** living reserve gives us a clearer comparison. You’ve also said there is no more Shopping planned, which gives us another source to compare.
>
> **Groceries** has $198 left on paper. Moving $15 leaves **$183**, which meets your reserve and leaves **$13** for small changes; any extra restocking plans would still need another check.
>
> **Shopping** has **$72** left, enough to cover the gap and leave **$57**, while keeping the Groceries allowance intact.
>
> Both preserve the total budget and reserve fund plans. Shopping would keep more room for everyday needs; Groceries also works within the reserve you gave. Which category would you prefer to use?

- **Turn 4 · Produce one card only after the source is selected**
  - **User**: *"Shift the gap from Groceries for December 2026 only."*
  - **Coach** rechecks the latest figures and reserve, then emits one **`BudgetRebalanceCard`**: Groceries `$520 → $505`, Entertainment `$120 → $135`, **This month only**.
  - The recording frames the opening, evidence and closing question of each analysis, allowing time to read. After confirmation, it uses Back and bottom navigation to return to Budget, opens Entertainment Detail to show the original spending, then checks January's unchanged caps. Total budget, reserve fund plans and actual expenses remain unchanged.

- **Confirm & Undo**:
  - Tapping **Confirm** commits both legs atomically as one zero-sum rebalance;
  - Tapping **Undo** rolls both budgets cleanly back to `$120` and `$520`.

---

## Side-by-Side Comparison

| Step | Traditional UI (Step-by-Step) | AI Advisor (Interactive Dialogue) |
| --- | --- | --- |
| Context setup | Open Budget → tap Entertainment to inspect the gap | Tap compass in Entertainment Detail for zero-friction context handoff |
| Pending-bill safety check | Open candidate categories manually to inspect pending bills | Deterministic calculator deducts `pendingMinor` automatically and flags Utilities' `$65` phone bill |
| Zero-sum execution | Edit two budgets separately, pick "This month only", verify total manually | Single `BudgetRebalanceCard` enforces exact zero-sum, shows before/after previews, and supports one-tap Undo |
| Multi-source splits (advanced) | Manually edit 3+ categories when one buffer isn't enough | Supports `2→1` and `N→M` splits (up to 8 legs) in one atomic confirmation |
