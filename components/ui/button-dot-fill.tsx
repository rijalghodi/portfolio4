import type { VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

import { buttonVariants } from "./button";

// Lines the dot up with the horizontal padding of each `buttonVariants` size.
const DOT_OFFSET = {
  sm: "left-4",
  default: "left-4",
  lg: "left-5",
  xl: "left-6",
};

export interface ButtonDotFillProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    Pick<VariantProps<typeof buttonVariants>, "radius"> {
  size?: keyof typeof DOT_OFFSET;
}

const ButtonDotFill = React.forwardRef<HTMLButtonElement, ButtonDotFillProps>(
  ({ children, className, size = "default", radius = "full", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          buttonVariants({ variant: "plain", size, radius }),
          "group relative overflow-hidden border border-border bg-background text-foreground flex",
          className,
        )}
        {...props}
      >
        <span className="inline-flex items-center gap-2 pl-4 transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0">
          {children}
        </span>
        <span
          aria-hidden
          className={cn(
            "absolute top-1/2 size-2 -translate-y-1/2 rounded-lg bg-primary transition-all duration-300 group-hover:left-0 group-hover:top-0 group-hover:size-full group-hover:translate-y-0 group-hover:rounded-none",
            DOT_OFFSET[size],
          )}
        />
        <span
          aria-hidden
          className="absolute inset-0 flex translate-x-12 items-center justify-center gap-2 text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
        >
          {children}
          <ArrowRight />
        </span>
      </button>
    );
  },
);
ButtonDotFill.displayName = "ButtonDotFill";

export { ButtonDotFill };
