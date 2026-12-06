# Web Sandbox & Container Query Test Harness (`apps/web`)

The `apps/web` workspace is an interactive testing and preview workbench built with **Remix v2**, **Vite v8**, **React 19**, and **Tailwind CSS v4**. It showcases the `@repo/ui` atomic design system under extreme responsive constraints and provides a living lab for verifying the **13-breakpoint Container Query Engine**.

---

## 🎯 Purpose & Capabilities

While `apps/admin` represents an enterprise production application, `apps/web` serves as the engineering sandbox:

1. **13-Breakpoint Container Query Harness**:
   - Houses `ButtonContainerTest.tsx`, allowing developers and QA engineers to continuously resize an interactive component container from `256px` (`@3xs`) to `1280px` (`@7xl`) via an on-screen slider.
   - Renders live diagnostic badges (`ContainerBreakpointBadge`) displaying the active `@container` variant and exact pixel width in real time.
2. **Tri-Lingual Text Reflow Lab**:
   - Toggles dynamically between English (`en`), Hindi (`hi`), and Gujarati (`gu`).
   - Verifies that complex Indian script ligatures (matras) and longer text expansions do not cause visual clipping or destructive wrapping inside compact buttons and badges.
3. **Multi-Theme Palette Showcase**:
   - Integrated with `MultiThemeProvider`, enabling instantaneous testing of all 6 color palettes (`dark`, `light`, `rose-red`, `azure-blue`, `magenta-violet`, `cyan-orange`).

---

## 📐 The 13-Breakpoint Scale in Action

```
[256px: @3xs] === [288px: @2xs] === [320px: @xs] === [384px: @sm] === [448px: @md]
    │                 │                 │                │               │
Stacked Icons     Compact Padded     Mobile View      Inline Group     Split Column
  Min 44px          Form Actions      Status Pills      Auto Width      Full Search
```

The test harness exercises every breakpoint threshold:

- `@3xs` (16rem / 256px): Compact sidebar / mini-card mode.
- `@2xs` (18rem / 288px): Small mobile container.
- `@xs` (20rem / 320px): Narrow mobile screen (iPhone SE).
- `@sm` (24rem / 384px): Standard mobile screen (iPhone 13).
- `@md` (28rem / 448px): Wide mobile / tablet split column.
- `@lg` (32rem / 512px): Modal dialog body / phablet.
- `@xl` (36rem / 576px): Compact tablet pane.
- `@2xl` (42rem / 672px): Standard tablet viewport (iPad Portrait).
- `@3xl` (48rem / 768px): Small desktop / tablet landscape.
- `@4xl` (56rem / 896px): Standard laptop screen.
- `@5xl` (64rem / 1024px): Desktop monitor.
- `@6xl` (72rem / 1152px): Large desktop monitor.
- `@7xl` (80rem / 1280px): Ultra-wide monitor.

---

## 🛠️ Development Commands

```bash
# Start development server on port 3000
pnpm --filter web dev

# Check TypeScript types
pnpm --filter web run check-types

# Run ESLint
pnpm --filter web run lint

# Build production bundle
pnpm --filter web run build
```
