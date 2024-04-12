# TriLingualUI

**Month 28 / 48 · Q2 2024 retrospective curriculum · verified local implementation**

Next.js 16.4.6 / TypeScript / Tailwind CSS 4. Historical month labels describe the curriculum, not when this code was implemented. No Q2 2024 publication is claimed.

## Implemented

- Actual Next.js App Router static routes `/en/`, `/rw/`, `/fr/`, generated from a typed Locale union; unknown locale paths return 404. Dictionary shape enforces the same translated keys in TypeScript.
- English, Kinyarwanda and French labels, fluid clamp headings, keyboard skip link/focus styles, accessible language controls and locale-aware date/RWF formatting. Locale links preserve the current section in a shareable query string; this is not a DOM-only translation toggle.
- Real Tailwind CSS v4 PostCSS processing supplies utility styles alongside local responsive CSS. All scripts/styles/illustrative SVGs are local; no external fonts or CDNs.
- Browser Chromium lacked rw-RW ICU support even though Node supported it. Explicit Kinyarwanda month names and period-grouped RWF formatting avoid silent English fallback and hydration mismatch. EN/FR use Intl directly; RW uses deterministic Kinyarwanda month labels plus Intl numeric/calendar parts with Kigali timezone.
- Local contribution planning saves only a browser preference, never sends a financial mutation. Data is explicitly illustrative; there is no backend ledger or payment claim.
- Automated browser checks inspect document width **and heading/text range bounds** at 360px across all three locales and all three sections, with retained PNG evidence. This is not merely a screenshot comparison without assertions.

## Run

Node 20.19+ (Node 22 recommended).

```sh
npm ci
npm run build
npm start
# http://localhost:4028/apps/trilingualui/
```

The service binds `0.0.0.0` on PORT or 4028. Browser resources and API paths are same-origin/subpath-aware. Rebuild the static export and restart after web changes; CSP hashes are derived from the matching exported HTML.

TriLingualUI is a **static frontend**, not a database service or simulated Nest API. A small Express host serves the Next export, locale-specific CSP hashes and HTML lang attributes. Its root is an explicit language chooser. Direct locale paths remain usable and shareable. The Workbench default is this language chooser.

## Verification

```sh
npm run typecheck
npm test
npm audit --audit-level=moderate
```

Five dictionary/locale/formatting unit cases pass. The aggregate browser report contains **9 separate 360px locale/section checks**, plus locale navigation/persistence/404 and surrounding workflow verification. There is no PostgreSQL suite for this frontend-only app; do not count a second database execution of its pure tests.

Aggregate: **36 backend-specific case executions + 5 pure i18n cases = 41 automated executions**; three production builds; **22 browser checks**, zero JS/CSP errors; **31 HTTP routes**, **4 LRU/socket regressions**. See the aggregate handover for source logs and exact boundaries.

[Architecture](ARCHITECTURE.md) · [Executed evidence](TEST_EVIDENCE.md) · [Advisory snapshot](DEPENDENCY_AUDIT.json) · [History provenance](HISTORY_PROVENANCE.md)

## Boundaries and deployment

Translations are supplied implementation content, not a professional linguistic/legal review. Kinyarwanda locale behavior includes an explicit fallback because browser ICU coverage varies. No RTL locale, screen-reader certification, physical-device browser matrix or WCAG conformance audit is claimed. Records are illustrative and fixed; the local plan is a browser preference, not a contribution or receipt.

Docker/Compose and env examples are supplied, **containers not executed**. Build `web-export/` before packaging. Production identity, reviewed migrations, TLS/secrets, backups/restore, retention, monitoring, independent security/load and physical-device review remain deployment gates as applicable.

**Publication pending authentication:** planned personal owner `SamDivin`, Public `trilingualui`, no organizations. No historical Git graph, remote, PR or Issue was created. Any eventual reconstructed history must remain disclosed as retrospective.
