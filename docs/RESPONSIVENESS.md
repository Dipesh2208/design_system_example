# Responsiveness & Container Query Architecture

This document details the responsive design philosophy, container query breakpoint system, adaptive data layouts, and multi-device ergonomics implemented across `@repo/ui` and the consuming applications.

---

## 1. Paradigm Shift: Container Queries vs Viewport Queries

Traditional responsive web development couples component layouts to the global browser viewport width using `@media (min-width: ...)`:

```css
/* Legacy Viewport Approach - FRAGILE */
@media (min-width: 768px) {
  .card-action {
    flex-direction: row;
  }
}
```

**The Fundamental Flaw in Design Systems**: A component (such as `PaymentActionCard` or `AppButton`) does not live in a vacuum; it may be placed:

- Full-width on a mobile phone (375px wide container).
- Inside a narrow sidebar or slide-over drawer on a desktop monitor (320px wide container inside a 1920px screen).
- In a 3-column grid on an ultra-wide display (400px wide container inside a 2560px screen).

Viewport media queries fail in sidebars and grids because the screen is wide, but the component's available space is narrow.

### The Modern Solution: Tailwind CSS v4 `@container` Queries

`@repo/ui` builds every component around the width of its **immediate parent container**:

```mermaid
flowchart TD
    Parent["Parent DOM Element: class='@container'"] --> Child1["Adaptive Atom / Molecule"]
    Parent --> Child2["AppButton class='w-full @md:w-auto'"]
    Parent --> Child3["Card Grid class='grid grid-cols-1 @lg:grid-cols-2 @3xl:grid-cols-4'"]
```

Components adapt smoothly whether placed in the main dashboard, inside an `AddCustomerDrawer`, or inside an embedded modal dialog.

---

## 2. The 13-Breakpoint Container Query Engine

The design system standardizes on a **13-tier container breakpoint scale** defined in Tailwind CSS v4:

| Variant    | Rem Value | Pixel Value | Typical Container Context                 | Adaptive Layout Behavior                                           |
| :--------- | :-------- | :---------- | :---------------------------------------- | :----------------------------------------------------------------- |
| **`@3xs`** | `16rem`   | `256px`     | Compact Mini-Card / Collapsed Sidebar     | Full-width buttons, text truncation, minimum 44px touch targets.   |
| **`@2xs`** | `18rem`   | `288px`     | Small Mobile Container / Secondary Drawer | Form actions stack vertically, compact padding (`px-2.5`).         |
| **`@xs`**  | `20rem`   | `320px`     | Narrow Mobile Screen (iPhone SE)          | Input prefix icons visible, badges show compact status pills.      |
| **`@sm`**  | `24rem`   | `384px`     | Standard Mobile Screen (iPhone 13/14/15)  | Button groups flex-row with auto width, secondary helpers visible. |
| **`@md`**  | `28rem`   | `448px`     | Wide Mobile / Tablet Split Column         | Actions align horizontally, search inputs expand to full width.    |
| **`@lg`**  | `32rem`   | `512px`     | Phablet / Modal Dialog Body               | 2-column key-value details grid, action cards show tags.           |
| **`@xl`**  | `36rem`   | `576px`     | Compact Tablet Pane                       | Table previews switch to compact row layout.                       |
| **`@2xl`** | `42rem`   | `672px`     | Standard Tablet Viewport (iPad Portrait)  | Full card metadata visible, multi-action button groups expand.     |
| **`@3xl`** | `48rem`   | `768px`     | Small Desktop / Tablet Landscape          | Secondary metric cards align into 3-column rows.                   |
| **`@4xl`** | `56rem`   | `896px`     | Standard Laptop Screen                    | Virtual data tables display 6+ data columns.                       |
| **`@5xl`** | `64rem`   | `1024px`    | Desktop Monitor Viewport                  | Full filter controls, search bars, and pagination inline.          |
| **`@6xl`** | `72rem`   | `1152px`    | Large Desktop Monitor                     | Advanced analytical charts and sidebar drawers open side-by-side.  |
| **`@7xl`** | `80rem`   | `1280px`    | Ultra-Wide Monitor Viewport               | Maximum content density, multi-column dashboard grid.              |

