---
name: portal-clean-saas
slug: portal-clean-saas
version: "2.0"
extends: brand-marketing
description: Illustrated SaaS, dreamy gradient hero, minimal content sections — premium freelance tool aesthetic inspired by Portal (useportal.net).

colors:
  background: "#F7F7F7"
  surface: "#FFFFFF"
  text-primary: "#000000"
  text-secondary: "rgba(0,0,0,0.6)"
  text-muted: "rgba(0,0,0,0.4)"
  accent-primary: "#007AFF"
  accent-hover: "#0099FF"
  accent-active: "#005FC6"
  accent-glow: "#8CC2FF"
  border: "rgba(0,0,0,0.15)"
  border-separator: "#D9D9D9"
  hero-sky-top: "#1a1a4e"
  hero-sky-mid: "#2d2b7c"
  hero-horizon-pink: "#e8808a"
  hero-horizon-coral: "#f4a985"
  hero-horizon-orange: "#f8c87c"
  hero-mountain-1: "#1a3a3a"
  hero-mountain-2: "#0d2626"
  hero-star-glow: "rgba(180, 239, 249, 0.8)"

typography:
  display:
    fontFamily: "Perfectly Nineties Regular, Playfair Display, DM Serif Display, serif"
    fontSize: 48px
    lineHeight: 1.1
    letterSpacing: -0.02em
  display-mobile:
    fontFamily: "Perfectly Nineties Regular, Playfair Display, DM Serif Display, serif"
    fontSize: 36px
    lineHeight: 1.1
    letterSpacing: -0.02em
  heading:
    fontFamily: "Perfectly Nineties Regular, Playfair Display, serif"
    fontSize: 36px
    lineHeight: 1.2
  subheading:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: 24px
    lineHeight: 1.3
    fontWeight: 600
  body-large:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: 18px
    lineHeight: 1.5
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: 16px
    lineHeight: 1.5
  caption:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: 14px
  mono:
    fontFamily: "IBM Plex Mono, Fragment Mono, monospace"
    fontSize: 14px

spacing:
  section-min: 100px
  section-max: 180px
  card-internal: 24px
  card-internal-large: 40px
  card-gap: 40px
  grid-gap: 16px
  container-text: 700px
  container-full: 1200px

rounded:
  card: 24px
  card-hero: 40px
  button: 50px
  small: 16px

motion:
  feel: calm-premium
  default-duration: 500ms
  default-easing: "cubic-bezier(0.44, 0, 0.56, 1)"
  hover-easing: "ease"
  hover-duration: 200ms
  scroll-reveal-distance: 20px
  press-scale: 0.97

components:
  cta-primary:
    backgroundColor: "{colors.accent-primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.button}"
    padding: "12px 24px"
  cta-hero:
    backgroundColor: transparent
    textColor: "#FFFFFF"
    rounded: "{rounded.button}"
    padding: "14px 32px"
  cta-secondary:
    backgroundColor: transparent
    textColor: "{colors.text-primary}"
    rounded: "{rounded.button}"
    padding: "12px 24px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "24px"
  card-hero:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card-hero}"
    padding: "40px"
  icon-button:
    backgroundColor: "{colors.surface}"
    rounded: "50%"
    padding: "0"
    size: "48px"

assets:
  hero-product: "https://framerusercontent.com/images/a0dJIrS6DWxVsDPzjVpt1qGmHHk.webp"
  customization-showcase: "https://framerusercontent.com/images/JXR6jjJ29QlC8NvxRBJ2QbkHyo8.webp"
  decorative-star-svg: "https://framerusercontent.com/images/f2oh4Suv8obSeW9fraOlWiB0k.svg"
  logo-svg: "https://framerusercontent.com/images/tPyzjYQlX4UO5r04F6dJBKg76cQ.svg"
  og-image: "https://framerusercontent.com/images/WHmmty0mOv1Z8l7qMLwjGOGpPs.png"
---

# AI DESIGN PROFILE: PORTAL CLEAN SAAS

> **AI INSTRUCTION:** When generating code or UI for this project, STRICTLY adhere to the Design System, Color Palette, Typography, and UI principles defined below. Do not use default browser styles or generic Tailwind defaults that conflict with these rules. This is a minimal, copy-focused, premium freelance SaaS aesthetic inspired by Portal (useportal.net).

