# Build and launch

Run `npm ci`, `npm run lint`, `npm run typecheck` and `npm run build`. Use a Next.js host or run `npm start` behind your production server. The App Router prerenders the public routes, sitemap and robots file. Serve the Next.js build with its framework runtime. The former Vite dist directory is obsolete.

Confirm the production origin in .env.example. Override SITE_URL in .env before building if needed. The previous VITE_SITE_URL setting remains a fallback. The origin is exposed in generated metadata. No credentials required. Confirm the Neue Montreal web licence, legacy icon treatment, supplied photo rights and hello@arkonmade.com mailbox before launch.

Contact prepares a mailto draft on the visitor’s device. No data is stored on a server. Sending depends on the visitor's configured mail client. A direct address is provided. A hosted inbox workflow would require a delivery provider, abuse controls and a privacy review.

The root layout reads SITE_VERIFICATION_ID and BING_SITE_VERIFICATION_ID at build time. These public values appear as google-site-verification and msvalidate.01. Keep the supplied verification documents at their exact paths. Rebuild after any token change. No tracking script runs. GTM_ID, GSC_ID and IDXNOW_ID are not consumed as runtime settings. No IndexNow submission has been sent.

## Previous Vite baseline

Chrome via Playwright checked 11 routes at 320, 390, 768, 1440 and 1920 pixels for horizontal overflow. Checked a single H1, canonical presence and JSON-LD parsing, inspected desktop screenshots and a mobile home capture, switched the interface study and exercised mobile navigation, service selection and form validity. No email was sent.

Local homepage Lighthouse 13.9.1 in headless Chrome scored 100 each for performance, accessibility, best practices and SEO. Agentic Browsing scored 50. Recheck on the deployed host. These are lab results. Manual assistive technology review and live search engine validation remain outstanding.
## Phase 0 verification

Next.js 16.5.1 replaced Vite in place. The registry reset during the 16.5.3 download, so this build uses the cached 16.5.1 release. ESLint 9 matches the React, import and JSX accessibility plugins' peer ranges and reports a deprecation warning. Review these pins before deployment.

The production build, lint, TypeScript and 13 Playwright tests passed. Across all 11 routes at 375, 768 and 1440 px, visible text matched after whitespace normalization and rounded section heights matched within one pixel of the previous build. Local mobile Lighthouse for the production homepage measured 98 performance, 100 accessibility, 100 best practices and 100 SEO.
