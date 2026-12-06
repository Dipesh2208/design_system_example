# Shared TypeScript Configuration (`@repo/typescript-config`)

This package provides standardized, strict TypeScript configurations consumed across all monorepo applications and packages.

---

## 📦 Configurations Provided

### 1. `base.json` (`@repo/typescript-config/base.json`)

Base configuration for all TypeScript workspaces:

- **`target` / `lib`**: `ES2022`, `DOM`, `DOM.Iterable`.
- **`module` / `moduleResolution`**: `NodeNext` with `"moduleDetection": "force"`.
- **`strict: true`**: Enforces all strict type-checking flags (`strictNullChecks`, `noImplicitAny`, etc.).
- **`noUncheckedIndexedAccess: true`**: Treats dictionary index lookups as `T | undefined`, preventing out-of-bounds runtime errors.
- **`declaration: true` & `declarationMap: true`**: Generates source-mapped `.d.ts` declaration files for monorepo consumers.

### 2. `react-library.json` (`@repo/typescript-config/react-library.json`)

Extends `base.json` with React JSX transformation:

- **`jsx: "react-jsx"`**: Modern React 19 JSX runtime.

---

## 🛠️ Usage in Workspaces

In any workspace's `tsconfig.json`:

```json
{
  "extends": "@repo/typescript-config/react-library.json",
  "compilerOptions": {
    "baseUrl": "."
  },
  "include": ["src"]
}
```
