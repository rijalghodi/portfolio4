"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  /**
   * Toggles the theme. Pass the viewport coordinates the change should appear
   * to come from — the centre of the control that was clicked — to get the
   * circular reveal. Without an origin (or without View Transitions support)
   * the theme swaps outright.
   */
  toggleTheme: (origin?: { x: number; y: number }) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const REVEAL_DURATION_MS = 600;

function applyThemeToDom(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  // `.dark` sits on <body>, which is what the `dark` custom variant and the
  // token overrides in globals.css key off.
  document.body.classList.toggle("dark", theme === "dark");
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const next: Theme = theme === "light" ? "dark" : "light";

      const commit = () => {
        setTheme(next);
        applyThemeToDom(next);
      };

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Typed as always present in lib.dom, but absent in older browsers.
      if (typeof document.startViewTransition !== "function" || prefersReducedMotion || !origin) {
        commit();
        return;
      }

      const { x, y } = origin;
      // Distance to the farthest viewport corner, so the circle finishes by
      // covering the whole page instead of leaving an unrevealed wedge.
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const transition = document.startViewTransition(() => {
        // The API snapshots the DOM as the callback leaves, so the React
        // update has to be applied synchronously rather than batched.
        flushSync(commit);
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`],
            },
            {
              duration: REVEAL_DURATION_MS,
              easing: "ease-in-out",
              // Only the incoming snapshot is clipped. The outgoing one stays
              // underneath at full size, so the old theme remains visible
              // outside the circle for the whole sweep.
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        // `ready` rejects if the transition is skipped (a second toggle mid-flight,
        // a backgrounded tab). Nothing to do but let the swap stand.
        .catch(() => {});
    },
    [theme],
  );

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
