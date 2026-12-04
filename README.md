# TriLingualUI

> **Current repository status:** Public personal repository [SamDivin/trilingualui](https://github.com/SamDivin/trilingualui). [Publication and timeline provenance](docs/PUBLICATION.md). Earlier pending-publication notes below are retained local-handover snapshots, superseded by this record.

**A multilingual interface that treats language as a first-class product constraint.**

Next.js · TypeScript · Tailwind CSS  
Designed and engineered by **Kwitonda Sam Divin** · Kigali, Rwanda

[Architecture](docs/ARCHITECTURE.md) · [Verification](docs/TEST_EVIDENCE.md) · [Operations](docs/OPERATIONS.md)

![TriLingualUI: actual interactive application screenshot](docs/media/workspace.webp)

## Why I built it

Language changes the shape of an interface. Longer French labels, Kinyarwanda financial terms and inconsistent browser locale data can break a layout that looked finished in English. I designed TriLingualUI around that constraint: translated content, shareable routes and small-screen readability are part of the architecture, not a final translation pass.

## What makes it interesting

- **Typed translation contracts.** EN/RW/FR dictionaries share a TypeScript-enforced shape; route validation accepts only supported locale slugs.
- **Real locale routes.** Next.js statically generates `/en/`, `/rw/` and `/fr/`; language changes preserve the current section in the URL.
- **Measured 360px layouts.** Nine language × section checks assert document width and heading/text-range bounds—not just screenshot existence.
- **Cross-runtime formatting.** A real Node/Chromium ICU mismatch led to an explicit Kinyarwanda date/currency fallback rather than a suppressed hydration warning.
- **Quiet, accessible interaction.** Fluid typography, keyboard focus, skip navigation, local assets and browser-local planning state.

```mermaid
flowchart LR
  A[Validated locale route] --> B[Typed dictionary]
  B --> C[Static Next.js page]
  C --> D[Section-preserving navigation]
  C --> E[Deterministic date / RWF formatting]
  C --> F[Browser-local planning preference]
```

## Verified results

| Evidence | Result |
|---|---|
| Dictionary / locale / formatting unit cases | **5 passed** |
| 360px locale × section checks | **9 passed** |
| Quarter-wide browser workflows | **22 passed; zero JavaScript/CSP errors** |
| Build | **Next.js production export + TypeScript check passed** |

The 22 browser workflows cover the full quarter, not 22 TriLingualUI-only tests. [Evidence and test scope](docs/TEST_EVIDENCE.md).

## Run locally

```sh
npm ci
npm run build
npm start
# http://localhost:4028/apps/trilingualui/
```

No database, credentials or third-party translation service is required. `npm test` runs the pure dictionary/formatting suite. The contribution planner stores a preference in your browser; it does not submit a financial transaction.

## A compatibility decision worth documenting

Node supported `rw-RW`; the tested Chromium build did not. Relying on the same Intl call in both runtimes silently produced different output and a hydration mismatch. Kinyarwanda now uses explicit month names and consistent RWF grouping with Kigali calendar/timezone parts. English and French use Intl directly. [Architecture](docs/ARCHITECTURE.md).

## Scope

This is an interface engineering project with illustrative records—not a savings ledger or payment service. Translation copy has not received independent linguistic/legal review. Automated layout checks are not WCAG certification or a physical-device browser matrix.

---

## Project context

Part of my systems-engineering portfolio, built around the Engineering Progression curriculum. The 2024-04 label is a retrospective curriculum position, not a claim of contemporaneous development. [History provenance](docs/HISTORY_PROVENANCE.md).

**Repository status:** verified local implementation; planned public repository under personal account `SamDivin`. Published under the personal account; see [publication record](docs/PUBLICATION.md). No CI success badge, user adoption, production uptime or external-provider certification is claimed. Deployment gates and unexecuted checks are documented in the linked operations guide.
