# Cheatly Web

Web version of **Cheatly** by **KALIOS STUDIO**, plus the standalone **Privacy Policy** page (`privacy.html`) for both the Android app (`com.kaliosstudio.cheatly`) and web app.

## What's Inside
- `index.html` — Main web companion with the 3D circular orbital poster carousel, interactive platform preview, smart keyword search, compatible platform switching, category filters, recently viewed history, cheat detail modal, and Google Play download links (`com.kaliosstudio.cheatly`).
- `privacy.html` — Privacy Policy covering local storage, future optional advertising/analytics SDKs, user controls, disclaimer, and contact information.
- `styles.css` — Minimal Obsidian Black & Studio White theme with dark/light toggle.
- `app.js` — Zero-dependency ES module app reusing the Android app's JSON schema and `SearchQueryEngine` ranking logic.
- `data/` — Bundled `catalog.json` and all 6 game datasets (207 cheats).
- `assets/` — Cheatly icon, 6 cover posters, 24 CC0 Kenney controller button SVGs, and platform icons.

## Local Preview
Because the app loads `data/*.json` via `fetch()`, run a local HTTP server from this folder:

```bash
cd cheatly-web
python3 -m http.server 8080
```

Then open `http://localhost:8080` (and `http://localhost:8080/privacy.html` for the Privacy Policy).

## Deployment
Static site with no build step — upload or connect `cheatly-web/` directly to GitHub Pages, Netlify, Vercel, or Cloudflare Pages.

> **Before publishing:** Review the contact email in `privacy.html` (`kaliosstudio.dev@gmail.com`), and replace the downloaded GTA cover artwork and trademarked PlayStation/Xbox logos with licensed or original assets for commercial distribution.
