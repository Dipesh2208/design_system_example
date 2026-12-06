# Atomic Design System Rulebook & Principles

This document defines the formal engineering principles, component hierarchy, dependency contracts, and boundary rules governing `@repo/ui` and all consumer applications in the monorepo.

---

## 1. Core Philosophy & Brad Frost Adaptation

The design system implements Brad Frost's **Atomic Design Methodology**, extended for enterprise React 19, TypeScript 7, and Tailwind CSS v4.

```mermaid
flowchart LR
    Atoms["Atoms<br/>(Pure Primitives)"] --> Molecules["Molecules<br/>(Compound Units)"]
    Molecules --> Organisms["Organisms<br/>(Functional Modules)"]
    Organisms --> Templates["Templates<br/>(Wireframes & Layouts)"]
    Templates --> Pages["Pages<br/>(Concrete Application Routes)"]
```

### Hierarchy Breakdown

| Tier             | Definition                                                                | Examples in `@repo/ui`                                                                                                                                                                     | Allowed Imports                                                              | Forbidden Imports                         |
| :--------------- | :------------------------------------------------------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------- | :---------------------------------------- |
| **1. Atoms**     | Indivisible UI building blocks. Pure, stateless, theme-driven.            | `AppBadge`, `AppButton`, `AppDropdown`, `AppInput`, `AppSpinner`                                                                                                                           | `utils.ts`, `clsx`, `cva`, Radix primitives                                  | Molecules, Organisms, Stores, App Routes  |
| **2. Molecules** | Combinations of 2+ atoms functioning as a single unit.                    | `ButtonGroup`, `cloudflare-turnstile`, `ContainerBreakpointBadge`, `FormFieldAction`, `LanguageDropdown`, `otp-input`, `password-strength-indicator`, `PaymentActionCard`, `ThemeDropdown` | Atoms, other Molecules, `utils.ts`, pure security helpers                    | Organisms, Stores, App Routes             |
| **3. Organisms** | Complex, self-contained functional UI modules.                            | `AppAdminLayout`, `AppAdaptiveDataView`, `AppVirtualTable`, `AppVirtualCardList`, `AddCustomerDrawer`, `VpnSecurityModal`, `auth-stepper`                                                  | Atoms, Molecules, other Organisms, Zustand stores, `@tanstack/react-virtual` | App Route Loaders/Actions                 |
| **4. Templates** | Page-level layout wireframes defining grid structure and slot regions.    | Layout shells (`AppAdminLayout` slots, header/aside/main layout containers)                                                                                                                | Organisms, Molecules, Atoms                                                  | Data fetching endpoints, server-only code |
| **5. Pages**     | Route-level implementations binding templates and organisms to live data. | `apps/admin/app/routes/customers.tsx`, `apps/web/app/routes/_index.tsx`                                                                                                                    | Any shared package, server loaders, actions, API clients                     | None (Terminal consumer)                  |

---

## 2. Architectural Boundaries & Import Rules

To prevent circular dependencies and maintain clean layer separation, the following import rules are enforced:

```mermaid
flowchart TD
    subgraph ForbiddenFlow ["STRICTLY FORBIDDEN"]
        A_Bad["Atoms"] -.x|Cannot import| M_Bad["Molecules / Organisms"]
        M_Bad2["Molecules"] -.x|Cannot import| O_Bad["Organisms"]
        All_Bad["UI Package"] -.x|Cannot import| App_Bad["apps/admin or apps/web"]
    end

    subgraph AllowedFlow ["STRICTLY ENFORCED"]
        Atom["Atoms"] --> Mol["Molecules"]
        Mol --> Org["Organisms"]
        Org --> Page["Application Pages (apps/*)"]
    end
```

### Mandatory Rules

1. **Atoms Must Be Pure & Stateless**:
   - Atoms MUST NOT import Zustand stores (`useAppStore`), context providers, or asynchronous API callers.
   - Atoms accept all data via typed props and emit changes via callback handlers (`onChange`, `onClick`).
2. **Molecules Are Controlled or Self-Contained**:
   - Molecules manage only localized transient interaction state (e.g. OTP active input focus, password visibility toggle).
   - Any external state (e.g. active language or theme) must be passed down from an organism or template as props.
3. **Organisms Manage Workflows**:
   - Organisms are permitted to connect to global stores (e.g., `useAppStore` for sidebar collapse or theme changes).
   - Organisms must provide sensible defaults so they remain testable in isolation without a full application runtime.
