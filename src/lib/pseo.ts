import {
  CATEGORIES,
  TOOLS,
  type ToolCapabilities,
  type ToolRecord,
  getToolBySlug,
} from '@/data/tools';
import { INTEGRATIONS, type IntegrationPlaybook } from '@/data/integrations';

export interface ComparisonPair {
  slug: string;
  toolA: ToolRecord;
  toolB: ToolRecord;
  sameCategory: boolean;
}

export interface FeatureMatrixRow {
  key: keyof ToolCapabilities;
  label: string;
  description: string;
  toolAValue: boolean;
  toolBValue: boolean;
}

export interface ComparisonFaqItem {
  question: string;
  answer: string;
}

export interface ComparisonVerdict {
  headline: string;
  summary: string;
  performanceWinner: ToolRecord;
  valueWinner: ToolRecord;
  ratingWinner: ToolRecord;
  chooseToolAIf: string;
  chooseToolBIf: string;
}

export interface ComparisonPageData {
  slug: string;
  toolA: ToolRecord;
  toolB: ToolRecord;
  sameCategory: boolean;
  verdict: ComparisonVerdict;
  featureMatrix: FeatureMatrixRow[];
  faqs: ComparisonFaqItem[];
  relatedComparisons: ComparisonPair[];
  relatedIntegrations: IntegrationPlaybook[];
}

export const CAPABILITY_META: Array<{
  key: keyof ToolCapabilities;
  label: string;
  description: string;
}> = [
  {
    key: 'freeTier',
    label: 'Free Tier Available',
    description: 'Generous free plan or open-source tier to validate before committing budget.',
  },
  {
    key: 'selfHostable',
    label: 'Self-Hostable / Exportable',
    description: 'Ability to self-host or export without mandatory proprietary runtime lock-in.',
  },
  {
    key: 'gdprReady',
    label: 'GDPR & Privacy Controls',
    description: 'EU data residency, DPA availability, or cookieless privacy configuration.',
  },
  {
    key: 'realTimeEvents',
    label: 'Real-Time Event Streaming',
    description: 'Sub-minute event ingestion or behavioral triggers for live growth loops.',
  },
  {
    key: 'customApiWebhooks',
    label: 'REST API & Webhooks',
    description: 'Programmatic ingestion, automation hooks, and server-to-server workflows.',
  },
  {
    key: 'nativeAbTesting',
    label: 'Native A/B Testing',
    description: 'Built-in experimentation or split-testing without third-party scripts.',
  },
  {
    key: 'visualEditor',
    label: 'Visual / No-Code Editor',
    description: 'Drag-and-drop or visual editing surface for non-engineering stakeholders.',
  },
  {
    key: 'ssoEnterprise',
    label: 'Enterprise SAML SSO',
    description: 'Role-based access control and single sign-on for scaling teams.',
  },
  {
    key: 'dataWarehouseSync',
    label: 'Data Warehouse Sync',
    description: 'Native export or sync with Snowflake, BigQuery, Redshift, or Databricks.',
  },
  {
    key: 'sdkTypeScript',
    label: 'First-Class TypeScript SDK',
    description: 'Official typed SDKs for modern TypeScript and React/Next.js stacks.',
  },
];

/**
 * Generates a canonical, deterministic comparison slug for any two distinct tools.
 * Sorting alphabetically guarantees there are no duplicate reverse-order URLs
 * (e.g. `mixpanel-vs-posthog` is canonical; `posthog-vs-mixpanel` normalizes to it).
 */
export function buildCanonicalComparisonSlug(slugA: string, slugB: string): string {
  const a = slugA.trim().toLowerCase();
  const b = slugB.trim().toLowerCase();
  if (!a || !b || a === b) {
    throw new Error('Cannot build comparison slug from identical or empty tool slugs.');
  }
  return a < b ? `${a}-vs-${b}` : `${b}-vs-${a}`;
}

/**
 * Generates all unique unordered pairs of tools (C(n, 2)).
 * With 12 tools, this deterministically yields 66 unique comparison routes.
 */
export function getAllComparisonPairs(): ComparisonPair[] {
  const pairs: ComparisonPair[] = [];
  for (let i = 0; i < TOOLS.length; i += 1) {
    for (let j = i + 1; j < TOOLS.length; j += 1) {
      const first = TOOLS[i];
      const second = TOOLS[j];
      const [toolA, toolB] =
        first.slug < second.slug ? [first, second] : [second, first];
      pairs.push({
        slug: `${toolA.slug}-vs-${toolB.slug}`,
        toolA,
        toolB,
        sameCategory: toolA.categorySlug === toolB.categorySlug,
      });
    }
  }
  return pairs.sort((a, b) => a.slug.localeCompare(b.slug));
}

