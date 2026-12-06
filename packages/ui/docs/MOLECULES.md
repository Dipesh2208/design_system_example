# Molecules Component Catalog (`@repo/ui/molecules`)

Molecules are compound UI components formed by assembling two or more atoms. They are controlled components or manage only localized transient interaction state (such as active input focus or password visibility). They never connect to global data-fetching services or server loaders.

---

## 1. `ButtonGroup`

Combines multiple `AppButton` atoms into a cohesive, responsive layout with optional border attachment.

### Key Capabilities

- **Responsive Layout (`orientation: "responsive"`)**:
  - Automatically stacks buttons vertically on compact containers (`<@md`), transitioning to horizontal alignment on wider containers (`@md+`).
- **Attached Mode (`attached: true`)**:
  - Collapses adjacent borders into a seamless segmented control.

### Props Specification

| Prop          | Type                                         | Default        | Description                                               |
| :------------ | :------------------------------------------- | :------------- | :-------------------------------------------------------- |
| `orientation` | `"horizontal" \| "vertical" \| "responsive"` | `"responsive"` | Flex direction and alignment                              |
| `spacing`     | `"none" \| "sm" \| "md" \| "lg"`             | `"md"`         | Gap between buttons                                       |
| `attached`    | `boolean`                                    | `false`        | When true, collapses adjacent corner radiuses and borders |

### Usage Example

```tsx
import { ButtonGroup } from "@repo/ui/molecules/ButtonGroup";
import { AppButton } from "@repo/ui/atoms/AppButton";

export function TableActions() {
  return (
    <ButtonGroup attached orientation="horizontal">
      <AppButton variant="outline" size="sm">
        Day
      </AppButton>
      <AppButton variant="outline" size="sm">
        Week
      </AppButton>
      <AppButton variant="primary" size="sm">
        Month
      </AppButton>
    </ButtonGroup>
  );
}
```

---

## 2. `CloudflareTurnstile`

Client-side Cloudflare Turnstile human verification widget providing non-intrusive bot defense.

### Key Capabilities

- **Automated Test Simulation**: Detects test runners (e.g. `navigator.webdriver` or `playwright` flag) and simulates verification in 50ms, eliminating brittle external network dependencies during automated CI runs.
- **Form Integration**: Emits an encrypted mock or live token via `onVerify(token: string)` and renders an accessible hidden input when given a `name` attribute.

### Props Specification

| Prop         | Type                      | Default      | Description                                                 |
| :----------- | :------------------------ | :----------- | :---------------------------------------------------------- |
| `onVerify`   | `(token: string) => void` | **Required** | Callback invoked upon successful human challenge completion |
| `isVerified` | `boolean`                 | `false`      | Controlled verification status                              |
| `name`       | `string`                  | `undefined`  | Optional input name for native form submission              |

### Usage Example

```tsx
import { CloudflareTurnstile } from "@repo/ui/molecules/cloudflare-turnstile";

export function AuthTurnstileChallenge({
  onComplete,
}: {
  onComplete: (token: string) => void;
}) {
  return (
    <CloudflareTurnstile
      name="cf-turnstile-response"
      onVerify={(token) => {
        console.log("Verified human token:", token);
        onComplete(token);
      }}
    />
  );
}
```

---

## 3. `ContainerBreakpointBadge`

Real-time diagnostic badge displaying the currently active Tailwind CSS v4 `@container` query variant and container width in pixels.

### Props Specification

| Prop           | Type              | Default      | Description                                               |
| :------------- | :---------------- | :----------- | :-------------------------------------------------------- |
| `variantLabel` | `string`          | **Required** | The active breakpoint identifier (e.g. `"@md"`, `"@3xl"`) |
| `widthPx`      | `number`          | **Required** | Measured width of the parent container                    |
| `icon`         | `React.ReactNode` | `undefined`  | Device icon (smartphone, tablet, monitor)                 |

---

## 4. `FormFieldAction`

Compound form molecule coupling an `AppInput` atom with a submit `AppButton` atom, helper cues, and real-time validation error alerts.

### Props Specification

