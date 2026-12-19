# Yesirat Sanni

Personal portfolio for projects, writing, and current work. It uses Next.js 16 App Router, React 19, strict TypeScript, plain CSS, local fonts, and small Canvas 2D components. Next.js generates static files in `out/` for GitHub Pages. Browser JavaScript handles navigation, filters, and artwork.

## Local development

Use the Node.js 24 LTS version pinned in [.nvmrc](.nvmrc) and its bundled npm 11.21.3. The commands below use `nvm`. Python 3 is needed for `npm run preview`. Browser tests use Playwright-managed browsers.

```bash
nvm install
nvm use
npm ci
npm run dev
```

## Build and validate

```bash
npm run lint
npm run typecheck
npm run test:unit
npm run build
npm run test:artifact
npm run preview -- --bind 127.0.0.1
```

Open `http://localhost:4173/` for a root-hosted preview. Stop the preview before running browser tests on the same port.

```bash
npm exec -- playwright install chromium firefox webkit
npm run test:e2e
```

Use the same mount settings for a build and its checks. See [Testing](docs/testing.md) for the root/subpath commands and Firefox troubleshooting.

## Deployment and documentation

GitHub Pages uses Actions. The release workflow validates both mounts and deploys the matching artifact. See [Deployment and recovery](docs/deployment.md) for the workflow, activation steps, and rollback checks.

| Guide | What it covers |
|---|---|
| [Contributing](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md) | Working on the repository safely |
| [Architecture](docs/architecture.md) and [Decisions](docs/decisions.md) | System structure, trade-offs, and when to reconsider them |
| [Content](docs/content.md) | Projects, blog articles, artwork, assets, and metadata |
| [Roadmap](docs/roadmap.md) | Completed foundations and remaining launch work |

The repository uses the [MIT License](LICENSE). Check the terms of third-party assets before redistributing them.
