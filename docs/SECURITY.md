# Enterprise Security Architecture & Compliance

This document specifies the security policies, cryptographic standards, network defense mechanisms, and compliance architectures implemented across the monorepo.

---

## 1. Threat Model & Security Posture

The application handles enterprise administration, customer records, employee directories, and financial action flows. The system defends against the following threat vectors:

- **Credential Stuffing & Weak Passwords**: Mitigated via OWASP ASVS 4.0 validation rules and multi-step MFA verification.
- **Automated Bots & Scraping**: Mitigated via Cloudflare Turnstile human verification challenges.
- **Cross-Site Scripting (XSS)**: Mitigated via strict Content-Security-Policy (CSP), React 19 JSX escaping, and HTTP-only cookies.
- **Cross-Site Request Forgery (CSRF)**: Mitigated via SameSite cookie isolation (`sameSite: "lax"`), cryptographically signed session tokens, and stateful form actions.
- **Clickjacking & UI Redressing**: Mitigated via `X-Frame-Options: DENY` and CSP `frame-ancestors 'none'`.
- **IP Spoofing & Geo-Fencing Bypass**: Mitigated via client/hybrid VPN, Proxy, and WebRTC leak detection (`vpn-detector.ts`).
- **Data Tampering & Secret Leakage**: Mitigated via mandatory runtime production secret verification.

---

## 2. OWASP ASVS 4.0 Password & Authentication Engine

Authentication security is implemented in `packages/ui/src/lib/owasp-password.ts` and consumed by `password-strength-indicator.tsx` and `auth-stepper.tsx`.

```mermaid
flowchart TD
    Input["User Password Input"] --> LengthCheck{"Length between<br/>10 and 128 chars?"}
    LengthCheck -- No --> Fail["Fail: Return Error"]
    LengthCheck -- Yes --> BlacklistCheck{"In Common Password<br/>Dictionary (10,000+ entries)?"}
    BlacklistCheck -- Yes --> Fail
    BlacklistCheck -- No --> EntropyChecks["Verify Character Diversity:<br/>- Uppercase (A-Z)<br/>- Lowercase (a-z)<br/>- Numbers (0-9)<br/>- Special Characters (!@#$%^&*)"]
    EntropyChecks --> ScoreCalc["Calculate Entropy Score (0-4)"]
    ScoreCalc --> Pass["Valid Password"]
```

### Password Specification Standards

- **Minimum Length**: 10 characters (exceeding traditional 8-character requirements).
- **Maximum Length**: 128 characters (preventing Long-String DoS hashing attacks).
- **Complexity Requirements**: At least one uppercase letter, one lowercase letter, one numeric digit, and one special symbol.
- **Dictionary Blacklist**: Immediate rejection of common passwords (`password123`, `admin123`, `qwerty`, sequential sequences).
- **Real-Time Visual Feedback**: The `password-strength-indicator` molecule provides live visual feedback on rule satisfaction without exposing cryptographic hashes.

---

## 3. HTTP Security Response Headers

All responses rendered by the server (`apps/admin/app/entry.server.tsx`) inject enterprise-grade HTTP security headers:

```typescript
// Header configuration in entry.server.tsx
headers.set(
  "Content-Security-Policy",
  [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
    "worker-src 'self' blob:",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    "connect-src 'self' https://challenges.cloudflare.com",
    "frame-src https://challenges.cloudflare.com",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "base-uri 'self'",
  ].join("; "),
);
headers.set("Cross-Origin-Opener-Policy", "same-origin");
headers.set("Cross-Origin-Embedder-Policy", "credentialless");
headers.set("X-Frame-Options", "DENY");
headers.set("X-Content-Type-Options", "nosniff");
headers.set("X-XSS-Protection", "1; mode=block");
headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
headers.set(
  "Permissions-Policy",
  "camera=(), microphone=(), geolocation=(), payment=()",
);
headers.set(
  "Strict-Transport-Security",
  "max-age=31536000; includeSubDomains; preload",
);
```

### Security Policy Rationales

