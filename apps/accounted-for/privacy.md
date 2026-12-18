---
title: "Privacy Policy"
layout: legal
app_key: "accounted-for"
permalink: /accounted-for/privacy/
description: "How Accounted For handles your information."
effective_date: "To be confirmed"
last_updated: "2026-12-18"
lang: en
translation_key: accounted-for-privacy
alternate_lang: zh-CN
alternate_url: /zh/accounted-for/privacy/
x_default_url: /accounted-for/privacy/
---

{% assign app = site.data.apps[page.app_key] %}
{% assign developer = site.data.site.developer %}

**Effective date:** {{ page.effective_date }}  
**Last updated:** {{ page.last_updated }}  

This policy explains how **{{ app.name }}** (the “app”) handles information you provide when using it. The app is provided by **{{ developer.legal_name }}**, operating as **{{ developer.display_name }}** in {{ developer.country_or_region }}.

## 1. Information we process

You can enter and save account names, balances, transaction amounts, dates, categories, notes, tags, transaction reviews, recurring bills, budgets, monthly cashflow plans, savings goals, reminder settings, imported statement records, receipt attachments, and app preferences (such as language, theme, currency, and display settings).

An “account” in the ledger is a way to record your money, not an app login. The app does not require email or password registration and does not connect to your bank accounts.

If you choose to use the optional **AI Advisor**, multimodal entry, or AI statement-mapping features, the app processes:

- **AI chat, memories, and proactive rules**: messages you send, assistant replies, saved long-term memories, and alert rule preferences. When you interact with the Advisor, on-device tools may read relevant ledger, budget, savings-goal, recurring-bill, and review summaries to answer your questions or prepare proposals (ledger writes happen only after you confirm);
- **Receipt images**: photos you take or pick from your library for receipt drafting (resized/compressed for vision-capable models when sent);
- **Voice input**: either spoken audio transcribed by your device's operating system, or a temporary 16 kHz WAV audio recording (1–60 seconds) sent once for transcription to the built-in cloud voice service or a custom transcription endpoint you configure;
- **AI bill column mapping**: when you request AI assistance in the statement import wizard, only table headers and up to 5 sanitized sample rows—never the full statement file.

Before text leaves your device for an AI model, the app automatically masks common phone numbers, 13–19 digit payment card numbers, and long transaction reference numbers; however, merchant names, notes, amounts, categories, and other text you include may still be transmitted.

In the **Google Play distribution**, the app also processes service and billing data without requiring manual sign-up:

- **Anonymous service identity and attestation**: a silent anonymous Firebase user ID and Firebase App Check attestation tokens;
- **Purchases, entitlements, and quotas**: Google Play subscription or lifetime purchase verification records, an opaque purchase account reference, redeemed review or closed-test access grants, and built-in AI turn and voice quota counters (server-side usage events do not store audio or transcripts);
- **Content safety reports**: if you report an AI response, the report category, redacted AI output, optional note, limited technical context (such as request ID, surface, model, language, app version, and platform), and—only if you explicitly opt in—your redacted prompt. Full ledger data is never included.

If you email us, we process your email address and the details you provide to respond to your request.

## 2. Storage, backups, and sharing

Your ledger database, preferences, imported statement data, receipt attachments, AI conversations, memories, and proactive rules are stored locally on your device. The app offers no developer-operated ledger cloud synchronization and does not upload your full ledger to the developer. On Android, system auto-backup (`android:allowBackup`) is disabled so the operating system does not automatically copy your local database to cloud backups.

Custom AI API keys (BYOK) and optional App Lock settings (including your salted PIN hash) are stored only in your device's secure storage and are never written to the ledger database or backup files.

When you export a `.flbackup` file or CSV export, the app passes the generated file through your device's sharing interface to the app or recipient you select. The recipient's privacy policy governs its handling of the file. Backups may contain sensitive financial and conversation information; share them only with trusted recipients and store them securely.

Backups include the ledger database, core app preferences, AI conversations, memories, proactive rules, and model endpoint metadata (without API keys). Ephemeral local insights, App Lock secrets, entitlement and quota caches, AI chat images, and temporary voice recordings are excluded. You can optionally choose to include active transaction receipt attachments (excluded by default) and optionally protect backups with an app-level password (AES-256-GCM encryption; the password stays in memory only and is not saved). Unencrypted backups and CSV files have no app-level password protection.

## 3. How information is used

Information is processed to:

- display your ledger, calculate balances and reports, track budgets, savings goals, and recurring bills, and run local reminders and background checks;
- parse imported financial statements locally and create, optionally encrypt, restore, and export backups or CSV files;
- provide AI Advisor responses, receipt image parsing, voice transcription, daily briefing digests, and optional AI column mapping when you request them;
- authenticate anonymous service sessions and protect access when using Google Play billing, access grants, or built-in cloud AI features;
- calculate built-in AI quotas and verify subscription, lifetime, or access-grant entitlements;
- maintain local ledger and conversation history and perform user-requested backup or purchase restoration;
- prevent abuse, fraud, replay, and unauthorized access (including local App Lock and server-side purchase or rate-limit checks);
- diagnose server-side failures and maintain reliability for cloud-backed requests (without client crash or analytics telemetry);
- respond to support, privacy, and AI content-safety reports;
- comply with legal obligations and enforce the Terms of Service.

