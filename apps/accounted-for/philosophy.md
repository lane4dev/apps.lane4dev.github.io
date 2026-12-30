---
title: "Philosophy"
layout: app-page
app_key: "accounted-for"
permalink: /accounted-for/philosophy/
description: "Why I built Accounted For: how I think about personal budgeting, living with uncertainty, and where AI belongs."
lang: en
translation_key: accounted-for-philosophy
alternate_lang: zh-CN
alternate_url: /zh/accounted-for/philosophy/
x_default_url: /accounted-for/philosophy/
---

Whenever someone asks what I've been building, I still hesitate for half a second before saying *"a personal finance app."* There are already hundreds of them out there. If the person across from me happens to be a software engineer, I usually get a polite little smile and a quick *"Oh, nice."* Everyone is thinking the same thing: *isn't an expense tracker basically a weekend side project, right after a to-do list?*

Honestly, if the goal were just a prettier screen for logging coffee purchases, I wouldn't bother building another one either. As someone who likes planning ahead, though, I spent years bouncing off existing money apps and slowly realized most of them stop at the surface. That is why I ended up pouring so much time into building **Accounted For** anyway. This page isn't a code walkthrough or a sales pitch, just a plain look at how I think about the problem.

## 01. Logging past spend isn't enough. Everything comes down to the budget

A lot of apps treat tracking money as **after-the-fact record-keeping**: you spend money, log it, glance at a pie chart at the end of the month, sigh that you went over again, and repeat the cycle next month. When all that effort only documents money that is already gone without helping you decide what comes next, it's easy to lose interest and quit after a few weeks.

To me, tracking money really only serves two purposes, and they end up being the same thing. One is **reflection**: looking back honestly at which purchases felt genuinely worth it and which were just impulse. The other is **budgeting**: figuring out where your upcoming money needs to go before you spend it. Looking back only matters if it helps you plan ahead, which is why I centered Accounted For around **the budget** from day one. I was even stubborn about one detail most trackers skip: you can swipe forward to any future month and clearly see the recurring bills waiting there, instead of only seeing a single next due date.

Once you actually try to stick to a budget, though, almost every tool I tried ran into two everyday frustrations:

1. **Tools are either too shallow or too exhausting**: Simple trackers look nice and take seconds to use, yet they don't go deep enough to hold a real monthly plan. Dedicated zero-based budgeting apps are thorough, yet keeping up with their rules can feel like doing part-time bookkeeping after work. I would set everything up with enthusiasm, then burn out and drop it two months later. It felt clear that **ease of use** and **real planning depth** simply couldn't coexist.
2. **Set a budget too tight and it breaks; set it too loose and it doesn't help**: Real life doesn't follow a neat spreadsheet. Make your plan too rigid, and one unexpected dinner or car repair throws the whole month into the red, which makes a lot of people give up out of frustration. Make it too loose, and the numbers stop guiding anything.

Here is what my ideal finance tool looks like: it shouldn't ask ordinary people to live with machine-like precision. It needs a reliable structure underneath, while making it effortless to rebalance your budget when life shifts.

Relying on manual forms alone made those two things hard to reconcile. Recent advances in AI finally gave me a chance to bridge that gap.

## 02. Dormant records don't help much on their own, but they give AI real context

A big chunk of the personal finance world focuses almost entirely on automated bank syncing, pulling transactions into a list in the background so you never have to touch them. Saving effort is nice, yet when numbers just pile up quietly in a database and you rarely look back at them, autopilot easily turns into numbness. If those records sit there inert and never help you make a decision, collecting them doesn't do much for you.

On the flip side, plenty of general-purpose AI tools now claim they can *"do anything."* From a user's perspective, though, opening a blank chat box with a general chatbot that knows nothing about your life feels like being handed an answer without a question. You stare at the prompt unsure what to ask, and if you ask for money advice, you mostly get obvious platitudes like *"spend less than you earn."*

Put the two together, though, and an everyday ledger turns out to be a very natural, practical place for AI to help:

