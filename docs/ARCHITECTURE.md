# Enterprise Monorepo & System Architecture

This document outlines the overarching system architecture, monorepo topology, data flow, state management, and execution lifecycles of the **Design System Example** monorepo.

---

## 1. Monorepo Topology & Workspaces

The repository is managed via **Turborepo** and **pnpm workspaces**, orchestrated under a Node.js >= 24 runtime with strict TypeScript 7 and ECMAScript modules (`type: "module"`).

```mermaid
graph TD
    subgraph Workspaces ["Workspaces (pnpm-workspace.yaml)"]
        direction TB
        subgraph Apps ["Apps Layer (/apps)"]
            AdminApp["apps/admin<br/>Remix v2 + Vite v8 + React 19<br/>Enterprise Portal (Port 3002)"]
            WebApp["apps/web<br/>Remix v2 + Vite v8 + React 19<br/>Container Query Sandbox (Port 3000)"]
            DocsApp["apps/docs<br/>Vite + React 19<br/>Docs & Primitives Site"]
        end

        subgraph Packages ["Shared Core Packages (/packages)"]
            UI["packages/ui (@repo/ui)<br/>Pure Atomic Design System<br/>Atoms, Molecules, Organisms, Stores"]
            TSConfig["packages/typescript-config (@repo/typescript-config)<br/>Strict Base & React Library TSConfigs"]
            ESLintConfig["packages/eslint-config (@repo/eslint-config)<br/>Unified ESLint Flat Configs"]
        end

        subgraph Tooling ["Test & Automation Engine"]
            E2E["e2e<br/>Playwright Multi-Device Matrix<br/>Desktop, Tablet, iPhone, Stress"]
            Scripts["scripts<br/>Port Management, Git Hooks,<br/>Strict Type & Branch Protection"]
        end
    end

    AdminApp --> UI
    WebApp --> UI
    DocsApp --> UI
    UI --> TSConfig
    UI --> ESLintConfig
    AdminApp --> TSConfig
    AdminApp --> ESLintConfig
    WebApp --> TSConfig
    WebApp --> ESLintConfig
    E2E -.-> AdminApp
```

### Workspace Directory Layout

```
design_system_example/
├── .github/                      # GitHub Actions workflows & PR templates
├── apps/
│   ├── admin/                    # Enterprise Admin Portal (Remix v2, Vite, SSR, Web Workers, PWA)
│   ├── docs/                     # Documentation & Component Catalog site
│   └── web/                      # Sandbox showcasing 13-breakpoint Container Queries & i18n
├── packages/
│   ├── eslint-config/            # Shared ESLint flat configurations
│   ├── typescript-config/        # Shared strict TypeScript configuration bases
│   └── ui/                       # Shared Atomic Design System (@repo/ui)
├── e2e/                          # Playwright end-to-end multi-device test suites
├── scripts/                      # Pre-push hooks, strict type checker, port killer
├── pnpm-workspace.yaml           # Monorepo workspace package declarations
├── turbo.json                    # Turborepo task pipeline and caching rules
└── package.json                  # Root monorepo scripts & dev toolchain
```

---

## 2. Turborepo Task Pipeline & Caching

The build and validation pipelines are configured in `turbo.json`:

```json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "!.next/cache/**", "dist/**", "build/**"]
    },
    "lint": {
      "dependsOn": ["^lint"]
    },
    "check-types": {
      "dependsOn": ["^check-types"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    }
  }
}
```

### Pipeline Guarantees

- **Topological Sorting (`^build`)**: Dependency packages (such as `@repo/ui`) are built/checked prior to consumer applications (`admin`, `web`).
- **Distributed Caching**: Safe remote and local hashing on task inputs (`src/**`, `tsconfig.json`).
- **Parallel Execution**: Controlled concurrency (`--concurrency=2` on Windows/CI) prevents port collision and memory starvation.

---

## 3. Application Roles & Architecture

### 3.1 `apps/admin` (Enterprise Admin Portal)

- **Framework**: Remix v2 with Vite v8 and React 19.
- **Rendering Model**: Hybrid Streaming Server-Side Rendering (`renderToPipeableStream` and Remix `defer()`).
- **Core Capabilities**:
  - Secure authentication flow (`/auth`) with signed HTTP-only cookies and Cloudflare Turnstile human verification.
  - Role-based protected routes (`/dashboard`, `/customers`, `/employees`, `/leads`).
  - High-performance data grids virtualized with `@tanstack/react-virtual` (`AppVirtualTable`, `AppVirtualCardList`).
  - Background Web Worker (`api.worker.ts`) offloading search indexing and periodic health heartbeats.
  - Progressive Web App (PWA) with Service Worker (`sw.js`) and offline fallback (`offline.html`).
  - Enterprise HTTP response headers (CSP, COOP `same-origin`, HSTS, X-Frame-Options `DENY`).

### 3.2 `apps/web` (Interactive Sandbox & Container Query Harness)

