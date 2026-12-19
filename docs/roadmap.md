# Roadmap and known limitations

## Completed locally

- Recovered and cleaned the repository with a separate development worktree and checkpoints.
- Updated the Node/Next.js/React toolchain, enabled strict lint and type checks, and recorded an audited dependency baseline.
- Validated root and repository-subpath exports against the then-current eight-route contract. Added browser, axe, and artifact gates, corrected navigation focus, made coursework motion pausable, and fixed the favicon mount path.
- Documented the architecture, content model, contribution workflow, and delivery and recovery procedures.
- Validated the editorial release candidate locally at both deployment mounts. Each exported 11 content routes and passed 135 Playwright checks, including automated accessibility checks. Hosted CI remains a release check.

## Sprint 2 — Brand and design

1. Define brand positioning, audience, and what the portfolio should communicate first.
2. Review information architecture and content priorities. Confirm how projects, writing, current work, social links, and the podcast appear in navigation and at launch.
3. Create and review UI/UX designs across representative devices. Agree on hierarchy, typography, motion, focus, and accessibility requirements before implementing changes.
4. Implement only the approved design system and content revisions in a later implementation phase. Keep the existing static export and test gates in use.

## Homepage previews and migrated routes

The homepage now links to the latest published writing and a current research or interests preview. Both previews are generated at build time. Published articles sort by publication date with a stable slug tie-breaker. Home prioritises the published ongoing thesis, then other ongoing public research, then an exploratory interest. Unavailable preview content is omitted. Links use existing static mount handling.

The `#research` fragment points to the research preview and `#life` points to the footer’s Life link, which leads to the dedicated Life collection. Playground and Now use the editorial interior.

## Before launch

| Area | Remaining work |
|---|---|
| Accessibility | On physical devices, check keyboard focus and disclosure controls, text zoom and reflow in Safari or Chrome, and touch targets and contrast. In VoiceOver or NVDA, review the pronunciation of Adésọ̀lá and the Playground’s cell coordinates, pressed state and generation announcements. Automated results cover part of WCAG 2.2 AA. |
| Performance | Measure mobile loading and interaction latency. Set performance budgets, produce responsive image sizes, review font weights and preloads, and reduce serialized project and blog payloads where measurements justify it. |
| Discoverability | Add and verify site-wide canonical URLs, route-specific Open Graph metadata, `sitemap.xml`, `robots.txt` and useful structured data. Coordinate public URLs with the hosting decision. The branded 404 and Expressions compatibility canonical are implemented. |
| Publication | The standard export uses the approved portrait derivatives. Keep the alternative About portrait and crop private until the owner approves their release. Add a CV download only after the owner supplies and approves the final public PDF. Keep research disclosures at the approved topic-only level. Obtain approval for new Life photographs and copy before including them in an export. |
| Hosting and privacy | Confirm hosting and domain registration, configure and verify DNS and HTTPS after approval, and decide how to supply security headers. Evaluate privacy-conscious analytics only if there is a defined need. |
| Release readiness | Run the hosted CI matrix, activate branch and environment protections, verify the authorized deployment and deep links, and rehearse recovery. Set a routine for content reviews, dependency updates, and post-release checks. |

See [Deployment and recovery](deployment.md) for the release and recovery process. Domain, design, analytics, and infrastructure choices remain pending until approved.
