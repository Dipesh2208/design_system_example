# Contributing & Developer Workflow Guide

This document defines the 3-tier git branching model, developer onboarding procedures, commit conventions, and pull request promotion pipelines.

---

## 1. 3-Tier Git Environment Architecture

The repository enforces a strict **3-Tier Environment Architecture**:

```mermaid
flowchart LR
    DevBranch["dev Branch<br/>(Local Testing & Integration)"] -->|PR / MR Approval| BetaBranch["beta Branch<br/>(Blue Staging Environment)"]
    BetaBranch -->|QA & Security Validation| ProdBranch["production Branch<br/>(Green Live Release)"]

    Feature["feature/* or fix/*"] -->|PR / MR| DevBranch
```

### Environment Responsibilities

1. **`dev`** (`Local Testing & Integration`):
   - The primary integration branch. All developers base feature and fix branches from `dev`.
   - Feature branches integrate here via approved Pull Requests.
2. **`beta`** (`Blue Environment`):
   - Pre-production staging verification environment.
   - Used for integration smoke tests, automated Playwright regression runs, and security scans.
3. **`production`** (`Green Environment`):
   - Live production release environment.
   - Protected with maximum security and requires formal sign-off.

---

## 2. Strict Branch Protection Policies

> [!CAUTION]
> **Direct pushes to `dev`, `beta`, or `production` are STRICTLY PROHIBITED.**
> Any attempt to run `git push origin dev`, `git push origin beta`, or `git push origin production` will be intercepted and rejected by both local git pre-push hooks and GitHub branch protection rules.

- **No Direct Pushes**: All changes must arrive via a Pull Request (PR) or Merge Request (MR).
- **No Branch Deletions**: Deleting `dev`, `beta`, or `production` locally or remotely via CLI, VS Code, GitKraken, or GitHub UI is forbidden and blocked.
- **Enforced Status Checks**: PRs must pass `pnpm run check-types`, `pnpm run lint`, and `pnpm run check-strict-types` before merging.

---

## 3. Developer Workflow: Step-by-Step

### Step 1: Ensure Local `dev` is Synchronized

```bash
git checkout dev
git pull origin dev
```

### Step 2: Create a Dedicated Feature or Fix Branch

Branch naming must follow conventional prefixes:

- `feature/<short-description>`: New UI components, routes, or functional capabilities.
- `fix/<short-description>`: Bug fixes or security patches.
- `<username>-<task>`: Individual experimental work.

```bash
git checkout -b feature/customer-analytics-export
```

### Step 3: Implement Changes & Validate Locally

Make changes and execute the verification suite before committing:

```bash
# Type-check across all workspaces
pnpm run check-types

# Linting
pnpm run lint

# Strict type security assertion
pnpm run check-strict-types

# Unit tests
pnpm run test
```

### Step 4: Commit with Conventional Commit Messages

Format commit messages using standard conventional commit syntax:

- `feat: add export button to customer drawer`
- `fix: resolve mobile container query wrap on small screens`
- `docs: update atomic design principles guide`
- `refactor: optimize TanStack table virtualizer overscan`

```bash
git commit -m "feat: add export button to customer drawer"
```

### Step 5: Push Feature Branch & Open Pull Request

```bash
git push -u origin feature/customer-analytics-export
```

Open a PR targeting the **`dev`** branch on GitHub.

### Step 6: Promotion Pipeline (dev -> beta -> production)

- Once verified and approved on `dev`, a promotional PR is created from `dev` into `beta` (Blue).
- After automated and manual staging validation on `beta`, a promotional PR is created from `beta` into `production` (Green).

---

## 4. Automation & Governance Scripts

The repository includes custom developer tooling located in `scripts/`:

- **Pre-Push Hook (`scripts/install-git-hooks.js`)**:
  - Automatically installed during `pnpm install` via the `"prepare"` script.
  - Intercepts outbound `git push` commands and aborts if targeting protected branches.
- **Safe Branch Deletion (`scripts/safe-branch-delete.js`)**:
  - Run via `pnpm run branch:delete`.
  - Safely deletes stale local feature branches while preventing accidental deletion of `dev`, `beta`, or `production`.
- **Port Management (`scripts/ensure-port-free.js`)**:
  - Automatically kills rogue orphaned processes on port `3002` before starting E2E tests, preventing `EADDRINUSE` errors on Windows and Unix.
