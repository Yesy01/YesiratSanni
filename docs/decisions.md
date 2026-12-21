# Architectural decisions

These records describe decisions visible in the current implementation.

## 01. Next.js App Router

- **Status** — Implemented.
- **Context** — The portfolio needs file-based pages, a shared layout, and generated article routes.
- **Decision and rationale** — Use App Router for these features and its build-time metadata support.
- **Consequence** — Route conventions and build output depend on Next.js releases.
- **Reconsider when** — A supported upgrade cannot preserve the site’s route or export contract.

## 02. Static-first delivery

- **Status** — Implemented.
- **Context** — Published pages can be generated ahead of each release.
- **Decision and rationale** — Export static files and host them on Pages to keep request-time operations small.
- **Consequence** — Content changes need a build. Request-time APIs, authentication, and the Next.js image optimizer are unavailable.
- **Reconsider when** — An approved feature genuinely requires request-time data, private access, or unsupported hosting controls.

## 03. Strict TypeScript

- **Status** — Implemented.
- **Context** — Page inputs and content records are shared across rendering and tests.
- **Decision and rationale** — Keep strict TypeScript and generate Next.js route types before checking types.
- **Consequence** — Schema and route changes can require edits to their consumers. Type-checks do not validate published claims or asset delivery.
- **Reconsider when** — A necessary dependency or framework change requires a documented compatibility adjustment. Keep checks on unaffected code.

## 04. Node.js LTS and npm

- **Status** — Implemented.
- **Context** — Local builds and CI should resolve the same dependency tree.
- **Decision and rationale** — Use the Node version in `.nvmrc`, npm, and a committed npm lockfile. Install with `npm ci`.
- **Consequence** — Runtime patches and dependency changes require reviewed pins and validation.
- **Reconsider when** — Support, security, or peer requirements warrant an upgrade, or a different package manager solves a measured problem.

## 05. Native CSS

- **Status** — Implemented.
- **Context** — A small site needs shared styling and interaction states without a styling runtime.
- **Decision and rationale** — Use plain CSS, named classes, custom properties, and media queries.
- **Consequence** — Shared selectors can affect multiple pages. Check responsive and reduced-motion behavior after changes.
- **Reconsider when** — An approved design system or recurring cascade conflicts justify a more scoped structure.

## 06. Repository-managed content

- **Status** — Implemented.
- **Context** — One maintainer can review editorial changes with code.
- **Decision and rationale** — Store typed records and page copy in Git so published data is versioned and checked at build time.
- **Consequence** — Editing requires a code change and build, with no editorial UI or draft state.
- **Reconsider when** — Publishing volume, asynchronous editorial work, or nontechnical contributors need a different workflow.

## 07. Small client boundaries

- **Status** — Implemented.
- **Context** — Navigation, filters, and artwork need browser state or APIs.
- **Decision and rationale** — Keep route and layout components server-side by default and hydrate the components that need interaction.
- **Consequence** — Interactive lists serialize their data to the client. Canvas effects need cleanup and motion safeguards.
- **Reconsider when** — Payload or frame-time measurements justify narrower props, deferred artwork, or another boundary.

## 08. Layered automated tests

- **Status** — Implemented locally and configured in CI. Hosted execution is pending.
- **Context** — A successful build alone misses broken paths, browser behavior, and accessibility defects.
- **Decision and rationale** — Use Node tests, an export validator, and Playwright with axe to check the built site.
- **Consequence** — Browser setup adds time. Automated tests leave manual accessibility and visual review work.
- **Reconsider when** — A repeated defect is undetected or test runtime justifies splitting checks while keeping required coverage.

## 09. Root and subpath compatibility

- **Status** — Implemented.
- **Context** — Pages project hosting uses a repository prefix, and the site also supports a root mount.
- **Decision and rationale** — Keep site URL and base path as separate build inputs and test both mounts.
- **Consequence** — Public assets, deep links, and metadata need mount-aware handling. Builds are specific to their prefixes.
- **Reconsider when** — An approved hosting change removes the need for one mode and old routes have an explicit transition plan.

## 10. Deploy the validated artifact

- **Status** — Implemented in workflow configuration. Hosted activation is pending.
- **Context** — Rebuilding after validation risks drift between reviewed and published bytes.
- **Decision and rationale** — Package the matching export after validation and deploy that Pages artifact after both matrix jobs pass.
- **Consequence** — Release timing depends on both jobs and on correct Pages settings. Only the deploy job has write and OIDC access.
- **Reconsider when** — Hosting or release requirements change and another delivery mechanism can retain artifact integrity and least privilege.

## 11. Accessible interaction defaults

- **Status** — Implemented for navigation and coursework motion. Manual accessibility review is pending.
- **Context** — Invisible menu links captured keyboard focus and the coursework marquee moved continuously.
- **Decision and rationale** — Use disclosure navigation with predictable focus and a native pause control that respects reduced motion. Target WCAG 2.2 AA.
- **Consequence** — Changes must retain meaningful focus, semantics, and movement controls. Axe cannot verify the entire experience.
- **Reconsider when** — An approved interaction redesign replaces the pattern and is validated with keyboard, screen-reader, and motion checks.

## Published writing and research previews

- **Decision** — Keep `/blog/` and its article URLs, add `/research/`, and derive Home previews from the same published records at build time.
- **Reason** — A visitor can discover current writing and questions directly from the homepage. The shared records keep all three views consistent.
- **Consequence** — Drafts, archived entries and unpublished research stay out of routes and previews. Legacy Home fragments resolve to the research preview and the footer’s Life link. No runtime API is required.
