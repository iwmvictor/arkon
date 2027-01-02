import type { NextConfig } from 'next'

// Static App Router pages include inline bootstrap scripts. Block inline DOM
// event handlers separately while preserving prerendering and hydration.
const tags = process.env.GTM_ID?.trim()
  ? ' https://www.googletagmanager.com'
  : ''
const analytics = tags
  ? ' https://*.google-analytics.com https://*.analytics.google.com'
  : ''
const productionPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://analytics.ahrefs.com" + tags,
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:" + tags + analytics,
  "font-src 'self'",
  "connect-src 'self' https://analytics.ahrefs.com" + tags + analytics,
  "object-src 'none'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
  "form-action 'none'",
].join('; ')

const config: NextConfig = {
  trailingSlash: true,
  // Ahrefs verifies an extensionless file at the exact URL supplied.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      {
        source:
          '/:page((?!ahrefs_[a-f0-9]{64}$|[.]well-known/|_next/)(?:[^/]+/)*[^/.]+$)',
        destination: '/:page/',
        permanent: true,
      },
      {
        source:
          '/:file((?![.]well-known/|_next/)(?:[^/]+/)*[^/]+[.][a-zA-Z0-9]+)/',
        destination: '/:file',
        permanent: true,
      },
    ]
  },
  poweredByHeader: false,
  devIndicators: false,
  async headers() {
    const headers = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'DENY' },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), payment=()',
      },
    ]
    if (process.env.NODE_ENV === 'production') {
      headers.push(
        { key: 'Content-Security-Policy', value: productionPolicy },
        { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
      )
    }
    return [{ source: '/:path*', headers }]
  },
}
export default config
