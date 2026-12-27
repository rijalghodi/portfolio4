"use client";

import { toPlainText } from "@portabletext/react";
import { Building, MapPin } from "lucide-react";
import { motion } from "motion/react";

import { reveal } from "@/components/ui/reveal";
import { Sequence, sequenceItem } from "@/components/ui/reveal-sequence";
import { dateToMMYYYY } from "@/lib/utils";

import { ExperienceView } from "../elements/experience-card";
import { Timeline } from "../ui/timeline";
import { StarHeading } from "./star-heading";

type Props = {
  experiences: ExperienceView[];
  /** Show only the first few achievements of each job. Omit to show all of them. */
  maxAchievements?: number;
};

/** Every non-empty block of the description becomes one plain-text bullet. */
function toAchievements(description: ExperienceView["description"], max?: number) {
  return (description ?? [])
    .map((block) => (typeof block === "string" ? block : toPlainText(block)).trim())
    .filter(Boolean)
    .slice(0, max);
}

export function ExperienceSection({ experiences, maxAchievements }: Props) {
  return (
    <section className="z-0 py-24" id="experiences">
      <div className="max-w-screen-lg w-full mx-auto space-y-8">
        <div className="space-y-6">
          <Sequence>
            <motion.div {...sequenceItem}>
              <StarHeading
                title="My Work Experience"
                description="Experiences that I've had throughout my career."
              />
            </motion.div>
          </Sequence>
          <ExperienceTimeline
            experiences={experiences}
            maxAchievements={maxAchievements}
            sequenced
          />
        </div>
      </div>
    </section>
  );
}

type ExperienceTimelineProps = Props & {
  /** Reveal the parts of each job one by one, instead of the plain slide. */
  sequenced?: boolean;
};

export function ExperienceTimeline({
  experiences,
  maxAchievements,
  sequenced,
}: ExperienceTimelineProps) {
  const item = sequenced ? sequenceItem : reveal();
  const Group = sequenced ? Sequence : "div";

  return (
    <Timeline>
      {experiences.map((ex, i) => {
        const achievements = toAchievements(ex.description, maxAchievements);
        return (
          <Group key={i}>
            <Timeline.Item>
              <Timeline.Heading className="flex flex-col gap-3">
                <motion.div {...item} className="flex flex-col gap-2">
                  <time className="text-sm font-light font-mono">
                    {dateToMMYYYY(ex.startDate)} -{" "}
                    {ex.stillWorking ? "Now" : ex.endDate ? dateToMMYYYY(ex.endDate) : "Present"}
                  </time>
                  <h3 className="text-xl md:text-2xl font-medium text-primary">{ex.position}</h3>
                </motion.div>
                <motion.div {...item} className="flex flex-col gap-2">
                  {ex.company && (
                    <p className="text-sm flex items-center gap-2">
                      <Building className="w-4 h-4" />
                      {ex.company}
                    </p>
                  )}
                  {(ex.location || ex.category) && (
                    <p className="text-sm flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {[ex.location, ex.category].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </motion.div>
              </Timeline.Heading>
              <Timeline.Content>
                {ex.shortDesc && (
                  <motion.p {...item} className="mb-4 text-base sm:text-lg">
                    {ex.shortDesc}
                  </motion.p>
                )}
                {achievements.length > 0 && (
                  <motion.ul
                    {...(!sequenced && item)}
                    className="list-disc space-y-2 pl-5 text-base text-muted-foreground"
                  >
                    {achievements.map((achievement) => (
                      <motion.li key={achievement} {...(sequenced && item)}>
                        {achievement}
                      </motion.li>
                    ))}
                  </motion.ul>
                )}
              </Timeline.Content>
            </Timeline.Item>
          </Group>
        );
      })}
    </Timeline>
  );
}
