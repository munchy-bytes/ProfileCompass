# Profile Compass

For shared website changes or new initiatives, use the [Munchy Bytes community hub](https://github.com/munchy-bytes/munchy-bytes.github.io). Keep project-specific reports in this repository.

**Your journey goes beyond the degree.** A free, self-paced professional online presence companion for university students, recent graduates and early-career professionals, from Munchy Bytes.

Inspired by Hadi Fadlallah's COMP414 classroom presentation, *How to build your online profile?* (92 slides). The original 92-slide PDF and a photograph of a session whiteboard are available on the [About page](https://munchy-bytes.github.io/ProfileCompass/#about) with the author's permission. The material is adapted and extended with new guidance.

## v1.0.0 — The interactive learning journey
The six-chapter storytelling edition is the root homepage. One shared header, footer, theme, application router and progress store connect the journey, workspace and learning library. All 49 general tasks, 20 specialist tasks, eight graduation tasks and version-1 backups remain compatible. The animated hero route and site transitions respect the visitor's system motion preference by default, with a persistent System / On / Off setting in the header. The classic checklist is available in My workspace and at its original deep links. Selected original presentation images are reproduced as native-resolution, high-quality WebP teaching illustrations, alongside original diagrams and themed fictional UI adaptations of the historical screenshots. The supplied deck is available from the About page as historical teaching material. Photo/illustration rights and external credits were not independently verified; see assets/lecture/README.md. Every chapter hero has a distinct vector animation controlled by the same site-wide motion preference. Original images and native UI examples are integrated into the chapter content; the illustrative contribution graph follows GitHub's seven-day calendar and five-level green palette. The resource directory provides icon-based category filter cards, search-aware counts and a combined search filter. All 77 checklist tasks use native completion checkboxes; legacy partial/excluded answers remain compatible until edited.

## Pre-launch development history
The following milestones describe the work leading to the first public release. Earlier internal preview labels were never announced as public releases.

## v0.5.1 — Homepage memorial
Permanent homepage dedication to Ahmad Traboulsi, adapted from FreeDevCertifications with the original portrait, CV quotation and professional profile links. The on-demand flower tribute remains unchanged.

## v0.5.0 — Profile Builder
- Local-only profile drafts, evidence CRUD, task-linked roadmap actions, graduation preparation and self-reported educational achievements.
- Printable and text-exportable development record, plus unified JSON backup using the existing version-1 format with optional workspace data. Importing an older backup clears workspace entries after confirmation. Reset clears both.
- No account, server, AI provider or public publication. Evidence and achievements are not independently verified. Up to 100 evidence items and 100 actions.

## v0.4.1 — Tide Compass
Distinct teal light/dark palette, on-demand memorial flower dialog matching the writer programs website, and shared two-row community footer. The portrait and CV use existing community assets. No automatic memorial popup.

## v0.4.0 — resource and educational reference update
- Searchable provider directory covering platforms, communities, blogs, funding, discounts and benefits. Provider icons use project artwork or site favicons with initials fallback; external icon hosts receive image requests, never assessment data.
- Official/original tutorials linked from checklist and handbook, copyable templates, mistakes handbook and discipline examples.
- Program details carry review dates only where checked; reference-only links and application availability are explicitly qualified. No automatic scholarship or ambassador availability claims.
- Link checker: `npm run check:links` reports unreachable/blocked links separately from confirmed 404/410 responses. Run locally or in CI; no automatic deletion of resources.

## v0.3.1 — Munchy Bytes design alignment
Shared warm palette, icon navigation, theme controls, GitHub support ribbon, community footer and consistent buttons; local SVG icons, no external runtime dependencies.

## v0.3.0 — guided experience
- Streamlined first-visit landing, career preferences and assess/build/plan sequence.
- Automatic resume from unanswered or unfinished milestones, deep links, browser back/forward navigation and compact mobile module navigation.
- Status explanations, linked action plan, handbook deep links and search feedback, grouped Learning Lab.
- Original task IDs and version-1 backup format retained. No accounts or new services.

## v0.2.0
- Learning lab: 3 fictional recruiter cases, 10 copyable AI prompts, 6 interactive before/after examples, 8 scenario questions and 6 practical challenges.
- Two optional specialist paths (10 GitHub and 10 academic/research tasks), stored in the same v1 backup format but scored separately from the core 49 tasks.
- Classroom mode: 30/60/90-minute lesson plans, 10-point formative rubric and printable reflection worksheet.
- Seven student benefit and community/ambassador listings, with provider links and eligibility caveats. Reviewed 2026-12-15. No central tracking; quiz, challenge and worksheet responses are temporary.

## v0.1.0
- 12 learning modules, 49 tasks and a 24-question quick assessment
- Stage- and field-sensitive action priorities, shared progress, four task states plus unanswered
- Handbook, Lebanon community directory, sibling project links
- Self-assessed progress, suggested 30-day plan, browser print/PDF, validated JSON import/export
- Local storage, no account or API, system/light/dark theme, responsive and keyboard-friendly controls

## Run locally
```sh
python -m http.server 8000
```
Open http://localhost:8000/. ES modules require HTTP rather than file://.

## Publish
Enable GitHub Pages in Settings → Pages → Deploy from a branch → main / (root). The intended URL is https://munchy-bytes.github.io/ProfileCompass/. No build step required.

## Content & maintenance
`assets/data.js` contains modules, task IDs, stage/field priorities and directory links. Preserve task IDs across releases so local backups remain usable. Community resources are discovery links, not promises of open applications. Lebanon sources reviewed December 15, 2026: GDG chapter directory, IEEE ComSoc directory, ZAKA official ambassador program, Semicolon official website and organizer announcement. The maintainer identifies older Developer Circles and standalone Beirut AI activity as paused; do not recommend them as active. Global resource URLs are reference links, not a live availability audit.

`assets/model.js` contains pure assessment logic. Scores count completed=1, in progress=0.5, not started/unanswered=0; not applicable excluded, all excluded yields N/A. These are progress indicators, not validated employability metrics. The quick assessment covers foundation items only.

Privacy: app state stays in local browser storage where available; users may export, import or reset. No analytics or personal data submission. External links and hosting have their own privacy practices.

## Tests
Run `node --test tests/model.test.mjs` (Node 22+). Browser smoke checklist: navigate all pages, change task status, reload, switch assessment mode, mark N/A, export/import/reset, print report, test mobile and keyboard controls.

## Roadmap
Recruiter-perspective simulations, additional field-specific tasks, richer examples and classroom activities, accessibility review, multilingual content and broader verified resource coverage. Contributions welcome; never include private student data.

See the repository LICENSE.
### v0.5 resource and browser checks
The dated resource audit is in `docs/resource-audit.json`. Source access and program eligibility are distinct. The validation workflow runs Node tests, desktop/mobile Chromium smoke tests, axe accessibility checks and link checks. Browser screenshots and accessibility results are uploaded as workflow artifacts; test failures must be reviewed before a stable release.

Chapter guidance is prominently placed before the action checklist; Alex's examples use a consistent generated fictional portrait and clearly labeled good-practice / needs-improvement colors.

Every chapter has top and bottom links to the preceding chapter and journey map. Other pages provide contextual parent and home links, including for direct-entry URLs.
