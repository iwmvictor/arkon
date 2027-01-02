# Build and launch

Run `npm ci`, `npm run lint`, `npm run typecheck` and `npm run build`. Use a Next.js host or run `npm start` behind your production server. The App Router prerenders the public routes, sitemap and robots file. Serve the Next.js build with its framework runtime. The former Vite dist directory is obsolete.

Confirm the production origin in .env.example. Override SITE_URL in .env before building if needed. The previous VITE_SITE_URL setting remains a fallback. The origin is exposed in generated metadata. No credentials required. Confirm the Neue Montreal web licence, legacy icon treatment, supplied photo rights and hello@arkonmade.com mailbox before launch.

Contact prepares a mailto draft on the visitor’s device. No data is stored on a server. Sending depends on the visitor's configured mail client. A direct address is provided. A hosted inbox workflow would require a delivery provider, abuse controls and a privacy review.

Set SITE_VERIFICATION_ID or GSC_ID to the Google Search Console HTML token. Duplicate tokens are emitted once. Set BING_SITE_VERIFICATION_ID and AHREF_SITE_VERIFICATION_ID for Bing and Ahrefs. Keep the matching Ahrefs file and IDXNOW_ID.txt public verification file, using the actual key as its filename. The release tests check configured files. No IndexNow submissions are sent. Use AHREFS_ANALYTICS_KEY for the analytics script and GTM_ID for the Google container. Keep the separate AHREF_SITE_VERIFICATION_ID equal to the suffix on the public verification file. The preference banner stores yes or no in localStorage under arkon.analytics.v1. Visitors can reopen it in the footer. Declining after acceptance reloads the page to stop running scripts. This does not erase third-party data already transmitted. No tag loads before opt-in. Audit the container and privacy disclosures before launch. Rebuild after changing .env.

## Previous Vite baseline

Chrome via Playwright checked 11 routes at 320, 390, 768, 1440 and 1920 pixels for horizontal overflow. Checked a single H1, canonical presence and JSON-LD parsing, inspected desktop screenshots and a mobile home capture, switched the interface study and exercised mobile navigation, service selection and form validity. No email was sent.

Local homepage Lighthouse 13.9.1 in headless Chrome scored 100 each for performance, accessibility, best practices and SEO. Agentic Browsing scored 50. Recheck on the deployed host. These are lab results. Manual assistive technology review and live search engine validation remain outstanding.
## Phase 0 verification

Next.js 16.5.1 replaced Vite in place. The registry reset during the 16.5.3 download, so this build uses the cached 16.5.1 release. ESLint 9 matches the React, import and JSX accessibility plugins' peer ranges and reports a deprecation warning. Review these pins before deployment.

The production build, lint, TypeScript and 13 Playwright tests passed. Across all 11 routes at 375, 768 and 1440 px, visible text matched after whitespace normalization and rounded section heights matched within one pixel of the previous build. Local mobile Lighthouse for the production homepage measured 98 performance, 100 accessibility, 100 best practices and 100 SEO.
