# Clarity

Clarity is a marketing landing page for a spreadsheet-replacement SaaS product aimed at mid-sized businesses. It's a strictly dark-mode, single-page static site — no framework, no build step.

## Features

- **Nine sections**: nav, hero, social proof, features, how it works, testimonials, pricing, final CTA, footer
- **Typewriter hero effect** — cycles through target audiences ("Finance teams", "Operations teams", ...)
- **Scroll-reveal animations** — sections fade/slide in as you scroll, via `IntersectionObserver`
- **Signup modal** — accessible (focus-trapped, Escape/backdrop to close) name + email capture on "Start Free Trial"
- **Monthly / Annual pricing toggle** — switches Starter and Pro between monthly and discounted annual rates
- Fully responsive, keyboard-accessible, and respects `prefers-reduced-motion`

## Tech stack

Plain HTML5, vanilla CSS3 (custom properties, Grid/Flexbox), and vanilla ES6+ JS. No frameworks, no bundler, no npm install required.

## Project structure

```
/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
└── assets/
    ├── images/
    └── icons/
```

## Getting started

No build step — just serve the folder statically:

- **VS Code**: open the folder and use the "Live Server" extension, or
- **Python**: `python -m http.server`, then visit `http://localhost:8000`, or
- Open `index.html` directly in a browser

## Customization

Design tokens (colors, type scale, spacing) live in `:root` at the top of `css/styles.css` — change a value there and it propagates everywhere. See [CLAUDE.md](CLAUDE.md) for the full set of project conventions, build status per section, and notes on placeholder assets (logos, icons, and photos are currently text/CSS/SVG stand-ins pending real brand assets).

## Status

All nine sections are built with real copy. The signup modal has no backend wired up yet — see [CLAUDE.md](CLAUDE.md) → Interactive Features for where to connect a real endpoint.
