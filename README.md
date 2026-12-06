# Enterprise Design System & Application Monorepo

An enterprise-grade monorepo powered by **Turborepo**, **pnpm workspaces**, **Remix v2**, **Vite v8**, **React 19**, and **Tailwind CSS v4**.

The repository integrates a pure **Atomic Design System** (`@repo/ui`), an **Enterprise Admin Portal** (`apps/admin`), an interactive **13-Breakpoint Container Query Sandbox** (`apps/web`), and an automated **Playwright Multi-Device E2E Test Suite** (`e2e`).

---

## 🧭 Monorepo Architecture & Knowledge Base

This repository features an exhaustive documentation ecosystem detailing all architectural principles, security policies, responsiveness scales, and engineering practices:

```mermaid
flowchart TD
    Root["Root README.md (Master Index)"]
    Root --> Arch["docs/ARCHITECTURE.md<br/>Monorepo & System Topology"]
    Root --> Atomic["docs/ATOMIC_DESIGN.md<br/>Atomic Principle Rulebook"]
    Root --> Sec["docs/SECURITY.md<br/>OWASP ASVS, Headers, VPN, Turnstile"]
    Root --> Resp["docs/RESPONSIVENESS.md<br/>13-Breakpoint Container Queries"]
    Root --> Perf["docs/PERFORMANCE.md<br/>Virtualization, Web Workers, SSR"]
    Root --> I18n["docs/INTERNATIONALIZATION.md<br/>Tri-Lingual Engine (en, hi, gu)"]
    Root --> Theme["docs/THEMING.md<br/>6-Theme Multi-Engine Architecture"]
    Root --> Test["docs/TESTING.md<br/>Vitest & Playwright E2E Strategy"]
    Root --> Contrib["docs/CONTRIBUTING.md<br/>3-Tier Git Workflow & PR Promotion"]
    Root --> Deploy["docs/DEPLOYMENT.md<br/>Release Pipelines & Environment Matrix"]
```

### 📚 Central Documentation Matrix

| Documentation Guide                                             | Scope & Key Topics Covered                                                                                                                                             |
| :-------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[System Architecture](docs/ARCHITECTURE.md)**                 | Turborepo topology, pnpm workspaces, hybrid streaming SSR, three-tier state architecture (Server, Zustand, Local).                                                     |
| **[Atomic Design Rulebook](docs/ATOMIC_DESIGN.md)**             | Brad Frost methodology, strict layer boundaries (Atoms, Molecules, Organisms, Templates, Pages), forbidden imports, WCAG 2.1 AA accessibility.                         |
| **[Security & Compliance](docs/SECURITY.md)**                   | OWASP ASVS 4.0 validation, strict CSP/COOP/HSTS HTTP headers, signed session cookies, WebRTC VPN/Proxy leak detection, Cloudflare Turnstile.                           |
| **[Container Query Responsiveness](docs/RESPONSIVENESS.md)**    | 13-breakpoint scale (`@3xs` to `@7xl`), why container queries replace media queries, `AppAdaptiveDataView`, non-responsive stress defense.                             |
| **[Performance Engineering](docs/PERFORMANCE.md)**              | `@tanstack/react-virtual` DOM virtualization (50k+ rows at 60 FPS), React 19 Streaming SSR (`defer()`), Web Worker offloading (`api.worker.ts`), PWA offline fallback. |
| **[Internationalization (i18n)](docs/INTERNATIONALIZATION.md)** | Tri-lingual localization (`en`, `hi`, `gu`), server cookie synchronization (`/api/set-language`), Devanagari & Gujarati script layout defense.                         |
| **[Multi-Theme Engine](docs/THEMING.md)**                       | 6 production themes (`dark`, `light`, `rose-red`, `azure-blue`, `magenta-violet`, `cyan-orange`), Tailwind CSS v4 variables, zero-flash hydration.                     |
| **[Testing & Quality Assurance](docs/TESTING.md)**              | Vitest unit testing, Playwright multi-device matrix (Desktop, Tablet, Mobile iPhone, 320px Stress), strict type enforcement.                                           |
| **[Contributing & Git Workflow](docs/CONTRIBUTING.md)**         | 3-tier git environment (`dev` -> `beta` -> `production`), branch protection policies, pre-push hooks, safe branch deletion.                                            |
| **[Deployment & Release Engineering](docs/DEPLOYMENT.md)**      | Production build pipeline, runtime environment variable matrices (`SESSION_SECRET`), health check endpoints, Blue/Green release model.                                 |

