import * as React from "react";

import { cn } from "@/lib/utils";

import { Button, type ButtonProps } from "./button";

function RollingLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-flex overflow-hidden">
      <span className="inline-flex items-center gap-2 transition-transform duration-300 ease-in-out group-hover/roll:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 inline-flex translate-y-full items-center gap-2 transition-transform duration-300 ease-in-out group-hover/roll:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

const ButtonRoll = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, className, asChild = false, ...props }, ref) => {
    // With `asChild` the child (e.g. a Link) becomes the button, so the label to roll is inside it.
    const content =
      asChild && React.isValidElement<React.PropsWithChildren>(children) ? (
        React.cloneElement(
          children,
          undefined,
          <RollingLabel>{children.props.children}</RollingLabel>,
        )
      ) : (
        <RollingLabel>{children}</RollingLabel>
      );

    return (
      <Button ref={ref} asChild={asChild} className={cn("group/roll", className)} {...props}>
        {content}
      </Button>
    );
  },
);
ButtonRoll.displayName = "ButtonRoll";

export { ButtonRoll };
