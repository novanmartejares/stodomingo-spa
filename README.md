# Sto. Domingo Diagnostic & Medical Clinic Corp. — Single-page React

A polished, single-page recreation of [stodomingodx.com.ph](https://stodomingodx.com.ph/), built as a fast static SPA in the same neat style as [stodomingo-clinic-web.vercel.app](https://stodomingo-clinic-web.vercel.app/).

**Live demo:** https://dist-cagayfzc.devinapps.com

## Stack

- [Vite](https://vite.dev/) 8 + React 19
- [Tailwind CSS v4](https://tailwindcss.com/) (CSS-first `@theme` config — no `tailwind.config.js`)
- [framer-motion](https://motion.dev/) for tasteful entrance animations and the hero crossfade
- [lucide-react](https://lucide.dev/) icons
- 100% client-side, no backend, no router — true single-page

## Sections

| # | Section | Highlights |
|---|---|---|
| 1 | Hero | Auto-rotating 5-slide carousel, glass stats card (30+ yrs · 100+ tests · 16 HMO · 5 branches), prev/next + dot navigation |
| 2 | About | Clinic history, 3 pillars (DOH-accredited · 100+ tests · HMO-friendly), commitments grid, year badge |
| 3 | Services | 8 service cards (Lab, X-Ray, ECG, Consultation, Audiometry/Spirometry, Mobile X-Ray, APE, Drug Testing) |
| 4 | HMO Partners | Infinite marquee of 16 partner logos (pause-on-hover) + 3-step "how it works" |
| 5 | Activities | Community outreach cards with photos |
| 6 | Operating Hours | Green hero band with Mon-Fri / Sat / Sun schedule cards |
| 7 | Contact | mailto-backed form, all 5 phone numbers, embedded Google Map of the actual Quezon Avenue address |
| 8 | Footer + sticky Call / Back-to-top floating buttons |

## Develop

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # outputs dist/
npm run preview
```

## Deploy

Static. Drop `dist/` on any host. A `vercel.json` SPA-fallback config is included for Vercel.

## Content sources

All clinic content (address, phone numbers, email, HMO partners, hours) was lifted directly from [stodomingodx.com.ph](https://stodomingodx.com.ph/). Photographic assets are reused from the existing `stodomingo-clinic-web` project.

## Project structure

```
src/
├── App.jsx                       # composes the page
├── main.jsx
├── index.css                     # Tailwind v4 + design tokens
├── data/content.js               # single source of truth for clinic content
├── components/
│   ├── Reveal.jsx                # IntersectionObserver-driven entrance
│   └── SectionHeader.jsx
└── sections/
    ├── Navbar.jsx                # scroll-state, IO-tracked active link, mobile menu
    ├── Hero.jsx                  # carousel, stats card, controls
    ├── About.jsx
    ├── Services.jsx
    ├── HMO.jsx                   # marquee
    ├── Activities.jsx
    ├── Hours.jsx
    ├── Contact.jsx               # mailto form + map
    ├── Footer.jsx
    └── FloatingButtons.jsx
```

## License

MIT
