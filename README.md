# Yesirat Sanni

Personal site and portfolio built with Next.js.

## Built with

- Next.js 14 App Router
- React
- Static export for GitHub Pages
- Local fonts
- Lightweight canvas art on selected pages
- Plain CSS

## Pages

- `/`
- `/about`
- `/projects`
- `/now`
- `/expressions`
- `/blog`
- `/podcast`

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

This exports the site as static files.

## Deployment

The site is set up for GitHub Pages with GitHub Actions.

1. Push the repo to GitHub.
2. In GitHub, open `Settings -> Pages`.
3. Set the source to `GitHub Actions` and save once before the first deploy.
4. Push to your main branch.

If that setting has not been enabled yet, the `actions/configure-pages` step will fail with a `Get Pages site failed` 404.

## Notes

- `next.config.mjs` handles static export and GitHub Pages base path logic.
- `site.config.mjs` sets the site URL and deployment path.
- The workflow lives in `.github/workflows/deploy-pages.yml`.
