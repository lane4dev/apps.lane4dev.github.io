# Everyday Bookkeeping: Create, Categorize, Edit, Tag & Delete (Traditional UI Guide)

This folder holds the traditional-UI screenshots for the "Saturday Hangout Day" (`2026-12-26`) walkthrough on the website Guide page, paired 1-to-1 with the AI Advisor promo video (`../../videos/everyday_bookkeeping.mp4`) on the exact same seeded ledger baseline.

> Default screenshots live in `light/`. If dark-mode screenshots are added later, they keep the exact same filenames and ordering.

---

## 01. Single-Entry Transaction Form

* **Screenshot**: [`light/01_single_transaction_form.png`](./light/01_single_transaction_form.png)
* **Screen & action**: Tap `+` on the Ledger home screen to open the transaction form, enter `$5`, Dining Out, Checking, and the note `Morning latte`.
* **How it works**: The manual form is built for fast, one-off logging at the register. When you come home with several receipts across different categories, you can hand them to the AI Advisor in a single sentence to split and batch-record.

---

## 02. Creating a Dedicated Category

* **Screenshot**: [`light/02_category_create_sheet.png`](./light/02_category_create_sheet.png)
* **Screen & action**: Open **Settings → Categories**, tap `+`, name the new expense category `Coffee & Drinks`, and pick the coffee icon and color.
* **How it works**: **Categories are your mutually exclusive primary dimension**—every transaction belongs to exactly one category, which feeds directly into your monthly budget buckets. Splitting frequent habits like coffee out of Dining Out keeps your meal budget honest.

---

## 03. Editing an Existing Transaction

* **Screenshot**: [`light/03_transaction_edit_form.png`](./light/03_transaction_edit_form.png)
* **Screen & action**: Tap the `Morning latte` receipt, tap Edit, fix the amount to `$6`, switch the category to `Coffee & Drinks`, and save.
* **How it works**: Updating a transaction automatically recalculates both the old and new category totals and adjusts the account balance—no manual reconciliation needed.

---

## 04. Inline Receipt Tags & Satisfaction Review

* **Screenshot**: [`light/04_receipt_inline_tags.png`](./light/04_receipt_inline_tags.png)
* **Screen & action**: Open the `Movie night` receipt, tap the tag row to expand the inline tag picker right on the receipt paper, attach `#Weekend` and `#HolidayHangout`, and stamp it `Worth it`.
* **How it works**: **Categories track budgets; tags track contexts.** Hotpot (Dining Out), a movie (Entertainment), and an Uber (Transport) belong to three different categories yet share one event (`#Weekend`). The satisfaction stamp gives you emotional context for future spending reviews.

---

## 05. Managing Tags in One Place

* **Screenshot**: [`light/05_tag_management.png`](./light/05_tag_management.png)
* **Screen & action**: Open **Tags** to see every tag alongside the count of linked transactions.
* **How it works**: Renaming or cleaning up tags updates only the tag dimension—never touching your underlying categories or historical amounts.

---

## 06. Cross-Category Totals & Quick Audit via Tag Filter

* **Screenshot**: [`light/06_search_filter_by_tag.png`](./light/06_search_filter_by_tag.png)
* **Screen & action**: Open Search filtered by `#Weekend`. The summary bar rolls up all three hangout charges across Dining Out (`$38`), Entertainment (`$18`), and Transport (`$22`) to `$78`—and while checking the list, you notice that `Late-night Uber` (`$22`) was actually covered by a friend.
* **How it works**: This is the real payoff of tagging—you get a single cross-category view of an outing, trip, or project without distorting your everyday budget categories, making it easy to spot and fix mistakes.

---

## 07. Deleting with Event-Sourced Reversal

* **Screenshot**: [`light/07_transaction_delete_confirm.png`](./light/07_transaction_delete_confirm.png)
* **Screen & action**: Open the `Late-night Uber` (`$22`) receipt spotted in Step 06, open its overflow menu, tap **Delete**, and confirm the dialog.
* **How it works**: Accounted For deletes transactions via an **event-sourced reversal** rather than erasing history. Confirming immediately restores your Sapphire Card balance and Transport spending, bringing your true self-paid `#Weekend` total to `$56` (`Hotpot split` `$38` + `Movie night` `$18`, matching the AI Advisor video's final state) while keeping the ledger audit trail intact.