export function getFeaturedComparisonPairs(limit = 8): ComparisonPair[] {
  const prioritySlugs = [
    'mixpanel-vs-posthog',
    'framer-vs-webflow',
    'hubspot-vs-klaviyo',
    'ga4-vs-posthog',
    'nextjs-vs-webflow',
    'klaviyo-vs-mailchimp',
    'nextjs-vs-sanity',
    'ga4-vs-mixpanel',
    'hubspot-vs-segment',
    'framer-vs-nextjs',
  ];
  const all = getAllComparisonPairs();
  const bySlug = new Map(all.map((p) => [p.slug, p]));
  const featured: ComparisonPair[] = [];

  for (const slug of prioritySlugs) {
    const match = bySlug.get(slug);
    if (match) featured.push(match);
    if (featured.length >= limit) break;
  }

  return featured;
}

export function parseComparisonSlug(
  slug: string
): { toolA: ToolRecord; toolB: ToolRecord } | null {
  const parts = slug.split('-vs-');
  if (parts.length !== 2) return null;
  const [slugA, slugB] = parts;
  if (!slugA || !slugB || slugA === slugB) return null;

  const toolA = getToolBySlug(slugA);
  const toolB = getToolBySlug(slugB);
  if (!toolA || !toolB) return null;

  // Enforce canonical alphabetical order so only canonical slugs resolve
  if (toolA.slug > toolB.slug) return null;

  return { toolA, toolB };
}

export function buildFeatureMatrix(
  toolA: ToolRecord,
  toolB: ToolRecord
): FeatureMatrixRow[] {
  return CAPABILITY_META.map((meta) => ({
    key: meta.key,
    label: meta.label,
    description: meta.description,
    toolAValue: toolA.capabilities[meta.key],
    toolBValue: toolB.capabilities[meta.key],
  }));
}

export function buildComparisonVerdict(
  toolA: ToolRecord,
  toolB: ToolRecord
): ComparisonVerdict {
  const sameCategory = toolA.categorySlug === toolB.categorySlug;

  const performanceWinner =
    toolA.cwvImpact.scriptSizeKb <= toolB.cwvImpact.scriptSizeKb ? toolA : toolB;

  const valueWinner =
    toolA.startingPriceNumeric <= toolB.startingPriceNumeric ? toolA : toolB;

  const ratingWinner = toolA.g2Rating >= toolB.g2Rating ? toolA : toolB;

  const headline = sameCategory
    ? `${toolA.name} vs ${toolB.name}: Choosing the Right ${toolA.categoryName} Platform`
    : `${toolA.name} vs ${toolB.name}: Overlap, Stack Fit & Performance Trade-offs`;

  const summary = sameCategory
    ? `Both ${toolA.name} and ${toolB.name} compete directly in ${toolA.categoryName}. ${performanceWinner.name} delivers a lighter client-side footprint (${performanceWinner.cwvImpact.scriptSizeKb} KB vs ${
        performanceWinner.slug === toolA.slug
          ? toolB.cwvImpact.scriptSizeKb
          : toolA.cwvImpact.scriptSizeKb
      } KB), while ${ratingWinner.name} edges ahead on G2 user satisfaction (${ratingWinner.g2Rating}/5).`
    : `${toolA.name} (${toolA.categoryName}) and ${toolB.name} (${toolB.categoryName}) serve complementary layers of a modern growth stack, though teams often evaluate their overlap when consolidating vendors or controlling client-side script weight.`;

  return {
    headline,
    summary,
    performanceWinner,
    valueWinner,
    ratingWinner,
    chooseToolAIf: toolA.bestFor,
    chooseToolBIf: toolB.bestFor,
  };
}

