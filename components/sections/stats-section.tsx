"use client";

import { motion } from "motion/react";

import { Sequence, sequenceItem } from "@/components/ui/reveal-sequence";

type Stat = {
  number: string;
  label: string;
};

/**
 * Sanity stores each stat as one plain string, `"<number> -- <label>"` — for
 * example `"4+ -- Years of experience"`. Split on the first `--` only, so a
 * label may contain dashes. Entries without a separator, or missing either
 * side, are dropped rather than rendered half-empty.
 */
export function parseStats(stats?: string[]): Stat[] {
  return (stats ?? []).flatMap((entry) => {
    const separator = entry.indexOf("--");
    if (separator === -1) return [];

    const number = entry.slice(0, separator).trim();
    const label = entry.slice(separator + 2).trim();
    return number && label ? [{ number, label }] : [];
  });
}

/** Reproduces the original three-column rhythm: flush left, centred, flush right. */
function alignment(index: number, total: number) {
  if (index === 0) return "justify-start";
  if (index === total - 1) return "justify-start lg:justify-end";
  return "justify-start lg:justify-center";
}

export function StatsSection({ stats }: { stats?: string[] }) {
  const items = parseStats(stats);

  if (!items.length) return null;

  return (
    <section className="py-12" id="achievements" aria-label="Key achievements">
      <Sequence
        as="ul"
        staggerMs={120}
        delayMs={200}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 gap-y-8 max-w-screen-lg w-full mx-auto"
      >
        {items.map((stat, i) => (
          <motion.li
            {...sequenceItem}
            key={`${stat.number}-${stat.label}`}
            className={`flex ${alignment(i, items.length)}`}
          >
            <StatsCard {...stat} />
          </motion.li>
        ))}
      </Sequence>
    </section>
  );
}

export function StatsCard({ label, number }: Stat) {
  return (
    <div className="flex justify-center items-center gap-4 max-w-[250px]">
      <span className="text-5xl font-medium">{number}</span>
      <span className="text-lg">{label}</span>
    </div>
  );
}
