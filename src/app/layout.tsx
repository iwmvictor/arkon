import type { ReactNode } from 'react'
import localFont from 'next/font/local'

import { verification } from '@/lib/verification'
import { origin } from '@/lib/seo'

import RouteMotion from '@/components/RouteMotion'
import CustomCursor from '@/components/CustomCursor'
import SmoothScroll from '@/components/SmoothScroll'
import Header from '@/components/Header'
import { Footer } from '@/components/Closing'

import 'lenis/dist/lenis.css'
import '@/styles/globals.scss'

const neueMontreal = localFont({
  src: [
    {
      path: '../../public/fonts/neue-montreal/NeueMontreal-Medium.otf',
      weight: '500',
      style: 'normal',
    },
  ],
})

export const metadata = {
  metadataBase: new URL(origin),
  applicationName: 'Arkon',
  verification,
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png', sizes: '1024x1024' },
      { url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
    ],
    apple: { url: '/favicon.png', type: 'image/png', sizes: '1024x1024' },
  },
}
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={neueMontreal.className}>
        <a className="skip" href="#main">
          Skip to content
        </a>

        <div className="navRail">
          <Header />
        </div>
        <div aria-hidden="true" className="entryLine" />

        <SmoothScroll />
        <RouteMotion />
        <CustomCursor />

        {children}

        <Footer />
      </body>
    </html>
  )
}
