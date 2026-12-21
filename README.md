# Matsvey Makushenka · Portfolio

React, TypeScript and Vite, with local Manrope fonts, RU/EN, light and dark themes, keyboard navigation and reduced motion. Russian and Belarusian browser locales initially select Russian. A saved explicit language or theme takes precedence.

## Run and verify

Use Node.js 24 and npm. Install with `npm ci`. Start the static development site with `npm run dev` or use `npm run build` followed by `npm start` to serve the full local site at http://127.0.0.1:4174/. The Node server uses Express and built-in SQLite. Set PORT, HOST and DATA_DIR in the server environment as needed.

Run `npx playwright install chromium`, `npm run format:check`, `npm run check` and `npm audit --audit-level=moderate`. Tests exercise a production build in a repository subfolder on desktop and mobile Chromium. Automated accessibility checks complement manual checks.

## Content

- `src/content.ts` holds bilingual copy, professional links and the four-person Klasna team description.
- The first screen presents frontend services. Both CVs retain the Junior Fullstack role, identify AI-assisted experience and link to the public team repository.
- The PROD certificate documents the first qualifying round in 2026. Participation in round two is reported by the owner.
- `npm run materials` uses Playwright Chromium to regenerate the two one-page PDFs, WebP thumbnails and the social card from local project assets. The original PNGs are used by the large viewer.
- `src/Demos.tsx` contains a stand-alone Klasna gradebook example, a bilingual board drawn from Belavia coursework data and a fictional barbershop. The demos do not submit real student, flight or customer data.
- [Belavia source patch](docs/belavia.patch) applies to makmatvey/ITStepFinalProject at 2d70e2a. It removes a duplicate startup handler and corrects the departure time column. The hosted app is independently deployed.
- [Profile copy](docs/profile-copy.md) contains drafts for external profiles. [Previous audit](docs/portfolio-audit.md) is historical and describes earlier layouts.

## Publish

The public site is https://makmatvey.github.io/my-web-page/. Pushes to `main` and manual runs of the quality workflow publish `dist/` to GitHub Pages after all checks pass. Pull requests run checks without deploying. The workflow sets SITE_URL to the public URL for Open Graph and canonical metadata. GitHub Pages must use GitHub Actions as its publishing source.

For other hosts, build with SITE_URL set to the final public HTTPS URL including any repository subdirectory. A local build uses a relative social image and omits the canonical link.

**Static hosting** serves the contents of `dist/` under a URL with a trailing slash. The booking demo runs in memory. There are no analytics requests or external font requests.

**Node hosting** runs `npm start` from the project root after a build. Mount it at the origin root behind HTTPS and keep the database directory outside the public folder. The Node server enables anonymous event totals and an isolated booking demo. Each booking demo uses a fresh random session key. Rows expire after an hour and are periodically purged. Bookings are fictional and separate from site metrics. Restarting with a persistent DATA_DIR retains totals. Add appropriate traffic controls at the hosting proxy before public use.

Run `npm run stats` with the same DATA_DIR to see UTC daily counts for project views, demos, GitHub, CV opens/downloads, Telegram and email. Counts include test visits to that server and do not measure actual offers. The event table contains only the day, event type, project and count. Do Not Track disables event reporting. There is no public reporting endpoint. Static development and preview builds leave the API disabled.

## History and recovery

Tag `original-v1` preserves original commit `4450b248de4ce120697d71677241d89ec5318328`. Inspect with `git show original-v1` or use a separate clone. Undo later changes using `git revert <commit>` and a normal push, without rewriting history.

Builds, reports, environment files and dependencies are ignored. Never put secrets in `src/`, `public/` or `VITE_*` values: browser bundles are observable by visitors. See [the security review](docs/security-review.md) for scope and hosting checks.
