"use client";

type Stat = {
  number: string;
  label: string;
};

const FALLBACK_STATS: Stat[] = [
  { number: "2+", label: "Years of experience in front-end" },
  { number: "10+", label: "Successful projects delivered" },
  { number: "99%", label: "Client satisfaction rate" },
];

/**
 * Sanity stores each stat as one plain string, `"<number> -- <label>"` — for
 * example `"4+ -- Years of experience"`. Split on the first `--` only, so a
 * label may contain dashes. Entries without a separator, or missing either
 * side, are dropped rather than rendered half-empty.
 */
export function parseStats(stats?: string[]): Stat[] {
  if (!stats?.length) return FALLBACK_STATS;

  const parsed = stats.flatMap((entry) => {
    const separator = entry.indexOf("--");
    if (separator === -1) return [];

    const number = entry.slice(0, separator).trim();
    const label = entry.slice(separator + 2).trim();
    return number && label ? [{ number, label }] : [];
  });

  return parsed.length ? parsed : FALLBACK_STATS;
}

/** Reproduces the original three-column rhythm: flush left, centred, flush right. */
function alignment(index: number, total: number) {
  if (index === 0) return "justify-start";
  if (index === total - 1) return "justify-start xs:justify-end";
  return "justify-start xs:justify-center";
}

export function StatsSection({ stats }: { stats?: string[] }) {
  const items = parseStats(stats);

  return (
    <div className="max-w-screen-lg w-full mx-auto">
      <ul className="grid grid-cols-1 lg:grid-cols-3 gap-6 gap-y-12">
        {items.map((stat, i) => (
          <li key={`${stat.number}-${stat.label}`} className={`flex ${alignment(i, items.length)}`}>
            <StatsCard {...stat} />
          </li>
        ))}
      </ul>
    </div>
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
