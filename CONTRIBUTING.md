# Contributing

Follow the [README setup](README.md#local-development) and check `git status --short --branch` and `git worktree list` before changing files. If the work spans more than a small fix, use a task branch and a separate worktree when that helps preserve an active checkout. Use a descriptive branch name, such as `chore/update-content-guide`. Preserve unrelated work and keep recovery files outside the repository.

## Make one reviewable change

- Keep a change focused on one outcome. Use the existing layout, data model, and static export unless an architecture change has been approved.
- When authorized to commit, use a short conventional subject such as `fix: restore focus after closing navigation` or `docs: clarify release checks`. Keep implementation and unrelated cleanup or documentation in separate commits.
- For dependency changes, record why the package is needed and check its licence, maintenance, runtime and peer compatibility. Update the manifest and lockfile together and verify with a clean `npm ci` and an audit. Review Dependabot’s grouped weekly npm and Actions updates like any other pull request.
- Update the relevant [architecture](docs/architecture.md), [content](docs/content.md), [testing](docs/testing.md), or [deployment](docs/deployment.md) guide when behavior changes. Record decisions with lasting consequences in the [decision log](docs/decisions.md).

## Validate and review

Run lint, type-check, and relevant tests. For changes to routing, assets, build config, or CI, validate both mounts. When an interaction changes, check keyboard access, focus, mobile layout, and reduced motion. WCAG 2.2 AA is the target. Use manual review alongside automated checks. [Testing guide](docs/testing.md)

A pull request should state what changed, why, what ran, and what remains unverified. Add screenshots for visible changes when useful. Review the diff and both CI jobs before merging. The maintainer can keep the review lightweight for straightforward changes.

Pushes to `main` can trigger Pages publishing. Treat merging into `main` and dispatching the release workflow as release actions. Get authorization before either, and follow the [deployment guide](docs/deployment.md).
