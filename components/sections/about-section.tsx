"use client";

import { Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const aboutImage = "/images/about.webp";

import { motion } from "motion/react";

import { reveal } from "@/components/ui/reveal";

import { Button } from "../ui/button";
import { StarHeading } from "./star-heading";
import { StatsSection } from "./stats-section";

const MotionImage = motion.create(Image);

const DEFAULT_ABOUT_SHORT = [
  "I build modern web applications using Next.js and React, with strong backend experience delivering production-ready systems.",
  "I work with PERN and MERN stacks and also build backend services using Go, focusing on performance, scalability, and clean architecture to support real user and business needs.",
];

type AboutSectionProps = {
  cvUrl?: string;
  /** Plain text, not Portable Text. Blank lines separate paragraphs. */
  aboutShort?: string;
  /** Each entry is "<number> -- <label>". */
  stats?: string[];
};

/** Blank lines start a new paragraph; single newlines are kept inside one. */
function toParagraphs(text?: string) {
  const paragraphs = (text ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  return paragraphs.length ? paragraphs : DEFAULT_ABOUT_SHORT;
}

export function AboutSection({ cvUrl, aboutShort, stats }: AboutSectionProps) {
  const paragraphs = toParagraphs(aboutShort);

  return (
    <section className="z-0 py-24" id="about">
      <div className="max-w-screen-lg w-full mx-auto">
        <motion.div {...reveal()}>
          <StarHeading title="About me" className="mb-8" />
        </motion.div>
        <div className="flex flex-col gap-16">
          <div className="flex gap-8 flex-col md:gap-16 md:flex-row">
            <motion.div {...reveal()} className="flex flex-col gap-8">
              <p className="text-4xl">Hi, I&apos;m Rijal Ghodi</p>
              <div className="flex items-start gap-4">
                <MotionImage
                  src={aboutImage}
                  alt="About me"
                  width={100}
                  height={100}
                  className="rounded-full overflow-hidden object-cover"
                  {...reveal()}
                />

                {cvUrl && (
                  <motion.div {...reveal()}>
                    <Button asChild radius="full">
                      <Link
                        href={`${cvUrl}?dl=Rijal_Ghodi_Resume.pdf`}
                        download="Rijal_Ghodi_Resume.pdf"
                        title="Download Resume"
                      >
                        <Download />
                        Download CV
                      </Link>
                    </Button>
                  </motion.div>
                )}
              </div>
            </motion.div>
            <div className="flex-1 space-y-4 text-base sm:text-xl text-muted-foreground dark:text-foreground leading-loose">
              {paragraphs.map((paragraph, i) => (
                <motion.p
                  key={paragraph}
                  {...reveal()}
                  className={
                    i === 0 ? "whitespace-pre-line" : "leading-relaxed whitespace-pre-line"
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>
          <motion.div {...reveal()}>
            <StatsSection stats={stats} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
