"use client";

import { FileText, MoveRight, Send } from "lucide-react";
import { useInView } from "motion/react";
import Link from "next/link";
import { useRef } from "react";

import { enter } from "@/components/ui/reveal-sequence";
import { cn } from "@/lib/utils";

import { useContactMe } from "../elements/contact-form-context";
import { SocialLinks } from "../elements/social-links";
import { Button } from "../ui/button";

const DEFAULT_TITLE = "Software Engineer";
const DEFAULT_DESCRIPTION =
  "Software engineer with 4+ years of experience building scalable backend services, modern web applications, and AI-powered products using Go and TypeScript.";

type HeroSectionProps = {
  title?: string;
  description?: string;
  hasResume?: boolean;
};

/**
 * The hero sets the last word of the title apart: on large screens it moves to
 * its own right-aligned line below the Explore Projects button, and on small screens it
 * stays inline in the h1. The h1 always holds the full title for screen readers and search
 * engines, so the large-screen copy is decorative and hidden from them.
 */
function splitTitle(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length < 2) return { lead: title.trim(), tail: "" };
  return { lead: words.slice(0, -1).join(" "), tail: words[words.length - 1] };
}

export function HeroSection({ title, description, hasResume }: HeroSectionProps) {
  const { open } = useContactMe();
  const ref = useRef<HTMLElement>(null);
  // `initial: true` lets the first play start from the server-rendered HTML.
  const inView = useInView(ref, { initial: true });
  const { lead, tail } = splitTitle(title?.trim() || DEFAULT_TITLE);

  return (
    <section ref={ref} id="intro" className="relative pt-20 pb-24 sm:py-24 flex items-center">
      <div className="relative max-w-screen-lg w-full mx-auto">
        <div className="w-full">
          <div className="flex flex-col gap-5">
            <div className="flex gap-8 flex-col lg:flex-row lg:items-end lg:gap-10">
              <div {...enter(0, inView)}>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <p className="text-lg text-muted-foreground sm:text-xl">Rijal Ghodi</p>
                  <p className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                    <span aria-hidden="true" className="relative flex size-2">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75 motion-reduce:animate-none" />
                      <span className="relative inline-flex size-2 rounded-full bg-primary" />
                    </span>
                    Open to remote work
                  </p>
                </div>
                <h1 className="font-mono mt-4 md:mt-2 text-5xl sm:text-6xl sm:text-start lg:text-8xl font-medium tracking-tight !leading-snug">
                  {lead} {tail && <span className="lg:sr-only">{tail}</span>}
                </h1>
              </div>
              <div {...enter(300, inView)}>
                <Button
                  variant="secondary"
                  radius="full"
                  size="xl"
                  className={cn(
                    "bg-secondary/90 hover:bg-secondary text-secondary-foreground border-none",
                    "w-full sm:w-[240px] h-10 px-5 py-0.5 text-base [&_svg]:size-5 sm:h-11 sm:px-6 sm:text-lg sm:[&_svg]:size-6",
                  )}
                  asChild
                >
                  <Link href="#projects">
                    Explore Projects
                    <MoveRight />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div {...enter(200, inView)}>
                <p className="text-lg sm:text-xl py-4 text-foreground !leading-relaxed text-wrap-balance break-words">
                  {description?.trim() || DEFAULT_DESCRIPTION}
                </p>
              </div>
              {tail && (
                <div {...enter(100, inView)}>
                  <span
                    aria-hidden="true"
                    className="font-mono mt-4 md:mt-2 hidden lg:block text-4xl sm:text-6xl lg:text-8xl md:font-medium tracking-tight text-end"
                  >
                    {tail}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col xs:flex-row gap-6 mt-6 items-center justify-center sm:justify-start flex-wrap">
            <div className="flex gap-4 flex-col xs:flex-row w-full xs:w-fit">
              <div {...enter(400, inView)}>
                <Button radius="full" size="lg" className="w-full xs:w-fit" onClick={open}>
                  <Send />
                  Contact Me
                </Button>
              </div>
              {hasResume && (
                <div {...enter(500, inView)}>
                  <Button
                    asChild
                    variant="secondary"
                    radius="full"
                    size="lg"
                    className="w-full xs:w-fit"
                  >
                    <Link href="/resume" target="_blank" prefetch={false}>
                      <FileText />
                      View Résumé
                    </Link>
                  </Button>
                </div>
              )}
            </div>
            <div {...enter(600, inView)}>
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
