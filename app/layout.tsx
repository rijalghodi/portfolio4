import "./globals.css";

import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";

import { ContactFormProvider } from "@/components/elements/contact-form-context";
import { Toaster } from "@/components/ui/sonner";
import { ReactQueryProvider } from "@/contexts/react-query-context";
import { ThemeProvider } from "@/contexts/theme-context";
import { metadata as brandMetadata } from "@/lib/brand";
import { env } from "@/lib/env";

const geistSans = localFont({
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
  variable: "--font-geist-sans",
  fallback: ["sans-serif"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = brandMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <GoogleAnalytics gaId={env.NEXT_PUBLIC_GA_ID} />
      <body
        className={`${geistSans.className} ${geistSans.variable} ${geistMono.variable} antialiased dark`}
      >
        <ThemeProvider>
          <ReactQueryProvider>
            <ContactFormProvider>{children}</ContactFormProvider>
            <Toaster />
          </ReactQueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
