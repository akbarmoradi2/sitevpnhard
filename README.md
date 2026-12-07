# HardVpn — static website

A fast, responsive, bilingual (English / فارسی) static website for HardVpn, built with HTML, CSS, SVG, locally hosted fonts and vanilla JavaScript. No build step, framework, server runtime, external font service, or CDN is required. The production-ready copy is in [`production/`](production/).

## Run locally on Windows

1. Download/clone the repository and open PowerShell in the project folder.
2. Run a local static server (Python 3 recommended):

   ```powershell
   py -m http.server 8000 --directory production
   ```

3. Open **http://localhost:8000** in your browser. Stop the server with `Ctrl+C`.

You can also open `production/index.html` directly in a browser; a local server is recommended for realistic testing of nested pages and browser storage. The same static files work offline after they have been downloaded.

## Configure official destinations

Edit `assets/js/config.js` and then copy the updated assets/pages into `production/` (or rerun the sync command below). Empty strings and placeholder wallet values are deliberate. Do not replace them with unverified URLs or wallet addresses. Configure only official, verified destinations:

- `downloads.android`, `downloads.windows`, `downloads.ios`, `downloads.macos`
- `paypal` and `docs`
- `wallets.btc` and `wallets.eth`

The website does not process payments, create accounts, or provision servers. Sign-in and sign-up display a “Coming soon” notice.

## Local typography and brand asset

English uses a locally hosted Inter variable WOFF2; Persian uses Vazirmatn variable WOFF2. Both support variable weights 100–900 and are served from `assets/fonts/`, with their SIL Open Font License 1.1 texts included beside the font files and in `production/assets/fonts/`. The supplied standalone HardVpn H emblem remains in the header, footer, favicon, and beside the English mobile hero headline. The separately supplied full logo is at `assets/images/hardvpn-original-logo.svg` for the Persian mobile hero; its duplicate embedded image reference was removed without changing rendered pixels. `assets/images/hardvpn-mobile-logo.svg` is retained as an earlier owner-supplied asset but is not currently used in the English hero. The exact supplied tight Lion and Sun SVG used in the language selector is `assets/images/iran-flag-tight.svg`; its artwork was copied byte-for-byte from the uploaded SVG, which removes only empty surrounding space. Platform/store SVGs are local in `assets/images/`; Android cards and details use the owner-supplied `google-play-simple.svg`. The older `google-play.svg` and App Store badge remain local, but are not used for the Android card. No icon CDN or runtime image service is used. No official license or endorsement is claimed for supplied brand artwork.

## Production files / cPanel

Upload the **contents** of `production/` (including `assets/`, `download/`, `privacy/`, `terms/`, and `.nojekyll`) to your cPanel document root, commonly `public_html/`. The website is plain static content and needs no PHP or database. To refresh the production copy after editing the source files, run this from the repository root:

```powershell
Copy-Item index.html production/ -Force
Copy-Item assets,download,privacy,terms -Destination production -Recurse -Force
Copy-Item .nojekyll production/.nojekyll -Force
```

The production folder can also be downloaded from GitHub using **Code → Download ZIP**, then upload its contents to cPanel.

## GitHub Pages

The GitHub Actions workflow in `.github/workflows/validate.yml` runs static-site and JavaScript checks on pull requests targeting `main` and on branch pushes. It has no Pages deployment permissions. The separate `.github/workflows/pages.yml` workflow deploys the `production/` folder **only on pushes to `main`** (normally after a pull request is merged); feature branches and pull requests never attempt deployment. The project uses relative/base-aware links and works beneath GitHub's `/sitevpnhard/` repository path.

Expected URL: **https://akbarmoradi2.github.io/sitevpnhard/**

Repository settings must permit GitHub Actions to deploy Pages (Settings → Pages → Build and deployment → Source: GitHub Actions). The workflow needs repository Pages write permission and the standard `github-pages` environment. No external hosting provider is used.

## Features

- Responsive desktop and mobile layouts with an accessible mobile menu and scroll-triggered floating pill navigation.
- English LTR and Persian RTL, with the chosen language saved locally.
- Four platform information pages and bilingual privacy/terms starter pages.
- Configurable download/payment/documentation destinations and copy-wallet controls.
- CSS-only decorative animation, reduced-motion support, and locally stored SVG branding.
