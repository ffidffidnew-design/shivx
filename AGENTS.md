# AGENTS.md — Project Architecture

## Overview

A romantic, multi-page interactive proposal web application built with TanStack Start (React 19), deployed on Netlify. The app guides someone through a five-step journey ending in a marriage proposal.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 (file-based) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS (CSS variables + keyframes) |
| Fonts | Playfair Display, Cormorant Garamond, Lato (Google Fonts) |
| Language | TypeScript 5 |
| Deployment | Netlify |

## Directory Structure

```
src/
  routes/
    __root.tsx      # Root shell: <html>, <head>, Google Fonts preconnect, Scripts
    index.tsx       # Landing page — animated starfield entrance
    setup.tsx       # 3-step personalisation form (localStorage persistence)
    game.tsx        # Butterfly-catching game (SVG + requestAnimationFrame loop)
    reveal.tsx      # Gift box reveal (SVG animation + confetti effect)
    final.tsx       # Proposal card (ring SVG, personal message, Yes/No buttons)
  components/
    StarField.tsx   # Canvas-based twinkling star field, fixed-positioned, z-index 0
    GlassCard.tsx   # Reusable glassmorphism card wrapper
    MessageCard.tsx # Opinionated card for titled/authored prose messages
    Butterfly.tsx   # SVG butterfly types + ButterflyCanvas component (type definitions)
  styles.css        # ALL CSS: variables, keyframes, shared utility classes
  router.tsx        # TanStack Router factory (routeTree.gen is auto-generated)
public/
  favicon.ico
```

## Routing

TanStack Router auto-generates `src/routeTree.gen.ts` at build time by scanning `src/routes/`. Do not edit that file manually. Routes are linear: `/` → `/setup` → `/game` → `/reveal` → `/final`.

## State Management

No global state library. User-entered data is persisted in `localStorage` under the key `proposal_setup` as JSON:
```ts
{ partnerName: string, yourName: string, memory: string, message: string }
```
Each page reads from `localStorage` on mount via `useEffect`.

## Animation Approach

- **Star field**: `<canvas>` drawn with `requestAnimationFrame`, fixed-positioned under all content.
- **Butterflies**: Full-screen `<svg>` element. Butterfly positions live in React state, updated each RAF tick inside a `useEffect`. Wing flap uses `Math.sin(t)` scaling.
- **Page transitions**: Each page has a `visible` boolean toggled after ~80ms mount delay, driving CSS `opacity` + `translateY` transitions.
- **CSS animations**: All keyframes (`fadeUp`, `scaleIn`, `float`, `heartbeat`, `confetti-fall`, etc.) are defined in `styles.css`. Components use class names like `animate-fade-up`, `animate-float`.

## Styling Conventions

- CSS custom properties defined in `:root` in `styles.css` — use these everywhere. Never hardcode colour hex in component files.
- Key variables: `--gold`, `--gold-light`, `--rose`, `--rose-light`, `--text-main`, `--text-muted`, `--border`, `--bg-card`.
- Tailwind utility classes used minimally; primary styling uses CSS variables + inline `style` props for dynamic values.
- Font class names: `font-display` (Playfair Display), `font-romantic` (Cormorant Garamond). Lato is the default body font.
- Shared component classes: `.glass-card`, `.btn-primary`, `.btn-ghost`, `.romantic-input`, `.letter-tile`, `.gold-divider`, `.ornament`.

## Build & Deploy

- Build command: `vite build`
- Output: `dist/client`
- No server functions or database — fully client-side with localStorage.

## Development

```bash
npm install
npm run dev   # http://localhost:3000
```
