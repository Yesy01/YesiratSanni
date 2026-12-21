# Design system

## Identity and copy

Use **Yesirat Adésọ̀lá Sanni** prominently on Home and as secondary identity on About. About leads with “So, about me 🌹”. Use **Yesirat Sanni** for navigation, footer, browser titles and article bylines. The shared identity module owns both variants, the nickname Yessie, the academic description and **Building with Intent**. Future structured identity metadata should use the full `name` and compact `alternateName`.

> Systems, people and possibilities.
>
> I'm pursuing an interdisciplinary major in Computer Science and Mathematics, with a minor in Psychology. I'm interested in how secure systems work and the assumptions they make about trust, how AI is shaping human cognition, and how ideas become useful things.

The footer reads “Yesirat Sanni.” and “but you can call me Yessie”. It links to Life and the existing public Email, GitHub and LinkedIn destinations.

## Editorial tokens and components

Native CSS in [editorial.css](../src/styles/editorial.css) defines shared tokens for the header, footer, homepage, About and Work. Research, Writing, Playground, Now and Life use the same editorial interior.

| Token | Value | Role |
| --- | --- | --- |
| Ivory | `#F8F4EB` | Editorial surfaces |
| Ink | `#1C1917` | Heading and primary text |
| Oxblood | `#702D3D` | Name accent, editorial headings, links, focus and signature rules |
| Antique Amber | `#B68129` | Decorative accent token |
| Stone | `#D2C8BA` | Decorative dividers |
| Reading ink | `#433934` | Paragraphs and secondary text |
| Photo backing | `#E1D9CC` | Reserved portrait area |

Ink and oxblood have contrast ratios of about 15.9:1 and 9:1 on ivory. Use them for text and required control outlines. Amber and Stone serve decorative roles. Use a 2 px oxblood focus outline, native details and summary, and the skip link. Editorial links underline, and an outward arrow distinguishes external project proof from in-page navigation. The shared header uses a 1 px editorial rule and stable links. Shared links and controls transition text and background colours over 140 ms. Reduced motion disables the transition and focus outlines render immediately.

`SiteHeader` is a small client component for active-path semantics. `SiteFooter`, `HomeHero` and `HomeContent` are server components. Home uses the existing typed project and article records. Four visible project summaries precede the latest writing and current research previews. Keep project proof separate from ownership or live availability claims.

## Local typography

| File | Bytes | Use |
| --- | ---: | --- |
| `space-grotesk-variable.woff2` | 49,256 | Primary 400, bold display 700. Variable 300–700. The only preloaded face |
| `instrument-serif-400.woff2` | 27,440 | Editorial headings and the restrained footer phrase |
| `yesirat-editorial-italic.woff2` | 129,664 | Fraunces Italic derivative for Yorùbá identity, weight 600 |
| `ibm-plex-mono-400-latin.woff2` | 10,052 | Existing technical metadata and Building with Intent |

The new fonts total 206,360 bytes. Home loads those faces and the existing IBM Plex Mono 400, normally 216,412 font bytes on a cold cache. Font files use `next/font/local` with swap. Instrument Serif upright replaces the private refined study’s italic styling request because that study shipped only an upright file with synthesis disabled. Cormorant Garamond and Noto Sans are outside the application font set.

