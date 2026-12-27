"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const aboutImage = "/images/about.webp";

import { motion } from "motion/react";

import { Sequence, sequenceItem } from "@/components/ui/reveal-sequence";
import { cn } from "@/lib/utils";

import { Button } from "../ui/button";
import { StarHeading } from "./star-heading";

const DEFAULT_ABOUT_SHORT = [
  "I build backend services, web applications, and AI-powered products with Go and TypeScript.",
  "I studied Mechanical Engineering at Universitas Indonesia, taught myself to program in 2022, and have worked as a software engineer since.",
];

type AboutSectionProps = {
  cvUrl?: string;
  /** Plain text, not Portable Text. Blank lines separate paragraphs. */
  aboutShort?: string;
};

/** Blank lines start a new paragraph; single newlines are kept inside one. */
function toParagraphs(text?: string) {
  const paragraphs = (text ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  return paragraphs.length ? paragraphs : DEFAULT_ABOUT_SHORT;
}

export function AboutSection({ cvUrl, aboutShort }: AboutSectionProps) {
  const paragraphs = toParagraphs(aboutShort);

  return (
    <section className="z-0 py-24" id="about">
      <div className="max-w-screen-lg w-full mx-auto">
        <Sequence>
          <motion.div {...sequenceItem}>
            <StarHeading title="About me" className="mb-8" />
          </motion.div>
        </Sequence>
        <Sequence className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12 lg:gap-16">
          <motion.div {...sequenceItem} className="relative w-full max-w-sm self-start">
            <Image
              src={aboutImage}
              alt="Portrait of Rijal Ghodi"
              width={1079}
              height={1409}
              sizes="(min-width: 768px) 40vw, 384px"
              className="aspect-[4/5] w-full rounded-3xl object-cover object-[50%_65%]"
            />
            {cvUrl && (
              // A notch in the page color, cut from the photo's corner. The two pseudo-elements
              // round the inside corners where the notch meets the photo's edges.
              <div className="absolute -right-px -bottom-px rounded-tl-3xl bg-background pt-3 pr-px pb-px pl-3 before:absolute before:right-0 before:bottom-full before:size-6 before:rounded-br-3xl before:shadow-[0.375rem_0.375rem_0_0.375rem_var(--background)] before:[clip-path:inset(0)] after:absolute after:right-full after:bottom-0 after:size-6 after:rounded-br-3xl after:shadow-[0.375rem_0.375rem_0_0.375rem_var(--background)] after:[clip-path:inset(0)]">
                <Button asChild radius="full" size="lg">
                  <Link href="/resume" target="_blank" prefetch={false}>
                    <ArrowUpRight />
                    View Résumé
                  </Link>
                </Button>
              </div>
            )}
          </motion.div>
          {/* Its own sequence: on phones the text sits below the photo and must wait to be seen. */}
          <Sequence delayMs={90} className="space-y-6">
            <motion.p
              {...sequenceItem}
              className="text-4xl font-medium tracking-tight text-balance lg:text-5xl"
            >
              Hi, I&apos;m Rijal Ghodi
            </motion.p>
            {paragraphs.map((paragraph, i) => (
              <motion.p
                key={paragraph}
                {...sequenceItem}
                className={cn(
                  "leading-relaxed text-pretty whitespace-pre-line",
                  i === 0 ? "text-lg sm:text-xl" : "text-base text-muted-foreground sm:text-lg",
                )}
              >
                {paragraph}
              </motion.p>
            ))}
          </Sequence>
        </Sequence>
      </div>
    </section>
  );
}
