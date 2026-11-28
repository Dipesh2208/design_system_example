# Testing Strategy & Quality Assurance

This document details the multi-tiered testing strategy, unit test suites, Playwright multi-device E2E matrix, strict type assertions, and automation commands.

---

## 1. Testing Pyramid & QA Philosophy

The quality assurance architecture is structured across four layers:

```mermaid
flowchart TD
    E2E["Layer 4: Playwright Multi-Device E2E<br/>Desktop, Tablet, Mobile iPhone, Narrow 320px Stress"]
    Integration["Layer 3: Route & SSR Integration Tests<br/>Remix Loaders, Actions, defer() Streaming"]
    Unit["Layer 2: Vitest & React Testing Library<br/>Pure Atoms, Molecules, Organisms, Security Libs"]
    Static["Layer 1: Static Type & Code Integrity<br/>Strict TypeScript 7 + scripts/check-no-any-unknown.js"]

    Static --> Unit
    Unit --> Integration
    Integration --> E2E
```

---

## 2. Unit Testing with Vitest (`packages/ui`)

Every atom, molecule, and organism in `@repo/ui` is paired with an automated unit test suite executed via **Vitest** in a `jsdom` environment:

### Directory Conventions

```
packages/ui/src/
├── atoms/
│   ├── AppButton.tsx
│   └── __tests__/
│       └── AppButton.test.tsx
├── molecules/
│   ├── FormFieldAction.tsx
│   └── __tests__/
│       └── FormFieldAction.test.tsx
├── organisms/
│   ├── AppVirtualTable.tsx
│   └── __tests__/
│       └── AppVirtualTable.test.tsx
└── lib/
    ├── owasp-password.ts
    └── __tests__/
        └── owasp-password.test.ts
```

### Running Unit Tests

```bash
# Run unit tests across all packages
pnpm run test

# Run tests in watch mode for active component development
pnpm --filter @repo/ui test --watch
```

---

## 3. Playwright Multi-Device E2E Matrix

Configured in `playwright.config.ts`, the E2E suite runs tests against an enterprise multi-device matrix:

| Project Profile                  | Emulated Device      | Viewport Dimensions | Focus Area                                                              |
| :------------------------------- | :------------------- | :------------------ | :---------------------------------------------------------------------- |
| **Desktop Chrome**               | Desktop Chrome       | `1280 x 720`        | Full sidebar navigation, wide virtual data tables, multi-column metrics |
| **Tablet**                       | iPad (Gen 7)         | `768 x 1024`        | Split columns, adaptive data views, touch drawers                       |
| **Mobile iPhone**                | iPhone 13            | `375 x 667`         | Mobile hamburger drawer, virtual card lists, 44px touch targets         |
| **Narrow Non-Responsive Stress** | Ultra-Compact Mobile | `320 x 568`         | Layout collapse prevention, horizontal table scrolling defense          |

---

## 4. E2E Test Suite Inventory

### 4.1 Authentication Flow (`e2e/auth-flow.spec.ts`)

- **Turnstile Enforcement**: Asserts that submitting credentials without completing the Cloudflare Turnstile challenge triggers a localized alert.
- **Successful Authentication**: Enters valid credentials, completes the Turnstile challenge, verifies session cookie creation, and asserts successful redirection to `/dashboard`.
- **Cross-Device Validation**: Runs across Desktop, Tablet, and Mobile to ensure form accessibility.

### 4.2 PWA & Web Worker Suite (`e2e/pwa-and-worker.spec.ts`)

- **Service Worker Lifecycle**: Asserts active registration of `sw.js` and caching of core resources.
- **Web Worker Threading**: Sends mock search payloads to `api.worker.ts`, verifying that the worker responds asynchronously without main-thread blocking.
- **Offline Resilience**: Simulates offline network state via Playwright browser context, asserting display of `OfflineStatusModal` and access to `offline.html`.

### 4.3 Responsive Navigation Suite (`e2e/responsive-navigation.spec.ts`)

- **Desktop**: Verifies that `<aside nav>` sidebar is visible and persistent.
- **Mobile/Tablet**: Verifies that the desktop sidebar is hidden, the hamburger menu button is accessible, and tapping it opens the slide-over navigation drawer.

### 4.4 Non-Responsive Stress Suite (`e2e/non-responsive-stress.spec.ts`)

- Forces browser viewport to `320px x 600px` and explicitly toggles "Table View" on `/customers`.
- Asserts that table cells do not destructively wrap or overlap.
- Asserts that horizontal scroll containers activate cleanly and the container defends a minimum width of at least `280px`.

---

## 5. Strict Type & Code Integrity Checks

To guarantee enterprise code quality, two static verification scripts run before any commit:

1. **Strict Type-Checking (`pnpm run check-types`)**:
   - Executes `turbo run check-types` invoking `tsc --noEmit` across every workspace package.
2. **No-Any-Unknown Guard (`pnpm run check-strict-types`)**:
   - Executes `node scripts/check-no-any-unknown.js`.
   - Scans the codebase for raw `any` or ambiguous `unknown` type annotations.

---

## 6. QA Command Reference

```bash
# Run all unit tests
pnpm run test

# Run all Playwright E2E tests (headless)
pnpm run test:e2e

# Run Playwright with visible browser window (headed mode)
pnpm run test:e2e:headed

# Run Playwright interactive UI workbench
pnpm run test:e2e:ui

# Debug Playwright tests step-by-step
pnpm run test:e2e:debug

# View HTML test execution reports
pnpm run test:e2e:report

# Clean up temporary test traces and videos
pnpm run test:clean
```
