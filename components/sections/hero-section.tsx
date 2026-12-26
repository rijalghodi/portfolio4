"use client";

import { MoveRight, Send } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";

import { reveal } from "@/components/ui/reveal";
import { contactEmail } from "@/data/contact";
import { cn } from "@/lib/utils";

import { useContactMe } from "../elements/contact-form-context";
import { SocialLinks } from "../elements/social-links";
import { Button } from "../ui/button";
import { ButtonDotFill } from "../ui/button-dot-fill";
import { ButtonRoll } from "../ui/button-roll";
import { CopyButton } from "../ui/copy-button";

const DEFAULT_TITLE = "Full-stack Developer";
const DEFAULT_DESCRIPTION =
  "4+ years of experience building modern React applications with strong backend foundations.";

type HeroSectionProps = {
  title?: string;
  description?: string;
};

/**
 * The hero sets the last word of the title apart: on large screens it moves to
 * its own right-aligned line below the Projects button, and on small screens it
 * stays inline in the h1. Splitting on the final space reproduces the original
 * "Full-stack" / "Developer" layout for any title without needing a delimiter.
 */
function splitTitle(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length < 2) return { lead: title.trim(), tail: "" };
  return { lead: words.slice(0, -1).join(" "), tail: words[words.length - 1] };
}

export function HeroSection({ title, description }: HeroSectionProps) {
  const { open } = useContactMe();
  const { lead, tail } = splitTitle(title?.trim() || DEFAULT_TITLE);

  return (
    <section id="intro" className="relative pt-20 pb-24 sm:py-24 flex items-center">
      <div className="relative max-w-screen-lg w-full mx-auto">
        <div className="w-full">
          <div className="flex flex-col gap-5">
            <div className="flex gap-8 flex-col lg:flex-row lg:items-end lg:gap-10">
              <motion.div {...reveal(0)}>
                <h1 className="font-mono mt-4 md:mt-2 text-5xl sm:text-6xl sm:text-start lg:text-8xl font-semibold tracking-tight !leading-snug">
                  {lead} {tail && <span className="inline lg:hidden">{tail}</span>}
                </h1>
              </motion.div>
              <motion.div {...reveal(100)}>
                <ButtonRoll
                  variant="plain"
                  radius="full"
                  size="xl"
                  className={cn(
                    "bg-secondary/90 hover:bg-secondary text-secondary-foreground border-none",
                    "w-full sm:w-[240px] h-10 px-5 py-0.5 text-base [&_svg]:size-5 sm:h-11 sm:px-6 sm:text-lg sm:[&_svg]:size-6",
                  )}
                  asChild
                >
                  <Link href="#projects">
                    Projects
                    <MoveRight />
                  </Link>
                </ButtonRoll>
              </motion.div>
            </div>

            <div className="flex gap-3 items-start">
              <motion.div {...reveal(200)}>
                <p className="text-lg sm:text-xl py-4 text-foreground !leading-relaxed text-wrap-balance break-words">
                  {description?.trim() || DEFAULT_DESCRIPTION}
                </p>
              </motion.div>
              {tail && (
                <motion.div {...reveal(250)}>
                  <span className="font-mono mt-4 md:mt-2 hidden lg:block text-4xl sm:text-6xl lg:text-8xl md:font-semibold tracking-tight text-end">
                    {tail}
                  </span>
                </motion.div>
              )}
            </div>
          </div>

          <div className="flex flex-col xs:flex-row gap-6 mt-6 items-center justify-center sm:justify-start flex-wrap">
            <div className="flex gap-4 flex-col xs:flex-row w-full xs:w-fit">
              <motion.div {...reveal(300)}>
                <Button radius="full" size="lg" className="w-full xs:w-fit" onClick={open}>
                  <Send />
                  Contact Me
                </Button>
              </motion.div>
              <motion.div {...reveal(350)}>
                <CopyButton
                  value={contactEmail}
                  labelDefault="Copy Email"
                  labelCopied="Email Copied"
                  variant="secondary"
                  radius="full"
                  size="lg"
                  className="w-full xs:w-fit"
                  withConfetti
                />
              </motion.div>
            </div>
            <motion.div {...reveal(400)}>
              <SocialLinks />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
