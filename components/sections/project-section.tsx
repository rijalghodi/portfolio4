"use client";

import { motion } from "motion/react";

import { Sequence, sequenceItem } from "@/components/ui/reveal-sequence";

import { ProjectCard, ProjectGlimps } from "../elements/project-card";
import { StarHeading } from "./star-heading";

export function ProjectSection({ projects }: { projects: ProjectGlimps[] }) {
  return (
    <section className="z-0 py-24" id="projects">
      <div className="max-w-screen-lg w-full mx-auto space-y-8">
        <Sequence>
          <motion.div {...sequenceItem}>
            <StarHeading
              title="Featured Projects"
              description="Products I designed, built, and run myself."
            />
          </motion.div>
        </Sequence>

        <ul className="grid grid-cols-1 gap-6">
          {projects.map((project, i) => (
            <Sequence as="li" key={i}>
              <ProjectCard {...project} titleTag="h3" revealProps={sequenceItem} />
            </Sequence>
          ))}
        </ul>
      </div>
    </section>
  );
}
