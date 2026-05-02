---
name: saveday-bold-knowledge
slug: saveday-bold-knowledge
version: "2.0"
extends: brand-marketing
heavy_package: clones/save-day
description: Bold & clean knowledge tool aesthetic — high contrast black/white with signature gold accent, ultra-bold Inter Display typography, super-pill buttons.

colors:
  background: "#FCFCFC"             # near-white, never pure
  surface-light: "#FFFFFF"
  surface-gray-1: "#F5F6F7"
  surface-gray-2: "#F0F1F2"
  surface-dark-1: "#0D0D0D"
  surface-dark-2: "#0E0E0E"
  surface-dark-3: "#333333"
  text-primary: "#0D0D0D"
  text-primary-dark: "#FFFFFF"      # on dark sections
  text-secondary: "#999999"
  text-secondary-dark: "rgba(255,255,255,0.6)"
  text-muted: "rgba(0, 0, 0, 0.4)"
  text-muted-dark: "rgba(255, 255, 255, 0.4)"
  accent-gold: "#FBDA5F"
  accent-gold-hover: "#FFE066"
  link-blue: "#006AFF"
  border-hairline: "rgba(0, 0, 0, 0.1)"
  border-light: "rgba(30, 30, 31, 0.1)"
  border-dark: "rgba(255, 255, 255, 0.1)"

typography:
  display:
    fontFamily: "Inter Display, Inter, system-ui, sans-serif"
    fontSize: 64px
    lineHeight: 1.05
    letterSpacing: -0.03em
    fontWeight: 900
  display-mobile:
    fontFamily: "Inter Display, Inter, system-ui, sans-serif"
    fontSize: 40px
    lineHeight: 1.05
    letterSpacing: -0.03em
    fontWeight: 900
  heading:
    fontFamily: "Inter Display, Inter, system-ui, sans-serif"
    fontSize: 40px
    lineHeight: 1.1
    letterSpacing: -0.02em
    fontWeight: 800
  feature-heading:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: 32px
    lineHeight: 1.15
    fontWeight: 700
  body-large:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: 20px
    lineHeight: 1.5
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: 18px
    lineHeight: 1.6
  decorative:
    fontFamily: "Phudu, sans-serif"
  mono:
    fontFamily: "Inconsolata, monospace"

spacing:
  section: 100px
  section-mobile: 60px
  hero-padding-top: 140px
  card-internal: 28px

rounded:
  small: 12px
  medium: 16px
  large: 24px
  card: 32px
  pill: 160px         # super-pill, distinctive
  full: 1600px

motion:
  feel: confident-restrained
  default-duration: 300ms
  default-easing: "ease-out"
  scroll-reveal-distance: 20px
  card-hover-lift: 4px
  cta-hover-scale: 1.02

components:
  cta-primary:
    backgroundColor: "{colors.accent-gold}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.pill}"
    padding: "14px 32px"
    fontWeight: 700
  cta-secondary:
    backgroundColor: transparent
    textColor: "{colors.text-primary}"
    rounded: "{rounded.pill}"
    padding: "14px 32px"
    border: "1px solid {colors.border-hairline}"
  card:
    backgroundColor: "{colors.surface-light}"
    rounded: "{rounded.card}"
    padding: "28px"
  card-dark:
    backgroundColor: "{colors.surface-dark-2}"
    rounded: "{rounded.card}"
    padding: "28px"
  badge:
    backgroundColor: "{colors.accent-gold}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
---

# AI DESIGN PROFILE: BOLD KNOWLEDGE SaaS

> **AI INSTRUCTION:** When generating code or UI for this project, STRICTLY adhere to the Design System, Color Palette, Typography, and UI principles defined below. Do not use default browser styles or generic Tailwind defaults that conflict with these rules. This is a bold, knowledge-focused SaaS aesthetic inspired by save.day — high contrast black & white with a signature gold accent.

## 1. CORE PHILOSOPHY
- **Aesthetic:** Bold & Clean, high contrast, knowledge-tool confidence. Black and white foundation with a single warm accent color that commands attention.
- **Brand Feel:** Like a premium productivity tool — serious, fast, trustworthy. The gold accent adds warmth and approachability without sacrificing professionalism.
- **Layout Rule:** Full-width sections with generous vertical spacing (80px–120px). Content constrained to 1200px max-width. Center-aligned hero and section headings. Feature sections use alternating layouts (text+video/image).
- **Key Principle:** Let the content breathe. Minimal decoration — the bold typography and high contrast do the heavy lifting. Gold accent is used sparingly and strategically (CTA, highlights, active states only).

