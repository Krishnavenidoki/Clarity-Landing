# CLAUDE.md — Clarity Landing Page

## Project Overview

**Clarity** is a SaaS product marketing landing page. The product is a spreadsheet
replacement for mid-sized businesses. This repo contains a single static landing
page — no app logic, no backend, no build pipeline.

**Theming: strictly dark mode.** There is no light mode, no theme toggle, and no
`prefers-color-scheme: light` support. Every color decision assumes a dark
background at all times.

## File Structure

Plain static site. No framework, no bundler, no npm build step. Keep HTML, CSS,
and JS in separate files as shown below — never inline `<style>` blocks or
`<script>` blocks of real logic in `index.html`.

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

If the page grows, split `styles.css` / `script.js` into per-section files
(e.g. `css/pricing.css`, `js/carousel.js`) rather than introducing a bundler.

## Build Status

Tracks which sections have real markup/copy vs. an empty structural skeleton
(class names + `id` only, no content). Update this table as sections are
built out.

| # | Section | Status |
|---|---|---|
| 1 | Nav | ✅ Built — logo, links, CTA, mobile toggle wired up |
| 2 | Hero | ✅ Built — headline (with typewriter effect), subheadline, CTAs, CSS-mockup visual placeholder |
| 3 | Social Proof | ✅ Built — label + 5 text-wordmark placeholders |
| 4 | Features | ✅ Built — 4 cards with inline-SVG icons |
| 5 | How It Works | ✅ Built — 3 numbered steps |
| 6 | Testimonials | ✅ Built — 3 quotes with initials-avatar placeholders |
| 7 | Pricing | ✅ Built — Starter / Pro / Enterprise, Pro highlighted |
| 8 | Final CTA | ✅ Built — headline + CTA |
| 9 | Footer | ✅ Built — logo, link groups, social placeholders, copyright |

Cross-cutting interactive features (scroll reveal, signup modal, pricing
toggle) are documented under **Interactive Features** below rather than in
this table, since they span multiple sections.

## Page Structure

The page is exactly **nine sections**, in this order. Each section is a
top-level `<section>` (or `<nav>` / `<footer>`) inside `<main>`, with an `id`
matching its anchor name for nav smooth-scrolling.

1. **Nav** — *Built.* Sticky/fixed top bar. Text wordmark logo ("Clarity") +
   link list (Features, How It Works, Pricing, Testimonials) + single CTA
   button ("Get Started" → `#pricing`). Collapses to a hamburger menu on
   mobile, toggled via JS (no CSS-only checkbox hacks) using
   `aria-expanded` + a `.nav__links--open` class. Links smooth-scroll to
   in-page section anchors (see Technical Rules → CSS → Scroll behavior).
2. **Hero** — *Built.* `H1` ("The spreadsheet replacement built for
   __typewriter__") + subheadline + primary CTA ("Start Free Trial", opens
   the signup modal — see Interactive Features below) + secondary CTA
   ("Watch Demo" → `#how-it-works`). The product
   visual is a CSS-only mockup placeholder (`.hero__mockup` — a
   browser-chrome bar over a grid-line pattern evoking a spreadsheet) since
   no real product screenshot exists yet; swap in an `<img>` under
   `assets/images/` once one is available. Everything above the fold on
   desktop.
   - **Typewriter effect**: the headline ends in a `.hero__typewriter` span
     that types/deletes/cycles through words listed in its
     `data-typewriter-words` JSON attribute (`["Finance teams", "Operations
     teams", "Sales teams", "Growing teams"]`), driven by
     `initHeroTypewriter()` in `script.js`. The animated span is
     `aria-hidden="true"`; a static `.sr-only` span next to it gives screen
     readers the non-animated equivalent. To change the cycling copy, edit
     the `data-typewriter-words` attribute in `index.html` — not the JS. If
     `prefers-reduced-motion: reduce` is set, the loop is skipped entirely
     and the first word is shown statically (see Accessibility below).
