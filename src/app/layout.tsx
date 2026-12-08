import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { MotionProvider } from "@/components/motion-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Instrument_Serif({
  variable: "--font-display-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Kusasa — Every course. Every past question.",
    template: "%s · Kusasa",
  },
  description:
    "The free academic library for every student on campus. Search any college, department or course and download past questions, notes and slides.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
    >
      <body className="grain flex min-h-full flex-col bg-ink text-paper">
        <MotionProvider>
        <Suspense>
          <SiteNav />
        </Suspense>
        <main className="flex-1 overflow-x-clip">{children}</main>
        <Suspense>
          <SiteFooter />
        </Suspense>
        </MotionProvider>
      </body>
    </html>
  );
}