## 2. COLOR SYSTEM

### Light Mode (Default)
- **Page Background:** Near-white `#FCFCFC` (never pure white `#FFFFFF`).
- **Card/Surface:** White `#FFFFFF` or light gray `#F5F6F7` / `#F0F1F2`.
- **Primary Text:** Near-black `#0D0D0D` — headings and body.
- **Secondary Text:** Medium gray `#999999` — descriptions, captions.
- **Muted Text:** `rgba(0, 0, 0, 0.4)` — labels, timestamps.

### Dark Mode (Feature sections, footer)
- **Surface Background:** Near-black `#0D0D0D` / `#0E0E0E` / `#333333`.
- **Primary Text:** White `#FFFFFF`.
- **Secondary Text:** `rgba(255, 255, 255, 0.6)`.
- **Muted Text:** `rgba(255, 255, 255, 0.4)`.

### Accent & Brand
- **Signature Gold:** `#FBDA5F` / `rgb(251, 218, 95)` — THE brand color. Used for:
  - Primary CTA buttons (gold bg + black text)
  - Active/highlight states
  - Decorative elements (sparingly)
  - Key links and badges
- **Gold Hover:** Slightly brighter/saturated `#FFE066`.
- **Gold Muted:** `rgba(251, 218, 95, 0)` → `rgba(251, 218, 95, 1)` for gradient reveals.
- **Link Blue:** `#006AFF` / `rgb(0, 106, 255)` — text links only.
- **Success Green Glow:** `rgba(34, 197, 94, 0.35)` — inset glow for special cards.

### Borders & Dividers
- **Hairline border:** `rgba(0, 0, 0, 0.1) 0 0 0 0.5px` — ultra-thin card outline.
- **Light surface border:** `rgba(30, 30, 31, 0.1)` — subtle separation.
- **Dark mode border:** `rgba(255, 255, 255, 0.1)`.

### Shadows
- **Card shadow (light):** `rgba(0, 0, 0, 0.2) 0px 0px 20px -16px` — barely visible.
- **Hairline outline:** `rgba(0, 0, 0, 0.1) 0px 0px 0px 0.5px` — structural only.
- **Green glow (special):** `rgba(34, 197, 94, 0.35) 0 0 30px 8px inset, rgba(34, 197, 94, 0.12) 0 0 80px 15px inset` — for highlight cards/sections.

## 3. TYPOGRAPHY
- **Display Font (Hero/Section Headings):** 'Inter Display' or 'Inter' with `font-weight: 800-900`. Tight tracking, massive size. Fallback: 'Inter', system-ui, sans-serif.
- **Decorative Font:** 'Phudu' (Google Fonts) — used sparingly for accent text, badges, or special callouts. Playful energy without losing professionalism.
- **Body Font:** 'Inter' — weights 400 (regular), 500 (medium), 600 (semibold). Clean and legible.
- **Monospace Font:** 'Inconsolata' (Google Fonts) — for code snippets, technical labels.
- **Size Scale:**
  - Hero H1: `64px` (desktop), `40px` (mobile). Line-height: `1.05`. Letter-spacing: `-0.03em`. Font-weight: `900`.
  - Section H2: `40px` (desktop), `28px` (mobile). Line-height: `1.1`. Letter-spacing: `-0.02em`. Font-weight: `800`.
  - Feature H3: `28px–36px`. Line-height: `1.15`. Font-weight: `700`.
  - Body Large: `20px`. Line-height: `1.5`.
  - Body Default: `16–18px`. Line-height: `1.6`.
  - Small/Label: `12.8px`. Caption: `12px`.
- **Weight Rules:** Headings use `800-900` (extra bold/black). This is the signature — bold, confident, unapologetic. Body uses `400-600`. The contrast between ultra-bold headings and regular body text creates strong visual hierarchy.
- **Text Transform:** Section labels/badges may use `uppercase` with `letter-spacing: 0.05em`.

## 4. UI COMPONENTS

### Navigation
- Clean, minimal header. Logo (left) + nav links (center/right) + CTA button (right).
- Nav links: plain text, `font-weight: 600`, no background/border.
- Mobile: hamburger menu or "Try now" single CTA.
- Light background, no glassmorphism. Clean separation from content.

### Buttons
- **Primary CTA:** Gold background `#FBDA5F`, black text `#0D0D0D`, `font-weight: 700`.
  - Border-radius: `160px` (super-pill shape — this is distinctive).
  - Padding: `14px 32px`.
  - Hover: Slightly brighter gold + subtle scale `1.02`.
  - Active: `scale(0.98)`.
