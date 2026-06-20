# A Proposal Experience

A romantic, multi-page interactive proposal application built with TanStack Start (React) and deployed on Netlify.

## What it does

The app guides someone through a magical five-step journey ending in a marriage proposal:

1. **Landing** — A starlit entrance with an animated night-sky scene
2. **Setup** — A 3-step personalization form collecting names, a favourite memory, and a heartfelt message
3. **Butterfly Garden** — An interactive game where you catch animated butterflies that spell out "WILL YOU MARRY ME"
4. **Gift Reveal** — An animated gift box opening with confetti
5. **Proposal Card** — The final card with ring animation, the personal message, and Yes/No buttons (the No button playfully flees)

All personalisation data is stored in `localStorage` — nothing leaves the browser.

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) (React, file-based routing)
- **Styling**: Tailwind CSS v4 + custom CSS (CSS variables, keyframe animations)
- **Fonts**: Playfair Display, Cormorant Garamond, Lato (Google Fonts)
- **Deployment**: [Netlify](https://netlify.com)

## Running locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

Or use the Netlify CLI for full platform emulation:

```bash
netlify dev
```
