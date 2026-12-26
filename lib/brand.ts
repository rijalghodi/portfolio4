import { Metadata } from "next";

import { env } from "./env";

export const BRAND = {
  SITE_URL: env.NEXT_PUBLIC_SITE_URL ?? "https://rijalghodi.com",
  AUTHOR: "Rijal Ghodi",
  EMAIL: "rijalghodi.dev@gmail.com",
  TITLE: "Rijal Ghodi - Software Engineer",
  SITE_NAME: "Rijal Ghodi's Portfolio",
  OG_IMAGE_URL: `${env.NEXT_PUBLIC_SITE_URL}/opengraph-image.png`,
  SITE_DESCRIPTION:
    "Rijal Ghodi is a full-stack software engineer focused on backend systems and production AI, working with Go, TypeScript, React, and cloud infrastructure. Creator of Deep IELTS.",
  KEYWORDS: [
    "Rijal Ghodi",
    "Software Engineer",
    "Backend Engineer",
    "Full-stack Engineer",
    "AI Engineer",
    "Go Developer",
    "Golang",
    "TypeScript",
    "React",
    "Next.js",
    "PostgreSQL",
  ],
};

export const metadata: Metadata = {
  title: {
    default: BRAND.TITLE,
    template: `%s | ${BRAND.AUTHOR} - Software Engineer`,
  },
  authors: [{ name: BRAND.AUTHOR, url: BRAND.SITE_URL }],
  creator: BRAND.AUTHOR,
  applicationName: BRAND.SITE_NAME,
  metadataBase: new URL(BRAND.SITE_URL),
  openGraph: {
    type: "website",
    url: BRAND.SITE_URL,
    title: BRAND.TITLE,
    description: BRAND.SITE_DESCRIPTION,
    siteName: BRAND.SITE_NAME,
    images: [BRAND.OG_IMAGE_URL],
  },
  twitter: {
    title: BRAND.TITLE,
    description: BRAND.SITE_DESCRIPTION,
    site: "@zalcode_id",
    card: "summary_large_image",
    creator: "@zalcode_id",
    images: [BRAND.OG_IMAGE_URL],
  },
  keywords: BRAND.KEYWORDS,
  description: BRAND.SITE_DESCRIPTION,
};
