import RouteMotion from '@/components/RouteMotion'
import CustomCursor from '@/components/CustomCursor'
import SmoothScroll from '@/components/SmoothScroll'
import 'lenis/dist/lenis.css'
import type { ReactNode } from 'react'
import Header from '@/components/Header'
import { Footer } from '@/components/Closing'
import { origin } from '@/lib/seo'
import '@/styles/globals.scss'

export const metadata = {
  metadataBase: new URL(origin),
  verification: {
    google: process.env.SITE_VERIFICATION_ID || undefined,
    other: process.env.BING_SITE_VERIFICATION_ID
      ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION_ID }
      : undefined,
  },
  icons: { icon: '/arkon.svg' },
}
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
          href="/fonts/neue-montreal/NeueMontreal-Medium.otf"
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <SmoothScroll />
        <RouteMotion />
        <CustomCursor />
        {children}
        <Footer />
      </body>
    </html>
  )
}
