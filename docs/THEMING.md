# Multi-Theme Architecture & Design Tokens

This document details the multi-theme token engine, color palettes, CSS custom properties, and zero-flash hydration mechanisms implemented across `@repo/ui` and the consuming applications.

---

## 1. 6-Theme Palette Architecture

The design system incorporates **6 production-ready theme engines**, supporting standard light/dark modes alongside specialized enterprise high-contrast and brand palettes:

| Theme Key            | Visual Palette                  | Primary Accent       | Background Mode        | Primary Use Case                           |
| :------------------- | :------------------------------ | :------------------- | :--------------------- | :----------------------------------------- |
| **`dark`**           | Slate Charcoal & Deep Gray      | Blue / Sky           | Dark (`#0f172a` base)  | Default developer & system dark mode       |
| **`light`**          | Clean Neutral White & Cool Gray | Indigo / Blue        | Light (`#ffffff` base) | Standard corporate desktop & mobile        |
| **`rose-red`**       | Ruby Crimson & Soft Rose        | Rose (`#e11d48`)     | Dynamic Dual-Tone      | High-urgency alert monitoring & operations |
| **`azure-blue`**     | Deep Sapphire & Cerulean        | Sky Blue (`#0284c7`) | Clean Corporate Blue   | Financial & executive reporting            |
| **`magenta-violet`** | Electric Violet & Orchid        | Purple (`#9333ea`)   | High-Tech Dark Neon    | Modern creative & developer dashboards     |
| **`cyan-orange`**    | Contrast Cyan & Vivid Amber     | Cyan & Amber Split   | High-Contrast Dual     | Field accessibility & sunlight viewing     |

---

## 2. CSS Variable Token Engine (`globals.css`)

Themes are defined via semantic CSS custom properties in `globals.css` governed by the `[data-theme]` attribute on `document.documentElement`:

```css
/* Base Dark Theme (Default) */
:root,
[data-theme="dark"] {
  --background: oklch(0.145 0.015 260);
  --foreground: oklch(0.985 0.005 260);
  --card: oklch(0.17 0.02 260);
  --card-foreground: oklch(0.985 0.005 260);
  --primary: oklch(0.65 0.22 250);
  --primary-foreground: oklch(0.99 0.01 250);
  --secondary: oklch(0.25 0.03 260);
  --secondary-foreground: oklch(0.98 0.01 260);
  --muted: oklch(0.22 0.02 260);
  --muted-foreground: oklch(0.7 0.02 260);
  --accent: oklch(0.28 0.04 260);
  --accent-foreground: oklch(0.99 0.01 260);
  --destructive: oklch(0.6 0.24 25);
  --destructive-foreground: oklch(0.99 0.01 25);
  --border: oklch(0.28 0.02 260);
  --input: oklch(0.28 0.02 260);
  --ring: oklch(0.65 0.22 250);
  --radius: 0.5rem;
}

/* Light Theme */
[data-theme="light"] {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0.015 260);
  --card: oklch(0.98 0.005 260);
  --card-foreground: oklch(0.145 0.015 260);
  --primary: oklch(0.55 0.22 250);
  --primary-foreground: oklch(0.99 0.01 250);
  --secondary: oklch(0.94 0.015 260);
  --secondary-foreground: oklch(0.2 0.02 260);
  --muted: oklch(0.96 0.01 260);
  --muted-foreground: oklch(0.45 0.02 260);
  --border: oklch(0.9 0.01 260);
  --input: oklch(0.9 0.01 260);
  --ring: oklch(0.55 0.22 250);
}
```

---

## 3. Zero-Flash Hydration (No Flash of Unstyled Theme - FOUT)

When a user selects a non-default theme (such as `rose-red`), refreshing the page can cause a jarring flash if the browser renders HTML in `dark` mode before JavaScript executes to switch themes.

### The Solution: Synchronous DOM Mutation

1. **Pre-Render Theme Injection**: In `app/root.tsx`, an inline script reads the theme from `localStorage` or initial session cookie and sets `document.documentElement.setAttribute('data-theme', theme)` before any CSS or React hydration begins.
2. **Zustand Synchronization**:
   ```typescript
   // Excerpt from useAppStore.ts
   setTheme: (theme) => {
     set({ theme });
     if (typeof document !== "undefined") {
       document.documentElement.setAttribute("data-theme", theme);
     }
   };
   ```
3. **Smooth Transitions**: Elements declare `transition-colors duration-200` to smoothly interpolate background and border colors during manual user theme toggling.

---

## 4. Theme Selection Components

Theme selection is exposed through two complementary components:

- **`ThemeDropdown` (Molecule)**: Pure UI dropdown component rendering visual theme swatches and labels.
- **`ThemeDropdownOrganism` (Organism)**: Connected component wired directly to `useAppStore`, persisting user preference and syncing with the document root.
- **`MultiThemeProvider` (`apps/web`)**: React Context provider supporting dynamic theme switching in isolated testing sandbox environments.