3. **Social Proof** — *Built.* Trust label ("Trusted by finance and
   operations teams at") + a strip of 5 fictional company wordmarks
   (Northwind, Vertex Retail, Anchorpoint, Meridian Foods, Brightline
   Logistics) rendered as muted text, full opacity on hover, since no real
   customer logo SVGs exist yet — see Placeholder Assets below.
4. **Features (4)** — *Built.* Grid of 4 cards (real-time collaboration,
   no-code automation, role-based permissions, live dashboards): inline-SVG
   icon, title, one-line description. `grid-template-columns: repeat(2, 1fr)`
   on desktop, single column on mobile.
5. **How It Works (3 steps)** — *Built.* Numbered 3-step flow (import
   spreadsheets → set up workspace → go live). 3-column grid on desktop,
   stacked on mobile. Steps are numbered visually via `.step__number`
   badges, not just text.
6. **Testimonials (3)** — *Built.* 3 cards: quote, name, title/company,
   initials-avatar placeholder (no real photos yet — see Placeholder Assets
   below). Simple grid by default; a carousel is acceptable only if content
   overflows on mobile (see JS rules on third-party libs).
7. **Pricing (3 tiers)** — *Built.* **Starter** ($29/user/mo), **Pro**
   ($59/user/mo, visually highlighted with a "Most Popular" badge and accent
   border), **Enterprise** (custom pricing, "Contact Sales"). Each tier:
   name, price, short description, feature checklist, CTA button. A
   Monthly/Annual toggle above the grid switches Starter and Pro to a
   discounted annual rate (Enterprise stays "Custom") — see **Pricing
   Toggle** under Interactive Features below. The Starter and Pro "Start
   Free Trial" buttons open the signup modal instead of navigating (see
   **Signup Modal** below); "Contact Sales" does not.
