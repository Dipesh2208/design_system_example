# Organisms Component Catalog (`@repo/ui/organisms`)

Organisms are complex, self-contained functional UI modules that assemble atoms, molecules, and other organisms. They are permitted to connect to global client stores (`useAppStore`), utilize DOM virtualization engines (`@tanstack/react-virtual`), and coordinate multi-step workflows.

---

## 1. `AppAdminLayout`

The primary enterprise application shell providing responsive layout structures, collapsible navigation, sticky headers, and viewport density controls.

### Key Capabilities

- **Dual Navigation Engine**:
  - Desktop (`lg+`): Collapsible `<aside nav>` sidebar with persistent icons and tooltips.
  - Mobile/Tablet (`<lg`): Slide-over drawer toggled via an accessible hamburger button with focus trap and blurred backdrop.
- **Viewport Customization Hooks**:
  - `isContentFullWidth`: Toggles between boxed center-aligned container and 100% full-width viewports.
  - `isBrowserFullHeight`: Minimizes header/margins to maximize visible table and chart workspace.
- **Router Agnostic**: Accepts a polymorphic `NavigationLink` component (e.g. Remix `<Link>`).

### Props Specification

| Prop                 | Type                               | Default      | Description                                                        |
| :------------------- | :--------------------------------- | :----------- | :----------------------------------------------------------------- |
| `children`           | `React.ReactNode`                  | **Required** | The active route page content                                      |
| `navItems`           | `NavItem[]`                        | `[]`         | Array of navigation links (`id`, `label`, `href`, `icon`, `badge`) |
| `currentPath`        | `string`                           | `"/"`        | Active route URL for highlighting navigation links                 |
| `user`               | `{ name?, email, role?, avatar? }` | `null`       | Current authenticated user profile                                 |
| `headerRightContent` | `React.ReactNode`                  | `undefined`  | Action buttons rendered on the right side of the top header        |
| `isFullWidth`        | `boolean`                          | `false`      | When true, expands content container to edge-to-edge width         |

---

## 2. `AppAdaptiveDataView<T>`

An intelligent layout switcher that renders data as an enterprise virtualized table on wide containers and automatically adapts to a virtualized card stack on narrow containers.

### Key Capabilities

- **Breakpointed Adaptation**: Automatically switches from `AppVirtualTable` to `AppVirtualCardList` when parent container width drops below the configured threshold (default: 1024px).
- **Manual User Toggle**: Allows users to explicitly force Table View or Card View via header segmented buttons.
- **Scroll Preservation**: Maintains active dataset index and row selection across view transitions.

### Props Specification

| Prop                  | Type                                  | Default      | Description                                                  |
| :-------------------- | :------------------------------------ | :----------- | :----------------------------------------------------------- |
| `data`                | `T[]`                                 | **Required** | Array of data records                                        |
| `columns`             | `ColumnDef<T>[]`                      | **Required** | Column definitions for table mode                            |
| `renderCard`          | `(item: T, idx: number) => ReactNode` | **Required** | Card template renderer for card mode                         |
| `rowHeight`           | `number`                              | `56`         | Fixed row height in pixels for virtual table rows            |
| `estimatedCardHeight` | `number`                              | `160`        | Estimated card height for virtual card list                  |
| `maxHeight`           | `number \| string`                    | `620`        | Maximum viewport height for the virtualized scroll container |
| `sortColumn`          | `string \| null`                      | `null`       | Currently sorted column key                                  |
| `sortDirection`       | `"asc" \| "desc" \| null`             | `null`       | Active sort direction                                        |
| `onSort`              | `(key: string) => void`               | `undefined`  | Column header click sort handler                             |
| `onRowClick`          | `(row: T, idx: number) => void`       | `undefined`  | Row click handler (e.g., opens details drawer)               |

---

## 3. `AppVirtualTable<T>`

High-performance enterprise data table virtualized via `@tanstack/react-virtual`.

### Key Capabilities

- **Massive Dataset Support**: Renders 10,000+ rows with zero frame drops by mounting only visible DOM rows.
- **Non-Responsive Layout Defense**: Encapsulates table cells within a minimum width container (`min-w-[700px]`) with smooth horizontal scrolling to prevent destructive text wrapping on narrow viewports.
- **Expandable Rows**: Supports accordion style nested detail rows via `isRowExpanded` and `renderExpandedRow`.

---

## 4. `AppVirtualCardList<T>`

Virtualized card stack designed for touch-first mobile and tablet interactions.

### Key Capabilities

- Replaces complex table columns with rich interactive cards.
- Virtualized scrolling ensures rapid initial paint and low memory usage on low-end mobile devices.

---

## 5. Slide-Over Drawers

### `AddCustomerDrawer` & `AddEmployeeDrawer`

- Slide-over form drawers rendered on the right edge of the viewport.
- Include form field validation, accessible keyboard focus traps (`Esc` key dismiss), and loading states.
- Fully internationalized inputs supporting tri-lingual translation.

### `CustomerProfileSidebar` & `EmployeeProfileSidebar`

- Read-only and edit inspection drawers for deep record analysis.
- Displays metadata, security roles, activity audit timeline, and contact triggers.

---

## 6. Dialog Modals

### `AppSettingsModal`

- Dialog modal allowing users to toggle themes, switch languages, configure layout density, and control telemetry preferences.

### `OfflineStatusModal`

- PWA network detector modal. Automatically triggers when browser fires `offline` events, warning users of severed connectivity and queuing pending actions.

### `VpnSecurityModal`

- Enterprise VPN and Proxy detection escalation modal.
- Analyzes WebRTC local ICE candidates, client vs IP timezone divergence, and datacenter ASNs.
- Offers multi-step resolution instructions for users connecting through unauthorized tunnels.
- Includes `isForceVpn` testing prop and `?vpn_test=true` URL support for automated QA validation.

---

## 7. `AuthStepper`

Multi-step enterprise authentication wizard integrating:

1. **Step 1: Credential Verification**: Mobile number / email and initial password input.
2. **Step 2: OWASP ASVS 4.0 Password Assessment**: Validates against complexity requirements and dictionary blacklist using `password-strength-indicator`.
3. **Step 3: Bot Protection**: Verifies human identity via `cloudflare-turnstile`.
4. **Step 4: Multi-Factor Authentication**: Enforces 6-digit OTP verification via `otp-input`.

---

## 8. Connected Dropdown Organisms

- **`LanguageDropdownOrganism`**: Directly connected to `useAppStore` and dispatches POST requests to `/api/set-language` for server cookie persistence.
- **`ThemeDropdownOrganism`**: Directly connected to `useAppStore` and mutates `document.documentElement.dataset.theme`.
- **`UserAvatarDropdownOrganism`**: Renders profile avatar, user name, role badge, settings shortcut, theme switcher, and logout trigger.
