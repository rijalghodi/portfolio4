"use client";

import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/contexts/theme-context";

import { Button } from "./button";

export function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      aria-label="Theme Switcher"
      title="Switch Theme"
      variant="ghost"
      size="icon-lg"
      onClick={(e) => {
        // The reveal expands from the middle of this button.
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: left + width / 2, y: top + height / 2 });
      }}
    >
      {theme === "light" ? <Moon /> : <Sun />}
    </Button>
  );
}
