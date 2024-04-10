# TriLingualUI: architecture and trust boundaries

- Actual Next.js App Router static routes `/en/`, `/rw/`, `/fr/`, generated from a typed Locale union; unknown locale paths return 404. Dictionary shape enforces the same translated keys in TypeScript.
- English, Kinyarwanda and French labels, fluid clamp headings, keyboard skip link/focus styles, accessible language controls and locale-aware date/RWF formatting. Locale links preserve the current section in a shareable query string; this is not a DOM-only translation toggle.
- Real Tailwind CSS v4 PostCSS processing supplies utility styles alongside local responsive CSS. All scripts/styles/illustrative SVGs are local; no external fonts or CDNs.
- Browser Chromium lacked rw-RW ICU support even though Node supported it. Explicit Kinyarwanda month names and period-grouped RWF formatting avoid silent English fallback and hydration mismatch. EN/FR use Intl directly; RW uses deterministic Kinyarwanda month labels plus Intl numeric/calendar parts with Kigali timezone.
- Local contribution planning saves only a browser preference, never sends a financial mutation. Data is explicitly illustrative; there is no backend ledger or payment claim.
- Automated browser checks inspect document width **and heading/text range bounds** at 360px across all three locales and all three sections, with retained PNG evidence. This is not merely a screenshot comparison without assertions.

## Layers and deployment

Typed dictionaries and formatters live in src/shared/i18n.ts; app/[locale]/page.tsx statically generates validated Locale routes; the client workspace handles local section/plan state. Tailwind v4 is built through PostCSS. The Express static host adds the locale-specific HTML lang and CSP script hashes. Locale-specific text is already in static HTML, not fetched from a third-party translation endpoint. No database, authentication or financial mutation is needed.

This is not an independent production/security/compliance certification. Owner/superuser intervention, compromised credentials, IdP provisioning, backup/retention, operating system/device behavior and physical deployment are outside the executed acceptance boundary.
