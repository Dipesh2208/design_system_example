import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";

/**
 * AppSelect (Stateless Atom)
 * Pure presentation select dropdown. Supports modern notched outlined label mode when `label` is provided.
 */

export interface AppSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: boolean;
  containerClassName?: string;
}

export const AppSelect = React.forwardRef<HTMLSelectElement, AppSelectProps>(
  (
    {
      className,
      containerClassName,
      label,
      error = false,
      id,
      children,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const selectId = id || generatedId;

    const baseClasses =
      "flex h-11 w-full appearance-none rounded-lg border border-border bg-card px-3.5 pr-9 py-2 text-sm text-foreground focus:outline-none focus:ring-1 transition-all disabled:cursor-not-allowed disabled:opacity-50";

    const selectEl = (
      <div className="relative w-full">
        <select
          id={selectId}
          className={cn(
            baseClasses,
            error
              ? "border-destructive focus:border-destructive focus:ring-destructive"
              : "focus:border-primary focus:ring-primary",
            className,
          )}
          ref={ref}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
        />
      </div>
    );

    if (label) {
      return (
        <div className={cn("relative w-full", containerClassName)}>
          {selectEl}
          <label
            htmlFor={selectId}
            className={cn(
              "pointer-events-none absolute left-3 -top-2.5 px-1.5 text-xs font-medium bg-card rounded transition-colors",
              error ? "text-destructive" : "text-muted-foreground",
            )}
          >
            {label}
          </label>
        </div>
      );
    }

    return selectEl;
  },
);

AppSelect.displayName = "AppSelect";
