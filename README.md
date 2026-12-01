# Binge Addict

Public home, support, privacy, account and data instructions, and Trakt sign-in callback for Binge Addict.

## Development

Use Node.js 22.12 or later. Run `npm ci`, `npm run build`, and `npm test`. Serve the generated `docs/` directory with a static HTTP server to preview. Preact renders every locale at build time. Tailwind utilities, Phosphor fonts, the app icon, and localized device screenshots are served locally. Pages remain readable without JavaScript.

To run the responsive layout tests, install Chromium with `npx playwright install chromium`, then run `npm run test:layout` after building.

Edit the dictionaries in `i18n/` and the shared templates in `src/`. The theme is defined in `tailwind.config.cjs`. Commit the regenerated `docs/` directory with source changes. GitHub Actions rebuilds and tests the site on pushes to `main`, then publishes `docs/` to GitHub Pages.

## Download buttons

Set either or both public listing URLs under **Settings → Secrets and variables → Actions → Variables** in this repository.

| Repository variable | Value |
| --- | --- |
| `APP_STORE_URL` | HTTPS listing on `apps.apple.com` |
| `GOOGLE_PLAY_URL` | HTTPS listing on `play.google.com` |

After changing a variable, run **Actions → Publish app website → Run workflow** on `main`. A push to `main` also rebuilds the site. Each configured store gets a download button in every language. If both are blank, visitors can explore the screenshots.

To preview locally, copy `.env.example` to `.env`, enter your URLs and run `npm run build`. Environment variables supplied by the shell take precedence.

## Published URLs

- [Home](https://alamkanak.github.io/binge-addict-app/)
- [Privacy policy](https://alamkanak.github.io/binge-addict-app/privacy/)
- [Support](https://alamkanak.github.io/binge-addict-app/support/)
- [Account and data](https://alamkanak.github.io/binge-addict-app/data/)
- [Trakt redirect](https://alamkanak.github.io/binge-addict-app/trakt/callback.html)

The Apple association file belongs at the root of the hostname, in the portfolio site's `public/.well-known/apple-app-site-association`. The iOS app handles the authorization code and token exchange.
