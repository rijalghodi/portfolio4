import { Moon, Sun } from "lucide-react";
// ThemeSwitcher.js

import { useTheme } from "@/contexts/theme-context";

import { Button } from "./button";

function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      aria-label="Theme Switcher"
      title="Switch Theme"
      variant="ghost"
      size="icon-lg"
      onClick={toggleTheme}
    >
      {theme === "light" ? <Moon /> : <Sun />}
    </Button>
  );
}

export default ThemeSwitcher;