| Prop               | Type                       | Default      | Description                                          |
| :----------------- | :------------------------- | :----------- | :--------------------------------------------------- |
| `label`            | `string`                   | `undefined`  | Accessible label rendered above the input            |
| `inputValue`       | `string`                   | **Required** | Controlled input value                               |
| `onInputChange`    | `(e: ChangeEvent) => void` | **Required** | Input change callback                                |
| `onSubmit`         | `(e: FormEvent) => void`   | **Required** | Form submission trigger                              |
| `submitButtonText` | `string`                   | `"Submit"`   | Label for the action button                          |
| `errorMessage`     | `string`                   | `undefined`  | Accessible error alert text (renders red)            |
| `successMessage`   | `string`                   | `undefined`  | Accessible success confirmation text (renders green) |
| `isLoading`        | `boolean`                  | `false`      | Shows loading spinner on submit button               |

### Usage Example

```tsx
import { FormFieldAction } from "@repo/ui/molecules/FormFieldAction";
import { Send } from "lucide-react";

export function NewsletterSignup() {
  const [email, setEmail] = React.useState("");

  return (
    <FormFieldAction
      label="Corporate Email Address"
      inputValue={email}
      onInputChange={(e) => setEmail(e.target.value)}
      onSubmit={(e) => {
        e.preventDefault();
        console.log("Submitting:", email);
      }}
      submitButtonText="Subscribe"
      buttonIcon={<Send className="w-4 h-4" />}
    />
  );
}
```

---

## 5. `LanguageDropdown`

Tri-lingual selector molecule rendering available language options (`en`, `hi`, `gu`) with native script labels and country indicators.

### Props Specification

| Prop           | Type                                   | Default      | Description                        |
| :------------- | :------------------------------------- | :----------- | :--------------------------------- |
| `currentLang`  | `"en" \| "hi" \| "gu"`                 | `"en"`       | Currently active language code     |
| `onSelectLang` | `(lang: "en" \| "hi" \| "gu") => void` | **Required** | Selection callback handler         |
| `isOpen`       | `boolean`                              | `false`      | Controlled popover menu open state |
| `onToggle`     | `() => void`                           | **Required** | Toggle menu visibility callback    |

---

## 6. `OtpInput`

6-digit multi-factor verification input with automatic focus advancement, backspace navigation, and clipboard paste handling.

### Key Capabilities

- **Auto-Advance**: Typing a digit automatically advances keyboard focus to the subsequent input.
- **Backspace Traversal**: Pressing backspace clears the active input and returns focus to the preceding input.
- **Paste Splitting**: Pasting a 6-digit code (e.g., `492810`) from an SMS or authenticator automatically distributes digits across all 6 slots and triggers the `onComplete` callback.

### Props Specification

| Prop         | Type                     | Default      | Description                                         |
| :----------- | :----------------------- | :----------- | :-------------------------------------------------- |
| `length`     | `number`                 | `6`          | Number of digit slots                               |
| `value`      | `string`                 | `""`         | Current OTP string                                  |
| `onChange`   | `(val: string) => void`  | **Required** | Invoked on each keystroke or paste                  |
| `onComplete` | `(code: string) => void` | `undefined`  | Invoked automatically when all digits are populated |

---

## 7. `PasswordStrengthIndicator`

Real-time security evaluation molecule displaying entropy score and OWASP ASVS 4.0 requirement checklists.

### Key Capabilities

- Evaluates password length (10-128 characters), character diversity (A-Z, a-z, 0-9, special), and dictionary blacklists via `owasp-password.ts`.
- Renders an animated 4-tier colored progress bar (Red -> Orange -> Yellow -> Emerald).

### Props Specification

| Prop        | Type      | Default      | Description                                                       |
| :---------- | :-------- | :----------- | :---------------------------------------------------------------- |
| `password`  | `string`  | **Required** | Raw password string to evaluate                                   |
| `showRules` | `boolean` | `true`       | When true, renders the 5 checklist criteria with tick/cross icons |

---

## 8. `PaymentActionCard`

High-trust transactional card molecule featuring an `AppBadge`, formatted currency amounts, double-click protection, and secure action triggers.

### Props Specification

| Prop          | Type         | Default             | Description                                     |
| :------------ | :----------- | :------------------ | :---------------------------------------------- |
| `title`       | `string`     | `"Payment Trigger"` | Action card title                               |
| `amountLabel` | `string`     | **Required**        | Formatted monetary sum (e.g. `"$2,499.00 USD"`) |
| `onPay`       | `() => void` | **Required**        | Payment authorization callback                  |
| `isLoading`   | `boolean`    | `false`             | Shows authorization spinner and locks button    |

---

## 9. `ThemeDropdown`

Multi-theme selection molecule displaying visual swatches for all 6 themes (`dark`, `light`, `rose-red`, `azure-blue`, `magenta-violet`, `cyan-orange`).
