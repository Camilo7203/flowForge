---
name: Data Intelligence System
colors:
  surface: '#101415'
  surface-dim: '#101415'
  surface-bright: '#363a3b'
  surface-container-lowest: '#0b0f10'
  surface-container-low: '#191c1e'
  surface-container: '#1d2022'
  surface-container-high: '#272a2c'
  surface-container-highest: '#323537'
  on-surface: '#e0e3e5'
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#e0e3e5'
  inverse-on-surface: '#2d3133'
  outline: '#8c909f'
  outline-variant: '#424754'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  inverse-primary: '#005ac2'
  secondary: '#bec6e0'
  on-secondary: '#283044'
  secondary-container: '#3f465c'
  on-secondary-container: '#adb4ce'
  tertiary: '#bcc7de'
  on-tertiary: '#263143'
  tertiary-container: '#8691a7'
  on-tertiary-container: '#1f2a3c'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#d8e3fb'
  tertiary-fixed-dim: '#bcc7de'
  on-tertiary-fixed: '#111c2d'
  on-tertiary-fixed-variant: '#3c475a'
  background: '#101415'
  on-background: '#e0e3e5'
  surface-variant: '#323537'
typography:
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 20px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style

The design system is engineered for high-performance data environments where clarity and rapid cognitive processing are paramount. It adopts a **Modern Corporate** aesthetic with subtle **Glassmorphic** influences to provide depth without distracting from dense information sets. 

The brand personality is authoritative yet accessible—positioning the platform as a sophisticated co-pilot for data analysts. The interface prioritizes high-contrast legibility against a deep, multi-layered dark environment to reduce eye strain during long-term usage. Visual hierarchy is established through precise tonal layering rather than excessive color, ensuring that when color is used, it serves as a critical functional cue.

## Colors

This design system utilizes a sophisticated dark-mode palette rooted in deep navy and charcoal. The background architecture uses `#0f172a` for the primary application canvas, while `#1e293b` serves as the surface color for cards, sidebars, and navigational elements.

Primary actions are anchored by a vibrant Blue (`#3b82f6`), which provides a high-energy contrast against the dark base. Typography utilizes a hierarchy of grays: `White/Slate-50` for primary content to ensure maximum readability, and `Slate-400` for secondary metadata. Borders should remain subtle, using `Slate-800` to define boundaries without creating visual noise.

## Typography

The typographic system is a hybrid approach designed for both marketing clarity and data density. **Manrope** is used for headings to provide a modern, refined geometric feel. **Inter** is the workhorse for all body copy and UI controls, chosen for its exceptional legibility and neutral tone. 

For data points, coordinates, and technical values, **JetBrains Mono** is employed to provide a clear distinction between narrative text and raw data. Always maintain a minimum contrast ratio of 7:1 for body text against the navy backgrounds.

## Layout & Spacing

The design system utilizes a **12-column fluid grid** for dashboard views, transitioning to a single-column stack on mobile devices. A strict 4px base unit (soft-grid) governs all padding and margins.

On desktop, the layout features a fixed left-hand navigation (240px) and a flexible content area. Spacing between major widgets should consistently use the `lg` (24px) token to maintain an airy, professional feel. For dense data tables, the `sm` (8px) token is preferred for cell padding to maximize information density while preserving vertical rhythm.

## Elevation & Depth

Depth is achieved through **Tonal Layering** and subtle **Inner Glows** rather than heavy drop shadows. Surfaces closer to the user are lighter in tone. 

- **Level 0 (Base):** `#0f172a` — The main application background.
- **Level 1 (Surface):** `#1e293b` — Standard cards and navigation panels.
- **Level 2 (Elevated):** `#334155` — Hover states, tooltips, and dropdown menus.

To enhance the premium feel, use a 1px border with 10% white opacity on all cards to simulate a slight "rim light" effect. For modal overlays, a 12px backdrop blur (Glassmorphism) should be applied to the background to maintain context while focusing the user.

## Shapes

The design system follows a **Rounded** shape language to soften the technical nature of the data. Standard components like buttons and input fields utilize a 0.5rem (8px) border radius. Larger containers, such as dashboard widgets and modals, utilize the `rounded-lg` (16px) or `rounded-xl` (24px) tokens to create a modern, friendly SaaS aesthetic.

Iconography should follow this logic, using a 1.5pt stroke weight with rounded caps and joins to ensure visual harmony with the UI components.

## Components

### Buttons
- **Primary:** Solid `#3b82f6` with white text. Subtle 20% glow on hover using the primary color.
- **Secondary:** Transparent background with a `Slate-700` border and `Slate-200` text.
- **Ghost:** No border or background; text turns primary blue on hover.

### Input Fields
Inputs use a `Slate-800` background with a 1px `Slate-700` border. Upon focus, the border transitions to the primary blue with a 3px outer glow at 20% opacity.

### Chips & Status Indicators
Status indicators use a desaturated background version of the semantic color (e.g., 10% opacity) with a high-contrast text color for readability.
- **Success:** Emerald green background tint with bright green text.
- **Active/Process:** Blue tint with primary blue text.

### Cards
Cards are the primary container for data. They must feature a subtle `Slate-800` border and a background of `#1e293b`. Headers within cards should be separated by a thin horizontal rule to clearly define the control area from the data visualization area.

### Data Visualization
Charts should utilize a custom palette that avoids "red-green" confusion. Use the primary blue as the lead series color, followed by teal, violet, and amber for multi-series data.