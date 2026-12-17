# Blocksora — Next.js version

The Blocksora marketing site converted from static HTML to a Next.js app (App Router, TypeScript)
that exports to plain static files, so it can be hosted anywhere.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export into ./out
```

`next.config.mjs` sets `output: 'export'`, so `npm run build` writes a ready-to-upload `out/` folder
(no Node server needed).

## Structure

- `app/page.tsx` — home (`/`), the only page that loads `assets/site3d.css` and the 3D scene
- `app/about/page.tsx`, `app/services/page.tsx`, `app/contact/page.tsx` — `/about`, `/services`, `/contact`
- `app/layout.tsx` — `<html lang="ar" dir="rtl">`, the icon sprite, header, footer
- `components/SiteHeader.tsx`, `components/SiteFooter.tsx`, `components/IconSprite.tsx` — shared markup
- `components/SiteChrome.tsx` — mobile menu, sticky nav, scroll-progress bar (client)
- `components/PageEffects.tsx` — reveal-on-scroll, hero marquee, art parallax, contact form validation (client)
- `components/HeroThree.tsx` — mounts the Three.js layer after the page renders (client)
- `lib/three-scene.js` — the scroll-assembling logo cubes, unchanged apart from `boot()`
- `lib/three.module.min.js` — the vendored three.js build
- `public/assets/` — CSS, JS, fonts and logos, at the same paths the static site used

## Deploying

The site is already live at https://blocksora-next.pages.dev (Cloudflare Pages, direct upload of `out/`).

To deploy from this repo:

```bash
npm run build
npx wrangler pages deploy out --project-name blocksora-next
```

On GitHub: push this folder, then in Cloudflare Pages connect the repo with build command
`npm run build` and output directory `out`. Any static host (Netlify, Vercel, GitHub Pages) works the
same way — upload `out/`.

## Notes

- The contact form still opens a `mailto:` draft, exactly as the static site did. It needs a real form
  backend before it can submit on its own.
- Fonts (Cairo, Poppins) are the local `.ttf` files in `public/assets`, loaded by `assets/style.css`.