1. **`worker-src 'self' blob:`**: Permits the execution of internal Web Workers (`api.worker.ts`) compiled via Vite as Blob URLs while blocking unauthorized third-party scripts.
2. **`Cross-Origin-Opener-Policy: same-origin`**: Isolates browsing contexts, preventing Spectre-class cross-origin attacks and window reference exploitation.
3. **`Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`**: Hardens the browser sandbox by disabling unnecessary device hardware APIs.
4. **`X-Frame-Options: DENY`**: Prohibits framing across all external and internal domains.

---

## 4. Session Security & Cookie Hardening

Session handling is implemented in `apps/admin/app/session.server.ts`:

- **Production Secret Validation**: In production mode (`NODE_ENV === "production"`), the server validates that `SESSION_SECRET` is defined, non-empty, and distinct from development defaults. If unconfigured, the process terminates immediately to prevent startup with default credentials.
- **Cookie Security Flags**:
  - `httpOnly: true`: Completely prevents JavaScript access to session cookies, mitigating session hijacking via XSS.
  - `sameSite: "lax"`: Restricts cookie delivery on cross-origin requests, blocking CSRF.
  - `secure: true`: Enforced in production, ensuring cookies are transmitted strictly over TLS/HTTPS.
  - `secrets: [SESSION_SECRET]`: Cookies are cryptographically signed using HMAC-SHA256.

---

## 5. Client & Hybrid VPN / Proxy Detection Engine

To protect against credential fraud, localized spoofing, and automated bot networks, `@repo/ui` incorporates a hybrid VPN and proxy detection utility (`packages/ui/src/lib/vpn-detector.ts`) connected to `VpnSecurityModal.tsx`:

```mermaid
sequenceDiagram
    autonumber
    actor User as Client Browser
    participant VPN as vpn-detector.ts
    participant WebRTC as RTCPeerConnection (Local ICE)
    participant Timezone as Intl.DateTimeFormat (Client OS)
    participant API as /api/security/network-check
    participant Modal as VpnSecurityModal.tsx

    User->>VPN: Initiate Session / Network Check
    VPN->>WebRTC: Generate Mock ICE Offer
    WebRTC-->>VPN: Candidate IP Leak Inspection
    VPN->>Timezone: Extract Local OS Timezone
    VPN->>API: Fetch Server Geolocation & IP Metadata
    API-->>VPN: IP Timezone, Org, ASN Type (Datacenter/Residential)
    alt Timezone Mismatch or Datacenter ASN or WebRTC Divergence
        VPN->>Modal: Trigger Alert: isVpn = true
        Modal->>User: Display Security Warning & Escalation
    else Legitimate Connection
        VPN-->>User: Proceed to Application
    end
```

### Detection Mechanisms

1. **Timezone Discrepancy Analysis**: Compares the browser's hardware timezone (`Intl.DateTimeFormat().resolvedOptions().timeZone`) against the geographic timezone mapped to the client's public IP address.
2. **WebRTC Local Candidate Inspection**: Queries the browser's WebRTC API (`RTCPeerConnection`) to detect internal tunnel interfaces (e.g., `10.x.x.x`, `172.16.x.x`) that diverge from the public transport route.
3. **Datacenter ASN & Proxy Flagging**: Detects known hosting provider IP ranges (AWS, DigitalOcean, Cloudflare Warp) often utilized by automated scrapers.
4. **Mock Testing Overrides**: For automated QA and Playwright E2E suites, supports `?vpn_test=true` URL query parameters and `AGY_MOCK_VPN_ACTIVE` localStorage keys to reliably test security modal escalation without requiring physical VPN tunnels.

---

## 6. Cloudflare Turnstile Bot Defense

Integrated via `packages/ui/src/molecules/cloudflare-turnstile.tsx`:

- Non-intrusive CAPTCHA alternative verifying human browser interaction without presenting user-degrading puzzles.
- Enforces token generation on the `/auth` route before form submission.
- Playwright E2E tests (`e2e/auth-flow.spec.ts`) verify that submission without Turnstile completion is blocked with a localized security alert.

---

## 7. Static Code Security & Type Integrity

The repository enforces zero type evasion via `scripts/check-no-any-unknown.js`:

- Prohibits the introduction of untyped `any` or ambiguous `unknown` casts in production source files.
- Executed on pre-push hooks (`scripts/install-git-hooks.js`) and in CI workflows.
- Ensures data crossing boundary layers (such as Web Worker messages and API responses) is strictly validated against TypeScript schemas.
