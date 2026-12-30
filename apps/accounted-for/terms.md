---
title: "Terms of Service"
layout: legal
app_key: "accounted-for"
permalink: /accounted-for/terms/
description: "Terms governing use of Accounted For."
last_updated: "2026-12-30"
lang: en
translation_key: accounted-for-terms
alternate_lang: zh-CN
alternate_url: /zh/accounted-for/terms/
x_default_url: /accounted-for/terms/
---

{% assign app = site.data.apps[page.app_key] %}
{% assign developer = site.data.site.developer %}

**Last updated:** {{ page.last_updated }}

Welcome to **{{ app.name }}**, provided by **{{ developer.legal_name }}**, operating as **{{ developer.display_name }}**. These Terms of Service govern your use of **{{ app.name }}**, including the mobile application, optional cloud-backed features, and related services. Please read these Terms and the [Privacy Policy]({{ app.privacy_path | relative_url }}) before using the app. By accessing or using the app, you agree to these Terms; if you do not agree, stop using it.

## 1. The service

{{ app.name }} provides personal bookkeeping tools, including accounts, income, expense, and transfer records, balance management, monthly budgets, monthly cashflow plans, reserve funds, recurring and planned bill schedules, reminders, reports, transaction tags and purchase reviews (Pro), statement import (including optional Pro AI field recognition and category/account organizing), CSV export, local `.flbackup` backup and restore, optional end-to-end encrypted cloud sync (Pro), App Lock (Pro), and an optional AI Coach (chat, daily briefings, receipt image parsing, voice input, proactive alert rules, and confirmation-based proposal cards). Available features, limits, models, and supported platforms may change.

Accounts and transfers in the ledger are bookkeeping records only: the app does not connect to banks, hold funds, transfer money, or make payments for you. Information, reports, and AI insights provided by the app are for personal bookkeeping reference only and do not constitute financial, tax, legal, or investment advice.

Check your entries, balances, reports, and due bills yourself. Reminder delivery depends on device permissions, system settings, and operating conditions. Only recurring or planned bills with **Auto-post** enabled post automatically when due, and safety limits pause automatic posting for manual review when bills are overdue by more than 30 days or exceed 10 due bills within 30 days. Do not rely solely on the app to make payments or meet other time-sensitive obligations.

## 2. Eligibility

You must be at least 18 years old (or the age of majority in your jurisdiction) and legally able to enter into these Terms. If you use the app on behalf of an organization, you represent that you are authorized to bind that organization.

The app is not directed to, and is not intended for, people under 18.

## 3. Anonymous service access

The app does not require email/password sign-in or bank account linking. Accounts in your ledger represent funds you track, not user login accounts.

In Google Play distributions, to provide cloud-backed features such as purchase verification, Built-in Cloud AI, hosted voice transcription, access-code redemption, and content reporting, the app automatically creates a silent Firebase anonymous identifier and uses Firebase App Check for authentication, quota enforcement, fraud and abuse prevention, and entitlement verification.

You are responsible for maintaining the security of your device, App Lock PIN, backup and cloud-sync encryption passwords, activation codes, and custom model API keys, and for activity occurring on your device. Promptly contact support if you believe your device or service access has been compromised. You may not transfer, sell, or share service access or activation codes in a way that circumvents quotas, entitlement restrictions, or security controls.

## 4. Your data, backups, and cloud sync

Your ledger database, preferences, imported statement history, receipt attachments, AI chats, long-term memories, and alert rules are stored locally on your device. You retain ownership of the content you enter or import.

When you use optional cloud or AI features, you grant us a limited right to process the content transmitted for those requests—such as chat messages, relevant local ledger/budget/reserve-fund summaries, compressed receipt images, temporary compressed voice audio (1–60 seconds), sanitized import sample rows or unmatched category/account labels, and feedback or content reports you submit—solely to operate, secure, and support the service, as described in the [Privacy Policy]({{ app.privacy_path | relative_url }}).

You represent that you have the rights and authority needed to enter, import, and submit that content. Do not submit or import content that is unlawfully obtained, infringes another person's rights, or contains information you are not authorized to disclose. You are responsible for the legality of your data and for the storage providers or recipients of backups, synced data, CSV files, or attachments you use or share.

If you enable optional **end-to-end encrypted Cloud Sync (Pro)**, your device encrypts sync data using a two-layer key envelope and chunked AES-256-GCM before uploading directly to your own **WebDAV** server or—in the Google Play distribution—your own **Google Drive** (`drive.appdata` app-specific hidden space). Because we do not operate sync servers or receive your sync password, we cannot recover your cloud-synced data if you forget your sync password or lose access to your storage provider. Always keep separate manual `.flbackup` backups as well.

