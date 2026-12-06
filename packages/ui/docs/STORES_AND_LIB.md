# Stores & Utilities Reference (`@repo/ui/stores` & `@repo/ui/lib`)

This document details the state management interfaces, security verification algorithms, VPN detection heuristics, and utility functions located in `@repo/ui`.

---

## 1. Global Client Store: `useAppStore`

Located at `packages/ui/src/stores/useAppStore.ts`.

Implemented via **Zustand** with `persist` middleware targeting `localStorage`, ensuring UI preferences persist across page reloads and browser sessions.

### State Interface (`AppState`)

```typescript
export type ThemeType =
  | "dark"
  | "light"
  | "rose-red"
  | "azure-blue"
  | "magenta-violet"
  | "cyan-orange";

export type LanguageType = "gu" | "en" | "hi";

export interface AppState {
  // Theme Engine
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;

  // Internationalization Engine
  language: LanguageType;
  setLanguage: (language: LanguageType) => void;

  // Sidebar Layout Navigation
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;

  // Viewport Container Width Mode (Boxed vs Edge-to-Edge)
  isContentFullWidth: boolean;
  toggleContentFullWidth: () => void;
  setContentFullWidth: (fullWidth: boolean) => void;

  // Full-Height Canvas Mode (Minimizes header margins for maximum data visibility)
  isBrowserFullHeight: boolean;
  toggleBrowserFullHeight: () => void;
  setBrowserFullHeight: (fullHeight: boolean) => void;

  // Hydration Verification Flag
  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
}
```

### Key Architectural Behaviors

1. **DOM Attribute Synchronization**: Calling `setTheme(theme)` immediately sets `document.documentElement.setAttribute("data-theme", theme)`, ensuring instant CSS token updates without waiting for React re-render cascades.
2. **Hydration Protection**: Exposes `_hasHydrated` so components utilizing persistent client state can render clean fallback placeholders during SSR to eliminate hydration mismatch errors.

---

## 2. OWASP ASVS 4.0 Password Security: `owasp-password.ts`

Located at `packages/ui/src/lib/owasp-password.ts`.

Implements password complexity scoring and blacklist verification adhering to the OWASP Application Security Verification Standard (ASVS 4.0).

### Validation Interface

```typescript
export interface PasswordRuleResult {
  valid: boolean;
  score: number; // 0 to 4
  rules: {
    minLength: boolean; // 10 to 128 characters
    hasUppercase: boolean; // [A-Z]
    hasLowercase: boolean; // [a-z]
    hasNumber: boolean; // [0-9]
    hasSpecialChar: boolean; // [!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]
    notCommon: boolean; // Rejects common dictionary passwords
  };
  errors: string[];
}
```

### Evaluation Algorithm

- **Minimum Length**: 10 characters (rejects short passwords susceptible to brute force).
- **Maximum Length**: 128 characters (guards against hashing DoS attacks).
- **Dictionary Blacklist**: Checks against a curated list of common breached passwords (`COMMON_PASSWORDS`).
- **Scoring**: Calculates an entropy score from 0 (very weak) to 4 (enterprise secure).

---

## 3. Client & Hybrid VPN / Proxy Detector: `vpn-detector.ts`

Located at `packages/ui/src/lib/vpn-detector.ts`.

Detects potential VPN tunnels, proxy relays, and datacenter IP addresses through multi-layer browser heuristics and WebRTC inspection.

### Security Status Model

```typescript
export interface VpnSecurityStatus {
  isVpn: boolean;
  isProxy?: boolean;
  isTor?: boolean;
  isDatacenter?: boolean;
  ip?: string;
  isp?: string;
  country?: string;
  city?: string;
  ipTimezone?: string;
  clientTimezone?: string;
  deviceType: "mobile" | "tablet" | "desktop";
  reason?: string;
  timestamp: number;
}
```

### Heuristic Engines

1. **Device Type Detection (`detectDeviceType`)**: Analyzes the browser user agent to classify the host as a `mobile`, `tablet`, or `desktop` device.
2. **Timezone Discrepancy (`getClientTimezone`)**: Compares the local system clock timezone (resolved via `Intl.DateTimeFormat`) against the geographical timezone reported by the IP geolocation endpoint. A mismatch indicates an active VPN route.
3. **WebRTC Candidate Leak Inspection**: Uses `RTCPeerConnection` to detect private tunnel adapter interfaces (e.g., `10.x.x.x` or `172.16.x.x`).
4. **Mock Override Engine (`getMockVpnOverride`)**:
   - Checks URL parameter `?vpn_test=true` or `?vpn_test=1`.
   - Checks `localStorage` key `AGY_MOCK_VPN_ACTIVE`.
   - Allows QA engineers and Playwright automation to simulate VPN escalations reliably in continuous integration environments.

---

## 4. Mock Authentication Store: `mock-auth-store.ts`

Located at `packages/ui/src/lib/mock-auth-store.ts`.

Provides in-memory session credentials and role-based access control (RBAC) definitions for demo testing:

- **Roles**: `admin`, `manager`, `analyst`.
- **Default Test Identity**: `admin@enterprise.local` with full administrative privileges.

---

## 5. ClassName Merging Utility: `utils.ts`

Located at `packages/ui/src/lib/utils.ts`.

```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
```

Combines conditional CSS classes via `clsx` and eliminates conflicting Tailwind utility classes via `tailwind-merge`.
