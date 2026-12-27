import type { Metadata } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

import "./globals.css";

const dmSans = localFont({
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
  src: "./fonts/dm-sans-latin.woff2",
  variable: "--font-dm-sans",
});

const playfairDisplay = localFont({
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
  src: "./fonts/playfair-display-latin.woff2",
  variable: "--font-playfair-display",
});

export const metadata: Metadata = {
  title: {
    default: "Eagle Masterpiece Limited",
    template: "%s | Eagle Masterpiece Limited",
  },
  description: "Eagle Masterpiece Limited corporate website.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className={`${dmSans.variable} ${playfairDisplay.variable}`} lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <div className="flex min-h-screen flex-col">
          <Suspense fallback={<div className="min-h-18 border-b border-brand-light-grey bg-white" />}>
            <SiteHeader />
          </Suspense>
          <main className="flex-1" id="main-content">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