Make manual backups regularly and confirm they are safely stored before uninstalling, clearing app data, or changing devices. Restoring a `.flbackup` file **replaces** the current ledger and included data rather than merging ledgers; check and back up your current data first. Backups include your ledger database, core preferences, AI Coach chats, long-term memories, alert rules, and model endpoint metadata (without API keys), and may optionally include active transaction receipt attachments (off by default) and optional AES-256-GCM password encryption. Backup passwords are never stored and cannot be recovered if forgotten. AI chat images, temporary voice recordings, API keys, App Lock secrets, entitlement/quota caches, and ephemeral local insights are excluded from backups.

You can selectively delete local data inside the app under **Settings → General → Data management → Clear local data**, or delete all app data through device settings or uninstallation. Deleting an individual transaction records a local reversal in your ledger history until ledger data is cleared or replaced by a restore.

## 5. AI Coach and generated output

AI Coach responses, daily briefings, receipt OCR drafts, voice transcriptions, proactive alert insights, and AI statement-import field-recognition or category/account-organizing suggestions are generated probabilistically and may be inaccurate, incomplete, or inappropriate.

Ledger write actions proposed by the AI Coach are presented as proposal cards and take effect only after your explicit confirmation. You must review and verify all amounts, dates, accounts, categories, balances, and imported mappings before confirming proposals or relying on AI output, and obtain qualified professional advice before making financial, tax, legal, or investment decisions.

We do not guarantee that AI outputs are unique, error-free, or fit for any particular purpose.

## 6. Acceptable use

You may not use the app or its cloud services to:

- violate law or another person's rights;
- facilitate or conceal fraud, impersonation, harassment, threats, or abuse;
- generate or distribute malware, credential theft, or instructions intended to compromise systems;
- exploit or endanger children;
- evade quotas, App Check, entitlement controls, safety safeguards, or provider policies;
- overload, scrape, reverse engineer, or interfere with the app or backend services except where applicable law expressly permits;
- resell service access without written authorization;
- use automated methods that materially exceed ordinary personal use or published limits.

We may throttle, restrict, or suspend cloud or service access to protect users, providers, infrastructure, or legal compliance.

## 7. Imported statements, alert rules, and custom configurations

You are responsible for reviewing imported financial statements, column mappings, and duplicate-detection results, as well as any custom proactive alert rules or custom model configurations you create or import. We do not endorse third-party statement formats or external model services and are not responsible for errors in source files or external endpoints.

## 8. Pro plans, quotas, and billing

Core personal bookkeeping features are available for free (including unlimited accounts and transactions, monthly budgets and cashflow plans, planned bills, up to 3 active recurring bills and 2 active reserve funds, offline statement imports, CSV exports, optional password-encrypted `.flbackup` backups, and built-in on-device alert rules). Optional **Pro** features (full AI Coach, AI statement-import assistance, end-to-end encrypted Cloud Sync, transaction `#tags` and purchase stamps, unlimited active recurring bills and reserve funds, and App Lock) are offered across two separate Android distribution channels:

### Google Play distribution

- **Monthly auto-renewing Pro subscription** (including an eligible 7-day free trial where offered), which unlocks all Pro features (including Google Drive and WebDAV cloud sync) and includes **Built-in AI** (chat and voice transcription subject to server-enforced periodic quotas—currently 60 primary / 200 total units for a 7-day trial and 300 primary / 1,500 total units per 30-day cycle for an active subscription; voice transcription uses total quota);
- **One-time Lifetime Pro purchase**, which permanently unlocks all local Pro features, Google Drive and WebDAV cloud sync, and **Custom Model** configuration (using your own API key), and includes **0 Built-in AI quota**;
- **Reviewer or tester access codes**, which provide temporary, non-transferable Pro access and configured test quotas that may expire or be revoked (Afdian activation codes are not redeemable in the Google Play distribution).

Prices, currencies, billing periods, trial terms, taxes, and renewal details are shown in Google Play before purchase. Subscriptions generally renew automatically unless canceled through Google Play before the renewal date. Cancellation stops future renewals but does not normally refund the current billing period except where required by law or Google Play policy. You can restore eligible Google Play purchases under **Settings → Pro → Restore purchases** using the Google Play account that made the purchase. Unused Built-in AI quota does not carry over between periods. Billing disputes and refund requests for Google Play purchases are handled by Google Play under its policies.

### Standalone official APK distribution (zero-GMS edition)

- **Afdian one-time buyout activation code**, which permanently unlocks local Pro features, WebDAV end-to-end encrypted cloud sync, and **Custom Model** configuration (using your own API key) without recurring monthly fees (does not include Google Drive sync or Built-in AI). An activation code is licensed for personal offline activation and device upgrades across your everyday devices, subject to reasonable anti-abuse device-rotation rate limits, and may not be shared publicly, resold, or used commercially across unrelated users.

### Cross-channel terms and non-lock-in

