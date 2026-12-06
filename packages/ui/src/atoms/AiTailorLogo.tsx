import * as React from "react";
import { cn } from "../lib/utils";

export interface AiTailorLogoProps extends React.SVGAttributes<SVGSVGElement> {
  className?: string;
}

/**
 * AiTailorLogo (Stateless Atom)
 * Custom Needle & Thread SVG emblem incorporating "A" and "T" letterforms.
 */
export const AiTailorLogo = React.forwardRef<SVGSVGElement, AiTailorLogoProps>(
  ({ className, ...props }, ref) => {
    return (
      <svg
        ref={ref}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={cn("shrink-0", className)}
        {...props}
      >
        {/* Flowing Thread Loop */}
        <path
          d="M25.5 6.5C28.5 9.5 27.5 14.5 23.5 16.5C19.5 18.5 17 22 19.5 25.5C21.5 28.2 26 27.5 27.5 24.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeDasharray="2.5 2"
          opacity="0.85"
        />
        {/* Diagonal Sewing Needle */}
        <path
          d="M24.5 4.5L7.5 21.5L5.5 26.5L10.5 24.5L27.5 7.5C28.2 6.8 28.2 5.6 27.5 4.9L27.1 4.5C26.4 3.8 25.2 3.8 24.5 4.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Needle Eye */}
        <circle cx="24.5" cy="7.5" r="1.1" fill="currentColor" />
        {/* "A" Letterform */}
        <path
          d="M6.5 14.5L9.5 6.5L12.5 14.5M7.5 12H11.5"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* "T" Letterform */}
        <path
          d="M15.5 18.5H22.5M19 18.5V26.5"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  },
);

AiTailorLogo.displayName = "AiTailorLogo";
