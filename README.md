# Pawtrait 🐾

A DIY craft studio in Calgary. This repo is the website behind [pawtrait.ca](https://pawtrait.ca).

At the Patch Bar, customers pick a blank (keychain strap, pouch, tote or pet bandana) and
embroidered patches. We heat-press the piece at the market booth. The site is static:
**Vite + React 18 + TypeScript + Tailwind CSS v4**, with no backend.

## Development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static output in dist/
npm run preview    # serve the production build locally
```

**Mobile preview**: open the site in Chrome → `F12` → `Ctrl+Shift+M` (device toolbar).
On a real phone: `npm run dev -- --host`, then visit the LAN address shown in the terminal.

## Project structure

```
image/                        raw photo assets (not committed)
scripts/optimize-images.mjs   sharp pipeline: npm run optimize-images
scripts/extract-patches.mjs   cuts single patches out of patch-set photos
public/showcase/              optimized WebP images used by the site
src/
  data/showcase.ts            ★ all content constants live here
  components/                 Navbar, PatchBar, PouchDesigner, Lightbox,
                              Zoomable, Footer
```

## Common edits

| Change | Where |
|---|---|
| Contact email | `CONTACT_EMAIL` in `src/data/showcase.ts` |
| Patch Bar photos, blanks, pricing note, market dates | `PATCH_BAR_IMAGES`, `PATCH_BLANKS`, `PATCH_PRICING_NOTE`, `MARKETS` in `src/data/showcase.ts` |
| Add a new showcase image | drop into `image/` → add to `scripts/optimize-images.mjs` → `npm run optimize-images` |
| Brand colors & fonts | `@theme` block in `src/index.css` |
| Copy | directly in the relevant component |

## Deployment

Pushes to `main` auto-deploy via [Vercel](https://vercel.com) (framework preset: Vite).
Custom domain `pawtrait.ca` is attached in Vercel → Settings → Domains.
