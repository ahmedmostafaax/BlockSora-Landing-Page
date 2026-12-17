# Blocksora — Marketing & Technology Website

Agency site for Blocksora, built with Next.js 15 (App Router) and TypeScript. The hero is a Three.js scene where the cubes scroll-assemble into the Blocksora logo, with a static logo fallback on devices without WebGL.

**Live:** https://blocksora-next.pages.dev

## Pages
| Route | Description |
| --- | --- |
| `/` | Home, with the 3D hero |
| `/about` | About the team |
| `/services` | Services |
| `/contact` | Contact form with client-side validation |

## Stack
- Next.js 15 (App Router) + TypeScript, static export
- Three.js for the hero scene
- Plain CSS (`assets/style.css`, `assets/site3d.css`)
- Arabic RTL layout
- Deployed on Cloudflare Pages

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
# static site is written to out/
```

## Deploy
```bash
npx wrangler pages deploy out --project-name blocksora-next
```

Or connect the repository in Cloudflare Pages:
- Build command: `npm run build`
- Output directory: `out`

## Structure
```
app/                  routes for the four pages
components/           SiteChrome, PageEffects, HeroThree
lib/three-scene.js    the 3D scene
public/assets/        css, fonts, logos, vendor three.js
