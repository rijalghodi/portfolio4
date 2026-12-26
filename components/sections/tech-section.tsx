"use client";

import { motion } from "motion/react";
import Image from "next/image";

import { Sequence, sequenceItem } from "@/components/ui/reveal-sequence";

import { StarHeading } from "./star-heading";

type TechGroup = {
  id: string;
  title: string;
  items: { name: string; logo?: string }[];
};

// Core competencies only, strongest first. The résumé has the full list.
const techStacks: TechGroup[] = [
  {
    id: "backend",
    title: "Backend",
    items: [
      { name: "Go", logo: "/tech/go.svg" },
      { name: "Node.js", logo: "/tech/node.webp" },
      { name: "Express", logo: "/tech/express.svg" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    items: [
      { name: "TypeScript", logo: "/tech/ts.webp" },
      { name: "React", logo: "/tech/react.webp" },
      { name: "Next.js", logo: "/tech/next.webp" },
    ],
  },
  {
    id: "data",
    title: "Data",
    items: [
      { name: "PostgreSQL", logo: "/tech/postgresql.svg" },
      { name: "Redis", logo: "/tech/redis.svg" },
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    items: [
      { name: "Docker", logo: "/tech/docker.svg" },
      { name: "Google Cloud" },
      { name: "Jenkins", logo: "/tech/jenkins.svg" },
    ],
  },
  {
    id: "ai",
    title: "AI Engineering",
    items: [
      { name: "LLM integration" },
      { name: "Asynchronous processing" },
      { name: "Structured output validation" },
    ],
  },
];

export function TechSection() {
  return (
    <section className="z-0 py-24" id="tech">
      <div className="max-w-screen-lg w-full mx-auto">
        <Sequence>
          <motion.div {...sequenceItem}>
            <StarHeading
              description="What I work with most."
              title="Technical Skills"
              className="mb-12"
            />
          </motion.div>
        </Sequence>

        <div className="flex flex-col gap-8">
          {techStacks.map(({ id, title, items }) => (
            <Sequence as="section" staggerMs={60} key={id} aria-labelledby={`${id}-heading`}>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8">
                <motion.h3 {...sequenceItem} id={`${id}-heading`} className="text-2xl col-span-1">
                  {title}
                </motion.h3>
                <ul className="col-span-1 md:col-span-3 flex flex-wrap gap-4 text-sm sm:text-lg">
                  {items.map(({ name, logo }) => (
                    <motion.li {...sequenceItem} key={name}>
                      <div className="group flex items-center gap-2 px-4 py-1.5 rounded-full border border-border hover:rotate-[6deg] transition-transform duration-300">
                        {logo && (
                          <Image
                            src={logo}
                            alt={`${name} Logo`}
                            width={16}
                            height={16}
                            className="rounded-sm group-hover:scale-[1.5] transition-transform duration-200"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        )}
                        <span className="group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                          {name}
                        </span>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Sequence>
          ))}
        </div>
      </div>
    </section>
  );
}