- **Secondary/Ghost:** Transparent bg, `1px solid rgba(0,0,0,0.15)`, black text, pill shape.
  - On dark bg: white text, `1px solid rgba(255,255,255,0.2)`.
- **Badge/Tag:** Small pill with gold or gray background, `border-radius: 160px`.

### Cards
- White background on light sections, dark `#0E0E0E` on dark sections.
- Hairline border: `rgba(0, 0, 0, 0.1) 0 0 0 0.5px`.
- Border-radius: `24px–32px` (large, rounded).
- Shadow: ultra-subtle `rgba(0, 0, 0, 0.2) 0 0 20px -16px`.
- Inner padding: `24px–32px`.

### Feature Sections
- Alternating layout: text block + video/demo on opposite sides.
- Dark background (`#0D0D0D`) for the "knowledge/search" feature section — creates dramatic contrast.
- Feature label: small text like "With SaveDay, you can" above heading.
- Feature heading: `H3`, bold `700`.
- Feature description: body text, secondary color.
- Feature video/demo: embedded video or animated GIF in rounded card frame.

### Logo Trust Bar
- "Trusted by the highest performance teams at" — small muted label.
- Row of grayscale company logos (Meta, AWS, BCG, Google, Deloitte, McKinsey).
- Logos displayed with reduced opacity or grayscale filter.

### Subfeature Grid
- Grid of feature cards (YouTube summarizer, Article summarizer, AI Search, etc.).
- Each card: icon/emoji + title + short description.
- Accordion-style expand on click (arrow-down icon).

### FAQ Section
- Accordion pattern with expand/collapse.
- Clean typography, no heavy borders.
- Arrow-down SVG indicator for expand state.

### Testimonials / Wall of Love
- Card grid with user quotes.
- Avatar + name + role.
- Cards with subtle border and shadow.

### Footer
- Dark background `#0D0D0D`.
- Final CTA section: bold heading + gold CTA button.
- Footer links in columns, muted white text.

## 5. SPACING & LAYOUT SYSTEM
- **Section Spacing:** `80px–120px` between major sections.
- **Content Max-Width:** `1200px` for containers.
- **Hero padding-top:** `120px–160px` (accounts for fixed nav).
- **Internal Component Gap:** `24px–32px` between elements.
- **Grid Gap:** `16px–24px` for card grids.
- **Button padding:** `14px 32px` (pill CTA), `10px 20px` (small buttons).
- **Border-radius scale:** `12px` (small) → `16px` (medium) → `24px` (large) → `32px` (card) → `160px` (pill/CTA) → `1600px` (full circle).
- **Responsive Breakpoints:**
  - Desktop: `> 992px`
  - Tablet: `768px – 991px`
  - Mobile: `< 767px`

## 6. ANIMATIONS & INTERACTIONS
- **Motion Level:** RESTRAINED — productivity tool aesthetic.
- **Scroll Reveal:** Subtle fade-in + slide-up (20px), duration 500ms, `ease-out`.
- **Hover on cards:** Slight lift `translateY(-4px)` + shadow increase, 300ms.
- **CTA hover:** Brightness increase + scale `1.02`, 200ms.
- **Video sections:** Auto-play muted background video for demos.
- **FAQ accordion:** Height animate with `ease-in-out`, 300ms.
- **Logo bar:** Optional subtle horizontal scroll/marquee.
- **NO:** Parallax, heavy particle effects, or scroll-jacking. Keep it fast and professional.
- **`prefers-reduced-motion`:** Respect it — fade only, no transform.

## 7. DEVELOPER IMPLEMENTATION RULES
- The gold `#FBDA5F` is used ONLY for CTA buttons, active highlights, and key accent elements. Never as a large background fill.
- Dark sections (`#0D0D0D`) are used for 1-2 feature areas max — not the entire page.
- Headings must be extra-bold (`800-900`) — this is the signature style. Regular `700` looks weak in this design system.
- Pill-shaped buttons use `border-radius: 160px`, not `50px` — the super-pill look is intentional.
- Hairline borders (`0.5px`) are preferred over solid 1px borders.
- Video/demo embeds go inside rounded card frames (`border-radius: 24px`, overflow hidden).
- Trust logos should be grayscale or low-opacity by default.
- Use `font-feature-settings` for Inter Display: `"cv11" on` (single-story a), `"ss01" on` (alternate digits).
- Mobile: Hero font-size drops to `40px`, section spacing to `60px`.
- Platform: Originally built with Webflow. Implement with any framework — the design language is framework-agnostic.
