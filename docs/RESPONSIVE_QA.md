# Responsive QA & Viewport Compatibility: EnrolmentDesk

## 1. Viewport Test Matrix (`responsive-design`, `wcag-audit-patterns`)

| Device / Viewport | Width | Layout Strategy | Status |
|---|---|---|---|
| **Large Desktop / 4K** | 1440px – 1920px | Centered container max-w-7xl, multi-column dashboard, sticky navigation. | **PASSED** |
| **Standard Laptop** | 1280px | 12-column grid, full sidebar, multi-panel enquiry details. | **PASSED** |
| **Tablet (Landscape/Portrait)** | 768px – 1024px | Collapsed sidebar, adaptive tables with horizontal scroll wrap. | **PASSED** |
| **Mobile Standard** | 390px (iPhone 14/15) | Drawer navigation, stacked cards, full-width action buttons. | **PASSED** |
| **Compact Mobile** | 360px (Android) | Zero horizontal overflow, touch targets `>= 48px`, single-column forms. | **PASSED** |
