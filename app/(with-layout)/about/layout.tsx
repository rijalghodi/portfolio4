import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Rijal Ghodi is a software engineer with 4+ years of experience building backend services, web applications, and AI-powered products with Go and TypeScript.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
