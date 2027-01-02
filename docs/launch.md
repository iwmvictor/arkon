# Arkon release checklist

## Run locally

Use Node and npm with Git available. Install the lockfile with `npm ci`. Install the Playwright Chromium browser or set PLAYWRIGHT_CHANNEL to chrome when Chrome is installed. Run `npm run release:check`. The tests use port 4317. Run `npm start` for a separate final preview.

## Release controls

| Area | Local status | External action |
| --- | --- | --- |
| Accounts and authorization | No accounts, database, RLS policies, private tables or custom mutation APIs | Reassess access rules before adding them |
| Deletion, billing and email | No account lifecycle, checkout, subscriptions or mailing list | Add deletion, cancellation or unsubscribe controls with any future service |
| Contact and rate limits | The form opens a local email draft. A disabled fieldset protects the pre-hydration state. No server submission endpoint exists | Test the direct address and draft on target mail clients. Apply traffic controls at the edge and rate-limit any future submission API |
| Privacy and terms | Two footer links lead to temporary review notices excluded from the sitemap and marked noindex | Replace with approved documents and review indexing, ownership and effective dates |
| Secrets | Local environment files are ignored. Only the canonical origin and public verification tokens are consumed by the site | Manage deployment variables outside Git. Review any new public files before committing |
| HTTPS and cookies | Production emits HSTS, framing restrictions, nosniff, referrer and permissions policies. No application session cookie | Configure TLS, the HTTP redirect and the canonical hostname. Confirm headers survive the proxy and check any hosting cookies |
| Content security | First-party assets with optional Google Tag Manager and Ahrefs analytics after consent. Static Next.js hydration currently requires inline scripts under this policy. Inline event handlers, framing, embedded objects and form posts are blocked | Review a nonce or hash policy, container configuration, storage and disclosures before launch |
| Accessibility | Automated axe checks, keyboard flows, responsive checks, motion preferences and browser history | Check screen readers, zoom and real touch devices. Automated checks cannot certify WCAG conformance |
| Search | Each public content route has a canonical, metadata and structured data. The sitemap lists 22 routes | Verify live ownership with Google and Bing, check the supplied verification documents and submit the canonical sitemap. Test the live pages in search tools |
| Content | Fictional studies are labelled. The School contains exercises without enrolment claims | Confirm illustration and font rights, public contact information, final copy and permissions for any real work |

## Recovery

The release check ends with a local backup under the current user's .arkon-backups directory. Each snapshot uses a fresh name. The script restores selected source, public assets, verification documents, tests, docs and lockfile to a fresh temporary folder, compares every copied file byte for byte and removes the test copy. It excludes real environment files, dependencies, build output and Git history. Update the file selection in scripts/snapshot.mjs when adding new asset formats.

For recovery, copy a verified snapshot into a new empty working directory. Restore deployment variables from the approved secret store. Initialise Git or restore repository metadata separately, run npm ci and repeat the build and tests before switching traffic. Never restore over an active workspace. Arrange encrypted off-device storage, retention and a periodic restore drill with the hosting owner. The local copy alone does not protect against device loss.

## Hosting handoff

Use a Next.js runtime with npm run build and npm start. Do not serve the old dist directory. Keep the previous release available for rollback. Test deep links, unknown URLs, contact, verification files, robots.txt and sitemap.xml on the actual domain. Confirm a real 404 for missing pages. Recheck performance after CDN and DNS changes.