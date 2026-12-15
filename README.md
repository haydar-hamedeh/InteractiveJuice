# NECTRA — Interactive Juice

A motion-first landing page for a cold-pressed juice brand. Pick a flavour and the whole site re-themes.

## Sections
- **Juice splash** — NECTRA fills with liquid as images load, fruit pops in, a juice flood washes into the hero
- **Hero flavour switcher** — colour wipe, cup swap, rolling giant word, floating ingredients, live customizer
- **Flavour tape** — scroll-velocity marquee with crossing ribbons
- **The Menu** — tilt cards with add-to-bag and jump-to-customize
- **Good things** — sticky stacking ingredient cards
- **The press** — scroll-filled manifesto and count-up stats
- **Footer** — flavour-tinted CTA, newsletter, giant wordmark

## Stack
Next.js 16 · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Motion · Lenis

## Run
```bash
npm install
npm run dev
```

## Images
Cups and ingredients live in `public/juices/<flavour>/` as WebP (`cup.webp`, `a.webp`, `b.webp`, `c.webp`).
Generation prompts: `PROMPTS.md` (cups) and `PARTICLES.md` (ingredients).
