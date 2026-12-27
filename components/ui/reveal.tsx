"use client";

import { motion } from "motion/react";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

/**
 * Scroll-reveal replacement for the former AOS `fade-up` effect: content fades in while rising,
 * once. `data-reveal` lets the layout's `<noscript>` rule show it when JavaScript is off.
 *
 * AOS was removed because it stamped `aos-init` / `aos-animate` onto server-rendered
 * nodes before React had hydrated them, which React 19 reports as a hydration mismatch
 * and refuses to patch. Both helpers below drive the same effect through React-owned
 * state, so nothing outside React touches `className`.
 *
 * Two ways to use it, depending on where you are:
 *
 * - Inside an existing client component, spread `reveal()` onto a `motion.*` element.
 *   Keep the original tag so DOM structure (and flex/grid layout) is unchanged:
 *
 *     <motion.div {...reveal(100)} className="x">
 *
 * - Inside a *server* component, use `<Reveal>`, which is the client boundary.
 *   Never import `motion` into a server component.
 *
 *     <Reveal as="h1" delay={50} className="x">
 */

const DURATION_S = 0.6;
const EASE = [0.22, 1, 0.36, 1] as const;

export function reveal(delayMs = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: DURATION_S, delay: delayMs / 1000, ease: EASE },
    "data-reveal": "",
  } as const;
}

/** Tags the former `data-aos` attributes were attached to. */
type RevealTag =
  | "div"
  | "span"
  | "p"
  | "h1"
  | "h2"
  | "h3"
  | "section"
  | "article"
  | "header"
  | "figure"
  | "ul"
  | "li";

type RevealProps<T extends RevealTag> = {
  as?: T;
  delay?: number;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "children">;

export function Reveal<T extends RevealTag = "div">({
  as,
  delay,
  children,
  ...rest
}: RevealProps<T>) {
  // The motion.* union is too wide for TS to narrow per-tag; ElementType accepts the spread.
  const Tag = motion[(as ?? "div") as RevealTag] as ElementType;
  return (
    <Tag {...reveal(delay)} {...rest}>
      {children}
    </Tag>
  );
}
