# StackCompare — Programmatic SEO (pSEO) Content Hub & SaaS Comparison Directory

**StackCompare** is a growth-engineering showcase demonstrating how to architect, statically generate, and deploy a high-velocity **Programmatic SEO (pSEO)** content hub using **Next.js 15 App Router**, **React 19**, **strict TypeScript**, and **Tailwind CSS**—exported as 100% static HTML for **GitHub Pages**.

---

## Architecture Highlights

### 1. Headless-CMS-Style Structured Dataset (`src/data/`)
- **`src/data/tools.ts`** — 12 real-world MarTech & Frontend platforms (`PostHog`, `Mixpanel`, `GA4`, `HubSpot`, `Klaviyo`, `Mailchimp`, `Webflow`, `Framer`, `Sanity`, `Next.js`, `Segment`, `Stripe`) modeled with:
  - Tiered pricing tables and pricing models
  - Client-side **Core Web Vitals** footprint (`scriptSizeKb`, `lcpImpactMs`, `clsRisk`, `inpImpact`, optimization tips)
  - 10 normalized boolean capabilities for deterministic feature matrices
  - Pros, cons, G2 ratings, and category taxonomy
- **`src/data/integrations.ts`** — 14 code-backed integration playbooks (e.g., `nextjs-and-posthog`, `sanity-and-nextjs`, `webflow-and-hubspot`, `segment-and-mixpanel`, `stripe-and-hubspot`) with architecture patterns, CWV notes, and copyable code snippets.

### 2. Static Generation at Scale (`generateStaticParams()`)
From 12 tools + 14 playbooks + 6 categories, Next.js pre-renders **87 static HTML routes** plus `sitemap.xml` and `robots.txt`:

| Route Pattern | Count | Generation Strategy | JSON-LD Structured Data |
| --- | ---: | --- | --- |
| `/` | 1 | Static App Router Page | `WebSite` |
| `/compare/[slug]/` | 66 | $C(12, 2)$ canonical alphabetical pairs via `generateStaticParams()` | `FAQPage` + `BreadcrumbList` |
| `/integrations/[slug]/` | 14 | Code-backed playbooks via `generateStaticParams()` | `HowTo` + `BreadcrumbList` |
| `/category/[slug]/` | 6 | Category hubs via `generateStaticParams()` | `CollectionPage` + `BreadcrumbList` |
| `/sitemap.xml` & `/robots.txt` | 2 | `export const dynamic = 'force-static'` | XML / Robots |

### 3. Canonicalization & Internal Linking Graph
- **Zero Duplicate URL Cannibalization**: `buildCanonicalComparisonSlug(a, b)` enforces alphabetical ordering (`mixpanel-vs-posthog` instead of generating both `mixpanel-vs-posthog` and `posthog-vs-mixpanel`).
- **Hub-and-Spoke Link Equity**:
  - Every `/compare/[slug]` page cross-links to 8 related comparisons (prioritizing same-category competitors), relevant `/integrations/[slug]` playbooks, and parent `/category/[slug]` hubs.
  - Every `/category/[slug]` hub aggregates all tools, comparisons, and integrations in that vertical.
  - Every `/integrations/[slug]` playbook links back to the corresponding head-to-head comparison and category hub.

### 4. Interactive Directory & Live pSEO Inspector
- **Pick Any 2 Tools to Compare** (`ComparisonPicker.tsx`): Prevents duplicate selection, supports swapping and presets, and resolves directly to the canonical `/compare/[slug]/` route.
- **Instant Directory Search & Category Filtering** (`DirectoryExplorer.tsx`): Filters tools, comparisons, and integration playbooks simultaneously in real time.
- **pSEO Architecture Inspector** (`PseoInspector.tsx`): Live telemetry panel inspecting route counts, active JSON-LD schema graphs, and Core Web Vitals checks.

---

## Local Development & Verification

```bash
# Install dependencies
npm install

# Run unit & component test suite (Vitest + Testing Library)
npm test

# Type-check with strict TypeScript
npm run typecheck

# Build static export into ./out
npm run build
```

---

## GitHub Pages Static Export Deployment

`next.config.mjs` is configured for zero-server static hosting:

```js
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
};
```

The included workflow at `.github/workflows/deploy.yml` runs `npm test`, builds with `NEXT_PUBLIC_BASE_PATH="/${{ github.event.repository.name }}"`, and deploys `./out` directly to GitHub Pages on push to `main`.