- **Your real day-to-day context is already there**: There is no guesswork, just dates, exact amounts, categories, occasion tags, your own *Worth it / Okay / Regret* notes, and the limits and reserve funds you set for yourself. You don't have to explain your background from scratch every time you ask a question.
- **The help shows up in concrete, everyday decisions**: If dining runs over mid-month, you can talk through where to shift a little room without raiding your reserve funds instead of juggling numbers across ten rows by hand. If you're tempted by a $600 impulse buy, you can check what it actually does to this month's breathing room and park it in a seven-day cooldown. If the urge passes a week later, that money stays in your account.

Log your spending in whatever way feels fastest day to day. Whenever plans shift or you're unsure about a purchase, talk it over with the Coach using your real numbers. As long as it genuinely saves you effort, spares you a few impulse buys, and gives you steady positive feedback, sticking to a budget stops relying on sheer willpower.

## 03. Classic UI for your records, the Coach for analysis and planning

When adding AI, I wanted to avoid both common extremes: **replacing every screen with a single chat box**, or bolting a disconnected chatbot button onto the corner of a traditional app.

In everyday life, we naturally switch between two very different ways of handling money:

1. **Checking the big picture and logging routine spend are fastest by sight and tap**: Tapping twice to log a morning coffee or glancing at your monthly pace takes two seconds. Opening a conversation with AI for that just slows you down.
2. **Weighing trade-offs and adjusting a plan are much easier to talk through**: How should I split this month's income across a dozen categories? Will buying this camera push back our autumn trip? Dining is running hot; where can I safely move a little room from? Doing multi-step trade-offs like these through nested forms gets tedious fast, whereas talking them through takes a couple of quick exchanges.

So I built both to work side by side on the same local ledger: **Classic UI for your records, and the Coach for analysis and planning**.

Day to day, Classic UI stays quiet and out of your way. When your budget is healthy, no loud AI buttons compete for your attention. Only when you hit an actual snag on a budget screen (an unbudgeted new month, an overspent category, a cashflow gap, or a reserve fund falling behind) does a small prompt card appear so you can hand that exact situation to the Coach in one tap. Inside chat, creating or adjusting items happens right on an interactive card you confirm with a tap, without copying numbers back into forms yourself.

I want the app to feel straightforward on the surface, keeping the tedious math and coordination tucked underneath where you don't have to worry about it.

<details markdown="1">
<summary>↳ Under the surface: How interactive cards and UI handoffs stay in sync</summary>

Instead of replying with plain text that leaves you to edit forms by hand, the Coach renders native interactive cards backed by the same domain validation as Classic UI. More detailed drafts can open directly in the full native editor, and confirming updates your ledger, budget bars, and reports right away. When you tap a prompt card from a budget screen, your chat bubble stays in plain everyday language while only controlled IDs and exact integer differences are passed into the first-turn context, avoiding target mix-ups or free-text prompt interference.

</details>

## 04. Money leaves no room for guesswork: three lines I won't let AI cross

A lot of AI marketing loves promising **"full autonomy"** where an agent acts on your behalf. What I'm building is simply an everyday personal budgeting tool, and when it comes to money, **sloppy math and unapproved edits are completely unacceptable.**

Even if a model sounds articulate, the moment it miscalculates basic addition by a few dollars or quietly changes your past categories behind your back, you stop trusting your ledger. To make sure the Coach is genuinely helpful without creating messes for you to clean up, I drew three hard lines in the architecture:

1. **Code does the math; the model handles conversation**: I don't trust language models to do mental arithmetic with money. Every balance, remaining budget figure, funding gap, how many days of everyday spending your cash covers, and purchase impact is calculated locally in exact integer code. The Coach reads those verified numbers and walks through the trade-offs with you.
2. **The Coach suggests; you make the call**: At the code level, the Coach has strictly no direct write access to your database. Every proposed change arrives as a confirmation card first, so nothing touches your ledger until you tap confirm. If you change your mind afterward, you don't need to ask the chat to fix it. One tap on **Undo** right on the card rolls the change back locally.
3. **Keep the underlying bookkeeping clean**: Useful advice depends on honest books. Paying off a credit card from checking is a transfer, not new spending. Reconciling a balance difference shouldn't inflate this month's expenses. Booking flights out of a dedicated travel **Reserve fund** should draw from that reserve rather than blowing up your regular monthly budget. And if you haven't opened the app in weeks, due recurring bills know to pause for your review instead of auto-posting silently behind your back.

