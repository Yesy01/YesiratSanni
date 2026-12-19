# Architecture

The site publishes a personal portfolio, project records, writing, and a current-work snapshot. The repository contains the source and content. Next.js builds the site, GitHub Pages serves the export, and visitors use it in a web browser. The host serves files directly, and all application data is published at build time.

```mermaid
flowchart LR
    Source[App Router, content, and assets] --> Build[Next.js static build]
    Build --> Export[HTML, CSS, JavaScript, and route payloads in out/]
    Export --> Checks[Artifact, browser, and accessibility checks]
    Checks --> Pages[GitHub Pages]
    Pages --> Browser[Visitor browser]
```

## Routes and rendering

[`src/app`](../src/app) contains ten static page entry points and a dynamic blog entry point. [`generateStaticParams`](../src/app/blog/%5Bslug%5D/page.tsx) enumerates published slugs at build time. The [route contract](../scripts/route-contract.mjs) lists the static paths and derives the article paths from the same content records. The [Next.js config](../next.config.mjs) enables `output: "export"` and trailing slashes. The build also emits framework not-found files, separate from content routes.

The [root layout](../src/app/layout.tsx) supplies page defaults, fonts, the skip link, shared header and footer, and the main landmark. Pages render as Server Components at build time. The header uses the current browser path for active-page semantics. The footer, About and Work render on the server. Work uses native disclosures for its catalogue and case studies, with a small client enhancement to close lengthy sections from the bottom. Research, Writing, articles and homepage previews render from published records at build time. Playground hydrates only the simulation controls and boards. Now and Life render at build time. Expressions retains a static compatibility page and Podcast remains an unlisted static page.

## Content, styles, and assets

- Typed content lives in [`src/data`](../src/data), with page-specific copy kept near its page. Feature UI lives in [`src/components`](../src/components). Editing content requires a rebuild. See [Content maintenance](content.md).
- [`globals.css`](../src/app/globals.css) holds theme tokens, shared selectors, responsive layouts, focus states, and reduced-motion rules. Components use named CSS classes.
- The layout self-hosts the editorial fonts and IBM Plex Mono with `next/font/local`. Approved derivatives, the favicon and the default social image live in [`public`](../public). Home, About and Life provide mount-aware responsive WebP sources.
- Playground pairs pure [automata rules](../src/components/playground/automata.ts) with local client state. The DOM renders each board, and explicit steps advance a generation.

## Build, hosting, and verification

[`site.config.mjs`](../site.config.mjs) resolves the public site URL and base path separately. The base path prefixes internal navigation and emitted assets. The site URL provides `metadataBase`. The release reads the Pages mount and URL, validates both supported mounts, and deploys the matching static artifact. See [Deployment](deployment.md) for inputs and permissions and [Testing](testing.md) for artifact and browser checks.

The browser receives public content and client code. Keep credentials and unpublished content out of source and build inputs that reach the export. The application publishes public information without collecting visitor data through accounts, forms, or analytics scripts. External social and proof links lead to public destinations. The asset scan covers common accidental disclosures.

Static hosting keeps delivery simple. As content grows, review build size, the size of the published writing and research collections and font preload weight. Change the architecture when the improvement is measurable or the editorial workflow requires it. [Decision log](decisions.md)
