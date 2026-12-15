# Matsvey Makushenka — Portfolio

Responsive English/Russian portfolio built with React 18, TypeScript, Vite, Tailwind's CSS reset and Lucide. Includes the Klasna case study, CV and contacts. Klasna is a prototype, not a deployed product.

See the [portfolio benchmark audit and redesign plan](docs/portfolio-audit.md) for positioning, case-study copy, design decisions and publication follow-ups. The updated page focuses on frontend work, with theme-aware Klasna screen previews and a secondary Belavia coursework case.

The visual design follows a Brittany Chiang inspired split layout: a sticky profile and section navigation on desktop, a single content column on mobile, navy/mint dark colors and a slate/teal light theme. CSS transitions respect reduced motion unless animations have been explicitly enabled for the site. Theme follows the system until the visitor makes a choice.

## Development

Use Node.js 24 LTS (`.nvmrc`) and npm. No credentials, environment variables or backend are required.

```bash
npm ci
npm run dev
```

## Verification

```bash
npx playwright install chromium
npm run format:check
npm run check
npm audit --audit-level=moderate
```

`check` builds the production application with strict TypeScript checks and runs Playwright against the build at `/my-web-page/` in desktop/mobile Chromium. Tests cover assets/PDF, preferences, blocked storage, keyboard navigation, mobile menus, narrow layouts, reduced motion and automated WCAG checks in both languages/themes. Automated checks supplement manual review; they do not certify full accessibility or all-browser compatibility.

`npm run format` applies Prettier. CI runs these checks for pushes to `main` and pull requests, uploading a production `dist` artifact on success. Dependabot proposes dependency updates monthly.

## Production deployment

```bash
npm run build
npm run preview
```

Upload the contents of `dist/` to an HTTPS static host. `preview` is for local verification, not a production server. Relative assets support domain roots and repository subdirectories, including GitHub Pages. Use a trailing slash on the deployment directory URL.

The repository is private. Pushing code does **not** publish a public website; GitHub Pages is not enabled. To use Pages later, choose a plan supporting private repositories (or deliberately change visibility after reviewing personal information), select GitHub Actions as the Pages source, and deploy `dist` with the official Pages actions. See the [Vite deployment guide](https://vite.dev/guide/static-deploy.html#github-pages).

Production HTML includes a Content Security Policy restricting scripts, workers and document requests to the same origin, allowing local PDF fonts/images via blob URLs and Google Fonts, and disabling forms and embedded objects. The CV uses a lazy-loaded PDF.js viewer inside a themed dialog. Development retains Vite HMR without this production policy. On hosts supporting response headers, also configure `X-Content-Type-Options: nosniff` and `Content-Security-Policy: frame-ancestors 'none'`. A meta CSP cannot enforce frame restrictions. Verify live headers after deployment.

## Structure and maintenance

- `src/App.tsx`: page sections and mobile navigation.
- `src/content.ts`: English/Russian copy; update factual dates and competition statuses here.
- `src/usePreferences.ts`: validated preferences, system theme and restricted-storage fallback.
- `src/styles.css`: responsive design, focus, contrast and reduced motion.
- `public/`: images, favicon and CV; all are shipped to visitors.
- `tests/`: production regression and accessibility checks.

Language/theme choices stay in local browser storage. No analytics or application API calls are used. Google Fonts is the only external resource provider; system fonts remain available when it is unreachable.

## History and recovery

Tag `original-v1` preserves original commit `4450b248de4ce120697d71677241d89ec5318328`. Inspect with `git show original-v1` or use a separate clone. Undo later changes using `git revert <commit>` and a normal push, without rewriting history.

Builds, reports, environment files and dependencies are ignored. Never put secrets in `src/`, `public/` or `VITE_*` values: browser bundles are observable by visitors. See [the security review](docs/security-review.md) for scope and hosting checks.
