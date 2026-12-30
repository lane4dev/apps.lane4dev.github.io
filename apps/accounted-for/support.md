---
title: "Support"
layout: app-page
app_key: "accounted-for"
permalink: /accounted-for/support/
description: "Get help using Accounted For."
last_updated: "2026-12-30"
lang: en
translation_key: accounted-for-support
alternate_lang: zh-CN
alternate_url: /zh/accounted-for/support/
x_default_url: /accounted-for/support/
---

{% assign app = site.data.apps[page.app_key] %}
{% assign developer = site.data.site.developer %}

**Last updated:** {{ page.last_updated }}

## Contact support

Need help or want to report a problem? Contact [{{ developer.support_email }}](mailto:{{ developer.support_email }}).

To help us investigate, include the app version, distribution channel (Google Play or standalone APK), device model, Android version, steps taken, and what happened. Do not send your complete ledger, backups, identity documents, or other sensitive information. If a screenshot is necessary, conceal amounts and personal information first.

## Common issues

### How do I back up my ledger?

Go to **Settings → General → Data management → Back up now** to open **Backup options**, then use the system share interface to save the `.flbackup` file somewhere secure. Check regularly that the file has been saved, and back up before changing devices or uninstalling.

Backups include your ledger database, core preferences, AI Coach chats, long-term memories, alert rules, and model endpoint metadata (without API keys). They exclude AI chat images, temporary voice recordings, API keys, App Lock secrets, entitlement/quota caches, and ephemeral local insights.

In **Backup options**, you can choose whether to **Include transaction attachments** (off by default) and whether to **Encrypt backup** with a password of at least 6 characters (AES-256-GCM). Backup passwords are not saved and cannot be recovered if forgotten. Backups may contain sensitive financial and conversation information, so keep them secure.

In addition to free manual `.flbackup` exports, Pro users can enable **end-to-end encrypted cloud sync** under **Settings → General → Data management → Cloud sync**. It syncs your ledger (including incremental receipt attachments) directly to your own **WebDAV** server, or to your own **Google Drive** (`drive.appdata` app-specific hidden space) in the Google Play edition. Cloud sync uses a two-layer key envelope and chunked AES-256-GCM encryption. Your sync password stays in memory when entered, is never uploaded to the developer, and cannot be recovered if forgotten, so keep a separate `.flbackup` backup safe as well.

### How do I restore a backup?

Go to **Settings → General → Data management → Restore backup**, choose an Accounted For `.flbackup` file, enter the backup password if the file is encrypted, and review the confirmation summary (including record counts and whether transaction attachments are included). After confirming, the app triggers an automatic in-app restart to complete the swap cleanly.

Restoring **replaces** your current ledger and the data included in the backup; it does not merge ledgers, and it does not restore App Lock secrets or API keys. If you need to keep your current data, make a separate backup first.

### Why can't I open attachments after restoring?

Transaction receipt attachments are only included in a backup when **Include transaction attachments** was turned on at export time (this option is off by default). AI chat images are never included in backups. If you restore a backup created without attachments, or restore on a new device after clearing app data, recover missing files from the original copies you saved separately.

### How do I export transactions?

Open ledger search, filter posted transactions as needed, and tap **Export CSV** to share a CSV file containing the matching results. You can also ask the **AI Coach** to generate a CSV export card. Choose recipients carefully because exported files contain financial records.

### Why didn't I receive a reminder?

Check that the bill or proactive alert rule has notifications enabled and that your Android system settings allow Accounted For to send notifications and use exact alarms. Battery-saving settings, device state, or permission changes can also affect delivery.

Only recurring or planned bills with **Auto-post** enabled post automatically when due; bills overdue by more than 30 days or batches of more than 10 due bills within 30 days are held for manual review rather than posted silently. Open the app to check pending bills or manage alert rules in Coach settings.

### How do I delete my data?

You can delete local data inside the app at **Settings → General → Data management → Clear local data**, where you can selectively clear **Ledger data**, **Conversations**, **Coach memories**, **Model configuration** (including API keys), or **Import history** (confirm by typing `DELETE`, after which the app restarts its session).

You can also clear Accounted For's app data in Android system settings or uninstall the app. First save any backups, CSV files, or attachments you want to keep, and separately delete backups, CSV files, attachment copies, or synced cloud data saved elsewhere (such as in your Google Drive app-data settings or on your WebDAV server). Deleting an individual transaction records a local reversal in your ledger history until ledger data is cleared or replaced by a restore.

### How do I restore my Pro plan, or switch between Google Play and the standalone APK?

- **Google Play edition**: Open **Settings → Pro** and tap **Restore purchases** using the Google Play account that made the purchase (supports Monthly Pro subscriptions with Built-in AI quota and one-time Lifetime Pro purchases). Subscriptions are managed or canceled through Google Play. Reviewer or tester access codes can also be redeemed on the Pro screen (Afdian activation codes are not redeemable in the Google Play edition).
- **Standalone official APK (zero-GMS edition)**: Open **Settings → Pro** to redeem your **Afdian** one-time buyout activation code offline. An activation code supports offline activation and device upgrades across your personal everyday devices (subject to reasonable anti-abuse device-rotation rate limits), unlocking local Pro features, WebDAV cloud sync, and custom model connections without recurring fees (Google Drive sync and Built-in AI are not included in the zero-GMS APK).
- **Switching channels**: Both editions use the same Android package name with different signing keys, so one cannot be installed directly over the other. Before switching, export a `.flbackup` backup (enable **Include transaction attachments** if needed) or sync via WebDAV, uninstall the current app, install the target edition, and restore your data. Purchases do not transfer between Google Play and Afdian.

### What if I forget my App Lock PIN or my Pro plan expires?

**App lock** (biometrics + 6-digit PIN + multitasking privacy shield) is configured under **Settings → General → Security & privacy**. If you forget your 6-digit PIN and biometric unlock is enrolled on the device, tap **Reset with biometrics** on the lock screen to verify your identity and set a new PIN. If a time-limited Pro subscription expires while App Lock is enabled, the lock automatically releases so you are never locked out of your own ledger.

### Why isn't the AI Coach responding?

Check whether you are using **Built-in AI** (included with an active Google Play Monthly Pro subscription or eligible trial, subject to periodic chat and voice quota limits) or a **Custom model** (your own OpenAI-compatible or native Gemini API endpoint and key, available on Lifetime Pro, Google Play subscriptions, and the standalone APK buyout). If Built-in AI quota is exhausted, you can wait for the next cycle or connect a custom model; if a custom model fails, verify your endpoint URL, model ID, network connection, and API key in Coach model settings. You can report inaccurate or inappropriate AI responses directly from the message actions.

## Privacy and data

- [Privacy Policy]({{ app.privacy_path | relative_url }})
- [Terms of Service]({{ app.terms_path | relative_url }})

Privacy requests: [{{ developer.support_email }}](mailto:{{ developer.support_email }})
