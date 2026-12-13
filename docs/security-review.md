# Security review — 2026-12-13

## Summary

Static React portfolio with no authentication, API, database or user-generated HTML. No exploitable critical/high/medium application issues or credential patterns were found in reviewed source. `npm audit` reported zero known vulnerabilities in the locked dependency tree. This scoped review is not a penetration test or guarantee against unknown vulnerabilities.

## Addressed findings

### SEC-01 — Low: generated files and local environment files were not excluded

- Rule: REACT-CONFIG-001 (configuration and secret hygiene).
- Location/evidence: original `.gitignore:1` contained only `node_modules/`; a production build appeared as untracked `dist/`.
- Impact: build output or future local credentials could be accidentally committed. No committed credentials were found.
- Fix: `.gitignore` excludes builds, test reports, environment files, logs and local tools.
- Limitation: ignore rules do not remove tracked secrets. Inspect staged changes before publishing. The original history contains one commit and was also searched for credential patterns.

### SEC-02 — Low: no application-defined Content Security Policy

- Rule: browser protection baseline (defense in depth).
- Location/evidence: original `index.html:3` had no CSP; original `vite.config.ts:3` only enabled React.
- Impact: no application-defined restriction on injected scripts. No exploitable XSS sink was found; this is hardening.
- Fix: `production-security-policy` in `vite.config.ts` inserts a restrictive production meta CSP. Inline scripts, dynamic evaluation, API connections, objects and forms are disallowed; same-origin assets and the existing Google Fonts origins are permitted.
- Limitation: deployed response headers were not reviewed because no website was deployed. Meta CSP cannot enforce `frame-ancestors`; configure frame protection and `nosniff` at a supporting host and verify live responses.

## Additional review

- No raw HTML injection, `eval`, dynamic redirects, third-party executable scripts or unsafe messaging handlers were found.
- External new-tab links already use `rel="noreferrer"`.
- Stored preferences are allowlisted; storage failures do not crash the page. No credentials are stored.
- Removed the animation runtime dependency; CSS handles the entry animation and reduced motion.
- CI uses read-only repository permissions and official actions pinned to SHAs. Dependabot proposes npm/action updates.
- CV and portrait contain intentional portfolio information. Visibility remains private; review personal details before a future public release.

## Operational follow-up

Deploy `dist/` to the chosen HTTPS host and verify live security headers, caching and links. Code publication and CI do not deploy a website. Major framework migrations were avoided because the current dependency tree has no known advisories and an unrelated migration adds regression risk.
