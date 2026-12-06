import React from "react";
import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { AiTailorLogo } from "../AiTailorLogo";

describe("AiTailorLogo (Atom)", () => {
  it("renders the Needle & Thread A & T SVG emblem", () => {
    const { container } = render(<AiTailorLogo className="w-6 h-6" />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveClass("w-6", "h-6");
  });
});
