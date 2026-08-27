# OCR AS Media Studies Hub — H009 v1.1.0

A standalone static learning and revision site for **OCR AS Level Media Studies H009**.

## Source-of-truth rule

The site is locked to the current OCR specification:

- OCR AS Level Media Studies H009
- Version 2.4 (March 2026)
- Final first teach: September 2026
- Final assessment: June 2027
- No resit opportunity after the final assessment

If any teaching resource conflicts with the latest OCR specification or the live annual NEA brief, the current OCR document wins.

## Included

- Full H009 course map and progress tracking
- Four areas of the theoretical framework
- Contexts of media
- All nine theories named in the current H009 specification
- Current set-product requirements
- Section A / B / C exam structure and AO guidance
- Examiner-report-informed exam habits
- Creating Media NEA fixed rules and 2025 moderator guidance
- 38-question specification-locked revision bank
- Official OCR past-paper / mark-scheme / report links
- Searchable glossary
- Specification Lock / sources page
- Mobile navigation
- localStorage progress and confidence

## Important June 2027 NEA note

The current specification says annual production briefs are published on **1 September**. This build was created on **27 August 2026**, before the June 2027 live brief is available. It therefore deliberately does **not** invent product-specific 2027 requirements. Update the NEA page against the official OCR June 2027 brief after release.

## Deployment

This is a static site. Upload these files at repository root:

- `index.html`
- `styles.css`
- `app.js`

For Render Static Site:

- Build command: blank
- Publish directory: `.`
- Branch: `main`

No npm/build step is required.


## v1.1 Media Learning Pass

- Media Lab route with official/supporting embeds and source links.
- Guided learning ladders on every set-product page.
- Local image workspaces for OCR-provided Shang-Chi posters, centre-selected Big Issue covers and centre-selected newspaper front covers. Images stay in the browser and are not uploaded.
- Full theory linking for the Section B and C in-depth studies only. Section A pages explicitly preserve OCR's no-theory-required rule.
- Theory pages link back into the in-depth product application tasks.
- Search now indexes media-study prompts.