People often assume building AI features is mostly about writing prompts. In practice, most of the effort went into getting those underlying financial rules and tools solid first, because the Coach is only as reliable as the tools underneath it.

<details markdown="1">
<summary>↳ Under the surface: Keeping math exact and edits under your control</summary>

Rather than overwriting balance fields in place, the ledger records changes in an append-only event log from which account balances and monthly snapshots are derived, handling edits and deletions through auditable reversals and fixed-scale integer math to avoid floating-point drift. The Agent package is separated from database storage, loading dozens of domain tools in two progressive tiers by scenario so unrelated tools don't clutter model context, and running read-only local evaluators before producing budget planning cards. Confirming an action snapshots prior state so one-tap Undo can check field-by-field consistency in a local transaction and roll back cleanly at zero token cost.

</details>

## 05. Privacy, pricing, and everyday design: a few plain ground rules

A personal ledger holds sensitive details about your daily life, and it's an app you open almost every day. On data ownership, pricing, and interface craft, I stick to three simple standards:

- **Local by default, without a bank-login wall**: Your ledger lives on your own device with no mandatory cloud sign-up and no handing banking credentials over to third-party aggregators. Optional Pro end-to-end encrypted cloud sync connects straight to your own Google Drive or WebDAV without ever touching my servers. Daily bill reminders, budget warnings, and seven-day check-ins on larger purchases run locally on your phone with zero network calls and zero token cost. Context is sent to a model only when you start a chat, in the smallest slice needed, after phone numbers, card numbers, and long transaction IDs are automatically scrubbed on your device.
- **Straightforward pricing that never holds your history hostage**: There are no ads and no financial-product upsells. Everyday expense tracking, monthly budgets, local statement imports, and optional password-encrypted `.flbackup` backups are free, including up to 3 active recurring bills and 2 active reserve funds. For Pro capabilities on Google Play, you can choose a monthly subscription with **Built-in AI** for convenience or pick a one-time **Lifetime Pro** license to connect your own API key / custom model (with a one-time offline buyout also available for the standalone Android APK). Above all, if a subscription ever lapses, or if you restore a backup exceeding free-tier limits, every transaction, reserve fund, and rule you have already recorded stays completely readable, editable, and exportable.
- **Something you open daily should feel pleasant to look at**: When you open a tool almost every day, whether the screen feels calm and clear genuinely affects your mood. From spacing, color, and receipt layout to clean number alignment across currencies and plain wording free of accounting jargon, I've put a lot of care into the interface. At the same time, it's a substantial app. If you ever run into a visual rough edge or something that feels clunky, please let me know; I care a lot about getting those details right.

<details markdown="1">
<summary>↳ Under the surface: Local alerts, outbound scrubbing, and visual consistency checks</summary>

Built-in local alert rules are restricted at compile time from importing network or LLM dependencies. Before any chat request leaves the device, an outer pipeline step scrubs sensitive numbers and isolates untrusted text, while API keys stay in OS secure storage and are excluded from optional password-encrypted (AES-256-GCM) `.flbackup` archives. Across the UI, automated architecture tests check Material 3 color tokens and shared currency formatting so visual consistency holds up as features grow.

</details>

## Try it with real numbers

I have no interest in overselling what Accounted For can do. At the end of the day, it's a practical everyday tool for sticking to a budget. The easiest way to see if it fits how you think is simply to try it with your own numbers:

- Visit the **[Guide](/accounted-for/guide/)** to see **Classic UI** and the **Coach** side by side on the same ledger, or load the built-in sample backup to explore everything risk-free and clear it anytime in one tap;
- If it feels like a good fit, head back to **[Overview](/accounted-for/)** to download the app.
