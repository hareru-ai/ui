# @hareru/ui

## 0.8.5

### Patch Changes

- c9e3b72: Update react-grid-layout from 2.3.0 to 3.1.0. `BentoGrid` props and types are unchanged.
  
  When `resizable` is on, each resize handle can now be focused with Tab and resizes its item by one grid cell per arrow key. `BentoGrid` now shows the focused handle with a focus ring. Grid items also set `left: 0` and `top: 0`, matching the base styles of react-grid-layout 3.1.

## 0.8.4

### Patch Changes

- Updated dependencies [6550c08]
  - @hareru/tokens@0.1.3

## 0.8.3

### Patch Changes

- 0ff6178: Security: `applyPatch`, which `useAGUIState().applyDelta` uses, now rejects JSON Pointer paths that contain `__proto__`. Before this fix, a JSON Patch such as `{ "op": "add", "path": "/__proto__/x" }` could add, replace, or delete properties of `Object.prototype` (prototype pollution).
- Updated dependencies [0ff6178]
  - @hareru/tokens@0.1.2

## 0.8.2

### Patch Changes

- dc1dc9e: Fix `aria-label` values that assistive technologies ignored. `BreadcrumbEllipsis` and `PaginationEllipsis` now render with `role="img"`, so their labels ("More" and "More pages") are announced. The `DataQualityIndicator` alert summary now renders as a list (`<ul>` and `<li>`) labelled "Alert summary".

## 0.8.1

### Patch Changes

- 6d23932: Breaking change: restrict CLI CSS and configuration paths to the nearest package boundary, including explicit `--css-file` paths and forced writes. Cross-package CSS writes are no longer supported. Run the command from the package directory that owns the CSS file, or omit `--write` and paste the generated snippets manually. `--force` cannot override this boundary.
  
  Validate both init destination paths before writing and reject dangling symlinks. Before changing CSS, init and update preflight file types and hard-link counts for all files they will write, excluding an existing config that init will skip without `--force`. All writes still check the opened file before truncation and reject non-regular files and hard links. Preserve normalized user-selected symlink paths in `hareru.json` and command output while resolving paths for validation and writes. Report invalid config modes separately from missing fields.
  
  Update the MCP SDK and Zod to security-patched versions and limit tool argument collections to 256 elements before schema validation.
  
  Refresh UI runtime dependencies within their supported major versions.

## 0.8.0

### Minor Changes

- 82495fd: feat(ui): add PreviewCard, Toolbar, and CheckboxGroup components

  - **PreviewCard** — Hover-triggered floating preview card for links, built on Base UI PreviewCard. Follows Tooltip/Popover pattern with Portal + Positioner + Popup composition.
  - **Toolbar** — Action control container with ToolbarButton (CVA variant/size), ToolbarGroup, ToolbarSeparator, and ToolbarLink. Built on Base UI Toolbar with roving tabindex keyboard navigation.
  - **CheckboxGroup** — Group wrapper for multiple Checkbox components with shared `value`/`defaultValue`/`onValueChange` state management. Supports "select all" via `allValues` + `parent` prop.

## 0.7.0

### Minor Changes

- 514b451: Add ToggleGroup and ContextMenu components (55 → 57 components)

## 0.6.0

### Minor Changes

- d156178: feat(ui): add Breadcrumb and Pagination components

  New navigation components:

  - **Breadcrumb**: Navigation breadcrumb trail with BreadcrumbList, BreadcrumbItem, BreadcrumbLink (asChild), BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis
  - **Pagination**: Page navigation with PaginationContent, PaginationItem, PaginationLink (isActive, size variants, asChild), PaginationPrevious/Next (disabled, asChild), PaginationEllipsis

## 0.5.0

### Minor Changes

- dd6c2b7: feat(ui): add Accordion and Slider components

  **Accordion** — Vertically stacked set of interactive headings that each reveal a section of content. Built on Base UI Accordion primitives. Supports single/multiple mode, controlled/uncontrolled value, disabled items, and keyboard navigation.

  - Subcomponents: `Accordion`, `AccordionItem`, `AccordionHeader`, `AccordionTrigger`, `AccordionContent`
  - CSS animations for expand/collapse with chevron rotation
  - `AccordionItem.value` is required for reliable controlled/uncontrolled usage

  **Slider** — Input control for selecting a numeric value or range by dragging a thumb. Built on Base UI Slider primitives. Supports single value, range (multiple thumbs), size variants, vertical orientation, and full keyboard/a11y support.

  - Subcomponents: `Slider`, `SliderTrack`, `SliderRange`, `SliderThumb`, `SliderOutput`
  - CVA size variants: `sm`, `md`, `lg`
  - `SliderThumb` exposes `index`, `getAriaLabel`, `getAriaValueText` for range slider a11y
  - `SliderOutput` can be placed freely inside Slider root (outside SliderTrack)

  Component count: 51 → 53

## 0.4.0

### Minor Changes

- 6bce77e: feat(ui): add Checkbox, RadioGroup components and FormField group mode

  - **Checkbox**: Binary selection control with checked, unchecked, and indeterminate states. Built on Base UI Checkbox primitives.
  - **RadioGroup**: Single-select radio group with implicit label association via `<label>` + `aria-labelledby`. Built on Base UI RadioGroup/Radio primitives.
  - **FormField group mode**: New `group` prop and `FormFieldGroupLabel` sub-component for accessible labelling of grouped controls (e.g., RadioGroup). Uses `role="group"` + `aria-labelledby` instead of `<label htmlFor>`.
  - Component count: 49 → 51
  - Registry, MCP, and CLI automatically expose the new components via existing artifact pipeline.

## 0.3.0

### Minor Changes

- 31b2295: feat: add slot contracts to component registry (Phase 3D)

  - Add `SlotDef` and `SlotRole` types to `@hareru/registry` for describing JSX nesting contracts of compound components
  - Add `buildSlotTree()` shared helper that renders slot trees as formatted ASCII text
  - Add `slots` data to 25 compound components in component manifest (117 slot definitions)
  - Add `## Structure` section to MCP `get-component-usage` output (code-fenced tree)
  - Add `Structure:` section to CLI `info` command output
  - Add `validateSlotTree()` with 7 integrity checks in `generate-registry.mjs`
  - Add Phase 3D verification checks in `verify-css-bundle.mjs`

## 0.2.0

### Minor Changes

- 4630a84: feat: add states, a11y, and examples to component registry (Phase 3C)

  - `StateDef`, `A11yDef`, `ExampleDef` types added to `@hareru/registry`
  - `ComponentEntry` extended with `states`, `a11y`, `examples` optional fields
  - Component registry schema updated with new `$defs`
  - Auto-extraction of boolean states and a11y attributes from TSX sources
  - All 49 components enriched with hand-written a11y, states, and examples data
  - MCP `get-component-usage` output includes States, Accessibility, and Example sections
  - CLI `hareru info` output includes States, Accessibility, and Example sections

## 0.1.1

### Patch Changes

- 59e6905: Replace Japanese UI strings with English in AsyncComboboxField
- Updated dependencies [59e6905]
  - @hareru/tokens@0.1.1

## 0.1.1

### Patch Changes

- Initial publish to npm
- Updated dependencies
  - @hareru/tokens@0.1.1