4. **No Direct DOM Manipulation**:
   - All styling must be driven by Tailwind CSS utility classes and CSS variable tokens. Do not write inline `style={{ ... }}` unless calculating dynamic pixel offsets for virtualized scrolling.

---

## 3. Styling & Variant Architecture

Every atom and molecule utilizes **Class Variance Authority (`cva`)** combined with `tailwind-merge` and `clsx` via `cn()`:

```typescript
// Example: Atom Variant Specification (AppButton.tsx)
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-sm",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        xs: "h-7 px-2 text-xs",
        sm: "h-8 px-3 text-xs",
        md: "h-9 px-4 text-sm",
        lg: "h-10 px-5 text-base",
        xl: "h-12 px-6 text-lg",
        icon: "h-9 w-9",
      },
      touchTarget: {
        true: "min-h-[44px] min-w-[44px]",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      touchTarget: false,
    },
  },
);
```

### Design Token Rules

- **Semantic Colors Only**: Use `bg-primary`, `text-foreground`, `border-border`, `bg-muted`. NEVER hardcode hexadecimal values (e.g., `#1e293b`).
- **Dynamic Theming Support**: All semantic colors resolve to CSS variables (`--primary`, `--background`) declared in `globals.css` and altered by the `[data-theme]` attribute.

---

## 4. Container Query Responsiveness at Every Level

Traditional responsive designs break when a component is moved into a sidebar or narrow column. In `@repo/ui`, responsiveness is built on **Tailwind CSS v4 Container Queries**:

```html
<!-- Parent defines container context -->
<div class="@container">
  <!-- Child adapts to container width, NOT viewport width -->
  <div
    class="flex flex-col @md:flex-row @md:items-center justify-between gap-3"
  >
    <div class="text-xs @sm:text-sm @lg:text-base font-semibold">
      Adaptive Title
    </div>
    <div class="w-full @md:w-auto">
      <AppButton className="w-full @md:w-auto">Action</AppButton>
    </div>
  </div>
</div>
```

### Breakpoint Matrix for Components

- **`@3xs` (16rem / 256px)**: Collapsed sidebar / mini card mode. Labels truncate, full-width buttons, 44px minimum touch targets.
- **`@xs` (20rem / 320px)**: Compact mobile container. Form actions stack vertically.
- **`@md` (28rem / 448px)**: Tablet / split-pane mode. Actions inline, secondary details visible.
- **`@2xl` (42rem / 672px)**: Desktop container. Full table columns displayed, drawer actions expand.
- **`@5xl` (64rem / 1024px)**: Ultra-wide layout. Grid switches to multi-column analytical views.

---

## 5. Accessibility (WCAG 2.1 AA) Standards

Every component in the atomic hierarchy must satisfy the following accessibility criteria:

1. **Keyboard Operability**:
   - All interactive atoms (`AppButton`, `AppDropdown`, `AppInput`) must be fully navigable via `Tab`, `Enter`, `Space`, and Arrow keys.
   - Modals and drawers (`AppSettingsModal`, `AddCustomerDrawer`) must trap focus inside the container while active and return focus to the trigger element upon dismissal.
2. **Screen Reader Semantics**:
   - Icon-only buttons must supply an explicit `aria-label`.
   - Loading states (`AppSpinner`) must include `role="status"` and accessible text: `<span class="sr-only">Loading...</span>`.
   - Error messages must be linked to form fields via `aria-describedby`.
3. **Touch Targets**:
   - Mobile interactive elements must satisfy the 44x44px minimum clickable area (`touchTarget: true` in `AppButton`).
4. **Color Contrast**:
   - Normal text must achieve a minimum contrast ratio of 4.5:1 against the background across all 6 themes.
   - Large text (>=18pt or >=14pt bold) must achieve a minimum ratio of 3:1.

---

## 6. Component Creation & Verification Checklist

When adding a new component to `@repo/ui`:

- [ ] Placed in the correct atomic directory (`atoms/`, `molecules/`, or `organisms/`).
- [ ] Exported in the tier's `index.ts` file and configured in `packages/ui/package.json` `exports`.
- [ ] Uses `cva()` and `cn()` for variants and className merging.
- [ ] Consumes only semantic design tokens (`bg-primary`, `text-muted-foreground`), no hardcoded colors.
- [ ] Adapts gracefully across container query breakpoints (`@container`, `@sm:`, `@md:`).
- [ ] ARIA attributes and keyboard navigation fully implemented.
- [ ] Zero TypeScript errors under `tsc --noEmit` and no unvetted `any` or `unknown` types.
- [ ] Accompanied by a unit test in `__tests__/` asserting rendering, variants, and accessibility attributes.
