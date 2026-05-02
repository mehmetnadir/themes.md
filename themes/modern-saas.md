---
name: modern-saas
slug: modern-saas
version: "2.0"
extends: saas-dashboard
overrides:
  MOTION_INTENSITY: 4   # saas-dashboard default 3, hafif neon glow + stagger için yukarı
description: Dark-mode first, cyber-security/dev-tool aesthetic. Bento-grid asymmetrical, neon glows, glassmorphism cards.

colors:
  background: "#000000"
  background-alt: "#050505"
  surface: "rgba(20, 20, 25, 0.4)"
  surface-glassmorphism: "rgba(20, 20, 25, 0.4)"
  text-primary: "#FFFFFF"
  text-secondary: "#A1A1AA"
  accent-primary: "#3B82F6"
  accent-success: "#10B981"
  border: "#27272A"
  border-subtle: "rgba(255, 255, 255, 0.1)"

typography:
  display:
    fontFamily: "Inter, Geist, Outfit, system-ui, sans-serif"
    fontSize: 48px
    lineHeight: 1.1
    letterSpacing: -0.02em
    fontWeight: 700
  heading:
    fontFamily: "Inter, Geist, Outfit, sans-serif"
    fontSize: 32px
    lineHeight: 1.2
    fontWeight: 700
  body:
    fontFamily: "Inter, Geist, Outfit, sans-serif"
    fontSize: 16px
    lineHeight: 1.5
    fontWeight: 400
  body-medium:
    fontFamily: "Inter, Geist, Outfit, sans-serif"
    fontSize: 16px
    fontWeight: 500
  mono:
    fontFamily: "JetBrains Mono, Fira Code, monospace"
    fontSize: 14px

spacing:
  section: 96px
  card-internal: 24px
  card-gap: 16px

rounded:
  card: 12px
  button: 8px
  small: 6px

motion:
  feel: energetic-data
  default-duration: 300ms
  default-easing: "cubic-bezier(0.4, 0, 0.2, 1)"
  press-scale: 0.95
  load-stagger: 50ms

components:
  cta-primary:
    backgroundColor: "#FFFFFF"
    textColor: "#000000"
    rounded: "{rounded.button}"
    padding: "10px 20px"
  cta-ghost:
    backgroundColor: transparent
    textColor: "{colors.text-primary}"
    rounded: "{rounded.button}"
    padding: "10px 20px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "24px"
---

# AI DESIGN PROFILE: MODERN-SAAS

> **AI INSTRUCTION:** When generating code or UI for this project, STRICTLY adhere to the Design System, Color Palette, Typography, and UI principles defined below. Do not use default browser styles or generic Tailwind defaults that conflict with these rules.

## 1. CORE PHILOSOPHY
- **Aesthetic:** Dark Mode First, high-tech, cyber-security, or premium dev-tool vibe.
- **Brand Feel:** Minimalist, data-driven, sharp, and lightning-fast.
- **Layout Rule:** Maximize whitespace. Prioritize data legibility. Use Bento-grid style asymmetrical layouts where possible.

## 2. COLOR SYSTEM
- **Background:**
  - App Background: Solid Black `#000000` (or `#050505`).
  - Card Backgrounds: Dark gray, high transparency with glassmorphism (`rgba(20, 20, 25, 0.4)`).
- **Typography:**
  - Primary Headings (H1, H2): Pure White `#FFFFFF`.
  - Body Text: Muted Silver `#A1A1AA`.
- **Accents & Brand:**
  - Primary Accent: Electric/Ice Blue (`#3B82F6`) or Emerald Green (`#10B981`) for success/speed indicators.
  - Interactive Elements: On hover, elements should have a slight neon glow of the accent color.
- **Borders:**
  - Cards & Sections: Hairline, highly transparent borders (`#27272A` or `rgba(255, 255, 255, 0.1)`).

## 3. TYPOGRAPHY
- **Primary Font (Headings):** 'Inter', 'Geist', or 'Outfit' (Tech-focused, grotesque sans-serif).
- **Body Font:** Same sans-serif family, but lighter weights (`font-normal`, `font-medium`).
- **Letter Spacing:** Apply tight tracking to headings (`tracking-tight` or `-0.02em`).
- **Data/Monospace:** Use 'JetBrains Mono' or 'Fira Code' exclusively for numbers, stats, and code blocks.

## 4. UI COMPONENTS
- **Cards:**
  - Medium border radius (`rounded-xl` or `12px`).
  - Must include `backdrop-blur-md`.
  - Subtle inner glow or gradient border on the top edge to simulate light hitting the card.
- **Buttons:**
  - Primary CTA: Solid background or blurred, white text, subtle outer glow.
  - Secondary: Ghost buttons with just a hairline border.
- **Micro-interactions:**
  - Hover states should slightly increase border opacity.
  - Click states should scale down slightly (`active:scale-95`).
  - Use staggered fade-in animations for initial page load.

## 5. DEVELOPER IMPLEMENATION RULES
- Keep background gradients to an absolute minimum; rely on "crisp text" and "thin neon borders".
- Avoid heavy, dark drop shadows (`drop-shadow-xl`); instead, use wide, low-opacity colored glows.
