# Testing

Run commands from the repository root with the pinned runtime and a clean `npm ci` install.

```bash
npm run lint
npm run typecheck
npm run test:unit
npm audit --audit-level=high
npm exec -- playwright install chromium firefox webkit
```

Add `--with-deps` to the browser install command on Linux when system libraries are missing. The CI workflow uses that flag.

## Validate both mounts

Use a fresh shell or set both inputs explicitly. The reserved example URLs are used to generate and validate artifact paths locally. Each build replaces `out/`. Run the two builds in sequence and keep their inputs in scope through the corresponding tests.

```bash
export PAGES_BASE_PATH='' NEXT_PUBLIC_SITE_URL=https://example.invalid
npm run build
npm run test:artifact
npm run test:e2e

export PAGES_BASE_PATH=/YesiratSanni NEXT_PUBLIC_SITE_URL=https://example.invalid/YesiratSanni
npm run build
npm run test:artifact
npm run test:e2e
unset PAGES_BASE_PATH NEXT_PUBLIC_SITE_URL
```

On macOS, if Firefox cannot open its profile, use a temporary app-data directory for the Firefox project. Keep the build’s mount inputs set when running it. The directory can be discarded after the run.

```bash
CFFIXED_USER_HOME="$(mktemp -d)" npm run test:e2e -- --project=firefox
```

## What the checks cover

| Check | Coverage |
|---|---|
| `lint` | [Flat ESLint config](../eslint.config.mjs) with recommended JavaScript rules, the official Next.js Core Web Vitals plugin, TypeScript ESLint, and React Hooks. It uses the Next.js plugin directly. The aggregate preset’s legacy React, import, and JSX accessibility plugins are omitted because their peer ranges conflicted with ESLint 10 when the setup was selected. |
| `typecheck` | Runs `next typegen` and then strict TypeScript with no output emit. Generated declarations are ignored by Git. |
| `test:unit` | Node.js fixture tests check accepted exports and failure cases for route, mount, reference, fragment, and disclosure checks. |
| `test:artifact` | Checks the exported content route set and required framework files. It resolves local links, HTML asset references, CSS URLs, fragments, and favicon paths. It rejects unexpected pages, symlinks, common private filenames, and common credential patterns. It does not crawl external sites or guarantee a secret-free artifact. |
| `test:e2e` | Exercises static output through a loopback test server, including HTTP 404 status, navigation and focus, project views and filters, blog articles and filters, image/font loading, motion preferences, Playground link destinations, keyboard focus and availability without JavaScript, and unexpected browser errors. |

Add intended static paths to the [route inventory](../src/data/routes.ts). The route contract checks the combined inventory and the sitemap uses the indexable entries. Published blog slugs come from [blog records](../src/data/blog.ts). Keep the unit tests aligned with intentional validator changes.

## Browser and accessibility coverage

[Playwright](../playwright.config.mjs) runs the full suite on desktop Chromium at 1440×900. Route and keyboard checks also run on tablet Chromium at 768×1024, mobile Chromium at 390×844, desktop Firefox, and mobile-sized WebKit. Automated WebKit does not replace testing on physical Safari devices. `npm run test:e2e -- --project=chromium` runs the desktop suite alone.

Axe scans each content route on desktop Chromium. ESLint checks source patterns. Axe checks detectable accessibility issues in rendered browser states. Neither establishes WCAG 2.2 AA compliance. Review screen-reader behavior, keyboard focus visibility, zoom/reflow, touch targets, and text on imagery manually.

Visual regression is currently a manual before-and-after comparison. Compare approved screenshots when UI changes are intentional. Live sketch accessibility is separate from the portfolio’s checks. Local gates passed on both mounts at the implementation checkpoint. A GitHub-hosted run and physical-device review are separate checks. Failure traces and Playwright reports are ignored by Git.