export function buildComparisonFaqs(
  toolA: ToolRecord,
  toolB: ToolRecord
): ComparisonFaqItem[] {
  const lighter =
    toolA.cwvImpact.scriptSizeKb <= toolB.cwvImpact.scriptSizeKb ? toolA : toolB;
  const heavier = lighter.slug === toolA.slug ? toolB : toolA;
  const sameCategory = toolA.categorySlug === toolB.categorySlug;

  return [
    {
      question: `Which is better for Core Web Vitals: ${toolA.name} or ${toolB.name}?`,
      answer: `${lighter.name} has the smaller client-side footprint at roughly ${lighter.cwvImpact.scriptSizeKb} KB (~${lighter.cwvImpact.lcpImpactMs} ms LCP impact, rated ${lighter.cwvImpact.rating}), compared to ${heavier.name} at ${heavier.cwvImpact.scriptSizeKb} KB (~${heavier.cwvImpact.lcpImpactMs} ms LCP impact, rated ${heavier.cwvImpact.rating}). ${heavier.cwvImpact.optimizationTip}`,
    },
    {
      question: `How does ${toolA.name} pricing compare to ${toolB.name}?`,
      answer: `${toolA.name} uses ${toolA.pricingModel.toLowerCase()} starting at ${toolA.startingPrice}, whereas ${toolB.name} uses ${toolB.pricingModel.toLowerCase()} starting at ${toolB.startingPrice}. Always model total cost at your 12-month traffic, event, or contact volume before committing.`,
    },
    {
      question: `Can you use ${toolA.name} and ${toolB.name} together in the same growth stack?`,
      answer: sameCategory
        ? `Because both ${toolA.name} and ${toolB.name} operate in ${toolA.categoryName}, running them simultaneously usually introduces redundant costs and extra client-side scripts—except during short migration windows or when pairing GA4 for Search Console/Ads alongside a product analytics tool.`
        : `Yes—pairing ${toolA.name} (${toolA.categoryName}) with ${toolB.name} (${toolB.categoryName}) is a common production pattern. Route data server-side or via webhooks whenever possible to keep browser bundle weight minimal.`,
    },
    {
      question: `Which tool has better developer and TypeScript support?`,
      answer: `${toolA.name} ${toolA.capabilities.sdkTypeScript ? 'offers' : 'does not prioritize'} an official TypeScript SDK and ${toolA.capabilities.customApiWebhooks ? 'supports' : 'has limited'} custom API webhooks. ${toolB.name} ${toolB.capabilities.sdkTypeScript ? 'offers' : 'does not prioritize'} an official TypeScript SDK and ${toolB.capabilities.customApiWebhooks ? 'supports' : 'has limited'} custom API webhooks.`,
    },
  ];
}

export function getComparisonPageData(slug: string): ComparisonPageData | null {
  const parsed = parseComparisonSlug(slug);
  if (!parsed) return null;

  const { toolA, toolB } = parsed;
  const sameCategory = toolA.categorySlug === toolB.categorySlug;
  const allPairs = getAllComparisonPairs();

  const relatedComparisons = allPairs
    .filter(
      (pair) =>
        pair.slug !== slug &&
        (pair.toolA.slug === toolA.slug ||
          pair.toolB.slug === toolA.slug ||
          pair.toolA.slug === toolB.slug ||
          pair.toolB.slug === toolB.slug)
    )
    .sort((a, b) => Number(b.sameCategory) - Number(a.sameCategory))
    .slice(0, 8);

  const relatedIntegrations = INTEGRATIONS.filter(
    (item) =>
      item.toolASlug === toolA.slug ||
      item.toolBSlug === toolA.slug ||
      item.toolASlug === toolB.slug ||
      item.toolBSlug === toolB.slug
  ).slice(0, 4);

  return {
    slug,
    toolA,
    toolB,
    sameCategory,
    verdict: buildComparisonVerdict(toolA, toolB),
    featureMatrix: buildFeatureMatrix(toolA, toolB),
    faqs: buildComparisonFaqs(toolA, toolB),
    relatedComparisons,
    relatedIntegrations,
  };
}

export interface PseoArchitectureStats {
  totalTools: number;
  totalCategories: number;
  totalComparisons: number;
  totalIntegrations: number;
  totalStaticRoutes: number;
  schemaTypes: string[];
  internalLinksPerComparison: number;
}

export function getPseoArchitectureStats(): PseoArchitectureStats {
  const totalTools = TOOLS.length;
  const totalCategories = CATEGORIES.length;
  const totalComparisons = getAllComparisonPairs().length;
  const totalIntegrations = INTEGRATIONS.length;
  // Home (1) + Categories + Comparisons + Integrations
  const totalStaticRoutes =
    1 + totalCategories + totalComparisons + totalIntegrations;

  return {
    totalTools,
    totalCategories,
    totalComparisons,
    totalIntegrations,
    totalStaticRoutes,
    schemaTypes: ['FAQPage', 'BreadcrumbList', 'HowTo', 'CollectionPage', 'WebSite'],
    internalLinksPerComparison: 14,
  };
}

export function getSiteBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');
  if (configured) return configured;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return `https://stackcompare.dev${basePath}`;
}
