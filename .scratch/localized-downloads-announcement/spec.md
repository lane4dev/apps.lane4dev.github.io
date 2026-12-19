# Localized downloads and developer announcement

Hide direct APK download buttons and their installation notes on the English
Saylence and Accounted For homepages, retaining Chinese APK downloads. Enable
the existing localized Accounted For Google Play closed-testing invitation
with https://play.google.com/apps/testing/me.tangyu.accountedfor.

Show the supplied Chinese developer announcement linking to
https://afdian.com/a/iamQfwfq above the global navigation on Chinese pages only.
Keep the fixed header, page spacing, and mobile menu clear when it wraps.

Validation: site validator, clean Jekyll build, and focused desktop/mobile
checks of download actions, announcement visibility, navigation, and legal links.

## Result

Implemented all three changes. Announcement height is measured on load and
resize so the fixed header and mobile menu retain appropriate spacing.

Passed the site validator, a non-incremental Jekyll build to a temporary
destination, JavaScript syntax validation, and diff whitespace checks. The build
still reports existing Sass/Bootstrap deprecation and color-contrast warnings.

Passed 20 focused browser checks at 1440×1000 and 390×844 across both app
homepages, the site homepage, and representative app/legal pages in both
languages. Verified download visibility, invitation URLs and labels,
announcement text and language, header spacing, mobile menus, local navigation
and legal links, no horizontal overflow, and no JavaScript errors. Inspected
screenshots of both app homepages in both languages and the Chinese site
homepage at both widths.

No full regression suite or deployment was performed.

## Follow-up: Google Play testing badge

Style the closed-testing invitation like the existing Google Play download
badge: black background, multicolor Play icon, Google Play wordmark, and a
localized closed-testing caption. Both actions reuse a shared badge include.
Keep the invitation URL and accessible labels.

Validated with the site validator, a clean Jekyll build, and focused browser
checks at desktop/mobile widths in both languages. Confirmed testing badge
styling, captions, accessible labels and URL, existing Play download badges,
APK visibility, navigation/legal links, mobile menus, and no JavaScript errors
or horizontal overflow. Inspected the four Accounted For screenshots.
The initial browser script encountered an outdated assertion for announcement
copy that had since changed in the workspace; retained that copy and removed
the unrelated assertion before completing the remaining badge checks.
No full regression suite or deployment was performed.
