# Month-End Review & Zero-Token Watch Cap Guide (Dual-Track Walkthrough)

This folder holds the traditional UI screenshots and walkthrough for the website Guide (`/en/accounted-for/guide/`): **diagnosing a real December overrun as of December 26, 2026, separating worth-it social spend from an after-22:00 takeout leak, and turning the January target into a local watch rule**. It shares the exact same overrun baseline with the paired Coach video (`../../videos/monthly_review.mp4`). Month-end is still open, so pending bills and later spending can still change the final totals.

> Default screenshots live in `light/`. If dark-mode screenshots are added later, they keep the exact same filenames and ordering.

---

## Seeded Ledger Baseline (December 2026, Monthly Review Preset)

| Dimension | Figures | Notes |
| --- | --- | --- |
| Budget execution | `$3,552` spent / `$3,500` budget (**`101.5%`**) | Already over total budget 5 days before month-end (`$3,617` / `103.3%` projected including `$65` pending phone bill) and above the recent monthly average |
| Three overrun categories | Dining Out `$574.90 / $380` (**`+$194.90`**)<br>Shopping `$314 / $260` (**`+$54`**)<br>Entertainment `$135 / $120` (**`+$15`**) | Rent, Utilities, Subscriptions, and `$1,200` in reserve allocations (Emergency Fund `$700` + Kyoto Trip `$500`) stayed steady |
| Satisfaction & hour-bucket cross-check (`20` rated tx) | Worth it: `9` · Okay: `4` · **Regret: `7`** | • Social dinners, cinema, and live music were rated **Worth it**<br>• All 7 regret charges landed in the evening, with **6 after 22:00**: **`#late-night`** delivery hit **8 orders totaling `$250`** (`5` regret, `2` okay, `1` unrated—more than the entire Dining Out overrun), alongside two late impulse purchases (`Impulse Running Shoes` `$96` and `Late-Night Desk Light Bar` `$78`) |

---

## Part 1: Traditional UI Path (Step-by-Step)

### 01. Open Monthly Review to Spot the Overrun & Trend Spike
- **Screenshot**: `light/01_budget_review_overview.png`
- **Where**: Budget tab → tap the top monthly overview card to open **Monthly Review**
- **How it works**: Shows December progress as of December 26 already past 100% of total budget, with Dining Out, Shopping, and Entertainment over target while committed bills and reserve allocations stay steady.

### 02. Inspect Satisfaction Distribution & Regret Share
- **Screenshot**: `light/02_budget_review_satisfaction.png`
- **Where**: Monthly Review → scroll to the **Satisfaction** card
- **How it works**: Summarizes all 20 reviewed December charges, contrasting Worth-it social spending against the Regret slice, right above the one-tap **Review with Advisor** card.

### 03. Revisit Regret-Stamped Receipts & `#late-night` Tags
- **Screenshot**: `light/03_regret_receipt_detail.png`
- **Where**: Ledger / Search filtered by **Regret** or `#late-night` → open `DoorDash Late-Night Ramen` (`$34`)
- **How it works**: Casual `Worth it / Okay / Regret` stamps and `#late-night` tags separate recurring late-night delivery from enjoyable dinners out.

### 04. Write and Save Your December Review Note
- **Screenshot**: `light/04_review_note_editor.png`
- **Where**: Monthly Review → tap **Edit** on the Review Note card
- **How it works**: Records the December 26 facts, keeps social dinners and shows, sets a January step-down from 8 `#late-night` orders to at most 3 emergency orders (with a reminder at 3), and leaves late shopping causes open.

### 05. Manage Built-In Alerts & Custom Watch Caps in One Place
- **Screenshot**: `light/05_sentinel_rules_active.png`
- **Where**: **Settings → Proactive Rules** (or Butler → Rules settings)
- **How it works**: Once confirmed in chat, custom watch rules live alongside built-in alerts—running **100% locally on SQLite with zero LLM tokens and full offline support**.

### 06. Inspect, Toggle, Modify, or Delete Any Watch Rule
- **Screenshot**: `light/06_sentinel_rule_detail.png`
- **Where**: Proactive Rules → tap the `#late-night` custom watch rule row
- **How it works**: Displays `#late-night`, calendar-month counting, a reminder at **3**, and the 90-day ceiling expiry (`2027-03-25`). December already has 8 matching charges so it meets the condition immediately and resets on January 1.

---

## Part 2: AI Advisor Path (4-Turn Review + 1-Turn Local Guardrail)

When three categories flash red, a static chart tempts you to slash dinners and concerts across the board. Accounted For's Advisor cross-checks budgets, multi-month trends, hour buckets, and ratings to pinpoint the actual leak and build a realistic guardrail around your real schedule:

