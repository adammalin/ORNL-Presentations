# ORNL – Presentations standalone site

Focused GitHub Pages installation and getting-started site for the shared ORNL – Presentations Codex plugin. The site has no catalog navigation or links to Adam’s other tools. It does not modify plugin sharing or grant account access.

## Edit and build

Requires Node.js 22 or newer. No package installation is needed.

```sh
node scripts/build.mjs
node scripts/check.mjs
npm run preview
```

- `index.template.html`: page structure and instructional copy.
- `styles.css`: responsive styles using the packaged ORNL tokens.
- `site.js`: progressively enhanced task tabs and copy-prompt controls.
- `content/site.json`: installation link, contact, starter prompts and tutorial configuration.
- `dist/`: complete static Pages deployment, built deterministically from these files.
- `.github/workflows/pages.yml`: checks, builds and deploys main to GitHub Pages.

Change `content/site.json` to update the shared install link once. All installation buttons are generated from it. The current link was carried over from the live Team Apps page; visitor eligibility still depends on the workspace where the plugin is shared. No cloud-version claim is displayed because the source page’s 0.6.18 label is older than the locally installed 0.6.19 package, and neither establishes the current shared release.

## Add a tutorial

Each tutorial record has `videoSrc`, `poster`, `captions` and `transcriptUrl`. They start as `null`: the page honestly shows “Video planned” and a working written-guide link, without a fake play button. To publish a video:

1. Add the cleared MP4/WebM, poster, English WebVTT captions and transcript under `assets/tutorials/`, or use verified HTTPS asset URLs.
2. Set the record’s paths in `content/site.json` (for example, `assets/tutorials/install.mp4`).
3. Build, check and preview. Verify keyboard use, native playback controls, caption timing, transcript and mobile layout before pushing.

Videos use native controls, no autoplay and metadata-only preload. If hosting files on GitHub, check their size before committing; use an appropriate video host for large assets. No analytics, accounts, trackers or remote JavaScript are included.

## Source and presentation

Content adapted from the existing public Team Apps Presentations page, fetched November 30, 2026 from main commit `c5f8c71d13954240a703ffde582da88cb6a45456`:
https://adammalin.github.io/Team-App-Library/resources/ornl-presentations/

Reference source is retained under `docs/reference/` for provenance; it is not deployed. It is not the older Presentation Designer ZIP workflow. Original Team Apps site and plugin audience are unchanged.

Brand expression: restrained institutional, ORNL Green anchor, Hale Navy hierarchy, square containers, local Mulish/Aptos/Arial font stack. No ORNL logo was available in the source, so none is fabricated. The presentation graphic is explicitly illustrative, not an actual plugin output or screenshot. Brand/content approval is not asserted by deployment.

Official Phosphor Regular SVG geometry is retained with its MIT license and provenance in `assets/icons/`. ORNL palette/type tokens copied from the installed apply-ornl-brand skill. Instructional body text is at least 16 px; smaller text is used for secondary metadata and the illustrative slide. No native client artwork is included.

## Release and rollback

The first publication is a site release, not a new plugin version or a Lab-wide announcement. Record the source commit and Pages deployment in the private project evidence. For rollback, revert the relevant site commit and let the Pages workflow redeploy. Keep plugin version/audience changes in the plugin’s separate release process.
