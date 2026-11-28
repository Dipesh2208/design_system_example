# Atoms Component Catalog (`@repo/ui/atoms`)

Atoms are the lowest-level indivisible building blocks in the design system. They are **100% pure, stateless presentational components** that contain zero business logic, zero asynchronous side effects, and zero imports from higher tiers (molecules, organisms, or stores).

---

## 1. `AppButton`

An accessible, container-query-responsive button primitive built with Class Variance Authority (`cva`) and Radix Slot polymorphism.

### Key Capabilities

- **Touch Target Enforcement**: Satisfies WCAG 2.1 Level AAA Criterion 2.5.5 with minimum 44x44px touch targets across all mobile sizes.
- **Responsive Icon Layout**:
  - Compact containers (`<@xs` / mobile): Stacks icon centrally above text.
  - Standard containers (`@xs+` / desktop): Aligns icon and text horizontally in one row.
- **Asynchronous Shielding**: Built-in `isLoading` state replacing left icons with `AppSpinner` and preventing double-submits.
- **Polymorphism**: Supports `asChild` to wrap custom router links (e.g., Remix `<Link>` or standard `<a>`).

### Props Specification

| Prop            | Type                                                                             | Default        | Description                                                                     |
| :-------------- | :------------------------------------------------------------------------------- | :------------- | :------------------------------------------------------------------------------ |
| `variant`       | `"primary" \| "payment" \| "secondary" \| "outline" \| "ghost" \| "destructive"` | `"primary"`    | Visual style variant using semantic theme tokens                                |
| `size`          | `"sm" \| "md" \| "lg" \| "icon"`                                                 | `"md"`         | Button height and padding (`sm`: 44px, `md`: 44px, `lg`: 48px, `icon`: 44x44px) |
| `iconLayout`    | `"inline" \| "stacked" \| "responsive"`                                          | `"responsive"` | Icon positioning relative to label text                                         |
| `isLoading`     | `boolean`                                                                        | `false`        | When true, renders `AppSpinner` and disables user interaction                   |
| `leftIcon`      | `React.ReactNode`                                                                | `undefined`    | Icon rendered before the label                                                  |
| `rightIcon`     | `React.ReactNode`                                                                | `undefined`    | Icon rendered after the label                                                   |
| `securityBadge` | `boolean`                                                                        | `false`        | Renders a `ShieldCheck` security indicator                                      |
| `asChild`       | `boolean`                                                                        | `false`        | Merges props onto child element via Radix Slot                                  |

### Usage Example

```tsx
import { AppButton } from "@repo/ui/atoms/AppButton";
import { Download } from "lucide-react";

export function ExportAction() {
  return (
    <AppButton
      variant="primary"
      size="md"
      leftIcon={<Download className="w-4 h-4" />}
      securityBadge
      onClick={() => console.log("Export triggered")}
    >
      Download Report
    </AppButton>
  );
}
```

---

## 2. `AppBadge`

A lightweight status and classification pill atom.

### Props Specification

| Prop        | Type                                                              | Default     | Description                              |
| :---------- | :---------------------------------------------------------------- | :---------- | :--------------------------------------- |
| `variant`   | `"default" \| "secondary" \| "outline" \| "success" \| "warning"` | `"default"` | Semantic status color token              |
| `icon`      | `React.ReactNode`                                                 | `undefined` | Optional icon rendered before badge text |
| `className` | `string`                                                          | `undefined` | Additional CSS classes                   |

### Usage Example

```tsx
import { AppBadge } from "@repo/ui/atoms/AppBadge";
import { CheckCircle2 } from "lucide-react";

export function StatusIndicator() {
  return (
    <AppBadge variant="success" icon={<CheckCircle2 className="w-3.5 h-3.5" />}>
      Active Enterprise Plan
    </AppBadge>
  );
}
```

---

## 3. `AppInput`

A controlled text, search, email, or telephone input atom.

### Props Specification

| Prop        | Type                   | Default  | Description                                                        |
| :---------- | :--------------------- | :------- | :----------------------------------------------------------------- |
| `inputSize` | `"sm" \| "md" \| "lg"` | `"md"`   | Height and typography scaling (`sm`: 36px, `md`: 44px, `lg`: 48px) |
| `type`      | `string`               | `"text"` | Standard HTML input type (`text`, `email`, `tel`, `password`)      |
| `disabled`  | `boolean`              | `false`  | Disables input interactions and dims opacity                       |

### Usage Example

```tsx
import { AppInput } from "@repo/ui/atoms/AppInput";

export function SearchField({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <AppInput
      inputSize="md"
      placeholder="Search customers by name, email, or phone..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Search records"
    />
  );
}
```

---

## 4. `AppDropdownMenu` & `AppDropdownItem`

An accessible popover menu atom designed with solid background opacity to eliminate see-through text collisions.

### Key Capabilities

- **Solid Popover Surface**: Enforces `--popover` and `--popover-foreground` with elevated z-index (`z-50`) and shadow (`shadow-2xl`).
- **Keyboard Traversal**: Fully compliant with WAI-ARIA Menu semantics (`role="menu"`, `role="menuitem"`).

### Usage Example

```tsx
import { AppDropdownMenu, AppDropdownItem } from "@repo/ui/atoms/AppDropdown";
import { User, Settings, LogOut } from "lucide-react";

export function ProfileMenu({ isOpen }: { isOpen: boolean }) {
  return (
    <AppDropdownMenu isOpen={isOpen} align="right">
      <AppDropdownItem icon={<User className="w-4 h-4" />} onClick={() => {}}>
        My Profile
      </AppDropdownItem>
      <AppDropdownItem
        icon={<Settings className="w-4 h-4" />}
        onClick={() => {}}
      >
        Account Settings
      </AppDropdownItem>
      <AppDropdownItem
        icon={<LogOut className="w-4 h-4 text-destructive" />}
        onClick={() => {}}
      >
        Sign Out
      </AppDropdownItem>
    </AppDropdownMenu>
  );
}
```

---

## 5. `AppSpinner`

An animated SVG circular loading atom.

### Props Specification

| Prop        | Type                   | Default     | Description                                             |
| :---------- | :--------------------- | :---------- | :------------------------------------------------------ |
| `size`      | `"sm" \| "md" \| "lg"` | `"md"`      | Spinner dimensions (`sm`: 14px, `md`: 16px, `lg`: 20px) |
| `className` | `string`               | `undefined` | Custom classes (e.g. `text-primary`, `text-white`)      |

### Usage Example

```tsx
import { AppSpinner } from "@repo/ui/atoms/AppSpinner";

export function LoadingFallback() {
  return (
    <div
      className="flex items-center gap-2 text-muted-foreground text-sm"
      role="status"
    >
      <AppSpinner size="md" className="text-primary" />
      <span>Loading customer records...</span>
    </div>
  );
}
```

---

## 6. Starter Primitives (`button.tsx`, `card.tsx`, `code.tsx`)

These primitives originated in the initial starter workspace:

- `card.tsx`: Structural surface with header, title, and content helpers.
- `button.tsx`: Simple baseline button (consumers should prefer `AppButton` for all production features).
- `code.tsx`: Monospace code snippet renderer.
