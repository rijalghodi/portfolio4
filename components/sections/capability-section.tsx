"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";

import { Sequence, sequenceItem } from "@/components/ui/reveal-sequence";

import { StarHeading } from "./star-heading";

export type CapabilityView = {
  title: string;
  /** What was done and the result. */
  proof: string;
  tools?: string[];
  /** Where the work happened, e.g. a company name. */
  context?: string;
  project?: { name: string; slug: string };
};

export function CapabilitySection({ capabilities }: { capabilities: CapabilityView[] }) {
  if (!capabilities.length) return null;

  return (
    <section className="z-0 py-24" id="skills">
      <div className="max-w-screen-lg w-full mx-auto">
        <Sequence>
          <motion.div {...sequenceItem}>
            <StarHeading
              title="What I Do Best"
              description="Problems I've solved, and where."
              className="mb-12"
            />
          </motion.div>
        </Sequence>

        <ul className="border-b">
          {capabilities.map(({ title, proof, tools, context, project }) => (
            <Sequence
              as="li"
              key={title}
              className="grid gap-4 border-t py-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12 md:py-10"
            >
              <motion.h3
                {...sequenceItem}
                className="text-2xl font-medium tracking-tight text-balance sm:text-3xl"
              >
                {title}
              </motion.h3>
              <div className="space-y-4">
                <motion.p
                  {...sequenceItem}
                  className="text-base leading-relaxed text-pretty sm:text-lg"
                >
                  {proof}
                </motion.p>
                <motion.div
                  {...sequenceItem}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-sm"
                >
                  {tools && tools.length > 0 && (
                    <p className="font-mono text-muted-foreground">{tools.join(" · ")}</p>
                  )}
                  {project ? (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group inline-flex items-center gap-1.5 rounded-sm text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {project.name}
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  ) : (
                    context && <p>{context}</p>
                  )}
                </motion.div>
              </div>
            </Sequence>
          ))}
        </ul>
      </div>
    </section>
  );
}
