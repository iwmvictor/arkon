import type { ReactNode } from "react";
import Script from "next/script";
import localFont from "next/font/local";

import { verification } from "@/lib/verification";
import { origin } from "@/lib/seo";

import RouteMotion from "@/components/RouteMotion";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import { Footer } from "@/components/Closing";

import "lenis/dist/lenis.css";
import "@/styles/globals.scss";

const neueMontreal = localFont({
  src: "/fonts/neue-montreal/NeueMontreal-Medium.otf",
  weight: "500",
  style: "normal",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(origin),
  verification,
  icons: {
    icon: "/arkon.svg",
  },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      {/* <head>
        <link
          rel="preload"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
          href="/fonts/neue-montreal/NeueMontreal-Medium.otf"
        />
      </head> */}
      <body className={neueMontreal.className}>
        <a className="skip" href="#main">
          Skip to content
        </a>

        <Header />
        
        <SmoothScroll />
        <RouteMotion />
        <CustomCursor />
        
        {children}
        
        <Footer />
        
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="38B46xtyb8n0mG0Jh7KZHg"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
