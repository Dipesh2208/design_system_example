import * as React from "react";
import { cn } from "../lib/utils";

/**
 * AppTextarea (Stateless Atom)
 * Pure presentation textarea. Supports modern notched outlined floating-label mode when `label` is provided.
 */

export interface AppTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: boolean;
  containerClassName?: string;
}

export const AppTextarea = React.forwardRef<
  HTMLTextAreaElement,
  AppTextareaProps
>(
  (
    {
      className,
      containerClassName,
      label,
      error = false,
      id,
      placeholder,
      rows = 4,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const textareaId = id || generatedId;

    const baseClasses =
      "flex w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all disabled:cursor-not-allowed disabled:opacity-50 resize-y";

    if (label) {
      return (
        <div className={cn("relative w-full", containerClassName)}>
          <textarea
            id={textareaId}
            rows={rows}
            placeholder=" "
            className={cn(
              baseClasses,
              "peer pt-3 pb-2 bg-transparent focus:ring-1",
              error
                ? "border-destructive focus:border-destructive focus:ring-destructive"
                : "focus:border-primary focus:ring-primary",
              className,
            )}
            ref={ref}
            {...props}
          />
          <label
            htmlFor={textareaId}
            className={cn(
              "pointer-events-none absolute left-3 -top-2.5 px-1.5 text-xs font-medium transition-all duration-200 bg-card rounded",
              "peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:bg-transparent peer-placeholder-shown:px-0.5",
              "peer-focus:-top-2.5 peer-focus:text-xs peer-focus:bg-card peer-focus:px-1.5",
              error
                ? "text-destructive peer-focus:text-destructive"
                : "text-muted-foreground peer-focus:text-primary",
            )}
          >
            {label}
          </label>
        </div>
      );
    }

    return (
      <textarea
        id={textareaId}
        rows={rows}
        placeholder={placeholder}
        className={cn(baseClasses, className)}
        ref={ref}
        {...props}
      />
    );
  },
);

AppTextarea.displayName = "AppTextarea";
