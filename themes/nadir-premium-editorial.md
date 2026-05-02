---
name: nadir-premium-editorial
slug: nadir-premium-editorial
version: "2.0"
extends: editorial
description: Editorial gallery aesthetic — like a high-end fashion magazine or art exhibit. Oversized typography, dramatic spacing, breaking the grid.

colors:
  background: "#F9F9F7"          # cream, never pure white
  background-dark: "#1A1A1A"     # dark mode adapt
  text-primary: "#121212"
  text-primary-dark: "#EBEBE6"   # dark mode
  text-secondary: "#4A4A4A"
  accent-terracotta: "#C16E5A"
  accent-forest: "#2D4A3E"
  border-subtle: "#E5E5E5"

typography:
  display:
    fontFamily: "Playfair Display, Cormorant Garamond, PP Editorial New, serif"
    fontSize: 96px               # text-7xl, hero size
    lineHeight: 1.05
    letterSpacing: -0.02em
    fontWeight: 700
  display-italic:
    fontFamily: "Playfair Display Italic, Cormorant Garamond Italic, serif"
    fontSize: 96px
    lineHeight: 1.05
    fontWeight: 700
  heading:
    fontFamily: "Playfair Display, Cormorant Garamond, serif"
    fontSize: 48px
    lineHeight: 1.15
  body:
    fontFamily: "Helvetica Neue, Inter, Neue Montreal, sans-serif"
    fontSize: 16px
    lineHeight: 1.6
    fontWeight: 400

spacing:
  section: 160px                  # generous, almost uncomfortable
  hero-padding: 120px
  card-internal: 0                # no card-based layouts — fluid canvas

rounded:
  image: 0                        # sharp, no rounding
  button-pill: 50px
  button: 0                       # text links with underline

motion:
  feel: calm-fluid
  default-duration: 500ms
  default-easing: "ease-in-out"
  scroll-reveal-mask: true        # text slides up into view
  parallax: enabled

components:
  cta-text-link:
    backgroundColor: transparent
    textColor: "{colors.text-primary}"
    textDecoration: underline
    padding: "0"
  cta-pill-ghost:
    backgroundColor: transparent
    textColor: "{colors.text-primary}"
    rounded: "{rounded.button-pill}"
    padding: "12px 32px"
    border: "1px solid {colors.text-primary}"
  image:
    rounded: "{rounded.image}"
    filter: "contrast(1.05) saturate(0.95)"
---

# AI DESIGN PROFILE: NADIR PREMIUM EDITORIAL

> **AI INSTRUCTION:** When generating code or UI for this project, STRICTLY adhere to the Design System, Color Palette, Typography, and UI principles defined below. Do not use default browser styles or generic Tailwind defaults that conflict with these rules. This is a high-end, editorial gallery aesthetic.

## 1. CORE PHILOSOPHY
- **Aesthetic:** Editorial, Premium Gallery, Sophisticated, and Elegant.
- **Brand Feel:** Like a high-end fashion magazine or an exclusive art exhibit. Focus on oversized typography and dramatic spacing.
- **Layout Rule:** Breaking the grid. Use generous, almost uncomfortable amounts of whitespace. Favor asymmetrical image placements and overlapping text layers.

## 2. COLOR SYSTEM
- **Background:**
  - Primary Background: Off-white/Cream `#F9F9F7` (Never pure white) or a deep charcoal `#1A1A1A` if adapting to dark mode.
- **Typography:**
  - Primary Headings: Charcoal Black `#121212` (for light mode) or Soft Sand `#EBEBE6` (for dark mode).
  - Body Text: Muted Dark Gray `#4A4A4A`.
- **Accents & Brand:**
  - Primary Accent: Terracotta `#C16E5A` or Forest Green `#2D4A3E`. Use very sparingly (e.g., for a single button or an active state dot).
- **Borders:**
  - Minimal to no borders. Rely entirely on typography and spacing to create structure. If needed, use extremely fine lines (`#E5E5E5`).

## 3. TYPOGRAPHY
- **Primary Font (Headings):** A high-contrast Serif font (e.g., 'Playfair Display', 'Cormorant Garamond', or 'PP Editorial New').
- **Body Font:** A clean, understated Sans-serif (e.g., 'Helvetica Neue', 'Inter', or 'Neue Montreal').
- **Styling constraints:**
  - Headings should often be italicized for emphasis.
  - Use extremely large typography for Hero sections (e.g., `text-7xl` or higher).

## 4. UI COMPONENTS
- **Images/Media:**
  - No rounded corners for images. Keep them sharp (`rounded-none`).
  - Apply subtle granular noise or film grain overlay to images.
- **Buttons:**
  - Only text links with a solid underline, or pill-shaped borders with transparent backgrounds. No bulky solid buttons.
- **Navigation:**
  - Minimalist. Hide navigation elements until scrolled, or use a simple hamburger menu with an elegant full-screen overlay.
- **Micro-interactions:**
  - Slow, fluid animations. Use `ease-in-out` with longer durations (e.g., `500ms`).
  - Parallax scrolling on images.
  - Reveal text on scroll with a built-in mask animation (text sliding up into view).

## 5. DEVELOPER IMPLEMENATION RULES
- Do not use standard card-based layouts. Everything should feel like a fluid canvas.
- Maintain a strict baseline grid for rhythm.
- White space is not empty space; it is the most important element of this design.