The Space Grotesk, Instrument Serif and Fraunces sources come from [Google Fonts at revision 97b86ff](https://github.com/google/fonts/tree/97b86ff6f36da243cc5de16185f9e82eebec2970/ofl). Notices are in [public/fonts/licenses](../public/fonts/licenses). The first two faces were converted to WOFF2 without subsetting. Fraunces was converted and separately named **Yesirat Editorial**. Its pinned upstream hash, name changes and single mark attachment are reproducible with [build-yoruba-font.py](../scripts/build-yoruba-font.py). This derivative remains under SIL OFL 1.1 with upstream attribution. It retains the upstream glyph outlines, kerning and variable axes.

### Yorùbá display

Use NFC **Adésọ̀lá** in content, with `lang="yo"` on the middle name. The exact sequence is `0041 0064 00E9 0073 1ECD 0300 006C 00E1`. The Home H1 contains three selectable text spans in reading order. Keep the grave attached to the underdotted o when changing font formats.

The original Fraunces file shapes the two forms to native glyphs but places the zero-advance grave beyond the o because its GPOS only contains kerning. Optical size, softness and alternate-shape adjustments leave the attachment absent. The production build adds a standard `mark` lookup from `gravecmb` to `odotbelow`. It pins `SOFT` at 0 and `WONK` at 1, keeping optical sizing automatic and retaining the full Unicode map and weight axis. Verify NFC and NFD after any change to the binary or shaping pipeline. Keep Instrument Serif out of this role, since its tested file did not cover underdotted letters.

## Layout and portrait

- The editorial shell is capped at 1312 px. Per-side gutters are 56, 36, 23 and 18 px at the default, 1100, 800 and 620 px breakpoints.
- The hero uses 12 columns above 620 px and six below. Desktop places the name across the first seven columns and the portrait across the last four. Mobile stacks the name, introduction, offset portrait and philosophy. The refined desktop density applies at heights up to 950 px. Main headline size and offsets follow the approved study. The middle line is .84 em with 1.07 line height, and the last line is .96 em. Outer line height is .85. The introduction has a 480 px cap and a 46 ch paragraph measure.
- The header displays six links on desktop. At 620 px and below, it presents three flexible columns and two rows after the wordmark. Small text controls use a 32 px minimum block size and native disclosure rows use 43 px. Links wrap at larger text sizes. The footer wraps and stacks its identity and contacts on mobile.
- Home uses six approved responsive WebP variants. Life has an additional square size. The imported master is 1536 × 2048. Square crops are 360, 560 and 960 px per side. Mobile crops are 256 × 192, 480 × 360 and 720 × 540. The crops follow the approved focal position of 66% 44%. The mobile window caps at 244 × 155 px and may trim residual edges with cover. Standard encodes use quality 84 and no copied EXIF, XMP or ICC metadata. The site preserves the photo’s natural appearance and uses mount-aware picture sources.
- Four work entries form a two-column grid on desktop and stack on mobile. Two static content previews follow. The main compositional differences from the private refined study are real route and proof links, source-record project copy, contact links, pre-cropped images, and the font-level diacritic correction.

## Interior layouts

[InteriorPage and InteriorHeading](../src/components/editorial/InteriorPage.tsx) provide an editorial surface, a shared heading and an interior shell capped at 1120 px. [Interior CSS](../src/styles/interior.css) adds 57 ch reading measures, section rules, responsive media and split content columns that stack at 680 px. Shared section spacing is 40–56 px on desktop and 24–36 px on mobile, with 16–24 px between headings and content.

About starts with a split biography and a responsive portrait. The standard build uses the approved black-and-white portrait in a 4:5 crop, served as metadata-free WebP variants. The source photograph stays private. A one-paragraph experience summary replaces the timeline. A CV download can follow after the owner approves the publication-reviewed PDF. The existing off-the-clock fragment remains available and links to the Life collection.

Work presents the four editorial categories at the original `/projects/` route. The server-rendered project preview gives contribution, status and proof distinct roles. Use a structured case study inside a native disclosure for explanatory narrative and keep detailed software records accessible in the catalogue. Long disclosures have separate show and collapse labels, with a second collapse control that returns focus to the native summary. Without JavaScript, the native summary remains reversible. Unavailable proof URLs remain in the catalogue data. No additional Work imagery was cleared for this sprint.

## Transit routes

| Navigation label | Destination | Scope |
| --- | --- | --- |
| Home wordmark | `/` | Current homepage |
| About | `/about/` | Editorial biography and experience summary |
| Work | `/projects/` | Editorial portfolio and complete project catalogue |
| Research | `/research/` | Dedicated page for published interests and reviewed projects |
| Writing | `/blog/` | Existing index and article URLs. Writing remains current on articles |
| Playground | `/playground/` | Creative computation and mathematical art. The old `/expressions/` path links here |
| Now | `/now/` | Dated editorial update |
| Life | `/life/` | Footer destination, with `/#life` and `/about/#off-the-clock` retained |

The existing `/podcast/` route remains unlisted and asks search engines to omit it. Playground links to interactive artworks on OpenProcessing. Static export and its route contract continue to support both the root and the repository mount.
