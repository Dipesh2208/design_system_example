# Monorepo Scripts & Governance Tooling (`scripts`)

This directory houses automation, security checks, and developer governance utilities used throughout local development and CI pipelines.

---

## 🛠️ Script Inventory

### 1. `check-no-any-unknown.js`

- **Purpose**: Enforces strict type security by prohibiting raw `any` or ambiguous `unknown` type annotations in production TypeScript code.
- **Execution**: Run via `pnpm run check-strict-types` or automatically in pre-push git hooks.
- **Scope**: Scans `apps/` and `packages/`, ignoring external libraries and test files.

### 2. `ensure-port-free.js`

- **Purpose**: Eliminates `EADDRINUSE` port collisions when launching local development servers or Playwright E2E runners.
- **Execution**: Run automatically before `pnpm run test:e2e` (e.g. `node scripts/ensure-port-free.js 3002`).
- **Platform Support**: Cross-platform (Windows PowerShell/Taskkill and Unix `lsof`/`kill`).

### 3. `install-git-hooks.js`

- **Purpose**: Installs local git pre-push hooks during `pnpm install` (via the `"prepare"` lifecycle script).
- **Enforcement**: Intercepts `git push` commands and automatically rejects direct pushes targeting protected branches (`dev`, `beta`, `production`).

### 4. `safe-branch-delete.js`

- **Purpose**: Allows developers to safely delete merged local feature branches without risking accidental deletion of `dev`, `beta`, or `production`.
- **Execution**: Run via `pnpm run branch:delete`.

### 5. `clean-test-artifacts.js`

- **Purpose**: Deletes temporary test output directories (`playwright-report`, `test-results`, video recordings, and trace zips) generated during E2E runs.
- **Execution**: Run via `pnpm run test:clean` or automatically after E2E runs.
