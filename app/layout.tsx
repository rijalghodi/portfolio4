import "./globals.css";

import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";

import { ContactFormProvider } from "@/components/elements/contact-form-context";
import { Toaster } from "@/components/ui/sonner";
import { MotionProvider } from "@/contexts/motion-context";
import { ReactQueryProvider } from "@/contexts/react-query-context";
import { ThemeProvider } from "@/contexts/theme-context";
import { metadata as brandMetadata } from "@/lib/brand";
import { env } from "@/lib/env";

const sansFont = localFont({
  src: [
    {
      path: "./fonts/geist-sans-latin-wght-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/geist-sans-latin-wght-italic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-sans",
  fallback: ["sans-serif"],
});

const monoFont = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = brandMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth">
      <GoogleAnalytics gaId={env.NEXT_PUBLIC_GA_ID} />
      <body
        className={`${sansFont.className} ${sansFont.variable} ${monoFont.variable} antialiased dark`}
      >
        <ThemeProvider>
          <ReactQueryProvider>
            <MotionProvider>
              <ContactFormProvider>{children}</ContactFormProvider>
            </MotionProvider>
            <Toaster />
          </ReactQueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