## 1. CORE PHILOSOPHY
- **Aesthetic:** Illustrated SaaS, dreamy gradient hero, minimal content sections. The hero is dramatic and immersive; everything below is clean and restrained.
- **Brand Feel:** Like a premium freelance tool — magical first impression (illustrated hero), then professional and trustworthy content sections. Playful yet serious.
- **Layout Rule:** Generous vertical spacing (80px–180px between sections). Content containers max 700px for text, 1200px for full-width. Center-aligned hero, left-aligned features. Alternate image placement (left/right) for feature sections.
- **Hero Concept:** Full-viewport illustrated scene — dark night sky gradient with stars, sunset horizon glow, mountain silhouettes, and a whimsical robot character. Product mockup floats in the center with glassmorphism frame.

## 2. COLOR SYSTEM
- **Hero Background (Full-viewport gradient scene):**
  - Sky Top: Deep Indigo `#1a1a4e` → Mid: Royal Blue `#2d2b7c`
  - Horizon: Warm Pink `#e8808a` → Coral/Peach `#f4a985` → Soft Orange `#f8c87c`
  - Mountain Silhouettes: Dark Teal `#1a3a3a` → `#0d2626`
  - Stars: Small white/cyan dots with `rgba(180, 239, 249, 0.8)` glow
  - Overall: CSS gradient layers + SVG/CSS shapes for mountains + absolute-positioned decorative elements
- **Content Background (below hero):**
  - Page Background: Warm Light Gray `#F7F7F7` (never pure white).
  - Card Backgrounds: Pure White `#FFFFFF` with ultra-subtle 3-layer box shadow.
  - Glassmorphism Layer: `rgba(255, 255, 255, 0.8)` with `backdrop-filter: blur(10px)`.
- **Typography (Hero — on dark gradient):**
  - Hero Headings: Pure White `#FFFFFF`.
  - Hero Body Text: `rgba(255, 255, 255, 0.8)`.
  - Hero Muted: `rgba(255, 255, 255, 0.6)`.
- **Typography (Content sections — on light background):**
  - Primary Headings (H1, H2): Pure Black `#000000`.
  - Body Text: Black with reduced opacity `rgba(0, 0, 0, 0.6)` or Dark Gray `#4A4A4A`.
  - Muted/Secondary: `rgba(0, 0, 0, 0.4)`.
- **Accents & Brand:**
  - Primary Accent: iOS System Blue `#007AFF` — used for ALL interactive elements (buttons, links, hover states).
  - Hover Blue: Brighter `#0099FF`.
  - Active/Pressed Blue: Deeper `#005FC6`.
  - Soft Blue Tint: `rgba(0, 122, 255, 0.1)` for subtle background highlights.
  - Light Blue Glow: `rgb(140, 194, 255)` / `#8CC2FF` — button inner top glow.
- **Decorative & Glow:**
  - Cyan/Turquoise Glow: `rgba(180, 239, 249, 0.8)` — drop-shadow on decorative SVG stars.
  - Purple-Gray: `rgb(83, 83, 152)` — decorative text accent.
  - Dark Overlay: `#1D375233` — dark blue-gray overlay (~20% opacity).
- **Borders:**
  - Standard: `rgba(0, 0, 0, 0.15)` — barely visible, structural only.
  - Dashed variant: `1px dashed rgba(0, 0, 0, 0.2)` for secondary containers.
  - Separator: `#D9D9D9` for horizontal rules.
- **Shadows (3-Layer System):**
  - Card Shadow (3-layer): `0 0.6px 2.3px -0.42px rgba(0,0,0,0.03), 0 2.3px 8.7px -0.83px rgba(0,0,0,0.04), 0 10px 38px -1.25px rgba(0,0,0,0.08)`.
  - Card Shadow (6-layer smooth): `-0.236px 0.707px 0.745px -0.292px rgba(0,0,0,0.018), -0.602px 1.807px 1.904px -0.583px rgba(0,0,0,0.018), -1.207px 3.622px 3.818px -0.875px rgba(0,0,0,0.019), -2.289px 6.866px 7.237px -1.167px rgba(0,0,0,0.021), -4.549px 13.647px 14.385px -1.458px rgba(0,0,0,0.024), -10px 30px 31.623px -1.75px rgba(0,0,0,0.033)`.
  - Inner Glow (glassmorphism large): `inset 0 0 40px rgba(255,255,255,0.8), inset 0 0 60px rgba(255,255,255,0.4), inset 0 2px 2px rgba(0,0,0,0.4)`.
  - Inner Glow (glassmorphism small): `inset 0 0 20px rgba(255,255,255,0.8), inset 0 0 30px rgba(255,255,255,0.4), inset 0 2px 2px rgba(0,0,0,0.4)`.
  - Card Inner Border: `inset 0px 0.5px 0px 0.5px rgba(255,255,255,0.6), inset 0px 0px 30px rgba(255,255,255,0.4), inset 0px 0px 12px rgba(255,255,255,0.8)`.
  - Button Shadow: `inset 0px 1px 0px 0px rgb(255,255,255), 0px 0px 0px 1px rgba(0,0,0,0.15), 0px 3px 2px rgba(0,0,0,0.06)`.
  - Blue Button Inner: `inset 0px 1px 0px 1px rgb(140, 194, 255)`.
  - Card Frame: `0 0 0 1px #F7F7F7` or `0 0 0 5px rgb(247,247,247)`.
  - Decorative Glow: `drop-shadow(0px 0px 4px rgba(180, 239, 249, 0.8))`.
  - These shadows are intentionally almost invisible — elevation is felt, not seen.

