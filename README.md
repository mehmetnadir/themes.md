# themes.md 🎨🤖

Welcome to the **themes.md** repository! This open-source community provides meticulously crafted, **AI-readable Design System Profiles (.md)** that you can feed directly into AI coding agents (like Cursor, Claude, v0, Windsurf) to generate perfectly styled, consistent, and beautiful web applications in seconds.

## The Problem
Telling an AI to "make it look modern and sleek" usually results in generic, uninspired designs. To get a truly premium UI, you need to provide specific rules for colors, typography, padding, and micro-interactions. Prompting these manually wastes tokens, time, and patience.

## The Solution
We provide **"Design Tokens as Markdown"**. Each `.md` file in our `themes/` directory is a compressed, highly-structured design language.

**How to use:**
1. Pick a theme from the `themes/` folder (e.g., `xquik-modern-saas.md`).
2. Attach the file or copy its content into your AI prompt.
3. Add: *"Build my landing page using the exact design system rules defined in this file."*
4. Watch the AI generate a pixel-perfect UI on the first try.

## Available Themes (Free Core Collection)
- **[Modern SaaS](./themes/modern-saas.md):** Dark mode first, cyber-security/dev-tool aesthetic. High tech, neon glows, and data-driven minimal styling. *(v2)*
- **[Nadir Premium Editorial](./themes/nadir-premium-editorial.md):** Sophisticated, modern editorial layout with high contrast, elegant typography, and a premium gallery feel. *(v2)*
- **[Portal Clean SaaS](./themes/portal-clean-saas.md):** Illustrated SaaS, dreamy gradient hero, minimal content sections — premium freelance tool aesthetic. *(v2)*
- **[SaveDay Bold Knowledge](./themes/saveday-bold-knowledge.md):** Bold & clean, high-contrast black/white with signature gold accent, ultra-bold Inter Display typography. *(v2 — heavy package: `clones/save-day/`)*

## Theme Formats

themes.md ekosisteminde **iki tamamlayıcı format** vardır:

- **Lightweight `.md`** (`themes/`) — AI prompt'a copy-paste için tek dosya AI Design Profile. v2 spec'i opsiyonel YAML frontmatter ekler (machine-readable token özeti). Detay: [`docs/AI-DESIGN-PROFILE-v2.md`](./docs/AI-DESIGN-PROFILE-v2.md).
- **Heavy paket** (`clones/<slug>/`) — marketplace yayını için tam paket: `meta.json` + `design-tokens.json` + `USE-THIS-THEME.md` + HTML pages + assets. Detay: [`docs/THEME-FORMAT.md`](./docs/THEME-FORMAT.md).

Bir tema her iki formatta da bulunabilir; lightweight'ın frontmatter'ındaki `heavy_package` alanı ikisi arasındaki köprüdür.

## Tasarım Kitabı

themes.md sadece bir tema kütüphanesi değil — kapsamlı bir AI-readable design ecosystem'in kalbidir. Master dokümantasyon: [`book/`](./book/)

5-katmanlı mimari: Foundation (themes.md) → Process (briefs) → Craft (subskills) → Platform (HTML/MP4) → Quality (review). Detay: [`book/00-MASTER.md`](./book/00-MASTER.md)

## Open Design Bridge

themes.md `~/01dev/open-design/` dizinindeki [Open Design](https://github.com/nexu-io/open-design) çıktılarını otomatik `motion/captures/`'a yakalar. Detay: [`integrations/open-design/INTEGRATION.md`](./integrations/open-design/INTEGRATION.md).

## The Marketplace Vision 🚀
We are building a future marketplace for AI Design Tokens! While core themes will always remain free and open-source here, designers and developers will soon be able to **sell their own custom-crafted .md themes** on our platform.
See our [VISION.md](./VISION.md) for details on the upcoming marketplace, subscription models, and how you can earn a 70% commission on your designs!

## Contributing
We welcome contributions! Have you crafted an amazing design prompt that always yields beautiful results? Turn it into a Markdown theme and submit a Pull Request. Read our [CONTRIBUTING.md](./CONTRIBUTING.md) for formatting guidelines.

---
*Built for the AI-First Generation of Developers.*
