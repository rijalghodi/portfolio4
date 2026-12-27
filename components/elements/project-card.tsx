"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

import { reveal } from "@/components/ui/reveal";
import type { sequenceItem } from "@/components/ui/reveal-sequence";
import { ITechnology } from "@/types/technology";

import AccessibleDiv from "../ui/accessible-div";
export type ProjectGlimps = {
  name: string;
  description?: string;
  slug?: string;
  previewImageUrl?: string;
  previewImageAlt?: string;
  role?: string;
  titleTag?: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  technologies?: ITechnology[];
};

type ProjectCardProps = ProjectGlimps & {
  /** Entrance animation. Defaults to the plain slide. */
  revealProps?: ReturnType<typeof reveal> | typeof sequenceItem;
};

export function ProjectCard({
  description,
  name,
  slug,
  previewImageUrl,
  previewImageAlt,
  role,
  titleTag = "p",
  technologies,
  revealProps = reveal(),
}: ProjectCardProps) {
  // Container queries: the image fills the right half of a wide card and the top of a narrow one.
  const card = (
    <motion.div
      {...revealProps}
      className="@container h-full overflow-hidden rounded-xl border bg-card/60 transition-colors duration-300 group-hover:bg-card"
    >
      <div className="flex h-full flex-col-reverse justify-end @2xl:flex-row @2xl:justify-between">
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-8 p-6 @2xl:p-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <AccessibleDiv
                tag={titleTag}
                className="text-2xl font-medium tracking-tight text-foreground @2xl:text-3xl"
              >
                {name}
              </AccessibleDiv>
              {slug && (
                // Slides in from the left on hover or focus. Always visible on touch screens, which can't hover.
                <ArrowRight className="size-6 shrink-0 text-primary transition duration-300 ease-out [@media(hover:hover)]:[.group:not(:hover,:focus-visible)_&]:-translate-x-3 [@media(hover:hover)]:[.group:not(:hover,:focus-visible)_&]:opacity-0" />
              )}
            </div>
            {description && (
              <p className="text-base text-pretty text-muted-foreground">{description}</p>
            )}
          </div>
          <div className="space-y-1 text-sm">
            {role && <p className="text-foreground">{role}</p>}
            {technologies && technologies.length > 0 && (
              <p className="text-muted-foreground">
                {technologies
                  .slice(0, 4)
                  .map((tech) => tech.name)
                  .join(", ")}
              </p>
            )}
          </div>
        </div>

        {previewImageUrl && (
          // The mask fades the edge next to the text into the card: left when wide, bottom when narrow.
          <div className="relative aspect-[1200/630] w-full shrink-0 [mask-image:linear-gradient(to_top,transparent,black_40%)] @2xl:w-[58%] @2xl:[mask-image:linear-gradient(to_right,transparent,black_50%)]">
            <Image
              src={previewImageUrl}
              alt={previewImageAlt ?? `${name} preview`}
              fill
              sizes="(min-width: 1024px) 594px, 100vw"
              className="object-cover object-top"
              loading="eager"
            />
            {/* Tints the image with the page background, so it darkens or lightens with the theme. */}
            <div className="absolute inset-0 bg-background opacity-20 transition-opacity duration-500 ease-out group-hover:opacity-10 group-focus-visible:opacity-10" />
          </div>
        )}
      </div>
    </motion.div>
  );

  if (!slug) return card;

  return (
    <Link
      href={`/projects/${slug}`}
      className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {card}
    </Link>
  );
}

interface GridItemProps {
  area: string;
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
}

export const GridItem = ({ area, icon, title, description }: GridItemProps) => {
  return (
    <li className={`min-h-[14rem] list-none ${area}`}>
      <div className="relative h-full rounded-2xl border p-2 md:rounded-3xl md:p-3">
        <div className="border-0.75 relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl p-6 md:p-6 shadow-[0px_0px_27px_0px_#2D2D2D]">
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <div className="w-fit rounded-lg border border-gray-600 p-2">{icon}</div>
            <div className="space-y-3">
              <h3 className="-tracking-4 pt-0.5 font-sans text-xl/[1.375rem] font-semibold text-balance text-white light:text-black md:text-2xl/[1.875rem]">
                {title}
              </h3>
              <h2 className="font-sans text-sm/[1.125rem] text-neutral-400 light:text-black md:text-base/[1.375rem] [&_b]:md:font-semibold [&_strong]:md:font-semibold">
                {description}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};
