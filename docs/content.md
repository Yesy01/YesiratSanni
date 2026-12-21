# Content maintenance

Content lives in TypeScript records and page components. Changes are published through review, static validation, and an authorized release. Draft review and scheduling happen outside the site. Treat every record in a published array as public.

## About and Work

The [identity record](../src/data/identity.ts) owns the public names, nickname, academic programme and philosophy. About reads its biography, experience summary and personal copy from [about.ts](../src/data/about.ts). Preserve the `experience` and `off-the-clock` fragments and route former organisation anchors to the experience summary. Keep the retired timeline, source CV and unpublished supporting materials outside the repository and build inputs. Add a CV download only after the owner approves a publication-reviewed PDF.

### CV updates

Keep the editable CV and working copies private. Before putting a replacement in Git, inspect visible contact details, affiliations, document metadata, link annotations, embedded files and any active actions. Use only the owner's publication-approved export. Keep the public file at `public/cv/yesirat-sanni.pdf` and use the same mount-aware URL on About and in relevant Work entries. Strip embedded files and nonpublic metadata without changing visible pages or link destinations, then verify the copy. Verify the PDF loads and downloads at both mounts. A public Git commit remains available in history, so complete this review before staging the file.

The existing [project data](../src/data/projects.ts) remains authoritative for project titles, statuses, descriptions and proofs. [work.ts](../src/data/work.ts) maps the records into four editorial categories, provides contributor context and groups non-software experience. Work previews, optional case-study sections and evidence links render on the server. Stable slugs identify entries on `/projects/`. Five software projects are featured. Two additional projects appear in the native disclosure, and the internship is described separately. Historical and owner-review records are held outside the application repository.

- Keep lifecycle status and contribution context separate. Use “Completed coursework” for academic projects, and reserve “Shipped” for a verified public release.
- Keep unavailable proof destinations in the data for future review and exclude them from active links. Verify a destination before calling a demo live. Add actual contribution details only where supported.
- Keep unpublished record contents outside the source and assets for an export. The Work adapter filters to public records, but a visibility flag is no substitute for keeping private input outside Git and the build.
- Use approved original project screenshots when available. The current Work page uses editorial text and links for proof.

## Research, Writing and Now

- **Research.** Use [research.ts](../src/data/research.ts) for publishable titles, questions, summaries, status, areas and reviewed dates, attributions and evidence. Exploratory interests are separate from formal projects. Keep confidential records and unapproved affiliations outside the app. The homepage picks a published ongoing thesis first, then other ongoing public research, then an exploratory interest in editorial order. Keep completed topic-only research free of unapproved affiliations, dates and implementation details.
- **Article markup.** Current prose remains in repository-managed records. Future authored body markup can use semantic headings, lists, blockquotes, fenced content rendered as `pre` and `code`, MathML, figures with captions, and tables inside a labelled scroll region using `article-table`. Include meaningful image alternatives, reference links, and `lang="yo"` for Yorùbá text. Style and keyboard-test new content patterns before publishing.

- **Blog articles.** Add a record to [`blogPosts`](../src/data/blog.ts) with a unique kebab-case `slug`, `title`, verified ISO `publishedAt` when available, `author`, `topics`, `excerpt`, `visibility`, and plain-text `body` paragraphs. The index and homepage sort public articles by date with a stable slug tie-breaker. Only topics represented by published articles appear. The [article route](../src/app/blog/%5Bslug%5D/page.tsx) uses the title and excerpt for metadata and generates the path at build time. The route contract derives article paths directly from the records. Renaming a published slug changes its URL. Update links and consider the published URL before renaming it.

## Social links, artwork, and assets

- **Social links.** Edit `label` and `href` in [`social.ts`](../src/data/social.ts). The [footer](../src/components/layout/SiteFooter.tsx) displays a subset. Update it when adding or renaming a visible channel. Verify the destination and publish only contact details intended for public use.
- **Images and icons.** Put approved responsive derivatives in [`public`](../public). Compress new images before adding them. Use meaningful alternatives for informative images and empty alternatives for decorative ones. Check reuse rights, file sizes, and URLs at both mounts. Public asset paths need mount-aware handling. The static export has no request-time image optimizer.

## Intentional routes and metadata

Add an App Router page under [`src/app`](../src/app) only when the new public route is approved. Update the [route inventory](../src/data/routes.ts) for static pages and the [navigation data](../src/data/nav.ts) if the route belongs in the menu. Validate the artifact and an internal or direct entry at both mounts.

The [design system](design-system.md) records the shared identity and transitional navigation destinations.

Use a page’s `metadata` export for its title and description. Common defaults, the favicon, and social images are in the [root layout](../src/app/layout.tsx). Blog article metadata comes from its record. Coordinate public URL changes with [deployment](deployment.md). The shared metadata helper supplies route-specific canonical URLs, Open Graph and Twitter titles and descriptions. The social image is shared. The sitemap uses the indexable route inventory and published blog records. Keep unlisted routes out of the sitemap and mark them `noindex` in their page metadata.

- **Life.** Add vetted entries in [life.ts](../src/data/life.ts). Only approved photograph derivatives should enter the app or export. Categories appear when they have a published entry.
- **Now.** Set the reviewed-on date in [now.ts](../src/data/now.ts) when the page is reviewed. The current thesis and latest published writing use the shared records. Review the services copy and prefilled contact link in the [Now page](../src/app/now/page.tsx).

- **Playground.** Use direct OpenProcessing artwork and collection links and display the creator and licence beside each artwork. Verify creator attribution, the exact licence and permission for the intended use before publication. Licence and attribution may differ between sketches in a collection.
