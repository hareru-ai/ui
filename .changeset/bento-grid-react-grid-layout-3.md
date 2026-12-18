---
"@hareru/ui": patch
---

Update react-grid-layout from 2.3.0 to 3.1.0. `BentoGrid` props and types are unchanged.

When `resizable` is on, each resize handle can now be focused with Tab and resizes its item by one grid cell per arrow key. `BentoGrid` now shows the focused handle with a focus ring. Grid items also set `left: 0` and `top: 0`, matching the base styles of react-grid-layout 3.1.
