"use client";

import { motion } from "motion/react";

import { reveal } from "@/components/ui/reveal";

import { ProjectCard, ProjectGlimps } from "../elements/project-card";
import { StarHeading } from "./star-heading";

export function ProjectSection({ projects }: { projects: ProjectGlimps[] }) {
  return (
    <section className="z-0 py-24" id="projects">
      <div className="max-w-screen-lg w-full mx-auto space-y-8">
        <motion.div {...reveal()}>
          <StarHeading
            title="Featured Projects"
            description="Crafted with love and passion, here are some of the projects I've worked on."
          />
        </motion.div>

        <ul className="grid grid-cols-1 gap-6">
          {projects.slice(0, 4).map((project, i) => (
            <li key={i}>
              <ProjectCard {...project} titleTag="h3" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
