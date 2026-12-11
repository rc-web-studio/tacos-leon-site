# Tacos León — catering website

Catering site for **Tacos León**, a San Antonio taqueria (est. 2015). Built with React, Vite and [Motion](https://motion.dev) (formerly Framer Motion). English and Spanish, with a booking form handled by Netlify Forms.

**Live site:** https://tacos-leon-site.netlify.app

## Run it on your computer

```bash
npm install
npm run dev
```

Then open the link it prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

The finished site goes in `dist/`.

## Deploy on Netlify

1. Push this repo to GitHub.
2. In Netlify: **Add new site → Import an existing project → GitHub**, then pick this repo.
3. Netlify reads `netlify.toml`, so the build settings fill in by themselves. Click **Deploy**.
4. Booking requests show up under **Forms** in the Netlify dashboard. Turn on email notifications there so each request goes to the owner's inbox.

The booking form only sends on the live Netlify site. On `npm run dev` it shows the "didn't go through" message, which is expected.

## Where to edit things

| What | File |
|---|---|
| All wording (English + Spanish), menu, FAQ | `src/content.js` |
| Phone, email, address, socials | `BUSINESS` in `src/content.js` |
| Photos | `public/images/` |
| Colors, fonts, spacing | `src/styles.css` (tokens at the top) |
| Animations | `src/components/motion-presets.js` |

## Before going live

- [ ] Replace `[PHONE]` and `[EMAIL]` in `src/content.js`
- [ ] Fill in the FAQ placeholders (service hours, travel, deposit)
- [ ] Get the owner's approval on wording and photos
