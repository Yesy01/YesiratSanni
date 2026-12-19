# Deployment and recovery

GitHub Pages is the existing publishing channel. The repository is configured for Actions-based deployment. The project mount is `/YesiratSanni`. Root hosting is supported by the build, and a custom domain is a future release decision. This guide describes the workflows in the repository. They still need a hosted verification run after activation.

## Build inputs

| Input | Meaning |
|---|---|
| `PAGES_BASE_PATH` | Public mount prefix. Use `''` for a root export or `/YesiratSanni` for a repository-subpath export. With no override, `site.config.mjs` derives a project prefix in GitHub Actions and uses the root locally. |
| `NEXT_PUBLIC_SITE_URL` | Full public base URL used for `metadataBase`. It includes the scheme, origin, and mount prefix if any. A bare origin is only correct for a root mount. Values passed here are public. |

[`site.config.mjs`](../site.config.mjs) supplies both values. [`next.config.mjs`](../next.config.mjs) uses the mount for `basePath` and `assetPrefix`. For local checks, use the paired inputs in [Testing](testing.md#validate-both-mounts). Confirm any custom domain in Pages settings and DNS before announcing it.

## Workflow and permissions

1. [Static site quality](../.github/workflows/quality.yml) runs on pull requests to `main`. Both mount jobs install the lockfile and run lint, types, Node tests, the high-severity audit gate, a static build, artifact checks, and Playwright with axe. The workflow has `contents: read` and PR runs do not package or deploy Pages.
2. [Deploy to GitHub Pages](../.github/workflows/deploy-pages.yml) runs on pushes to `main` or authorized manual dispatches from `main`. The settings job has `pages: read`. It reads the configured Pages URL and mount and rejects unsupported mounts.
3. The release calls the same validation matrix. The matching job uploads its tested `out/` as the Pages artifact. A failed matrix job blocks deployment. The deploy job uses the uploaded artifact without rebuilding and has `pages: write` and `id-token: write` in the `github-pages` environment.

## Activate and verify a release

Before the first authorized release with these gates, confirm **Settings → Pages → Source** is **GitHub Actions**. Require the passing `Validate (root)` and `Validate (subpath)` PR checks in the `main` ruleset or branch protection. Confirm the actual check names after the first hosted PR run. Restrict the `github-pages` environment to `main` and use reviewer approval if the maintainer wants a manual gate. Repository settings changes are separate from editing workflow files.

For an authorized release, record the commit and successful workflow run. Check the deployment URL, key deep links, favicon, image and font loading, and an unknown path returning HTTP 404. Verify the browser console and confirm that internal links and metadata URLs use the configured mount. Changing DNS, HTTPS, or the public domain requires a separate decision and verification. See the [launch roadmap](roadmap.md).

## Recovery and troubleshooting

- **Failed validation.** Open the failing matrix job, confirm its mount and public URL, and reproduce that mode locally. Fix the failure and rerun the gates. A failed job must not be bypassed to publish.
- **Pages settings request returns 404.** Check that Pages is enabled with GitHub Actions as the source and that the settings job is allowed to read Pages configuration.
- **Assets or direct links return 404.** Compare the configured mount with the built URLs. Rebuild with the correct inputs. Moving an already-built export does not rewrite its paths.
- **A release regresses production.** Record the failing deployment and identify a known-good commit. Prefer a reviewed revert or forward fix that preserves unrelated changes. Validate it under both mounts, obtain release authorization, and verify the restored site after deployment. Inspect prior run and artifact availability before relying on them. Rehearse the recovery procedure before relying on it.
