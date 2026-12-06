# Internationalization (i18n) Architecture

This document describes the tri-lingual localization engine, server-cookie synchronization, translation resource hierarchy, and non-Latin script typography considerations implemented across the monorepo.

---

## 1. Tri-Lingual Support Overview

The design system and applications natively support three languages:

| Language Code | Language          | Script     | Direction           | Default in Admin Portal |
| :------------ | :---------------- | :--------- | :------------------ | :---------------------- |
| **`en`**      | English           | Latin      | LTR (Left-to-Right) | Supported               |
| **`hi`**      | Hindi (हिन्दी)     | Devanagari | LTR (Left-to-Right) | Supported               |
| **`gu`**      | Gujarati (ગુજરાતી) | Gujarati   | LTR (Left-to-Right) | Default (`useAppStore`) |

---

## 2. Server & Client Synchronization Pipeline

To prevent hydration mismatches and eliminate content flashing on initial page load, the internationalization pipeline synchronizes state between HTTP cookies, server-side loaders, and client-side stores:

```mermaid
sequenceDiagram
    autonumber
    actor User as Client Browser
    participant UI as LanguageDropdown / LanguageSwitcher
    participant Store as useAppStore (Zustand)
    participant API as /api/set-language (Action)
    participant Cookie as i18next Cookie
    participant SSR as Remix Loader (i18next.server.ts)

    User->>UI: Selects Language (e.g., "Hindi")
    UI->>Store: setLanguage("hi")
    UI->>API: fetch POST /api/set-language { lng: "hi" }
    API->>Cookie: Set-Cookie: i18next=hi; Path=/; SameSite=Lax
    API-->>UI: 200 OK
    Note over User,Cookie: Subsequent page reloads or navigations:
    User->>SSR: GET /dashboard (with Cookie: i18next=hi)
    SSR->>Cookie: Read "i18next" cookie
    SSR-->>User: Server-renders pre-translated Hindi HTML
    Note over User: Zero text flash, zero hydration mismatch
```

### Key Components

1. **Server Detection (`apps/admin/app/i18next.server.ts`)**:
   - Uses `remix-i18next` to parse the incoming request's `i18next` cookie or falls back to `Accept-Language` headers.
2. **Persistent Language Endpoint (`apps/admin/app/routes/api.set-language.ts`)**:
   - A lightweight Remix resource route accepting a JSON POST payload `{ lng: "en" | "hi" | "gu" }` and responding with an updated `Set-Cookie` header.
3. **Client-Side Zustand Store (`packages/ui/src/stores/useAppStore.ts`)**:
   - Stores the active language and persists it in `localStorage` so client-side state transitions remain instantaneous.

---

## 3. Translation Resource Topology

Translation strings are organized by language in modular JSON resource catalogs:

```
apps/admin/app/locales/
├── resources.ts                  # Central translation bundle aggregator
├── en/
│   └── common.json               # English translations
├── hi/
│   └── common.json               # Hindi translations
└── gu/
    └── common.json               # Gujarati translations
```

### Translation Key Structure (`common.json`)

```json
{
  "nav": {
    "dashboard": "Dashboard",
    "customers": "Customers",
    "employees": "Employees",
    "leads": "Leads",
    "settings": "Settings"
  },
  "auth": {
    "title": "Enterprise Portal Login",
    "mobileNumber": "Mobile Number",
    "password": "Password",
    "verifyHuman": "Verify you are human",
    "signIn": "Sign In"
  },
  "actions": {
    "save": "Save",
    "cancel": "Cancel",
    "delete": "Delete",
    "export": "Export"
  }
}
```

---

## 4. Typography & Non-Latin Script Layout Defense

Non-Latin scripts (Devanagari for Hindi and Gujarati script) have unique vertical metrics, character heights, and vowel modifier ligatures (matras) that can cause layout clipping if not properly handled:

1. **Vertical Clipping Defense**:
   - Standard Latin inputs often use tight line heights (`leading-none` or `leading-tight`). For Devanagari and Gujarati, input elements enforce a minimum padding and `leading-normal` to ensure upper and lower diacritics are never clipped by the bounding box.
2. **Font Stack Integration**:
   - Typography uses the variable font **Geist** (`GeistVF.woff`) with system font fallbacks (`system-ui`, `Segoe UI`, `Noto Sans Devanagari`, `Shruti` for Gujarati) ensuring native, high-legibility rendering across Windows, macOS, Android, and iOS.
3. **Text Reflow & Truncation**:
   - Translated text in Hindi and Gujarati is frequently 20% to 35% longer than English equivalents.
   - All atomic badges and button labels employ container query responsive truncation (`truncate` combined with `@container` width rules) to prevent unexpected line wraps from breaking button alignment.
