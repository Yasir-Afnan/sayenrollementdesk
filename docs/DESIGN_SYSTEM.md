# Design System Specification: EnrolmentDesk

## 1. Visual Philosophy & Brand Identity

EnrolmentDesk blends the high precision and tactile density of modern productivity software (Linear, Stripe) with the warm credibility and clarity required by Indian tuition centre owners and administrators.

### Brand Qualities
- **Reliable & Authoritative**: High-contrast, clean typography and crisp borders.
- **Fast & Tactile**: Instant feedback, smooth micro-interactions, zero layout shifts.
- **Dense yet Airy**: Optimized table row heights and clear visual hierarchy avoiding empty slop.
- **Bi-Thematic**: Native support for high-legibility Light Mode and deep Obsidian Dark Mode.

---

## 2. Design Tokens & Color Architecture

Built upon a 3-layer token architecture: **Primitive → Semantic → Component**.

```
Primitive (Hex / HSL values)
       ↓
Semantic (Surface, Foreground, Primary, Accent, Status)
       ↓
Component (Button, TableRow, Badge, Card, Input)
```

### Color Palette

| Token | Light Theme | Dark Theme (Obsidian) | Purpose |
|---|---|---|---|
| `--background` | `#FFFFFF` | `#0B0F19` | Root page canvas background |
| `--surface` | `#F8FAFC` | `#111827` | Card and container elevation |
| `--surface-raised` | `#FFFFFF` | `#1F2937` | Modals, dropdowns, sticky headers |
| `--foreground` | `#0F172A` | `#F9FAFB` | Primary headings and high-emphasis body |
| `--foreground-muted` | `#64748B` | `#9CA3AF` | Supporting descriptions, metadata, labels |
| `--border` | `#E2E8F0` | `#1F2937` | Dividers, card boundaries, table rules |
| `--primary` | `#4F46E5` (Electric Indigo) | `#6366F1` | Primary CTA, focus rings, key indicators |
| `--primary-foreground` | `#FFFFFF` | `#FFFFFF` | Text on primary brand backgrounds |
| `--success` | `#16A34A` (Emerald) | `#22C55E` | Converted status, verified states |
| `--warning` | `#D97706` (Amber) | `#F59E0B` | Pending follow-ups, scheduled demos |
| `--destructive` | `#DC2626` (Rose) | `#EF4444` | Overdue follow-ups, lost leads |

---

## 3. Typography Scale

Font Family: `Inter`, system fallback sans-serif.

| Token | Size | Line Height | Weight | Usage |
|---|---|---|---|---|
| `text-xs` | 12px (0.75rem) | 16px | 400 / 500 | Metadata, status badge labels, microcopy |
| `text-sm` | 14px (0.875rem) | 20px | 400 / 500 | Standard body text, table cells, form inputs |
| `text-base` | 16px (1.000rem) | 24px | 400 / 500 / 600 | Key descriptions, navigation items, buttons |
| `text-lg` | 18px (1.125rem) | 28px | 600 | Subheadings, card titles |
| `text-xl` | 20px (1.250rem) | 28px | 600 | Section titles, modal headers |
| `text-2xl` | 24px (1.500rem) | 32px | 700 | Primary page titles, dashboard metrics |
| `text-3xl` | 30px (1.875rem) | 36px | 700 / 800 | Marketing section headers |
| `text-4xl` | 36px (2.250rem) | 40px | 800 | Marketing hero headlines |

---

## 4. Spacing, Elevation & Radii

### Radii System
- `rounded-sm`: 4px (checkboxes, tags)
- `rounded-md`: 6px (badges, buttons, form inputs)
- `rounded-lg`: 8px (table wrappers, dropdown menus)
- `rounded-xl`: 12px (cards, dashboard stat panels)
- `rounded-2xl`: 16px (promotional banners, modal dialogs)

### Elevation & Shadows
- `shadow-sm`: `0 1px 2px 0 rgb(0 0 0 / 0.05)` (Standard cards, inputs)
- `shadow-md`: `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)` (Hover cards, dropdowns)
- `shadow-lg`: `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` (Modals, floating bars)

---

## 5. Status Indication Standards

| Status | Badge Color (Light) | Badge Color (Dark) | Icon | Meaning |
|---|---|---|---|---|
| `NEW` | Blue (`bg-blue-50 text-blue-700`) | Indigo (`bg-indigo-950 text-indigo-300`) | `Sparkles` | Uncontacted lead |
| `CONTACTED` | Amber (`bg-amber-50 text-amber-700`) | Amber (`bg-amber-950 text-amber-300`) | `PhoneCall` | Spoke to parent |
| `DEMO_SCHEDULED` | Purple (`bg-purple-50 text-purple-700`) | Purple (`bg-purple-950 text-purple-300`) | `Calendar` | Trial session booked |
| `CONVERTED` | Green (`bg-emerald-50 text-emerald-700`) | Emerald (`bg-emerald-950 text-emerald-300`) | `CheckCircle2` | Student enrolled |
| `LOST` | Slate (`bg-slate-100 text-slate-600`) | Slate (`bg-slate-800 text-slate-400`) | `XCircle` | Dropped out / not joining |
