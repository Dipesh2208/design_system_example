# Documentation Site (`apps/docs`)

The `apps/docs` workspace is a documentation portal built with **Vite** and **React 19**, designed to showcase the design system's tokens, typography scales, pure UI primitives, and component API references.

---

## 🎯 Architecture & Capabilities

1. **Lightweight & Fast**: Powered by pure Vite for sub-second hot module replacement (HMR).
2. **Direct Primitives Inspection**: Imports directly from `@repo/ui` to preview atomic components in isolation.
3. **Design Token Playground**: Inspects CSS variables, color palettes, and container query thresholds.

---

## 🛠️ Development Commands

```bash
# Start documentation development server
pnpm --filter docs dev

# Check TypeScript types
pnpm --filter docs run check-types

# Run ESLint
pnpm --filter docs run lint

# Build static production documentation site
pnpm --filter docs run build
```

---

## 🚀 Future Roadmap

- Integration with **Storybook 8** or **Ladle** for automated component story generation and visual regression testing.
- Interactive code snippet generator allowing developers to copy-paste configured React JSX markup directly into applications.