We do not sell personal information.

## 4. Service providers

Depending on the features and distribution you use, the app relies on providers that process information on our behalf or under their own terms, including:

- **Google Firebase** — in the Google Play distribution, Firebase Authentication provides silent anonymous authentication, App Check helps protect backend endpoints, Cloud Functions (`asia-east1`) process billing, access-grant, built-in cloud AI, voice, and content-report requests, and Firestore stores the billing, quota, turn-state, and report records described in this policy;
- **Google Play** — application distribution, subscription and one-time purchase billing, purchase verification, and entitlement restoration;
- **Google Gemini** — AI generation and voice transcription when you use the built-in cloud AI Advisor, daily briefing digest, AI column mapping, or built-in cloud voice transcription. See the [Gemini API Additional Terms of Service](https://ai.google.dev/gemini-api/terms) and the [Google Privacy Policy](https://policies.google.com/privacy) for Google's applicable data-handling terms;
- **Custom model service provider that you select** — direct processing of chat, vision, voice transcription, or column-mapping requests from your device when you configure and use your own API endpoint (such as OpenAI, Gemini, DeepSeek, or a self-hosted/local endpoint); that provider's terms and privacy policy govern its processing;
- **Device operating-system speech recognition providers** — when you use voice input without a configured cloud or custom transcription service, audio is processed by Android or Apple system speech recognition under your platform provider's terms;
- **Infrastructure or email providers** — used to host these public pages and respond to support requests.

These providers may process information in countries other than your own. Their contractual terms and technical controls govern their processing.

## 5. Device permissions

Depending on the features you use, the app may request:

- **Files and storage**: via the system file picker to attach receipts, import financial statements, or restore backups; added transaction attachments are copied into private app storage;
- **Camera and photo library**: to take receipt photos or select images for AI Advisor drafting. Saved chat image copies stay in private app storage on your device until deleted;
- **Microphone and speech recognition**: to record voice notes for transcription or use system speech-to-text. Temporary WAV recordings are deleted immediately upon completion, cancellation, backgrounding, lock, or conversation deletion and are never backed up;
- **Notifications and exact alarms**: to deliver local bill, budget, and reminder notifications. Disabling them affects reminders only, not ordinary bookkeeping;
- **Biometrics (Android Biometric / Apple Face ID)**: for optional local App Lock unlocking. Authentication is handled by the operating system; the app does not collect or store biometric templates;
- **Internet access**: for Google Play billing verification, Firebase-backed services, cloud AI or custom remote model requests, and opening external support or legal links.

## 6. Retention and deletion

The app keeps your local data on your device until you delete it or replace the ledger with a backup. You can selectively clear specific data scopes inside the app (**Settings → Data management → Clear local data**—covering ledger data, AI conversations and chat images, AI memories and proactive rules, model configurations and API keys, or import records), clear app data in Android or iOS system settings, or uninstall the app.

Because the ledger uses an event-sourced history to preserve accounting integrity, editing or deleting an individual transaction records a correction or reversal locally rather than erasing prior event history, until you clear ledger data or restore a backup.

Clearing app data or uninstalling does not delete backups, CSV files, original statements, or attachment copies you previously saved or shared elsewhere; delete those separately.

In the Google Play distribution, backend records are subject to bounded retention: Advisor turn-coordination records expire after 1 day, terminal AI quota events and unclaimed purchase records after 90 days, content safety reports after 90 days, terminal purchase credentials after approximately 30 days (active lifetime purchase credentials are retained to check for revocations or refunds), and billing audit and access-grant redemption records for at least 24 months after the entitlement period ends.

If you email us, we keep your correspondence as needed to respond to and resolve your request.

## 7. Security

The app stores local files in private app storage protected by device operating-system sandboxing. Optional App Lock protects access with device biometrics and a 6-digit PIN stored locally as a salted PBKDF2-HMAC-SHA256 hash in secure storage. Custom AI API keys are also kept in secure storage, and optional backup encryption uses chunked AES-256-GCM. Outbound AI text undergoes automatic redaction for phone numbers, payment card numbers, and transaction reference numbers, though automatic redaction cannot remove every personal or merchant detail.

Use a device screen lock, keep your operating system up to date, and protect exported backups and CSV files. No storage or transmission method is completely secure, especially for files shared outside the app.

## 8. Changes to this policy

If the app's data practices change, we will update this policy and its effective or last-updated date. Please review the latest policy when using an updated version.

## 9. Contact

**{{ developer.legal_name }}**, {{ developer.country_or_region }}  
Support: [{{ developer.support_email }}](mailto:{{ developer.support_email }})