> **Native Handoff**: Tap **Review December 2026 with Advisor** inside Monthly Review. The Advisor starts with `2026-12` preloaded.

- **Turn 1 · Cross-dimensional diagnosis: separate enjoyable spend from the after-22:00 leak (read-only)**
  - **Advisor** (calls `get_month_budget_overview`, `get_multi_month_trend`, `get_reserve_funds`, `get_regret_and_worth_insights`, `query_spending_breakdown(tagName: "late-night")`):
    - Surfaces the December 26 red flags (`$3,552 / $3,500`, above the recent monthly average, with Dining Out `+$194.90`, Shopping `+$54`, Entertainment `+$15`, while fixed costs and `$1,200` in reserve allocations held steady);
    - Cross-checks ratings and local hour buckets: social dinners, cinema, and jazz night were rated **Worth it**, whereas **6 of 7 regret charges landed after 22:00**—with `#late-night` delivery alone hitting **8 orders (`$250`**: 5 regret, 2 okay, 1 unrated), larger than the entire Dining Out overrun;
    - Offers concise selection chips (never assuming user reasons or targets) and asks whether dinners and shows still feel worth keeping, and whether to unpack **late-night takeout** or **late shopping** first.

- **Turn 2 · Keep what felt worth it, zoom into the chosen leak (read-only)**
  - **User**: *"Dinners and shows were worth it—keep those. It's the late-night takeout during overtime. Let's start there."*
  - **Advisor**: Protects dinners and shows, sets late shopping aside, breaks down the 8 `#late-night` orders (`$250`, avg `~$31`, noting 5 regret / 2 okay / 1 unrated so it never claims all 8 were regrets), and asks whether to cap **monthly frequency** or **per-order spend**.

- **Turn 3 · Honor real-life constraints with a realistic `8 → 3` step-down (read-only)**
  - **User**: *"I can't cut it to zero—I'm wiped after overtime and won't cook every night. Still, 8 times is way too much."*
  - **Advisor**: Avoids an all-or-nothing ban and proposes stepping down from **8 to at most 3 emergency slots** in January—guilt-free on the toughest late nights, with a reminder right at **#3** to stop the snowball into orders 4–8 (saving roughly `$156` at December's average). Asks whether to draft the December review note.

- **Turn 4 · Draft a structured Review Note card without inventing causes**
  - **User**: *"3 feels realistic—draft the review note. Leave the shoes and other late shopping open for now."*
  - **Advisor** (calls `propose_review_note`): Emits one **`ReviewNoteDraftCard`** (`≤ 500` chars) cleanly separating **December 26 unsettled facts / kept social spend & `8 → 3` target / late shopping causes left open**. User confirms to save.

- **Turn 5 · Cross-skill handoff into `proactive-rules` for a zero-token local guardrail**
  - **User**: *"Set a reminder too: from now on, alert me when `#late-night` hits 3 in a month, through end of March 2027."*
  - **Advisor** (loads `proactive-rules` → verifies `#late-night` and active rules → calls `propose_sentinel_rule`):
    - Notes December already has 8 matching charges (`5` marked regret, not all 8), so it meets the condition upon confirmation and **resets on the 1st of next month**;
    - Explains the **90-day maximum expiry** ceiling and adjusts end of March 2027 to **`2027-03-25`**;
    - Emits a native **`SentinelRuleProposalCard`** (`maxCount: 3`). User confirms, leaves chat through visible navigation controls, and verifies both the review note and active local watch rule.

---

## Side-by-Side Comparison

| Step | Traditional UI (Step-by-Step) | AI Advisor (4-Turn Review + 1-Turn Guardrail) |
| --- | --- | --- |
| Find the real leak | Switch between Monthly Review, category details, and Search filters manually | One-tap handoff cross-checks budgets, multi-month trend, hour buckets, and `#late-night` spend to separate Worth-it social life from the after-22:00 leak |
| Set a sustainable target | Easy to over-correct and slash categories you actually enjoy | Respects overtime fatigue ("won't cook every night") and builds a realistic `8 → 3` emergency step-down with estimated savings |
| Capture the review note | Stare at a blank note box and summarize from memory | Drafts an editable `ReviewNoteDraftCard` separating facts, choices, and unconfirmed causes |
| Lock in a guardrail | Leave Review → open Proactive Rules → fill rule form & expiry manually | Seamless `proactive-rules` handoff validates the 90-day cap and drafts a one-tap `SentinelRuleProposalCard` running offline with zero tokens |