---

## 📦 Monorepo Workspaces

```
design_system_example/
├── apps/
│   ├── admin/                    # [apps/admin/README.md] Enterprise Admin Portal (Remix v2, Vite, PWA, Web Workers)
│   ├── docs/                     # [apps/docs/README.md] Documentation & Primitives Site (Vite + React 19)
│   └── web/                      # [apps/web/README.md] 13-Breakpoint Container Query Sandbox & i18n Lab
├── packages/
│   ├── ui/                       # [packages/ui/README.md] Shared Pure Atomic Design System (@repo/ui)
│   │   ├── docs/ATOMS.md         # Pure Primitives (AppButton, AppBadge, AppInput, AppDropdown, AppSpinner)
│   │   ├── docs/MOLECULES.md     # Compound Units (ButtonGroup, Turnstile, OtpInput, PasswordStrength)
│   │   ├── docs/ORGANISMS.md     # Complex Modules (AppAdminLayout, AppAdaptiveDataView, AppVirtualTable, Modals)
│   │   └── docs/STORES_AND_LIB.md# Zustand store (useAppStore), OWASP rules, VPN detector, utilities
│   ├── eslint-config/            # [packages/eslint-config/README.md] Unified ESLint flat configurations
│   └── typescript-config/        # [packages/typescript-config/README.md] Strict base & library tsconfigs
├── e2e/                          # [e2e/README.md] Playwright multi-device end-to-end test suites
└── scripts/                      # [scripts/README.md] Governance, port cleaner, and type integrity scripts
```

---

## 🛠️ Monorepo Quick Start

### Prerequisites

- **Node.js**: `>= 24.0.0`
- **pnpm**: `12.23.0` (managed via Corepack or direct install)

### Installation & Development

```bash
# Install all dependencies and auto-configure git pre-push hooks
pnpm install

# Run all applications simultaneously in development mode
pnpm run dev

# Run strict TypeScript type checks across all workspaces
pnpm run check-types

# Verify zero unvetted any or unknown types
pnpm run check-strict-types

# Run ESLint validation across all workspaces
pnpm run lint

# Run all unit test suites
pnpm run test

# Run Playwright multi-device E2E test suites
pnpm run test:e2e

# Build all packages and applications for production
pnpm run build
```

---

## 🔒 Security & Performance Highlights

- **OWASP ASVS 4.0 Authentication**: Real-time password entropy scoring, character diversity rules, and common password blacklist checking.
- **Enterprise HTTP Headers**: Content-Security-Policy (CSP), COOP (`same-origin`), HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`.
- **Session Cookie Hardening**: Cryptographically signed `httpOnly`, `sameSite: "lax"`, HTTPS-enforced cookies with strict startup secret validation.
- **Hybrid VPN & Proxy Detection**: Analyzes WebRTC local ICE candidate leaks and OS timezone discrepancies (`vpn-detector.ts`).
- **DOM Virtualization**: High-volume data tables and card stacks rendered with `@tanstack/react-virtual` for steady 60 FPS scrolling.
- **Main-Thread Offloading**: CPU-intensive dataset operations and health checks executed inside background Web Workers (`api.worker.ts`).

---

## 🌿 Git Branching & Environment Workflow

The repository follows an enterprise 3-tier environment model:

- **`dev`** (`Local Testing & Integration`): Developer feature branches integrate here via approved PRs.
- **`beta`** (`Blue Environment`): Pre-production staging environment for smoke tests and E2E regression runs.
- **`production`** (`Green Environment`): Live production release environment.

```mermaid
flowchart LR
    feature["feature/* / fix/*"] -->|PR / MR| dev["dev (Local Testing)"]
    dev -->|PR / MR| beta["beta (Blue Environment)"]
    beta -->|PR / MR| production["production (Green Environment)"]
```

> [!CAUTION]
> Direct pushes to `dev`, `beta`, or `production` are **strictly forbidden** and automatically blocked by local git pre-push hooks and GitHub branch protection rules.
> Always branch off `dev`:
>
> ```bash
> git checkout dev
> git pull origin dev
> git checkout -b feature/<feature-name>
> ```
