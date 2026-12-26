import * as React from "react";

// Delay between neighbouring letters. Raise it for a more pronounced left-to-right wave.
const STAGGER_MS = 20;

/** One letter or icon, with a copy waiting right below it that takes its place on hover. */
function RollingUnit({ index, children }: { index: number; children: React.ReactNode }) {
  return (
    <span
      className="relative inline-flex items-center transition-transform duration-300 ease-in-out motion-safe:group-hover/roll:-translate-y-full"
      style={{ transitionDelay: `${index * STAGGER_MS}ms` }}
    >
      {children}
      <span className="absolute left-0 top-full inline-flex h-full items-center">{children}</span>
    </span>
  );
}

/** Children as a flat list, looking inside fragments so their text can be split too. */
function flatten(children: React.ReactNode): React.ReactNode[] {
  return React.Children.toArray(children).flatMap((child) =>
    React.isValidElement<React.PropsWithChildren>(child) && child.type === React.Fragment
      ? flatten(child.props.children)
      : [child],
  );
}

/** Rolls its content up on hover, left to right. Needs a `group/roll` ancestor. */
export function RollingLabel({ children }: { children: React.ReactNode }) {
  // Join neighbouring text (`Hi {name}` arrives as two children) so `gap-2` only separates icons.
  const parts: React.ReactNode[] = [];
  for (const child of flatten(children)) {
    const last = parts.at(-1);
    if (typeof child !== "string" && typeof child !== "number") parts.push(child);
    else if (typeof last === "string") parts[parts.length - 1] = last + child;
    else parts.push(String(child));
  }

  let index = 0;

  return (
    <>
      {/* Split letters can be read out one by one, so screen readers get the intact label. */}
      <span className="sr-only">{children}</span>
      <span aria-hidden className="inline-flex gap-2 overflow-hidden">
        {parts.map((part, partIndex) =>
          typeof part === "string" ? (
            <span key={partIndex} className="inline-flex">
              {Array.from(part, (letter, letterIndex) => (
                <RollingUnit key={letterIndex} index={index++}>
                  {/* A flex container drops a lone regular space, so use a non-breaking one. */}
                  {letter === " " ? "\u00A0" : letter}
                </RollingUnit>
              ))}
            </span>
          ) : (
            <RollingUnit key={partIndex} index={index++}>
              {part}
            </RollingUnit>
          ),
        )}
      </span>
    </>
  );
}
