# Enterprise Admin Portal (`apps/admin`)

The `apps/admin` application is a production-grade enterprise administration portal engineered with **Remix v2**, **Vite v8**, **React 19**, **Tailwind CSS v4**, and the shared `@repo/ui` atomic design system.

---

## 🏗️ Architecture & Route Map

The application runs on port `3002` (in dev and E2E) and is structured around Remix file-based routing:

```mermaid
graph TD
    Root["app/root.tsx (Shell, 6-Theme Sync, i18n Context, PWA)"]
    Root --> Auth["/auth (SSO Login, Turnstile, OWASP Password)"]
    Root --> Signup["/signup (Registration Stepper)"]
    Root --> Forgot["/forgot-password (Password Recovery)"]
    Root --> Dashboard["/dashboard (Streaming Metrics, Analytics, defer)"]
    Root --> Customers["/customers (Virtualized Table, Add Drawer, Profile Drawer)"]
    Root --> Employees["/employees (Staff Directory, Add Staff Drawer)"]
    Root --> Leads["/leads (Lead Lifecycle & Pipeline Tracking)"]
    Root --> API_Health["/api/health (Uptime Monitoring)"]
    Root --> API_Lang["/api/set-language (Cookie Persistence)"]
    Root --> API_Net["/api/security/network-check (VPN & IP Diagnostics)"]
```

### Route Inventory

- **`/auth`**: Enterprise authentication flow with signed HTTP session cookies, Cloudflare Turnstile human challenge, and OWASP ASVS 4.0 validation.
- **`/signup`**: User registration onboarding stepper.
- **`/forgot-password`**: Password reset recovery flow.
- **`/dashboard`**: Executive dashboard leveraging React 19 Streaming SSR (`defer()`) to stream heavy analytical charts asynchronously via `<Suspense>`.
- **`/customers`**: Virtualized data grid of 10,000+ customer records powered by `AppVirtualTable` with `AddCustomerDrawer` and `CustomerProfileSidebar`.
- **`/employees`**: Virtualized directory of corporate staff with role filters and `AddEmployeeDrawer`.
- **`/leads`**: Pipeline lead stage tracker.
- **`/api/health`**: Lightweight health check returning process uptime and server timestamp.
- **`/api/set-language`**: REST endpoint persisting language preferences in the `i18next` cookie.
- **`/api/security/network-check`**: Server-side IP and ASN inspector assisting client-side VPN detection.

---

## 🔒 Security Hardening Policies

The admin portal incorporates enterprise defense-in-depth security:

1. **HTTP Security Response Headers (`entry.server.tsx`)**:
   - Injected into every SSR response: `Content-Security-Policy (CSP)`, `Cross-Origin-Opener-Policy: same-origin`, `Strict-Transport-Security (HSTS)`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`.
2. **Session Cookie Hardening (`session.server.ts`)**:
   - `httpOnly: true` (blocks XSS access), `sameSite: "lax"` (mitigates CSRF), `secure: true` in production.
   - Cryptographically signed with HMAC-SHA256 secret keys.
   - Enforces strict startup validation: aborts process if `SESSION_SECRET` is unset in production.
3. **Turnstile Bot Defense**:
   - Rejects unverified form submissions with clear security alerts.
4. **VPN & Timezone Mismatch Detection**:
   - Alerts users connecting through unauthorized proxies or datacenter networks via `VpnSecurityModal`.

---

## ⚡ Performance & Background Web Workers

1. **DOM Virtualization**:
   - Uses `@tanstack/react-virtual` in `/customers` and `/employees` to maintain steady 60 FPS scrolling and minimal memory consumption across large datasets.
2. **Background Web Worker (`app/workers/api.worker.ts`)**:
   - Runs in a background browser thread off the main UI loop.
   - Offloads multi-field fuzzy search indexing, data filtering, and periodic health polling.
   - Managed via `apiWorkerClient.ts` and the `useApiWorker()` React hook.
3. **Progressive Web App (PWA)**:
   - Service Worker (`sw.js`) and web manifest (`manifest.webmanifest`).
   - Offline fallback page (`offline.html`) and real-time network loss detection (`OfflineStatusModal`).

---

## 🧪 Verification & Commands

```bash
# Start development server on port 3002
pnpm --filter admin dev --port 3002

# Run TypeScript type check
pnpm --filter admin run check-types

# Run ESLint validation
pnpm --filter admin run lint

# Build production bundle
pnpm --filter admin run build

# Run Playwright E2E tests targeting Admin Portal
pnpm run test:e2e
```
