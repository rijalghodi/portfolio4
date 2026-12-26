"use client";

import { motion, useInView } from "motion/react";
import {
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ElementType,
  useEffect,
  useRef,
  useState,
} from "react";

/**
 * Home page entrance animation: items fade and rise one after another, every time they
 * scroll into view. Other pages use the plainer `reveal()` from `./reveal`.
 *
 * - `<Sequence>` around `motion.*` elements carrying `{...sequenceItem}`: the items appear
 *   one by one, in DOM order.
 * - `enter(delayMs, inView)`: for the hero. Pure CSS, so it starts before hydration.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

/** `data-reveal` lets the home page show these items when JavaScript is off. */
export const sequenceItem = {
  variants: {
    // Resets happen off screen, so they are instant.
    hidden: { opacity: 0, y: 24, transition: { duration: 0 } },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  },
  "data-reveal": "",
} as const;

type SequenceTag = "div" | "section" | "ul" | "li";

type SequenceProps<T extends SequenceTag> = {
  as?: T;
  staggerMs?: number;
  delayMs?: number;
} & ComponentPropsWithoutRef<T>;

/**
 * Plays once the element is a little way into the screen, and resets only after it has left
 * the screen completely, so nothing disappears while visible. The element itself never moves:
 * if it did, the movement could push it back across the edge and make it flicker.
 */
export function Sequence<T extends SequenceTag = "div">({
  as,
  staggerMs = 90,
  delayMs = 0,
  ...rest
}: SequenceProps<T>) {
  const ref = useRef<HTMLElement>(null);
  const onScreen = useInView(ref);
  const wellInside = useInView(ref, { margin: "0px 0px -12% 0px" });
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (wellInside) setPlaying(true);
    else if (!onScreen) setPlaying(false);
  }, [onScreen, wellInside]);

  // The motion.* union is too wide for TS to narrow per-tag; ElementType accepts the spread.
  const Tag = motion[(as ?? "div") as SequenceTag] as ElementType;
  return (
    <Tag
      ref={ref}
      initial="hidden"
      animate={playing ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: staggerMs / 1000, delayChildren: delayMs / 1000 },
        },
      }}
      {...rest}
    />
  );
}

/** Dropping the animation class while off screen is what lets it play again on return. */
export function enter(
  delayMs: number,
  inView: boolean,
): { className: string; style: CSSProperties } {
  return {
    className: inView
      ? "animate-in fade-in slide-in-from-bottom-6 fill-mode-both duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
      : "opacity-0",
    style: { animationDelay: `${delayMs}ms` },
  };
}
