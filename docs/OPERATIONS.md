# TriLingualUI

**Month 28 / 48 · Q2 2024 retrospective curriculum · verified local implementation**

Next.js 16.4.6 / TypeScript / Tailwind CSS 4. Historical month labels describe the curriculum, not when this code was implemented. No Q2 2024 publication is claimed.

## Implemented

- Actual Next.js App Router static routes `/en/`, `/rw/`, `/fr/`, generated from a typed Locale union; unknown locale paths return 404. Dictionary shape enforces the same translated keys in TypeScript.
- English, Kinyarwanda and French labels, fluid clamp headings, keyboard skip link/focus styles, accessible language controls and locale-aware date/RWF formatting. Locale links preserve the current section in a shareable query string; this is not a DOM-only translation toggle.
- Real Tailwind CSS v4 PostCSS processing supplies utility styles alongside local responsive CSS. All scripts/styles/illustrative SVGs are local; no external fonts or CDNs.
- Browser Chromium lacked rw-RW ICU support even though Node supported it. Explicit Kinyarwanda month names and period-grouped RWF formatting avoid silent English fallback and hydration mismatch. EN/FR use Intl directly; RW uses deterministic Kinyarwanda month labels plus Intl numeric/calendar parts with Kigali timezone.