## 3. TYPOGRAPHY
- **Display Font (Hero/Feature Headings):** 'Perfectly Nineties Regular' (custom, hosted on Framer CDN: `framerusercontent.com/assets/Sxss88OBDhrpgdc56vABFKrBCk.woff2`). OpenType features: `"blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on`. Fallback alternatives: 'Playfair Display' or 'DM Serif Display'.
- **Secondary Display Font:** 'Myfont Regular' (custom, hosted on Framer CDN: `framerusercontent.com/assets/Z0kntLl7uqiwlToIhnK1lsYecu4.woff2`) — used for specific labels/decorative text.
- **Primary Font (UI & Body):** 'Inter' — weights 400 (regular), 500 (medium), 600 (semibold), 700 (bold). Loaded via Framer CDN with extensive unicode-range support.
- **Monospace Font:** 'IBM Plex Mono' (400, 400i, 700, 700i) and 'Fragment Mono' (400) — for pricing, technical details, labels. Both via Google Fonts.
- **Size Scale:**
  - Hero H1: `48px` (desktop), `36px` (mobile). Line-height: `1.1em`. Letter-spacing: `-0.02em`.
  - Section H2: `36px` (desktop), `28px` (mobile). Line-height: `1.2em`.
  - Sub-heading H3: `24px–30px`. Line-height: `1.3em`.
  - Body Large: `18px`. Line-height: `1.5em`.
  - Body Default: `16px`. Line-height: `1.5em`.
  - Small/Label: `14px`. Caption: `12px`.
- **Weight Rules:** Headings are `bold` (700). Body text is `regular` (400) or `medium` (500). Never use `light` (300) — it hurts readability on light backgrounds.

## 4. UI COMPONENTS

### Navigation
- Fixed/sticky top, full-width, transparent over hero gradient.
- Logo (icon + wordmark) on left, navigation links + CTA pill button on right.
- Nav links: "Product" (pill badge style), "Blog", "Contact" — minimal, max 3-4 items.
- All nav text is white when over the hero gradient, transitions to dark when scrolled past hero.
- On light background sections: Glassmorphism `background: rgba(255, 255, 255, 0.8)` + `backdrop-filter: blur(10px)`.

### Buttons
- **Hero CTA (on dark gradient):** Transparent background, `1.5px solid rgba(255, 255, 255, 0.5)` border, white text, pill shape (`border-radius: 50px`), padding `14px 32px`. Hover: border becomes `rgba(255, 255, 255, 0.8)`, subtle white glow.
- **Primary CTA (on light sections):** Background `#007AFF`, text white, fully rounded pill shape (`border-radius: 50px`), padding `12px 24px`.
  - Hover: `#0099FF` with smooth 200ms transition.
  - Active: `#005FC6` with `transform: scale(0.97)`.
  - Inner glow: `inset 0px 1px 0px 1px rgb(140, 194, 255)`.
- **Secondary/Ghost:** Transparent background, `1px solid rgba(0, 0, 0, 0.15)` border, black text, pill shape.
  - Hover: Background fills to `rgba(0, 0, 0, 0.05)`.
- **Nav Pill Badge:** Small pill with `rgba(255, 255, 255, 0.15)` background + `rgba(255, 255, 255, 0.3)` border, white text. Used for active nav items on dark hero.
- **Icon Buttons:** Circle shape (`border-radius: 50%`), 48px diameter, centered icon (17px).

### Cards
- Pure white `#FFFFFF` background.
- Large border-radius: `24px` for standard cards, `40px` for hero/showcase cards.
- 3-layer ultra-subtle shadow (see §2 Shadows).
- Inner glassmorphism glow for premium feel.
- Padding: `24px–40px` internal.
- NO visible borders by default — shadow provides the separation.