- **Framework**: Remix v2 with Vite and React 19.
- **Rendering Model**: Client-hydrated interactive workbench.
- **Core Capabilities**:
  - Houses the **13-breakpoint Container Query Test Suite** (`ButtonContainerTest.tsx`), rendering live component adaptations across widths from `256px` (`@3xs`) to `1280px` (`@7xl`).
  - Tri-lingual internationalization engine (`en`, `hi`, `gu`) testing dynamic text reflow.
  - Multi-theme switching sandbox testing CSS variable tokens across light, dark, and high-contrast palettes.

### 3.3 `apps/docs` (Documentation & Primitives)

- **Framework**: Vite + React 19.
- **Role**: Lightweight, fast-loading documentation application for inspecting pure UI primitives and design token tokens.

### 3.4 `packages/ui` (Pure Atomic Design System)

- **Role**: Pure UI library exporting zero-side-effect atoms, molecules, organisms, Zustand stores, and security validators.
- **Zero-Coupling Contract**: Never imports from consuming applications (`apps/admin`, `apps/web`). All application specific state is passed via typed props or accessed through the isolated Zustand store (`useAppStore`).

---

## 4. State Management Architecture

State is cleanly separated into three distinct tiers:

```mermaid
flowchart TD
    subgraph Tier1 ["Tier 1: Server & Session State"]
        Cookie["Encrypted / Signed Session Cookie (session.server.ts)"]
        Loaders["Remix Server Loaders & Actions"]
        RemixDefer["Remix defer() Streaming Promises"]
    end

    subgraph Tier2 ["Tier 2: Global UI Client Store"]
        Zustand["Zustand Store (useAppStore.ts)"]
        ThemeState["Theme: dark, light, rose-red, azure-blue, etc."]
        LangState["Language: en, hi, gu"]
        LayoutState["Sidebar Collapsed, Full-Width, Full-Height"]
        StorageMiddleware["zustand/middleware persist (localStorage)"]
    end

    subgraph Tier3 ["Tier 3: Local Component State"]
        ReactState["React useState / useReducer / useRef"]
        Virtualizer["@tanstack/react-virtual Windowing State"]
        WorkerState["Web Worker Message Handlers"]
    end

    Loaders -->|SSR Props| Tier2
    Cookie <-->|Sync via /api/set-language| Zustand
    Zustand <--> StorageMiddleware
    Zustand -->|HTML Attribute sync| DOM["document.documentElement [data-theme]"]
    Tier2 --> Tier3
```

1. **Server & Session State**:
   - Managed via Remix `loader` and `action` functions.
   - Authentication identity and role permissions stored in cryptographically signed HTTP cookies.
2. **Global Client UI State**:
   - Managed by Zustand (`useAppStore`) with persistent local storage.
   - Synchronizes `theme`, `language`, `isSidebarCollapsed`, `isContentFullWidth`, and `isBrowserFullHeight`.
   - Modifies `document.documentElement` attributes (`data-theme`) immediately to prevent visual layout shifts (CLS).
3. **Local Component & Virtualization State**:
   - Ephemeral UI states (drawers open/close, active tabs, search query input).
   - Dynamic row height and scroll offset tracked by `@tanstack/react-virtual`.

---

## 5. Security Architecture Overview

The system implements a defense-in-depth security model across five layers:

1. **Protocol & Transport**:
   - Forced HSTS (`Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`).
2. **Browsing Context Isolation**:
   - Cross-Origin-Opener-Policy (COOP) set to `same-origin`.
   - X-Frame-Options set to `DENY` to eliminate clickjacking.
   - X-Content-Type-Options set to `nosniff`.
3. **Content-Security-Policy (CSP)**:
   - Restricts executable scripts, fonts, frames, and worker scripts (`worker-src 'self' blob:`).
4. **Identity & Authentication**:
   - OWASP ASVS 4.0 password validation (10-128 chars, entropy checklist, dictionary blacklist).
   - Cloudflare Turnstile anti-bot proof of work.
   - Multi-device WebRTC & timezone mismatch VPN detection (`vpn-detector.ts`).
5. **Static Code Analysis**:
   - Automated git hook running `scripts/check-no-any-unknown.js` preventing unsafe TypeScript casts.

---

## 6. Responsiveness & Container Query Engine

Rather than relying on legacy viewport media queries (`@media (min-width: ...)`), the design system is engineered around **Tailwind CSS v4 Container Queries** (`@container`):

- **Encapsulated Adaptation**: An organism or card adapts according to the width of its immediate parent container, whether rendered in a full-screen dashboard, inside a 300px slide-over drawer, or in a multi-column grid.
- **13 Granular Breakpoints**: Spanning `@3xs` (16rem / 256px) up to `@7xl` (80rem / 1280px).
- **Graceful Degradation**: On compact viewports, data views switch from complex tables to vertical virtualized cards via `AppAdaptiveDataView`.

---

## 7. Performance & Virtualization

- **DOM Virtualization**: High-density datasets (1,000 to 50,000 rows) are virtualized via `@tanstack/react-virtual`, rendering only visible DOM elements plus an overscan buffer of 5 items.
- **Web Worker Delegation**: CPU-intensive dataset operations (fuzzy search indexing, health polling) run in a separate OS thread via `api.worker.ts`.
- **Dynamic Code Splitting**: All heavy drawers (`AddCustomerDrawer`, `CustomerProfileSidebar`), modals, and payment cards are dynamically imported with `React.lazy`.
