# Profile Compass v2.0-alpha.1 — Storytelling blueprint

**Status:** content and asset preparation only. Base stable main: `6d38bfea06904152ae137774f17406c281b45b52`. No runtime changes or public preview in alpha.1.

## Agreed direction
- Visual Storybook for chapters, Journey Map for the homepage, Interactive Studio for purposeful exercises.
- Mixed assets: selected original material after permission/privacy review, updated screenshots or labeled fictional UI, original illustrations.
- Subtle optional motion, reduced-motion support, no scroll-jacking, no autoplay. Nothing depends on animation.
- Three existing main destinations stay. My Journey becomes narrative-first. Workspace and Learn & explore remain. Preserve all 77 task IDs, version-1 JSON backups, storage key profile-compass-v1, direct links, memorial and footer.

## Chapter structure
### 1. What does the internet know about you?
- Slides 1–16 (16 slides, 20 picture placements)
- Opening: Search yourself from the perspective of someone meeting you for the first time.
- Discover/visual examples: Original search-window illustration, personal/professional visibility diagram and recurring Yes, but… bubble.
- Try: Private search reflection; no names, emails or search results collected.
- Apply: Review privacy, discoverability and identity.
- Existing modules: `footprint`, `identity`

### 2. Make a memorable first impression
- Slides 17–36 (20 slides, 25 picture placements)
- Opening: What impression does this profile communicate?
- Discover/visual examples: Recreated profile, email and URL examples; annotated mock LinkedIn sections.
- Try: Fictional photo-context and profile comparison with constructive explanations.
- Apply: Improve headline, skills, visible experience, networking and recommendations.
- Existing modules: `linkedin`, `network`

### 3. You don't need to be an expert to contribute
- Slides 37–54 (18 slides, 19 picture placements)
- Opening: Yes, but I am new!
- Discover/visual examples: Contribution journey diagram; ABJAD case pending consent; approved marks.
- Try: Choose a first contribution; compare a confusing README and a clearer version.
- Apply: Document a small project and identify an appropriate contribution.
- Existing modules: `opensource`, `portfolio`

### 4. Your learning doesn't end in the classroom
- Slides 55–74 (20 slides, 35 picture placements)
- Opening: Can writing and continuous learning open doors?
- Discover/visual examples: Writing journey, credential taxonomy, contextualized historical examples.
- Try: Match goals to writing, courses or certifications; distinguish credentials from attendance.
- Apply: Create a writing or learning goal; link to Munchy Bytes directories.
- Existing modules: `writing`, `learning`

### 5. Create your own opportunities
- Slides 75–85 (11 slides, 13 picture placements)
- Opening: What can you do before your first full-time job?
- Discover/visual examples: Community opportunity map, fictional offers, historical Beirut AI context.
- Try: Evaluate fictional offers using eligibility, fit and safety.
- Apply: Find one relevant opportunity and verify original requirements.
- Existing modules: `communities`, `opportunities`, `freelance`

### 6. Bring your professional story together
- Slides 86–92 (7 slides, 6 picture placements)
- Opening: What would someone learn from your online presence today?
- Discover/visual examples: Annotated fictional portfolio; recurring search motif.
- Try: Compare fictional personal websites and revisit the private search exercise.
- Apply: Review portfolio, set maintenance date, and open existing workspace or report.
- Existing modules: `website`


## Asset governance
118 placements, 114 distinct byte hashes, 72 PNG and 46 JPEG placements. Duplicate groups: slides 3/47, 11/90 and Coursera wordmark on 71/72/73. Every placement pending approval; the dispositions in visual-assets.csv are proposals. No original pictures, personal email addresses, contact sheets or PPTX in the public branch.
- Preserve rhetorical rhythm: objection 3/47, beginner 48, search challenge 11/90, How? 16. Create original equivalents, not traced copies.
- Slides 20–21 show an action photograph and a posed sports portrait, not sportswear vs formalwear. Use fictional comparison of clarity, authenticity and context rather than judging appearance.
- Historical examples: skill assessments (28), job listings (29,36,85), certification campaigns (61–68), scholarship offers (76–78), community initiatives (79–83). Do not advertise as current. User indicated standalone Beirut AI and Developer Circles are paused; ZAKA and Semicolon ambassador intake needs confirmation. Current offers need official-source verification.
- ABJAD (50–51), author's flair (41), profile screenshots (26–32), personal website examples (86–88): check consent, copyright and redaction. Use fictional substitutes where needed. Public availability is not redistribution permission.
- Slide 22 email naming advice is contextual, not an absolute ban on digits; slide 34 teaches truthful authorship/attribution/disclosure, not a blanket AI ban; slide 2 is motivational, not a job guarantee.
- Production visuals must have source, creator, permission/license, alt text, date, chapter, approval; strip EXIF, crop/redact, optimize responsive WebP/AVIF, caption meaningful visuals and provide text equivalents for annotated screenshots.

## Alpha.2 prototype
Homepage map and Chapter 1 with opening, discover, real-world example, try, apply. Existing task IDs at chapter conclusion. Six-chapter navigator and one next action, no additional top-level menu. Start with 3–5 meaningful visuals. Test 320/390 mobile, 768 tablet, 1440 desktop, keyboard, screen-reader labels, reduced motion and storage compatibility. Separate branch/local preview or explicitly authorized /journey-v2/ preview; a branch alone does not publish a website.

## Review gates
| Version | Scope | Gate |
|---|---|---|
| 2.0-alpha.1 | Inventory, slide map and governance | Owner reviews candidate assets |
| 2.0-alpha.2 | Foundation, map and Chapter 1 | Owner reviews experience |
| 2.0-alpha.3 | Chapter 2 | Approve visual comparisons |
| 2.0-alpha.4 | Chapters 3–4 | Approve stories and learning examples |
| 2.0-beta.1 | Chapters 5–6 | Review complete story |
| 2.0-beta.2 | Existing workspace and data integration | No redundant navigation or lost tasks |
| 2.0-RC1 | Browser, accessibility, performance, permission and accuracy checks | Resolve release blockers |
| 2.0.0 | Approved merge and hub update | Stable publication |

## Release acceptance criteria
All 49 general tasks mapped once across six chapters; 20 specialist and eight graduation tasks remain accessible. Old storage and backups work, direct links preserved or redirected. No unresolved image rights/privacy issues; historical examples distinct from active offers. Every chapter includes a question, short visual explanation, example, one interaction and practical conclusion. Responsive, keyboard accessible, no required motion, external AI or account. Do not merge to main before approval.