### Feature Sections
- Two-column layout: text (left) + product screenshot (right), alternating.
- Text side: H2 heading + body paragraph + optional feature list with small icons.
- Image side: Product mockup in a white card frame with shadow.
- Feature icon cards: 4-column grid, each with SVG icon + bold title + description.

### Pricing Cards
- White card with shadow.
- Price in large monospace font (IBM Plex Mono).
- Feature list with checkmarks.
- Primary CTA button at bottom.
- Optional "Popular" badge with blue accent background.

### How It Works / Steps
- Numbered steps (1–5), horizontal on desktop, vertical on mobile.
- Each step: Number badge (circle, blue or black) + title (bold) + description.
- Connected by subtle line or arrow between steps.

### Footer
- Minimal — just essential links (Contact, Blog, Legal) + copyright.
- Small text (`14px`), muted color.
- No heavy footer grids or social icons.

## 5. SPACING & LAYOUT SYSTEM
- **Section Spacing:** `100px–180px` between major sections (hero, features, pricing, CTA).
- **Content Max-Width:** `1200px` for full-width containers, `700px` for text-only sections.
- **Internal Component Gap:** `40px` between cards, `20px–24px` inside cards.
- **Grid Gap:** `16px–24px` for card grids, `4px` for tight icon grids.
- **Responsive Breakpoints:**
  - Desktop: `> 1200px`
  - Tablet: `810px – 1199px`
  - Mobile: `< 809px`

## 6. ANIMATIONS & INTERACTIONS
- **Philosophy:** Subtle and purposeful. No flashy animations — every motion should feel natural.
- **Scroll Reveal:** Elements fade in + slide up (`translateY(20px) → 0`) on scroll entry. Duration: `500ms`, easing: `ease-out`.
- **Hover Transitions:** Color changes with `transition: color 0.4s cubic-bezier(0.44, 0, 0.56, 1) 0s`. Shadow and background with `transition: all 200ms ease`.
- **Button Press:** `transform: scale(0.97)` on active state.
- **GPU Acceleration:** Apply `will-change: transform` on interactive elements (Framer uses `var(--framer-will-change-effect-override, transform)`).
- **Backdrop Blur Levels:** `blur(2px)` overlay modals, `blur(7px)` medium glass, `blur(10px)` nav bar, `blur(12px)` heavy glassmorphism.
- **Framer Motion:** Runtime JS animations (no CSS @keyframes). Scroll reveal via `data-framer-appear-id` attributes.
- **NO:** Parallax, complex SVG animations, or scroll-jacking. Keep it fast and clean.

## 7. DEVELOPER IMPLEMENTATION RULES
- Always use the warm gray background `#F7F7F7`, never pure white `#FFFFFF` for page background.
- Cards get white backgrounds; the page does not.
- Shadows are almost invisible — if you can clearly see the shadow, it's too strong. Reduce opacity.
- Blue accent `#007AFF` is the ONLY brand color. Do not introduce secondary accent colors.
- All border-radius values should be large: minimum `16px` for small elements, `24px` for cards, `50px` for buttons.
- Text containers should never exceed `700px` width — this ensures optimal reading line length.
- Product screenshots/mockups should be placed inside white card frames, never floating directly on the gray background.
- Mobile: Stack all multi-column layouts to single column. Reduce section spacing to `60px–80px`.
- Use CSS Grid for card layouts, Flexbox for inline elements.
- Prefer `gap` property over margins for consistent spacing.

## 8. ASSET REFERENCE (IMAGE URLs)
- **Favicon/Logo SVG:** `https://framerusercontent.com/images/tPyzjYQlX4UO5r04F6dJBKg76cQ.svg`
- **OG Social Image:** `https://framerusercontent.com/images/WHmmty0mOv1Z8l7qMLwjGOGpPs.png`
- **Hero Product Screenshot:** `https://framerusercontent.com/images/a0dJIrS6DWxVsDPzjVpt1qGmHHk.webp`
- **Portal Customization Showcase:** `https://framerusercontent.com/images/JXR6jjJ29QlC8NvxRBJ2QbkHyo8.webp`
- **Decorative Star/Dot SVG (repeated 7x):** `https://framerusercontent.com/images/f2oh4Suv8obSeW9fraOlWiB0k.svg`
- All assets hosted on `framerusercontent.com`. Full list: 55+ SVG, WebP, PNG files.
- Site built with **Framer** (build ID: 5da54f8), designed by **Roman Tesliuk**.
