# Profile Compass v2.0-beta.2 — Full storytelling journey preview

Six chapters, 49 original general tasks, original SVG illustrations, fictional comparisons and contextual learning exercises. Chapter 1 remains the approved prototype. Chapters 2–6 use the same continuous narrative structure and the original slide sequence, with historical materials clearly described as historical. The 20 specialist tasks and 8 graduation tasks remain in the existing workspace/learning site. No original slide imagery republished; permission review remains open. Current community information is limited to the approved directory and user-provided status, with no new live-intake claims.

## Preview
Download the workflow artifact and open index.html in a browser, or run a local static server from the repo root. The standalone HTML remains downloadable; the integrated storytelling edition is intended for deployment from main after approval. The standalone HTML works by double-clicking and links to the stable workspace and resources. For fully integrated testing download the full-website artifact, extract it, run `python -m http.server 8000` from the extracted root, and open `http://localhost:8000/`. The root opens the storytelling homepage; the workspace and resource links stay on the same local origin. A separate browser origin requires JSON export/import to share progress with the live site. All 49 general task IDs and the version-1 JSON schema remain unchanged. Unknown fields and specialist/workspace data are preserved by preview updates. Reflection choices remain temporary.

The branch root preserves the old `#journey?module=...`, `#quick`, workspace and learning routes for compatibility. The main journey navigation returns to the storytelling homepage. The standalone artifact has no build dependencies. The full-site artifact needs a static local web server for ES modules; remote provider logos and some memorial imagery may still require internet.

## Review gates
- Alpha.3: Chapter 2 professional identity.
- Alpha.4: Chapters 3–4 contribution and learning.
- Beta.1: Chapters 5–6 opportunities and personal website.
- Beta.2: all six routes, task mapping, next-chapter navigation, per-chapter progress and existing workspace links.
- RC1/final: original asset permissions and manual review remain open. Owner approved merging beta.2 to main; no claim of a final v2.0.0 release.

Run tests with npm test; browser preview tests are in tests/storytelling-preview.mjs (Playwright and axe). Screenshots and report are workflow artifacts. Note that original alpha.2 CI failed due to asynchronous backup test timing; beta.2 waits for completion before asserting.
