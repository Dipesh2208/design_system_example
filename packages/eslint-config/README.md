# Shared ESLint Flat Configuration (`@repo/eslint-config`)

This package houses unified ESLint 9+ flat configurations consumed across all workspaces in the monorepo.

---

## 📦 Configurations Provided

### 1. `base.js` (`@repo/eslint-config/base.js`)

Base configuration for all JavaScript/TypeScript files:

- **`@eslint/js`**: Recommended JavaScript rules.
- **`eslint-config-prettier`**: Disables conflicting ESLint styling rules in favor of Prettier.
- **`eslint-plugin-turbo`**: Enforces strict Turborepo environment variable declarations (`turbo/no-undeclared-env-vars`).
- **Babel ESLint Parser**: Robust TypeScript and automatic JSX transpilation parsing.

### 2. `react-internal.js` (`@repo/eslint-config/react-internal.js`)

Extends `base.js` for React UI packages:

- **`eslint-plugin-react-hooks`**: Enforces React Hooks rules (`rules-of-hooks`, `exhaustive-deps`).
- **Browser & ServiceWorker Globals**: Preconfigures DOM and PWA service worker global namespaces.

---

## 🛠️ Usage in Workspaces

In any workspace's `eslint.config.js` or `eslint.config.mjs`:

```javascript
import { config as baseConfig } from "@repo/eslint-config/base";

export default [...baseConfig];
```
