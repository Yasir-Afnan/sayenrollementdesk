# Interaction & Motion Specification: EnrolmentDesk

## 1. Motion Tokens & Physics (`micro-interaction-spec`, `animation-principles`)

All transitions adhere to purposeful, non-distracting motion curves:

- **Fast Micro-interactions (Buttons, Toggles, Badges)**:
  - Duration: `150ms`
  - Timing: `cubic-bezier(0.16, 1, 0.3, 1)`
  - Properties: `transform`, `border-color`, `box-shadow`
- **Surface Transitions (Modals, Drawers, Dropdowns)**:
  - Duration: `200ms`
  - Timing: `ease-out`
  - Scale: `0.98` → `1.0`
- **3D Node Canvas**:
  - Damped mouse lerp factor: `0.05`
  - Frame rate target: `60fps`
  - Reduced Motion: Automatically disabled when `prefers-reduced-motion: reduce` is detected.
