# Anna Makagonov — Portfolio (Next.js)

A five-page **dark-mode** editorial portfolio site built with **Next.js 14
(App Router)**, **TypeScript**, and **Tailwind CSS**. It's a faithful port
of the revised Claude-designed `.dc.html` reference into an idiomatic
React/Next app.

**Pages:** Home, Work, About, Contact, Résumé.

**Visual language:** near-black surfaces (`#050506`), hot-pink accent
(`#ff3b6b`) with a pink → purple (`#b15bff`) gradient on key words, pill
buttons and tags, a pulsing radial glow behind every hero, and the **Outfit**
sans-serif throughout (with **JetBrains Mono** for labels/metadata).

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Available scripts

| Command         | What it does                              |
|-----------------|-------------------------------------------|
| `npm run dev`   | Start the dev server with hot reload      |
| `npm run build` | Production build                          |
| `npm start`     | Serve the production build                |
| `npm run lint`  | Run `next lint`                           |

## Project structure

```
app/
  layout.tsx        Root layout (fonts, metadata)
  globals.css       Tailwind base + scroll-reveal + print rules
  page.tsx          Home
  work/page.tsx     Selected Work + AI side projects
  about/page.tsx    Bio, timeline, toolkit, venues
  contact/page.tsx  Contact form (mailto) + direct links
  resume/page.tsx   Print-optimized résumé (with “Save PDF” button)
components/
  SiteHeader.tsx    Sticky top nav (per-page active state)
  SiteFooter.tsx    Big “Let’s talk” footer (Home, Work, About)
  CompactFooter.tsx Slim footer (Contact)
  RadialGlow.tsx      The pink-to-purple glow blob behind every hero
  RevealOnScroll.tsx  IntersectionObserver-powered fade-ins
  AnimatedCount.tsx   Easing counter for the “By the numbers” stats
  ImageSlot.tsx       Drop-in image placeholder (set `src` to fill)
  ContactForm.tsx     Client-side form that opens a mailto: draft
  PrintButton.tsx     `window.print()` trigger on the résumé page
  EmailLink.tsx       Runtime-assembled mailto: link (anti-scraper)
  use-email.ts        Hook backing `EmailLink`
```

## Design tokens

Configured in `tailwind.config.ts` under `theme.extend`:

| Token            | Color                            |
|------------------|----------------------------------|
| `bg`             | `#050506` (page surface)         |
| `bg-2`           | `#0a0a0d` (footer / panels)      |
| `bg-3`           | `#0b0b0e` (cards in grids)       |
| `bg-4`           | `#0e0e12` (image slot fill)      |
| `text`           | `#ffffff`                        |
| `muted`          | `#a9a9b2` (body copy)            |
| `muted-3`        | `#8d8d96` (secondary labels)     |
| `muted-4`        | `#83838c` (tertiary labels)      |
| `line`           | `rgba(255,255,255,0.07)` (hair)  |
| `edge-3`         | `#2e2e34` (button outlines)      |
| `accent`         | `#ff3b6b` (hot pink)             |
| `accent-2`       | `#b15bff` (purple, gradient end) |
| `green`          | `#3ee08f` (“available” dot)      |
| `sheet`          | `#ffffff` (résumé printable)     |
| `sheet-ink`      | `#1c1a16`                        |

The `.text-grad` utility renders the pink→purple gradient on accent words.

**Fonts** — **Outfit** (display + body, weights 300–700), **JetBrains Mono**
(labels & metadata), both loaded from Google Fonts in `app/layout.tsx`.

**Max content width** — `1280px` (résumé page uses `1000px`).

## Notable mechanics carried over

- **Scroll reveals.** Elements with `data-reveal` start at
  `opacity: 0` / `translateY(28px)` and reveal via an
  `IntersectionObserver` once they enter view. Mounted by
  `<RevealOnScroll />` per page.
- **Animated counters.** `<AnimatedCount target={1_000_000} format="money" />`
  eases up to the target the first time it scrolls into view.
- **Email obfuscation.** The literal address is assembled in the browser at
  runtime by `useEmail()` so CDN/scraper rewrites can't snag it before render.
- **Marquee.** The “Trusted on stages for” strip uses a pure-CSS
  `keyframes marquee` running on two duplicated rows.
- **Print mode.** The résumé page hides nav + tip strip via
  `[data-noprint]` and forces a white background, so the on-screen sheet
  prints cleanly as a PDF.

## Filling in the project screenshots

`<ImageSlot />` renders a labeled placeholder by default. To populate one,
drop a file into `public/` and pass `src`:

```tsx
<ImageSlot src="/sphere.png" alt="thesphere.com homepage" placeholder="Sphere" />
```

## Deploy

This is a stock Next.js app, so [Vercel](https://vercel.com) deploys it with
zero config. `npm run build` then `npm start` works anywhere Node 18+ runs.
