# Repository instructions

## Scope and safety

- Inspect Git status, the active worktree, and relevant source before editing. Preserve unrelated changes and other worktrees. Store recovery copies outside the source tree.
- Get explicit authorization before using destructive Git commands or committing, pushing, merging, deploying, or modifying DNS. Never expose credentials or put machine-specific absolute paths in tracked files.

## Architecture and dependencies

- Preserve static export and support for both the root and repository subpath. Follow existing patterns. Use Server Components by default and keep browser state and effects behind small client boundaries.
- Keep content, presentation, build configuration, and deployment separate. Update the [route contract](scripts/route-contract.mjs) when adding an intentional static route. Blog routes come from content records.
- Use the runtime pinned in [.nvmrc](.nvmrc) and the npm lockfile. Prefer existing dependencies and native APIs. Justify additions and check runtime and peer compatibility, licence, and maintenance. Avoid forced upgrades that hide audit or compatibility problems.

## Code and accessibility

- Keep TypeScript strict and avoid unnecessary `any`, duplicated logic, and speculative abstractions. Remove obsolete code when its callers and behavior are understood. Document any narrowly justified lint exception.
- Preserve approved design and content. Get authorization before redesigning pages. Use semantic HTML and keep layouts responsive, keyboard focus predictable, and reduced motion supported. Target WCAG 2.2 AA. Automated scans cover only part of that target.

## Verification and reporting

- Run relevant lint, type, unit, artifact, and browser checks. Test both mounts for routing, asset, configuration, and release changes. Update assertions for intentional behavior changes and keep failures visible.
- Report what changed and why, the files affected, checks and results, blocked or unverified work, assumptions and decisions, remaining issues, and final Git status.

See [Contributing](CONTRIBUTING.md), [Architecture](docs/architecture.md), [Testing](docs/testing.md), and [Deployment](docs/deployment.md) for details.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
