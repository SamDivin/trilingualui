# TriLingualUI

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

