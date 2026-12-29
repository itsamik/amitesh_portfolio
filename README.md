# Amitesh Kumar — Personal Portfolio

An editorial, interactive personal portfolio built for **Amitesh Kumar** (Founder's Office, Strategy, Growth & Operations) inspired by the layout architecture, visual restraint, and scroll-driven interactions of [geoffreyheckmann.com](https://www.geoffreyheckmann.com/en).

## Tech Stack
- **React 19 + TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **Framer Motion** (scroll-linked seam cable, progressive timeline spine, intro orbital sequence, 3D carousel transitions, modal & card flip animations)
- **Lucide React**
- **Node.js backend** (`server/contact.mjs`) serving the production build and handling `POST /api/contact`

## Key Sections
- **Intro Sequence** — Orbital concentric ring reveal with `AK` monogram, skip control, and replay button.
- **00 · Hero** — Luminous `AMITESH KUMAR.` typography over a subtle horizontal marquee, background-removed real portrait photograph (`public/assets/amitesh-portrait.webp`), cursor parallax, and an interactive **Human Specs** radial callout toggle.
- **01 · Selected Work** — Discipline filter bar with inline counts, 3D perspective carousel, flippable cards, and a full 6-part editorial case-study modal covering Thynaa Healthy Naturally, ISKCON Prayagraj (Mahakumbh 2025), Scaler, Google Search Lab, Trainity, Shivam Handloom, and Be-Quirky.
- **02 · Experience** — Scroll-drawn vertical editorial timeline with category filtering, expandable responsibilities/outcomes, and Education strip.
- **03 · Capabilities** — Interactive beveled SVG hexagonal capability clusters across Business & Strategy, Operations & Management, Data & Analytics, and Technology & Digital — paired with a sticky detail inspector and zero arbitrary skill ratings.
- **04 · About Me & Achievements** — Authentic biography, personal interests, interactive `THINK → BUILD → TEST → LEARN → SCALE` orbital cycle around `AK`, and large-numeral achievements block.
- **05 · Contact** — High-contrast dark finale with direct Email / LinkedIn / Phone links and a validated contact form connected to `POST /api/contact`.

> The reference site's **Method** section has been intentionally removed and all navigation numbering updated (`00`–`05`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Server

```bash
npm run build
npm run start
```

By default `npm run start` listens on `http://localhost:4173` (override with `PORT=4180 npm run start`).

### Contact Form Backend
- In **dev** (`vite.config.ts`) and **production** (`server/contact.mjs`), `POST /api/contact` validates fields and stores submissions in `data/messages.json`.
- To forward messages via email using **Resend**, set:
  ```bash
  RESEND_API_KEY=your_key
  CONTACT_TO_EMAIL=amitesh.kumar2027@mastersunion.org
  CONTACT_FROM_EMAIL=portfolio@yourdomain.com
  ```
- For static-only deployments without a Node server, set `VITE_CONTACT_ENDPOINT` at build time to your Formspree / Web3Forms / custom API endpoint. If no backend endpoint is reachable, the UI honestly notifies the visitor and provides a pre-filled `Open in Email App` (`mailto:`) button.