---

## 3. Adaptive Layout Architecture: `AppAdaptiveDataView`

When displaying high-volume records (such as Customers or Staff), data density demands different presentations depending on container space.

The `AppAdaptiveDataView` organism provides intelligent layout switching:

```mermaid
flowchart TD
    Container["Container Size Evaluator (ResizeObserver / @container)"]
    Container --> Decision{"Container Width >= @3xl (768px)?"}
    Decision -- "Yes (Wide Container)" --> TableView["AppVirtualTable<br/>Dense Virtualized Grid<br/>Sortable Columns, Fixed Headers"]
    Decision -- "No (Compact Container)" --> CardView["AppVirtualCardList<br/>Virtualized Stack of Cards<br/>Touch-Friendly Expandable Details"]
    ManualToggle["User Manual Switch (Table / Card Mode)"] -.-> Decision
```

### Key Engineering Guarantees

1. **Virtualization Parity**: Both the table view and card view utilize `@tanstack/react-virtual`, rendering only visible DOM elements (typically 8-12 elements) regardless of whether the dataset contains 100 or 50,000 items.
2. **Smooth Transition**: Switching between Table and Card representations preserves the user's active scroll position and selected record.

---

## 4. Non-Responsive Stress Test Defense

A common defect in modern responsive designs is **destructive wrapping** or layout collapse when an enterprise user explicitly forces desktop mode on a narrow mobile device (e.g., viewing an enterprise table on a 320px phone).

The monorepo defends against this via structural minimum-width guarantees:

```tsx
// Excerpt from AppVirtualTable.tsx
<div className="w-full overflow-x-auto overflow-y-hidden border rounded-lg bg-card shadow-xs">
  <div className="min-w-[700px] w-full">
    {/* Table layout remains rigid; container scrolls horizontally without destructive cell wrapping */}
    <table className="w-full text-sm text-left">...</table>
  </div>
</div>
```

### Automated Playwright Stress Test (`e2e/non-responsive-stress.spec.ts`)

The automated test suite verifies:

1. Sets browser viewport to `320px x 600px`.
2. Loads `/customers` and explicitly triggers "Table Mode".
3. Asserts that the table structure remains completely intact, horizontal scrolling activates cleanly, and the container defends a minimum width of at least `280px` with zero text overlapping.

---

## 5. Touch Target Ergonomics & Multi-Device Standards

Across mobile and tablet viewports, human interaction occurs via thumbs and fingers rather than high-precision mouse cursors:

- **WCAG 2.1 Success Criterion 2.5.5 (Target Size)**: Interactive controls must provide a target area of at least 44 by 44 CSS pixels.
- **Implementation in `AppButton`**:
  ```tsx
  // touchTarget variant ensures 44px minimum height and width
  touchTarget: {
    true: "min-h-[44px] min-w-[44px]",
    false: "",
  }
  ```
- **Form Inputs**: Mobile form inputs (`AppInput`, `AppDropdown`) specify a minimum height of `h-11` (44px) on compact containers to eliminate mis-taps.
- **Drawers & Modals**: Slide-over panels (`CustomerProfileSidebar`, `AddCustomerDrawer`) occupy 100% of the screen width on compact containers, transitioning to `max-w-md` (448px) with a blurred backdrop on desktop containers.

---

## 6. The Interactive Container Query Test Suite (`apps/web`)

The `apps/web` application serves as a living, interactive test lab for verifying container responsiveness:

- Located at `apps/web/src/components/sandbox/ButtonContainerTest.tsx`.
- Features an interactive container width slider allowing developers and QA engineers to continuously resize a wrapper from `256px` to `1280px`.
- Renders live container breakpoint badges (`ContainerBreakpointBadge`) displaying the active `@container` variant in real time.
- Validates tri-lingual text reflow (`en`, `hi`, `gu`) under extreme spatial constraints.
