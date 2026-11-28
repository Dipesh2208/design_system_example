# Playwright Multi-Device E2E Test Suite (`e2e`)

This directory contains the automated end-to-end (E2E) integration and regression test suites executed via **Playwright**.

---

## 📱 Device Testing Matrix

The suite runs tests against four distinct device profiles defined in `playwright.config.ts`:

```
┌────────────────────────────────────────────────────────┐
│  Desktop Chrome (1280 x 720)                           │
│  - Persistent sidebar, wide virtual tables             │
└────────────────────────────────────────────────────────┘
            │
            ▼
┌──────────────────────────────────────┐
│  Tablet iPad Gen 7 (768 x 1024)      │
│  - Adaptive card views, touch sheets │
└──────────────────────────────────────┘
            │
            ▼
┌─────────────────────────┐
│  iPhone 13 (375 x 667)  │
│  - Mobile drawer menu   │
│  - 44px touch targets   │
└─────────────────────────┘
            │
            ▼
┌──────────────────┐
│  Narrow Stress   │
│  (320 x 568)     │
│  - Anti-collapse │
└──────────────────┘
```

---

## 🧪 Test Suite Inventory

### 1. `auth-flow.spec.ts`

- Verifies that form submission is blocked when Cloudflare Turnstile verification is omitted.
- Enters valid login credentials (`9876543210` / `Admin@2026!Secure`), completes the Turnstile challenge, and verifies successful session redirection to `/dashboard`.
- Executes across Desktop, Tablet, and Mobile devices.

### 2. `pwa-and-worker.spec.ts`

- Asserts successful Service Worker registration (`sw.js`).
- Tests asynchronous message passing with `api.worker.ts` off the main thread.
- Simulates network disconnection to verify `OfflineStatusModal` and access to `offline.html`.

### 3. `responsive-navigation.spec.ts`

- Tests desktop navigation visibility (`aside nav`).
- Tests mobile/tablet hamburger button interactions, verifying that the slide-over drawer opens, traps focus, and dismisses cleanly.

### 4. `non-responsive-stress.spec.ts`

- Forces the browser viewport to `320px x 600px` and forces Table Mode on `/customers`.
- Asserts that horizontal scroll containers activate cleanly and the layout container defends a minimum width of at least `280px` without destructive cell collapse.

### 5. `auth-helper.ts`

- Reusable authentication utility function (`loginAsAdmin`) that clears cookies, submits credentials, completes Turnstile, and waits for session establishment.

---

## 🛠️ Execution Commands

```bash
# Run full E2E test suite (headless)
pnpm run test:e2e

# Run tests with visible browser window (headed mode)
pnpm run test:e2e:headed

# Run tests with slow-motion delay (e.g., 250ms per step to visibly watch clicks)
SLOWMO=250 pnpm run test:e2e:headed

# Run interactive Playwright UI workbench
pnpm run test:e2e:ui

# Debug tests step-by-step with Playwright Inspector
pnpm run test:e2e:debug

# View last generated HTML execution report
pnpm run test:e2e:report

# Clean up residual test screenshots, videos, and trace files
pnpm run test:clean
```

---

## 🛡️ Port Protection & Pre-Execution Lifecycle

Before starting tests, the test runner executes `node scripts/ensure-port-free.js 3002`. This utility verifies that port `3002` is completely free, terminating any orphaned Node processes from previous runs to eliminate `EADDRINUSE` port collisions.