8. **Final CTA** — *Built.* Full-width band with elevated background
   distinct from the page background. Single headline ("Ready to leave
   spreadsheet chaos behind?") + one CTA button, which opens the signup
   modal. No secondary content competing for attention.
9. **Footer** — *Built.* Logo, two nav link groups (product links + legal
   links), social link placeholders, copyright line. Must still meet
   contrast rules against the dark background — footer text is not exempt
   from accessibility requirements.

### Interactive Features

**Scroll reveal.** Section headers and repeated cards (feature cards, steps,
testimonials, pricing cards) carry a `.reveal` class. `initScrollReveal()` in
`script.js` uses `IntersectionObserver` to add `.is-visible` the first time
each element enters the viewport (threshold `0.15`, `-40px` bottom
rootMargin), which CSS then fades/translates in. The Hero is deliberately
excluded (it's already visible on load; the typewriter effect provides its
motion). To add reveal to a new element, just add the `.reveal` class — no
JS changes needed. Progressive enhancement: `.reveal` is fully visible by
default; only `.js-enabled .reveal` (a class `script.js` adds to `<html>` on
load) switches it to the pre-animation hidden state, so content never
disappears if JS fails to load. Respects `prefers-reduced-motion: reduce`
(skips straight to visible, no animation).

**Signup modal.** Any element with `data-open-modal="signup"` opens
`#signup-modal` instead of following its `href` (`initSignupModal()` in
`script.js` calls `preventDefault`). Currently wired to the Hero, Pricing
Starter, Pricing Pro, and Final CTA "Start Free Trial" buttons — not Nav's
"Get Started", not "Watch Demo", not "Contact Sales". The modal:
- Is `role="dialog"` + `aria-modal="true"`, traps `Tab` focus inside itself,
  restores focus to the trigger element on close, and closes on `Escape` or
  backdrop click (any element with `data-modal-close`).
- Collects **name** and **email** (both `required`, native HTML5
  validation via `form.reportValidity()` — no custom validation JS).
- **Has no backend.** Submit swaps the form out for a local "Thanks, {name}!"
  confirmation (`.modal__success`) — nothing is sent anywhere. Wire the
  `form.addEventListener('submit', ...)` handler in `script.js` to a real
  endpoint before this ships to production.
- To open the modal from a new element, add `data-open-modal="signup"` to
  it — no JS changes needed. Keep the element's real `href` as a graceful
  fallback in case JS fails (e.g. `href="#pricing"`), since `preventDefault`
  only fires once the handler is attached.

**Pricing toggle.** `#pricing-toggle` is a `role="switch"` button (not a
checkbox hack) that flips `aria-checked` and, via `initPricingToggle()`,
swaps every `.pricing-card__price-amount` between its `data-monthly` and
`data-annual` value and shows/hides each `.pricing-card__billing-note`
("Billed annually"). Enterprise has no `data-monthly`/`data-annual` (price
is always "Custom") so it's untouched by the toggle. To change a tier's
annual discount, edit the `data-annual` attribute on its
`.pricing-card__price-amount` span in `index.html`.

### Placeholder Assets

No real logos, product screenshots, photos, or brand icon files exist yet in
`assets/`. Until they're supplied, the following stand-ins are used — replace
them in place (same class names) rather than restructuring markup when real
assets arrive:

- **Product screenshot** (Hero) → CSS-only `.hero__mockup` (browser-chrome
  bar + grid-line pattern).
- **Customer logos** (Social Proof) → plain text wordmarks (`.social-proof__logo`).
- **Feature icons** → hand-written inline `<svg>` (stroke-based, `currentColor`),
  not icon-font or external files.
- **Testimonial photos** → two-letter initials in a `.testimonial-card__avatar`
  circle.
- **Social/brand icons** (Footer) → text abbreviations ("X", "in", "GH") in a
  `.footer__social-icon` circle, deliberately avoiding reproduction of
  trademarked logo marks by hand.

## Design System

All design tokens live in `:root` in `css/styles.css`. Never hardcode color
or spacing literals in component rules — reference the custom properties.

### Color tokens (placeholder palette — swap values, keep names)

Accent is **green**, deliberately — it reads as "spreadsheet/ledger/money"
and reinforces the product's positioning. Do not reintroduce purple/indigo.

```css
:root {
  /* Backgrounds */
  --color-bg-primary: #0a0a0f;      /* page background, near-black */
  --color-bg-secondary: #13131a;    /* card/section-alt surface */
  --color-bg-tertiary: #1c1c26;     /* inputs, elevated surfaces */

  /* Text */
  --color-text-primary: #f5f5f7;
  --color-text-secondary: #a1a1aa;
  --color-text-muted: #6b7280;

  /* Accent — spreadsheet green */
  --color-accent: #22c55e;
  --color-accent-hover: #16a34a;
  --color-accent-contrast: #06210f; /* text color for use ON accent-filled surfaces */

  /* Structure */
  --color-border: rgba(255, 255, 255, 0.08);
}
```

### Typography

- Font: `Inter` loaded via Google Fonts `<link>` in `<head>`, with a
  system-ui fallback chain:
  `font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;`
- Define a modular type scale as custom properties (`--font-size-sm` through
  `--font-size-5xl`); components reference the scale, never raw `px`/`rem`
  values.

### Spacing & Layout

- 4px-based spacing scale as custom properties (`--space-1: 0.25rem` …
  `--space-16: 4rem`).
- Section vertical padding uses `clamp()` for responsive rhythm, e.g.
  `padding-block: clamp(3rem, 8vw, 6rem);`.
- Max content width container (e.g. `1200px`), centered, with side padding
  that scales down on mobile.
- `--nav-height` custom property (`72px`) tracks the sticky nav's height and
  drives `scroll-margin-top` on every top-level section — keep it in sync if
  the nav's vertical padding changes.

### Shared Components

- `.btn` base class + `.btn--primary` (accent-filled, for the main CTA in a
  section) / `.btn--secondary` (bordered, for the secondary action) modifiers
  live once in `styles.css` and are reused across Nav, Hero, Pricing, and
  Final CTA — do not redefine button styling per-section.

## Technical Rules

### HTML

- Semantic elements only: `<nav>`, `<header>`, `<main>`, `<section>`,
  `<footer>`. Exactly one `<h1>` per page (in the Hero). Heading levels must
  not skip (no `h2` → `h4`).
- Every image has meaningful `alt` text (`alt=""` only for pure decoration).
- Icon-only interactive elements (hamburger toggle, social icons) get
  `aria-label`.

### CSS

- Vanilla CSS only — no Tailwind, no Bootstrap, no CSS-in-JS.
- **BEM naming**: `block__element--modifier` (e.g. `pricing-card__title`,
  `pricing-card--highlighted`).
- Layout via CSS Grid / Flexbox only — no floats, no absolute-position
  layout hacks.
- Mobile-first: base styles target mobile, layer up with `min-width` media
  queries at breakpoints **480px / 768px / 1024px / 1280px**.
- No `!important`. If a rule needs it, the selector specificity is wrong —
  fix the selector.
- All colors/spacing/type sizes come from the custom properties defined in
  `:root` (see Design System above).
- **Accent-as-background contrast**: `--color-accent` (#22c55e) is bright
  enough that white text on it fails WCAG AA (~2.1:1). Any element that uses
  `var(--color-accent)` as a `background-color` (`.btn--primary`,
  `.pricing-card__badge`, and future ones) must set
  `color: var(--color-accent-contrast)`, not `--color-text-primary`. Using
  `--color-accent` for text/border/icon color *on* a dark background is fine
  as-is (~9:1 contrast) — this rule only applies to accent-filled surfaces.
- **Scroll behavior**: `html { scroll-behavior: smooth; }` plus
  `scroll-margin-top: var(--nav-height)` on every top-level `<section>`
  under `<main>`, so in-page anchor links (nav, footer) scroll smoothly and
  land below the sticky nav instead of underneath it.
- **JS-dependent visual states** (currently just scroll reveal): gate the
  "hidden until JS acts on it" CSS behind a `.js-enabled` ancestor class
  (added to `<html>` by `script.js` on load), e.g. `.js-enabled .reveal`.
  The un-prefixed selector (`.reveal`) must stay fully visible on its own,
  so the page still renders correctly if the script fails to load.

### JavaScript

- Vanilla ES6+ JS only by default: `const`/`let`, arrow functions, template
  literals, no jQuery.
- No inline event handlers in HTML (no `onclick="..."`) — attach listeners
  in `script.js`.
- Use event delegation for repeated elements (pricing toggle, testimonial
  nav, FAQ-style accordions if added).
- Debounce `scroll` / `resize` listeners.
- Load `script.js` with `defer` (or `type="module"`) on the `<script>` tag —
  never a blocking `<script>` in `<head>`.
- **Third-party libraries**: only small, CDN-hosted, no-build libraries
  (e.g. AOS for scroll-reveal) may be added, and only when they add a
  non-essential visual enhancement. Requirements:
  - Loaded via a `<script src="https://...">` CDN tag, no npm/bundler.
  - The page must remain fully usable if the library fails to load.
  - Add a one-line comment in the HTML noting why the library was added.

### Accessibility

- WCAG AA contrast minimum for all text against its actual background —
  re-check contrast specifically for muted/secondary text tokens, since
  dark-on-dark is where AA violations happen.
- Visible `:focus-visible` states on all interactive elements (don't rely on
  default browser outline being sufficient against dark backgrounds).
- Mobile nav menu and any carousel must be fully keyboard-operable.
- **Auto-animating text/content** (typewriter effects, carousels,
  scroll-reveal, etc.) must check `prefers-reduced-motion` and fall back to a
  static, non-looping presentation when the user has it set to `reduce`. The
  animated element itself should be `aria-hidden="true"` with a
  `.sr-only` element carrying the equivalent static text for screen readers
  — see the Hero typewriter effect for the reference implementation.
- **Modals/dialogs**: `role="dialog"` + `aria-modal="true"` +
  `aria-labelledby` pointing at the visible title, `Tab` focus trapped
  inside while open, focus moved to the first field on open and restored to
  the trigger element on close, closable via `Escape` and backdrop click —
  see the signup modal (Interactive Features above) for the reference
  implementation. Any new modal should follow the same pattern rather than
  reinventing it.

### Performance

- `loading="lazy"` on all below-the-fold images.
- No render-blocking `<script>`; no unused libraries "just in case."
- Optimize/compress images in `assets/images/` before committing.

### Dev Workflow

- Static site, zero build step. Preview locally with a live-reload dev
  server — e.g. VS Code's "Live Server" extension, or `npx live-server`.
- Deployable as-is to any static host (Netlify, Vercel, GitHub Pages, etc.)
  with no build command.
