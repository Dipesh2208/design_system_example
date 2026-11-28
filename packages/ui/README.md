# Pure Atomic Design System (`@repo/ui`)

`@repo/ui` is the central design system package powering the applications in this monorepo. It implements Brad Frost's **Atomic Design Methodology**, structured with pure stateless primitives, container-query-aware molecules, enterprise organisms, Zustand stores, and security utilities.

---

## 📦 Package Overview

- **Name**: `@repo/ui`
- **Framework**: React 19, TypeScript 7, Tailwind CSS v4, Class Variance Authority (`cva`)
- **Virtualization**: `@tanstack/react-virtual`
- **Icons**: `lucide-react`
- **State Engine**: `zustand` (with `persist` middleware)
- **Zero Coupling**: Never imports from consuming applications (`apps/admin`, `apps/web`).

---

## 🚀 Subpath Export Map

The package exports clean subpaths defined in `package.json`:

```typescript
// Atoms (Pure Primitives)
import { AppButton } from "@repo/ui/atoms/AppButton";
import { AppBadge } from "@repo/ui/atoms/AppBadge";
import { AppInput } from "@repo/ui/atoms/AppInput";
import { AppDropdown } from "@repo/ui/atoms/AppDropdown";
import { AppSpinner } from "@repo/ui/atoms/AppSpinner";

// Molecules (Compound Units)
import { ButtonGroup } from "@repo/ui/molecules/ButtonGroup";
import { FormFieldAction } from "@repo/ui/molecules/FormFieldAction";
import { PaymentActionCard } from "@repo/ui/molecules/PaymentActionCard";
import { ContainerBreakpointBadge } from "@repo/ui/molecules/ContainerBreakpointBadge";
import { LanguageDropdown } from "@repo/ui/molecules/LanguageDropdown";
import { ThemeDropdown } from "@repo/ui/molecules/ThemeDropdown";
import { CloudflareTurnstile } from "@repo/ui/molecules/cloudflare-turnstile";
import { OtpInput } from "@repo/ui/molecules/otp-input";
import { PasswordStrengthIndicator } from "@repo/ui/molecules/password-strength-indicator";

// Organisms (Complex Functional Modules)
import { AppAdminLayout } from "@repo/ui/organisms/AppAdminLayout";
import { AppAdaptiveDataView } from "@repo/ui/organisms/AppAdaptiveDataView";
import { AppVirtualTable } from "@repo/ui/organisms/AppVirtualTable";
import { AppVirtualCardList } from "@repo/ui/organisms/AppVirtualCardList";
import { AddCustomerDrawer } from "@repo/ui/organisms/AddCustomerDrawer";
import { AddEmployeeDrawer } from "@repo/ui/organisms/AddEmployeeDrawer";
import { CustomerProfileSidebar } from "@repo/ui/organisms/CustomerProfileSidebar";
import { EmployeeProfileSidebar } from "@repo/ui/organisms/EmployeeProfileSidebar";
import { AppSettingsModal } from "@repo/ui/organisms/AppSettingsModal";
import { OfflineStatusModal } from "@repo/ui/organisms/OfflineStatusModal";
import { VpnSecurityModal } from "@repo/ui/organisms/VpnSecurityModal";
import { AuthStepper } from "@repo/ui/organisms/auth-stepper";

// Stores & Utilities
import { useAppStore } from "@repo/ui/stores/useAppStore";
import { validateOwaspPassword } from "@repo/ui/lib/owasp-password";
import { detectVpnSecurity } from "@repo/ui/lib/vpn-detector";
import { cn } from "@repo/ui/lib/utils";
```

---

## 📚 Component Catalog Documentation

For exhaustive props tables, variants, accessibility attributes, and live usage examples, refer to the dedicated catalogs:

| Documentation Catalog                             | Description                                                                                                                                                                                                                                                                      |
| :------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Atoms Catalog](docs/ATOMS.md)**                | `AppBadge`, `AppButton`, `AppDropdown`, `AppInput`, `AppSpinner`, base primitives                                                                                                                                                                                                |
| **[Molecules Catalog](docs/MOLECULES.md)**        | `ButtonGroup`, `cloudflare-turnstile`, `ContainerBreakpointBadge`, `FormFieldAction`, `LanguageDropdown`, `otp-input`, `password-strength-indicator`, `PaymentActionCard`, `ThemeDropdown`                                                                                       |
| **[Organisms Catalog](docs/ORGANISMS.md)**        | `AppAdminLayout`, `AppAdaptiveDataView`, `AppVirtualTable`, `AppVirtualCardList`, `AddCustomerDrawer`, `AddEmployeeDrawer`, `CustomerProfileSidebar`, `EmployeeProfileSidebar`, `AppSettingsModal`, `OfflineStatusModal`, `VpnSecurityModal`, `auth-stepper`, Dropdown Organisms |
| **[Stores & Libs Guide](docs/STORES_AND_LIB.md)** | `useAppStore`, `owasp-password`, `vpn-detector`, `mock-auth-store`, `utils`                                                                                                                                                                                                      |

---

## 🛠️ Development & Testing

```bash
# Lint the UI package
pnpm --filter @repo/ui run lint

# Type-check the UI package
pnpm --filter @repo/ui run check-types

# Run Vitest unit tests
pnpm --filter @repo/ui run test
```
