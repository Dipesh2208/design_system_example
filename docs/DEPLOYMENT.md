# Deployment & Release Engineering

This document outlines the build pipeline, runtime environment variable matrices, multi-environment promotion strategy, and production server operations.

---

## 1. Build Pipeline & Artifact Architecture

All workspace builds are orchestrated via **Turborepo** with concurrency safeguards:

```bash
# Build all packages and applications for production
pnpm run build
```

```mermaid
flowchart TD
    BuildTrigger["pnpm run build (turbo run build --concurrency=2)"]
    BuildTrigger --> SharedBuild["1. Topological Build: packages/* (@repo/ui)"]
    SharedBuild --> AdminBuild["2. apps/admin: remix vite:build"]
    SharedBuild --> WebBuild["3. apps/web: remix vite:build"]
    SharedBuild --> DocsBuild["4. apps/docs: vite build"]

    AdminBuild --> AdminArtifacts["apps/admin/build/<br/>├── client/ (Static Assets, PWA, CSS)<br/>└── server/index.js (SSR Node Bundle)"]
    WebBuild --> WebArtifacts["apps/web/build/<br/>├── client/<br/>└── server/index.js"]
    DocsBuild --> DocsArtifacts["apps/docs/dist/ (Static SPA HTML/JS)"]
```

---

## 2. Environment Variables & Runtime Matrix

The application strictly validates runtime configuration during startup.

| Variable                        | Description                               | Required in Dev        | Required in Production | Default / Sample                   |
| :------------------------------ | :---------------------------------------- | :--------------------- | :--------------------- | :--------------------------------- |
| **`NODE_ENV`**                  | Node execution mode                       | No                     | **Yes**                | `"production"`                     |
| **`SESSION_SECRET`**            | Cryptographic key for HMAC cookie signing | No (uses dev fallback) | **Yes (STRICT)**       | Minimum 32-character random string |
| **`PORT`**                      | HTTP listener port                        | No (defaults to 3002)  | Optional               | `3002` (admin), `3000` (web)       |
| **`VITE_CF_TURNSTILE_SITEKEY`** | Cloudflare Turnstile public challenge key | No (uses mock)         | Optional               | `0x4AAAAAA...`                     |

> [!CRITICAL]
> **Production Boot Protection**: If `NODE_ENV === "production"` and `SESSION_SECRET` is unset or matches development defaults, `apps/admin/app/session.server.ts` will intentionally throw an error and terminate the process. Never deploy without setting a strong, cryptographically generated `SESSION_SECRET`.

---

## 3. Production Server Operations

The Remix applications compile to standard Node.js server bundles and are executed via `@remix-run/serve`:

### Running Admin Portal in Production

```bash
cd apps/admin
NODE_ENV=production PORT=3002 SESSION_SECRET=c3VwZXJzZWNyZXRrZXkyMDI2ZXhhbXBsZQ== remix-serve ./build/server/index.js
```

### Process Management with PM2 / Systemd

For production VM or bare-metal deployments:

```json
{
  "apps": [
    {
      "name": "enterprise-admin-portal",
      "script": "remix-serve",
      "args": "./build/server/index.js",
      "cwd": "apps/admin",
      "instances": "max",
      "exec_mode": "cluster",
      "env_production": {
        "NODE_ENV": "production",
        "PORT": 3002
      }
    }
  ]
}
```

---

## 4. Health Heartbeats & Uptime Monitoring

The admin portal provides an unauthenticated, zero-overhead health check endpoint:

- **Endpoint**: `GET /api/health`
- **Response**:
  ```json
  {
    "status": "healthy",
    "uptime": 14208.5,
    "timestamp": "2026-11-28T16:30:00.000Z"
  }
  ```
- **Use Case**: Used by load balancers (AWS ALB, Cloudflare, Kubernetes liveness probes) to verify process viability without incurring database or session overhead.

---

## 5. Multi-Environment Promotion Pipeline

Releases follow the Blue/Green promotion architecture:

1. **`dev` (Local Testing & Development)**:
   - Automated CI runs type checking, linting, and unit tests on every pull request.
2. **`beta` (Blue Staging Environment)**:
   - Deployed on staging clusters.
   - Executes the full Playwright E2E multi-device matrix (`pnpm run test:e2e`).
   - Verifies Service Worker offline capabilities and Web Worker responsiveness.
3. **`production` (Green Live Environment)**:
   - High-availability cluster serving live traffic.
   - Deployed using rolling or canary updates with immediate rollback capability.
