# Binge Addict

Public home, support, privacy, account and data instructions, and Trakt sign-in callback for Binge Addict.

## Development

Use Node.js 22 or later. Run `npm ci`, `npm run build`, and `npm test`. Serve the generated `docs/` directory with a static HTTP server to preview. Preact renders every locale at build time. Tailwind utilities, Phosphor fonts, and the app icon are served locally. Pages remain readable without JavaScript.

Edit the dictionaries in `i18n/` and the shared templates in `src/`. The theme is defined in `tailwind.config.cjs`. Commit the regenerated `docs/` directory with source changes. GitHub Pages publishes `main` → `/docs`.

## Published URLs

- [Home](https://alamkanak.github.io/binge-addict-app/)
- [Privacy policy](https://alamkanak.github.io/binge-addict-app/privacy/)
- [Support](https://alamkanak.github.io/binge-addict-app/support/)
- [Account and data](https://alamkanak.github.io/binge-addict-app/data/)
- [Trakt redirect](https://alamkanak.github.io/binge-addict-app/trakt/callback.html)

The Apple association file belongs at the root of the hostname, in the portfolio site's `public/.well-known/apple-app-site-association`. The iOS app handles the authorization code and token exchange.
