import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

/**
 * AppInput (Stateless Atom)
 * Pure presentation form text input. Controlled entirely via props. Zero internal state.
 * Supports modern notched outlined floating-label mode when `label` is provided.
 */

const inputVariants = cva(
  "flex w-full rounded-lg border border-border bg-card px-3.5 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      inputSize: {
        sm: "h-9 text-xs",
        md: "h-11 text-sm",
        lg: "h-12 text-base",
      },
    },
    defaultVariants: {
      inputSize: "md",
    },
  },
);

export interface AppInputProps
  extends
    Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  label?: string;
  error?: boolean;
  containerClassName?: string;
}

export const AppInput = React.forwardRef<HTMLInputElement, AppInputProps>(
  (
    {
      className,
      containerClassName,
      type = "text",
      inputSize,
      label,
      error = false,
      id,
      placeholder,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;

    if (label) {
      return (
        <div className={cn("relative w-full", containerClassName)}>
          <input
            id={inputId}
            type={type}
            placeholder=" "
            className={cn(
              inputVariants({ inputSize }),
              "peer pt-2.5 pb-1.5 bg-transparent focus:ring-1",
              error
                ? "border-destructive focus:border-destructive focus:ring-destructive"
                : "focus:border-primary focus:ring-primary",
              className,
            )}
            ref={ref}
            {...props}
          />
          <label
            htmlFor={inputId}
            className={cn(
              "pointer-events-none absolute left-3 -top-2.5 px-1.5 text-xs font-medium transition-all duration-200 bg-card rounded",
              "peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:bg-transparent peer-placeholder-shown:px-0.5",
              "peer-focus:-top-2.5 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:bg-card peer-focus:px-1.5",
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
      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        className={cn(inputVariants({ inputSize, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);

AppInput.displayName = "AppInput";
