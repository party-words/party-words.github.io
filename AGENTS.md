# Party Words Promotional Website

## Overview & Purpose

- **Website Idea**: Promotional, conversion-focused, playfully funny multi-page website for **Party Words**, designed to showcase the game's chaotic drawing & miming modes, word sets, and animal mascots, and drive downloads on Google Play and the Apple App Store.
- **Target Audience**: Friends, families, and party hosts looking for a free, zero-prep local multiplayer charades & drawing game.
- **Production URL**: `https://party-words.github.io/` (planned migration to `https://party-words.eu/` via `SITE_URL` in `src/config/routes.ts`).
- **Supported Languages**: English (`en`, default) at `/` and Spanish from Spain (`es-ES`) at `/es/`.
- **App Store Links**:
  - Android (Google Play): `https://play.google.com/store/apps/details?id=drodriguez.apps.Words`
  - iOS (App Store): `https://apps.apple.com/us/app/id1608977829`
- **Contact Email**: `drodriguez.apps@gmail.com`

## Source App Project

- **Local App Repository Path**: `/Users/dani/repos/party-words`
- **Source Documentation & Theme**:
  - ASO store metadata: `/Users/dani/repos/party-words/keywords.md`
  - App configuration & SDKs: `/Users/dani/repos/party-words/pubspec.yaml`, `AndroidManifest.xml`, `Info.plist`
  - Theme & colors: `/Users/dani/repos/party-words/lib/main.dart`, `/Users/dani/repos/party-words/lib/pages/new-set/colors.dart`
  - Copied assets origin: `/Users/dani/repos/party-words/assets/` (`ConcertOne-Regular.ttf`, animal SVGs, mode SVGs, set SVGs, localized screenshots, icon) and store badges (`store_android.avif`, `store_ios.avif`).

## Architecture & Pages (Real MPA, Non-SPA)

- Built with **Vue 3 + TypeScript + Vite MPA + build-time SSR pre-rendering** (`vue/server-renderer`), producing 14 static HTML files across English and Spanish (`es-ES`).
- Navigation uses standard `<a href="...">` links; Vue hydrates interactive controls (`createSSRApp`) on each page.
- **Localized Page Map**:
  - Home: `/` (`en`) | `/es/` (`es-ES`)
  - How to Play: `/how-to-play/` (`en`) | `/es/como-jugar/` (`es-ES`)
  - Word Sets: `/word-sets/` (`en`) | `/es/categorias/` (`es-ES`)
  - Privacy Policy: `/privacy-policy/` (`en`) | `/es/politica-de-privacidad/` (`es-ES`)
  - Terms & Conditions: `/terms-conditions/` (`en`) | `/es/terminos-y-condiciones/` (`es-ES`)
  - EULA: `/eula/` (`en`) | `/es/eula/` (`es-ES`)
  - Data Deletion: `/data-deletion/` (`en`) | `/es/eliminacion-de-datos/` (`es-ES`)

## Project Structure

```text
.
├── .github/workflows/       # CI (PRs, develop, main) and GitHub Pages CD (on main)
├── index.html               # English home entry (+ subpage HTML entries)
├── es/                      # Spanish (es-ES) MPA HTML entries
├── public/                  # Static files: app-ads.txt, robots.txt, sitemap.xml, llms.txt, icon.png, og-image.png, fonts/
├── scripts/
│   ├── prerender.mjs        # Build-time Vue SSR pre-renderer for all MPA HTML files
│   └── verify_seo_build.mjs # Post-build HTML, hreflang, canonical, and landmark validator
└── src/
    ├── assets/              # App screenshots, icon, animal/mode/set SVGs, store_android.avif, store_ios.avif
    ├── components/
    │   ├── layout/          # SiteHeader, SiteFooter, LanguageSwitcher, PageShell
    │   ├── sections/        # HeroSection, ModesSection, ScreenshotsSection, HowItWorksSection, SetsPreviewSection, FaqSection
    │   └── shared/          # StoreButtons
    ├── composables/         # useLocale (first-visit redirect, localStorage persistence, title/lang sync)
    ├── config/              # Route definitions and SITE_URL
    ├── content/             # siteContent.ts, legalContent.ts
    ├── styles/              # tokens.scss, base.scss
    ├── views/               # HomeView, HowToPlayView, WordSetsView, LegalPageView
    ├── __tests__/           # Vitest unit & component tests
    ├── entry-server.ts      # SSR render helper
    └── main.ts              # Client hydration entry
```

## Commands & Verification

```bash
npm run dev           # Local Vite dev server
npm run format:check  # Prettier formatting check
npm run lint          # ESLint + Oxlint
npm run type-check    # vue-tsc strict type check
npm run test:ci       # Vitest unit tests
npm run build         # Type-check + Vite MPA build + SSR pre-rendering
npm run verify:seo    # Validate static HTML, hreflang, canonicals, sitemap, robots.txt
```

## Deployment & Maintenance Rules

- **Branching & PRs**: Feature branches are created from `develop`, pushed to `origin`, and merged via GitHub PRs into `develop`. Once all feature PRs are complete and verified, a final PR merges `develop` into `main`. Delete both local and origin feature branches after merging.
- **CI/CD**: `.github/workflows/ci.yml` runs on all PRs and pushes to `develop` / `main`. `.github/workflows/deploy-gh-pages.yml` deploys to GitHub Pages on every merge to `main` only after all tests and SEO checks pass.
- **Keep `AGENTS.md` Updated**: Whenever pages, routes, services, assets, or build scripts change, update this `AGENTS.md` in the same PR.