The Google Play and standalone APK distributions use separate signing keys and independent billing systems; purchases or activation codes do not transfer across channels, and switching channels requires backing up via `.flbackup` or WebDAV before uninstalling and reinstalling. Chargebacks, refunds, subscription expiration, code revocation, abuse of activation limits, or failed verification may change or terminate Pro or Built-in AI access. If a Pro plan lapses—or if you restore a backup exceeding free active limits—existing transactions, recurring bills, reserve funds, and rules remain viewable, editable, and exportable, and App Lock releases automatically so you are not locked out of your ledger. Contact support if a valid purchase or activation code is not reflected properly.

## 9. Feedback and content reports

You may submit feedback, support requests, or reports about AI output. You grant us permission to use non-confidential feedback to improve the app without an obligation to compensate you.

Content reports (and, where you explicitly choose to include it, redacted original input) may be reviewed to investigate abuse, improve safeguards, and enforce these Terms.

## 10. Third-party services

In Google Play distributions, cloud-backed features rely on **Google Play**, **Google Firebase** (Authentication, App Check, Cloud Functions in `asia-east1`, and Firestore), and **Google Gemini** (for Built-in AI, daily briefings, AI statement-import assistance, and built-in voice transcription). Use of Gemini is subject to the [Gemini API Additional Terms of Service](https://ai.google.dev/gemini-api/terms) and [Google Privacy Policy](https://policies.google.com/privacy).

If you enable **Cloud Sync (Pro)**, encrypted sync data is stored directly in your own **Google Drive** (`drive.appdata` scope, Google Play distribution) or on the **WebDAV** server you configure, subject to that storage provider's terms, availability, and quotas.

If you configure a **Custom Model** service using your own API key (such as an OpenAI-compatible provider, Gemini, DeepSeek, or a self-hosted endpoint), requests are sent directly from your device to the provider you select. That provider's terms, privacy practices, availability, and API charges apply to that service.

If you use device operating-system speech recognition without cloud or custom transcription, audio is handled by Android speech services under your platform's terms.

We are not responsible for third-party services outside our reasonable control.

## 11. Availability and changes

We may update the app or modify, suspend, or discontinue features, supported models, quotas, or platform support. Core local bookkeeping operates offline on your device, while network-dependent features (Built-in AI, hosted voice transcription, user-configured Google Drive or WebDAV sync, update checks, and billing or activation verification) may be interrupted by maintenance, network failures, provider outages, device limitations, or events beyond our control.

A one-time Lifetime Pro purchase or Afdian buyout permanently unlocks the applicable Pro features in the app (including Custom Model configuration and supported self-hosted/personal cloud sync connectors); it does not guarantee the continued availability, compatibility, or pricing of any third-party model or cloud-storage service, and does not include Built-in AI service.

Keep backups safe and check compatibility before updating.

## 12. Suspension and termination

You may stop using the app at any time, delete local data in **Clear local data**, or uninstall the app.

We may suspend or terminate access to cloud-backed features or access grants if reasonably necessary to:

- address a violation of these Terms;
- prevent harm, fraud, abuse, or a security incident;
- comply with law or provider requirements;
- respond to non-payment, refunds, chargebacks, revocation, or subscription expiration;
- discontinue cloud services.

Where appropriate, we will provide notice and an opportunity to contact support.

## 13. Disclaimers

To the maximum extent permitted by law, the app, its cloud-backed features, and AI-generated outputs are provided “as is” and “as available.” We do not guarantee error-free operation on every device and in every circumstance, guaranteed delivery of reminders, that local data will never be lost, or the accuracy of AI outputs. We disclaim implied warranties of merchantability, fitness for a particular purpose, non-infringement, and accuracy where those disclaimers are legally permitted.

Nothing in these Terms excludes rights or warranties that cannot lawfully be excluded.

## 14. Limitation of liability

To the maximum extent permitted by law, {{ developer.legal_name }} will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or for loss of profits, data, goodwill, opportunity, or business arising from device failure, local or cloud-storage data loss, forgotten unrecoverable backup or cloud-sync passwords, reliance on ledger calculations or AI outputs, or third-party provider outages or charges.

Where liability cannot be excluded, total liability will be limited to the greater of the amount you paid for the app or service during the twelve months before the event giving rise to the claim or the minimum amount required by applicable law. These limitations do not apply where prohibited by law.

## 15. Indemnity

Where permitted by law, you agree to defend and indemnify {{ developer.legal_name }} against third-party claims arising from your unlawful content, misuse of the app or cloud services, or material violation of these Terms.

## 16. Changes to these Terms

We may update these Terms to reflect product, provider, legal, or security changes. The updated version will show a new “Last updated” date. Continued use after the updated Terms are posted constitutes acceptance where permitted by law.

## 17. Contact

**{{ developer.legal_name }}**, {{ developer.country_or_region }}  
[{{ developer.support_email }}](mailto:{{ developer.support_email }})
