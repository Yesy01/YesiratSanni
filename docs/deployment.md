# Deployment and recovery

GitHub Pages uses Actions-based deployment. Production targets [yesiratsanni.com](https://yesiratsanni.com/) at the root mount. The existing project URL uses `/YesiratSanni` and remains the live site until the approved cutover. CI continues to validate both mounts.

## Build inputs

| Input | Meaning |
|---|---|
| `PAGES_BASE_PATH` | Public mount prefix. Use `''` for a root export or `/YesiratSanni` for a repository-subpath export. With no override, `site.config.mjs` derives a project prefix in GitHub Actions and uses the root locally. |
| `NEXT_PUBLIC_SITE_URL` | Full public base URL used for `metadataBase`. It includes the scheme, origin, and mount prefix if any. A bare origin is only correct for a root mount. Root builds default to `https://yesiratsanni.com`. Subpath builds default to the GitHub Pages project URL. Values passed here are public. |

[`site.config.mjs`](../site.config.mjs) supplies both values. [`next.config.mjs`](../next.config.mjs) uses the mount for `basePath` and `assetPrefix`. For local checks, use the paired inputs in [Testing](testing.md#validate-both-mounts). Confirm any custom domain in Pages settings and DNS before announcing it.

## Workflow and permissions

1. [Static site quality](../.github/workflows/quality.yml) runs on pull requests to `main`. Both mount jobs install the lockfile and run lint, types, Node tests, the high-severity audit gate, a static build, artifact checks, and Playwright with axe. The workflow has `contents: read` and PR runs do not package or deploy Pages.
2. [Deploy to GitHub Pages](../.github/workflows/deploy-pages.yml) runs on pushes to `main` or authorized manual dispatches from `main`. The settings job has `pages: read`. It reads the configured Pages URL and mount and stops unless they are `https://yesiratsanni.com` and the root mount.
3. The release calls the same validation matrix. The matching job uploads its tested `out/` as the Pages artifact. A failed matrix job blocks deployment. The deploy job uses the uploaded artifact without rebuilding and has `pages: write` and `id-token: write` in the `github-pages` environment.

## Activate and verify a release

1. Before touching live settings, confirm an approving GitHub review and passing root and subpath checks for the intended commit. Verify that the domain is claimed for the GitHub account and that the Cloudflare Email Routing rule for `hello@yesiratsanni.com` works. Public MX records alone do not verify delivery to that address.
2. During the approved release window, confirm that Pages uses **GitHub Actions** and the deployment environment allows only `main`. Set the Pages custom domain to `yesiratsanni.com` and confirm GitHub reports a valid DNS configuration. The apex A records and `www` CNAME already point to GitHub Pages. Preserve mail routing records and rules. Actions-based Pages deployments read the domain from repository settings.
3. Merge the approved PR. Record the release commit and workflow run. Wait for a valid certificate and enforced HTTPS. Check the apex, the `www` redirect, the previous GitHub Pages URL and a deep link, the 404 status, images and fonts, favicon, `/sitemap.xml`, `/robots.txt`, canonical URLs and the shared social card. Check mail delivery through a separate authorised test. At a repository subpath, `robots.txt` in the export does not govern crawling at the hostname root.

## Web Analytics

The shared layout loads the manual [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/get-started/) beacon once per document on the production HTTPS origin. The subpath export and localhost make no analytics request. The site identifier in the layout is public. Use manual mode in Cloudflare to avoid injecting a second beacon. After an approved deployment, use browser network tools to check the script and its `/cdn-cgi/rum` request, then confirm the visit in the site's Web Analytics dashboard. Updating analytics does not require changing DNS or email routing.

## Recovery and troubleshooting

- **Failed validation.** Open the failing matrix job, confirm its mount and public URL, and reproduce that mode locally. Fix the failure and rerun the gates. A failed job must not be bypassed to publish.
- **Pages settings request returns 404.** Check that Pages is enabled with GitHub Actions as the source and that the settings job is allowed to read Pages configuration.
- **Assets or direct links return 404.** Compare the configured mount with the built URLs. Rebuild with the correct inputs. Moving an already-built export does not rewrite its paths.
- **Content or application regression on the custom domain.** Record the failed deployment and open a reviewed revert or forward fix. Keep the custom-domain configuration and root mount when reverting content. Validate both mounts and verify HTTPS, deep links and metadata after the approved deployment.
- **Custom-domain cutover failure.** The previous live deployment was commit `83cbd74`. Its Pages artifact is no longer available, but rebuilding its locked dependencies and the subpath export succeeded locally with Node 22. To return to the prior hosting setup, coordinate clearing the Pages custom domain with an approved revert that restores the previous subpath-capable workflow and content. Confirm Pages is back on the project path before running that workflow from `main`. Verify the restored project URL and deep links. Keep mail DNS and routing unchanged throughout.
