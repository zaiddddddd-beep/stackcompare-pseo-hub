export type CategorySlug =
  | 'product-analytics'
  | 'crm-and-automation'
  | 'email-marketing'
  | 'web-builders-and-cms'
  | 'frontend-and-data'
  | 'payments-and-billing';

export type CwvRating = 'Minimal' | 'Moderate' | 'Heavy';

export interface PricingTier {
  name: string;
  monthlyPrice: string;
  limitSummary: string;
  highlights: string[];
}

export interface CoreWebVitalsImpact {
  scriptSizeKb: number;
  lcpImpactMs: number;
  clsRisk: 'None' | 'Low' | 'Medium';
  inpImpact: 'Negligible' | 'Low' | 'Moderate';
  rating: CwvRating;
  optimizationTip: string;
}

export interface ToolCapabilities {
  freeTier: boolean;
  selfHostable: boolean;
  gdprReady: boolean;
  realTimeEvents: boolean;
  customApiWebhooks: boolean;
  nativeAbTesting: boolean;
  visualEditor: boolean;
  ssoEnterprise: boolean;
  dataWarehouseSync: boolean;
  sdkTypeScript: boolean;
}

export interface ToolRecord {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  categorySlug: CategorySlug;
  categoryName: string;
  monogram: string;
  accentColor: string;
  websiteUrl: string;
  foundedYear: number;
  g2Rating: number;
  pricingModel: string;
  startingPrice: string;
  startingPriceNumeric: number;
  pricingTiers: PricingTier[];
  cwvImpact: CoreWebVitalsImpact;
  capabilities: ToolCapabilities;
  pros: string[];
  cons: string[];
  bestFor: string;
  tags: string[];
}

export interface CategoryDefinition {
  slug: CategorySlug;
  name: string;
  shortDescription: string;
  seoDescription: string;
  evaluationCriteria: string[];
}

export const CATEGORIES: CategoryDefinition[] = [
  {
    slug: 'product-analytics',
    name: 'Product Analytics',
    shortDescription: 'Event tracking, funnels, retention cohorts, and session diagnostics.',
    seoDescription:
      'Compare modern product analytics platforms across event pricing, client-side bundle weight, privacy controls, and warehouse sync.',
    evaluationCriteria: [
      'Client-side SDK payload size & Core Web Vitals overhead',
      'Free event allowance and marginal cost per 1M events',
      'GDPR compliance, EU residency, and cookieless tracking',
      'Funnel, cohort, and feature-flag extensibility',
    ],
  },
  {
    slug: 'crm-and-automation',
    name: 'CRM & Marketing Automation',
    shortDescription: 'Lead capture, pipeline attribution, and multi-channel lifecycle workflows.',
    seoDescription:
      'Evaluate CRM and marketing automation suites by contact-tier scaling, attribution modeling, and script impact on landing pages.',
    evaluationCriteria: [
      'Contact-tier pricing predictability at 10k–100k leads',
      'Embed script weight on high-intent conversion pages',
      'Native webhook, API, and bidirectional CRM sync',
      'Multi-touch attribution and revenue reporting depth',
    ],
  },
  {
    slug: 'email-marketing',
    name: 'Email & Lifecycle Marketing',
    shortDescription: 'Behavioral triggers, transactional campaigns, and audience segmentation.',
    seoDescription:
      'Side-by-side comparisons of lifecycle email platforms covering deliverability, event-driven flows, and ecommerce integrations.',
    evaluationCriteria: [
      'Real-time behavioral trigger latency from product/cart events',
      'Pricing curve per active profile or monthly send volume',
      'Deliverability tooling, BIMI/DMARC, and A/B testing',
      'API ergonomics and webhook event streaming',
    ],
  },
  {
    slug: 'web-builders-and-cms',
    name: 'Web Builders & Headless CMS',
    shortDescription: 'Visual publishing, structured content modeling, and programmatic SEO pipelines.',
    seoDescription:
      'Compare visual site builders and headless CMS platforms for pSEO scalability, editorial velocity, and Core Web Vitals performance.',
    evaluationCriteria: [
      'Programmatic collection limits and dynamic template flexibility',
      'Clean semantic HTML output and Lighthouse performance',
      'Structured content schemas, localization, and API latency',
      'Developer-marketer handoff workflow and CI/CD support',
    ],
  },
  {
    slug: 'frontend-and-data',
    name: 'Frontend & Data Infrastructure',
    shortDescription: 'Static generation frameworks and customer data pipelines powering growth stacks.',
    seoDescription:
      'Technical benchmarks of frontend frameworks and customer data platforms for static SEO delivery and clean event routing.',
    evaluationCriteria: [
      'SSG/ISR build throughput for thousands of pSEO routes',
      'Zero-runtime or minimal hydration JavaScript budgets',
      'Schema governance, destination fan-out, and event replay',
      'TypeScript SDK maturity and observability',
    ],
  },
  {
    slug: 'payments-and-billing',
    name: 'Payments & Billing',
    shortDescription: 'Checkout infrastructure, subscriptions, usage metering, and revenue webhooks.',
    seoDescription:
      'Analyze payment and billing infrastructure for SaaS checkout conversion, webhook reliability, and revenue analytics integration.',
    evaluationCriteria: [
      'Checkout script weight and PCI scope reduction',
      'Subscription, usage-based billing, and dunning automation',
      'Webhook reliability for downstream CRM and analytics attribution',
      'Global payment methods and tax compliance',
    ],
  },
];

export const TOOLS: ToolRecord[] = [
  {
    slug: 'posthog',
    name: 'PostHog',
    shortName: 'PostHog',
    tagline: 'All-in-one open-source product analytics, session replay, and experimentation suite.',
    description:
      'PostHog combines product analytics, session recording, feature flags, A/B testing, and surveys in a single developer-first platform with generous usage-based free tiers.',
    categorySlug: 'product-analytics',
    categoryName: 'Product Analytics',
    monogram: 'PH',
    accentColor: '#1d4ed8',
    websiteUrl: 'https://posthog.com',
    foundedYear: 2020,
    g2Rating: 4.5,
    pricingModel: 'Usage-based (free up to 1M events/mo)',
    startingPrice: '$0 / mo',
    startingPriceNumeric: 0,
    pricingTiers: [
      {
        name: 'Free',
        monthlyPrice: '$0/mo',
        limitSummary: '1M events, 5k replays, 1M flag requests',
        highlights: ['No credit card required', 'EU or US cloud hosting', 'Full SQL HogQL access'],
      },
      {
        name: 'Pay-As-You-Go',
        monthlyPrice: '$0.00005 / event',
        limitSummary: 'Volume discounts after 1M events',
        highlights: ['Unlimited team seats', 'Data warehouse sync', 'Custom cohorts & funnels'],
      },
      {
        name: 'Enterprise',
        monthlyPrice: '$2,000+/mo',
        limitSummary: 'Dedicated support & custom SLAs',
        highlights: ['SAML SSO & RBAC', 'HIPAA BAA available', 'Dedicated Slack channel'],
      },
    ],
    cwvImpact: {
      scriptSizeKb: 38,
      lcpImpactMs: 45,
      clsRisk: 'None',
      inpImpact: 'Low',
      rating: 'Minimal',
      optimizationTip:
        'Load PostHog asynchronously or proxy through a first-party reverse proxy; disable autocapture on high-frequency DOM mutation views if INP spikes.',
    },
    capabilities: {
      freeTier: true,
      selfHostable: true,
      gdprReady: true,
      realTimeEvents: true,
      customApiWebhooks: true,
      nativeAbTesting: true,
      visualEditor: false,
      ssoEnterprise: true,
      dataWarehouseSync: true,
      sdkTypeScript: true,
    },
    pros: [
      'Generous 1M free monthly events covers early-stage growth completely',
      'Consolidates analytics, feature flags, replays, and experiments in one SDK',
      'First-class TypeScript support and open-source transparency',
    ],
    cons: [
      'Session replay + autocapture can increase main-thread work if untuned',
      'Less polished executive marketing attribution dashboards than HubSpot',
      'Self-hosting at scale requires ClickHouse operational expertise',
    ],
    bestFor: 'Product-led SaaS engineering teams wanting analytics + A/B testing in one stack.',
    tags: ['analytics', 'feature-flags', 'open-source', 'session-replay', 'ab-testing'],
  },
  {
    slug: 'mixpanel',
    name: 'Mixpanel',
    shortName: 'Mixpanel',
    tagline: 'Self-serve product analytics built for deep funnel, retention, and cohort exploration.',
    description:
      'Mixpanel specializes in fast, interactive product analytics with intuitive funnel reports, retention matrices, and warehouse-native connectors for growth teams.',
    categorySlug: 'product-analytics',
    categoryName: 'Product Analytics',
    monogram: 'MP',
    accentColor: '#7c3aed',
    websiteUrl: 'https://mixpanel.com',
    foundedYear: 2009,
    g2Rating: 4.6,
    pricingModel: 'Event-based (free up to 20M events/mo)',
    startingPrice: '$0 / mo',
    startingPriceNumeric: 0,
    pricingTiers: [
      {
        name: 'Free',
        monthlyPrice: '$0/mo',
        limitSummary: 'Up to 20M monthly events',
        highlights: ['Core funnels & retention', 'Unlimited collaborators', 'EU data residency'],
      },
      {
        name: 'Growth',
        monthlyPrice: '$28+/mo',
        limitSummary: 'Scales by event volume',
        highlights: ['Unlimited saved reports', 'Cohort syncs', 'Impact & Signal analysis'],
      },
      {
        name: 'Enterprise',
        monthlyPrice: 'Custom',
        limitSummary: '100M+ events & governance',
        highlights: ['SAML SSO & SCIM', 'Data views & permissions', 'Dedicated CSM'],
      },
    ],
    cwvImpact: {
      scriptSizeKb: 31,
      lcpImpactMs: 35,
      clsRisk: 'None',
      inpImpact: 'Negligible',
      rating: 'Minimal',
      optimizationTip:
        'Use Mixpanel batching (`batch_requests: true`) and server-side ingestion via Segment or Next.js route handlers for zero client impact.',
    },
    capabilities: {
      freeTier: true,
      selfHostable: false,
      gdprReady: true,
      realTimeEvents: true,
      customApiWebhooks: true,
      nativeAbTesting: false,
      visualEditor: false,
      ssoEnterprise: true,
      dataWarehouseSync: true,
      sdkTypeScript: true,
    },
    pros: [
      'Best-in-class UI speed for ad-hoc funnel and retention slicing',
      'Lightweight browser SDK with minimal Core Web Vitals overhead',
      'Strong warehouse connectors (Snowflake, BigQuery, Databricks)',
    ],
    cons: [
      'No native feature flagging or built-in experimentation engine',
      'Advanced governance and group analytics require higher tiers',
      'Requires disciplined event taxonomy design up front',
    ],
    bestFor: 'Growth PMs and analysts running deep conversion funnel and retention diagnostics.',
    tags: ['analytics', 'funnels', 'retention', 'cohorts', 'warehouse'],
  },
  {
    slug: 'ga4',
    name: 'Google Analytics 4',
    shortName: 'GA4',
    tagline: 'Event-driven web & acquisition analytics deeply integrated with Google Ads and Search.',
    description:
      'GA4 is Google’s default acquisition and web analytics platform, offering free traffic reporting, Search Console linkage, BigQuery export, and Google Ads conversion modeling.',
    categorySlug: 'product-analytics',
    categoryName: 'Product Analytics',
    monogram: 'GA',
    accentColor: '#d97706',
    websiteUrl: 'https://analytics.google.com',
    foundedYear: 2020,
    g2Rating: 4.5,
    pricingModel: 'Free (GA4 360 for Enterprise)',
    startingPrice: '$0 / mo',
    startingPriceNumeric: 0,
    pricingTiers: [
      {
        name: 'Standard',
        monthlyPrice: '$0/mo',
        limitSummary: '10M events/mo BigQuery free export',
        highlights: ['Google Ads & GSC integration', 'Cross-device modeling', 'Predictive audiences'],
      },
      {
        name: 'Analytics 360',
        monthlyPrice: '$50,000+/yr',
        limitSummary: 'Unsampled explorations & SLA',
        highlights: ['Higher custom dimension limits', 'Subproperties & roll-ups', 'Enterprise support'],
      },
    ],
    cwvImpact: {
      scriptSizeKb: 92,
      lcpImpactMs: 110,
      clsRisk: 'None',
      inpImpact: 'Low',
      rating: 'Moderate',
      optimizationTip:
        'Defer `gtag.js` with `strategy="afterInteractive"` or offload via Partytown / server-side GTM to keep LCP and TBT lean.',
    },
    capabilities: {
      freeTier: true,
      selfHostable: false,
      gdprReady: true,
      realTimeEvents: true,
      customApiWebhooks: false,
      nativeAbTesting: false,
      visualEditor: false,
      ssoEnterprise: true,
      dataWarehouseSync: true,
      sdkTypeScript: false,
    },
    pros: [
      'Free native integration with Google Search Console and Google Ads',
      'Free raw event streaming into Google BigQuery',
      'Universal familiarity across marketing agencies and stakeholders',
    ],
    cons: [
      'Data sampling and thresholding distort granular product funnels',
      'Heavier tag payload when loaded alongside Google Tag Manager',
      'Steeper learning curve for custom event explorations vs. Mixpanel',
    ],
    bestFor: 'SEO and paid acquisition teams measuring organic search and Google Ads ROI.',
    tags: ['analytics', 'seo', 'acquisition', 'google-ads', 'bigquery'],
  },
  {
    slug: 'hubspot',
    name: 'HubSpot',
    shortName: 'HubSpot',
    tagline: 'Unified CRM, marketing automation, forms, and multi-touch revenue attribution.',
    description:
      'HubSpot connects website lead capture, email nurturing, sales pipelines, and attribution reporting under a single CRM record for B2B SaaS and inbound marketing teams.',
    categorySlug: 'crm-and-automation',
    categoryName: 'CRM & Marketing Automation',
    monogram: 'HS',
    accentColor: '#ea580c',
    websiteUrl: 'https://hubspot.com',
    foundedYear: 2006,
    g2Rating: 4.4,
    pricingModel: 'Contact-tier & seat-based',
    startingPrice: '$0 / mo',
    startingPriceNumeric: 0,
    pricingTiers: [
      {
        name: 'Free CRM',
        monthlyPrice: '$0/mo',
        limitSummary: 'Basic forms, email & CRM records',
        highlights: ['Contact management', 'HubSpot-branded forms', 'Basic reporting'],
      },
      {
        name: 'Marketing Pro',
        monthlyPrice: '$890/mo',
        limitSummary: '2,000 marketing contacts included',
        highlights: ['Visual workflow automation', 'ABM & campaign attribution', 'Custom reporting'],
      },
      {
        name: 'Enterprise',
        monthlyPrice: '$3,600/mo',
        limitSummary: '10,000 marketing contacts included',
        highlights: ['Multi-touch revenue attribution', 'Custom objects', 'Sandboxes & SSO'],
      },
    ],
    cwvImpact: {
      scriptSizeKb: 165,
      lcpImpactMs: 220,
      clsRisk: 'Medium',
      inpImpact: 'Moderate',
      rating: 'Heavy',
      optimizationTip:
        'Avoid injecting default HubSpot chat & embedded form iframes above the fold; use custom HTML forms posting to the HubSpot Forms API instead.',
    },
    capabilities: {
      freeTier: true,
      selfHostable: false,
      gdprReady: true,
      realTimeEvents: true,
      customApiWebhooks: true,
      nativeAbTesting: true,
      visualEditor: true,
      ssoEnterprise: true,
      dataWarehouseSync: true,
      sdkTypeScript: true,
    },
    pros: [
      'Unmatched alignment between inbound marketing and B2B sales pipelines',
      'Massive app marketplace with 1,500+ turnkey integrations',
      'Strong multi-touch attribution and lifecycle stage automation',
    ],
    cons: [
      'Steep price jump from Starter to Marketing Hub Professional ($890/mo)',
      'Default tracking + chat + form embeds noticeably degrade Core Web Vitals',
      'Contact-tier overages can compound quickly on high-traffic pSEO sites',
    ],
    bestFor: 'B2B SaaS growth teams tying organic content leads directly to closed-won ARR.',
    tags: ['crm', 'automation', 'attribution', 'b2b', 'lead-capture'],
  },
  {
    slug: 'klaviyo',
    name: 'Klaviyo',
    shortName: 'Klaviyo',
    tagline: 'Event-driven email and SMS automation engineered for high-intent lifecycle flows.',
    description:
      'Klaviyo powers hyper-segmented email and SMS marketing driven by real-time product, billing, and storefront events with predictive CLV and revenue attribution.',
    categorySlug: 'email-marketing',
    categoryName: 'Email & Lifecycle Marketing',
    monogram: 'KL',
    accentColor: '#0f172a',
    websiteUrl: 'https://klaviyo.com',
    foundedYear: 2012,
    g2Rating: 4.6,
    pricingModel: 'Active profile tier',
    startingPrice: '$0 / mo',
    startingPriceNumeric: 0,
    pricingTiers: [
      {
        name: 'Free',
        monthlyPrice: '$0/mo',
        limitSummary: 'Up to 250 active profiles & 500 sends',
        highlights: ['Pre-built lifecycle flows', 'Basic segmentation', 'Email support (60 days)'],
      },
      {
        name: 'Email',
        monthlyPrice: '$45/mo',
        limitSummary: '1,500 active profiles (scales with list)',
        highlights: ['Unlimited flows & A/B tests', 'Predictive analytics', 'Custom event API'],
      },
      {
        name: 'Email + SMS',
        monthlyPrice: '$60+/mo',
        limitSummary: 'Profiles + monthly SMS credits',
        highlights: ['Unified email + SMS orchestration', 'Smart send time', 'Dedicated IP option'],
      },
    ],
    cwvImpact: {
      scriptSizeKb: 74,
      lcpImpactMs: 95,
      clsRisk: 'Low',
      inpImpact: 'Low',
      rating: 'Moderate',
      optimizationTip:
        'Load `klaviyo.js` after user interaction or delay popup forms by 5+ seconds so modal overlays never harm LCP or CLS.',
    },
    capabilities: {
      freeTier: true,
      selfHostable: false,
      gdprReady: true,
      realTimeEvents: true,
      customApiWebhooks: true,
      nativeAbTesting: true,
      visualEditor: true,
      ssoEnterprise: true,
      dataWarehouseSync: true,
      sdkTypeScript: true,
    },
    pros: [
      'Best-in-class behavioral segmentation using real-time custom events',
      'Clean REST APIs for triggering onboarding and churn-prevention flows',
      'Transparent revenue attribution per email flow and campaign',
    ],
    cons: [
      'Pricing scales steeply past 25,000 active profiles',
      'Overkill if you only send occasional newsletter broadcasts',
      'Not a full B2B sales CRM with deal pipelines',
    ],
    bestFor: 'Ecommerce and PLG SaaS teams automating revenue-generating lifecycle emails.',
    tags: ['email', 'sms', 'lifecycle', 'automation', 'segmentation'],
  },
  {
    slug: 'mailchimp',
    name: 'Mailchimp',
    shortName: 'Mailchimp',
    tagline: 'Accessible email marketing, audience newsletters, and lightweight campaign automation.',
    description:
      'Mailchimp provides straightforward email newsletters, audience tagging, landing pages, and basic customer journeys designed for fast marketing execution.',
    categorySlug: 'email-marketing',
    categoryName: 'Email & Lifecycle Marketing',
    monogram: 'MC',
    accentColor: '#ca8a04',
    websiteUrl: 'https://mailchimp.com',
    foundedYear: 2001,
    g2Rating: 4.3,
    pricingModel: 'Contact-count tier',
    startingPrice: '$0 / mo',
    startingPriceNumeric: 0,
    pricingTiers: [
      {
        name: 'Free',
        monthlyPrice: '$0/mo',
        limitSummary: '500 contacts, 1,000 monthly sends',
        highlights: ['Email templates', 'Basic signup forms', '1 audience'],
      },
      {
        name: 'Standard',
        monthlyPrice: '$20/mo',
        limitSummary: '500 contacts, 6,000 monthly sends',
        highlights: ['Customer Journey Builder', 'Send time optimization', 'Dynamic content'],
      },
      {
        name: 'Premium',
        monthlyPrice: '$350/mo',
        limitSummary: '10,000 contacts, 150,000 sends',
        highlights: ['Multivariate testing', 'Advanced segmentation', 'Role-based access'],
      },
    ],
    cwvImpact: {
      scriptSizeKb: 52,
      lcpImpactMs: 65,
      clsRisk: 'Low',
      inpImpact: 'Low',
      rating: 'Moderate',
      optimizationTip:
        'Use server-side API subscriptions instead of Mailchimp’s embedded popup script to keep landing pages near 100 Lighthouse.',
    },
    capabilities: {
      freeTier: true,
      selfHostable: false,
      gdprReady: true,
      realTimeEvents: false,
      customApiWebhooks: true,
      nativeAbTesting: true,
      visualEditor: true,
      ssoEnterprise: false,
      dataWarehouseSync: false,
      sdkTypeScript: false,
    },
    pros: [
      'Low barrier to entry for content teams launching newsletters quickly',
      'Polished drag-and-drop email designer with broad template library',
      'Predictable entry pricing for small subscriber lists',
    ],
    cons: [
      'Charges for unsubscribed/duplicate contacts across separate audiences',
      'Weaker event-driven behavioral automation compared to Klaviyo',
      'Limited real-time product data ingestion and warehouse sync',
    ],
    bestFor: 'Content-led teams and startups running editorial newsletters and simple drip sequences.',
    tags: ['email', 'newsletters', 'campaigns', 'smb'],
  },
  {
    slug: 'webflow',
    name: 'Webflow',
    shortName: 'Webflow',
    tagline: 'Visual web development platform with native CMS collections for marketing sites.',
    description:
      'Webflow empowers design and growth teams to ship responsive marketing sites and CMS-backed programmatic SEO templates visually without maintaining a custom frontend build pipeline.',
    categorySlug: 'web-builders-and-cms',
    categoryName: 'Web Builders & Headless CMS',
    monogram: 'WF',
    accentColor: '#2563eb',
    websiteUrl: 'https://webflow.com',
    foundedYear: 2013,
    g2Rating: 4.4,
    pricingModel: 'Per-site hosting + workspace seats',
    startingPrice: '$14 / mo',
    startingPriceNumeric: 14,
    pricingTiers: [
      {
        name: 'CMS',
        monthlyPrice: '$23/mo',
        limitSummary: '2,000 CMS items, 200 GB bandwidth',
        highlights: ['Visual designer', 'Native SEO meta fields', 'Auto-generated sitemap'],
      },
      {
        name: 'Business',
        monthlyPrice: '$39/mo',
        limitSummary: '10,000 CMS items, 400 GB bandwidth',
        highlights: ['Form file uploads', 'Site search', 'Faster CDN scaling'],
      },
      {
        name: 'Enterprise',
        monthlyPrice: 'Custom',
        limitSummary: '100k+ CMS items & custom SLAs',
        highlights: ['SAML SSO', 'Page branching', 'Enterprise security'],
      },
    ],
    cwvImpact: {
      scriptSizeKb: 64,
      lcpImpactMs: 80,
      clsRisk: 'Low',
      inpImpact: 'Low',
      rating: 'Moderate',
      optimizationTip:
        'Audit unused Webflow Interactions (IX2), compress hero assets to AVIF/WebP, and reserve explicit aspect-ratio boxes to prevent CLS.',
    },
    capabilities: {
      freeTier: true,
      selfHostable: false,
      gdprReady: true,
      realTimeEvents: false,
      customApiWebhooks: true,
      nativeAbTesting: true,
      visualEditor: true,
      ssoEnterprise: true,
      dataWarehouseSync: false,
      sdkTypeScript: true,
    },
    pros: [
      'Marketing teams can launch and iterate pSEO templates without engineering bottlenecks',
      'Clean CSS grid/flexbox output with granular SEO meta and schema controls',
      'Built-in CMS API supports automated programmatic publishing from Airtable or scripts',
    ],
    cons: [
      '10,000 CMS item cap on Business plan restricts massive pSEO directories without Enterprise',
      'Complex interactive calculators or custom React apps require awkward embeds',
      'No native Git version control workflow for engineering teams',
    ],
    bestFor: 'Growth marketing teams needing visual control over CMS-driven landing pages.',
    tags: ['cms', 'visual-builder', 'seo', 'marketing-site', 'no-code'],
  },
  {
    slug: 'framer',
    name: 'Framer',
    shortName: 'Framer',
    tagline: 'Design-first web publisher with fluid motion, React foundations, and fast edge hosting.',
    description:
      'Framer bridges Figma-like visual design and live React publishing, offering snappy static hosting, built-in CMS collections, and high-craft animations for startup marketing sites.',
    categorySlug: 'web-builders-and-cms',
    categoryName: 'Web Builders & Headless CMS',
    monogram: 'FR',
    accentColor: '#0284c7',
    websiteUrl: 'https://framer.com',
    foundedYear: 2015,
    g2Rating: 4.5,
    pricingModel: 'Per-site plan',
    startingPrice: '$10 / mo',
    startingPriceNumeric: 10,
    pricingTiers: [
      {
        name: 'Mini / Basic',
        monthlyPrice: '$10–$20/mo',
        limitSummary: '1–2 CMS collections, 1,000 pages',
        highlights: ['Fast global CDN', 'Custom domain', 'Built-in analytics'],
      },
      {
        name: 'Pro',
        monthlyPrice: '$40/mo',
        limitSummary: '10 CMS collections, 10,000 pages',
        highlights: ['Staging & redirects', 'Localization add-on', 'Custom code overrides'],
      },
      {
        name: 'Enterprise',
        monthlyPrice: 'Custom',
        limitSummary: 'Custom CMS limits & security',
        highlights: ['SSO & audit logs', 'Custom proxy hosting', 'Dedicated launch support'],
      },
    ],
    cwvImpact: {
      scriptSizeKb: 58,
      lcpImpactMs: 70,
      clsRisk: 'Low',
      inpImpact: 'Low',
      rating: 'Minimal',
      optimizationTip:
        'Avoid heavy scroll-triggered spring animations on above-the-fold hero headings so LCP paints immediately on first load.',
    },
    capabilities: {
      freeTier: true,
      selfHostable: false,
      gdprReady: true,
      realTimeEvents: false,
      customApiWebhooks: false,
      nativeAbTesting: true,
      visualEditor: true,
      ssoEnterprise: true,
      dataWarehouseSync: false,
      sdkTypeScript: true,
    },
    pros: [
      'Fastest path from Figma concepts to high-polish live marketing pages',
      'Automatic image optimization and static pre-rendering out of the box',
      'Supports custom React/TypeScript code components when needed',
    ],
    cons: [
      'CMS relational modeling and bulk API ingestion lag behind Sanity and Webflow',
      'Cannot export clean standalone HTML/React source code',
      'Less suited for 50,000+ page data-heavy programmatic SEO hubs',
    ],
    bestFor: 'Design-led startups shipping high-craft launch pages and compact editorial hubs.',
    tags: ['visual-builder', 'design', 'react', 'landing-pages', 'cms'],
  },
  {
    slug: 'sanity',
    name: 'Sanity',
    shortName: 'Sanity',
    tagline: 'Composable headless CMS with real-time structured content lake and GROQ queries.',
    description:
      'Sanity treats content as structured data with a customizable React-based Studio, real-time collaborative editing, and an ultra-fast global CDN powered by GROQ and GraphQL.',
    categorySlug: 'web-builders-and-cms',
    categoryName: 'Web Builders & Headless CMS',
    monogram: 'SN',
    accentColor: '#dc2626',
    websiteUrl: 'https://sanity.io',
    foundedYear: 2016,
    g2Rating: 4.7,
    pricingModel: 'Usage & seat-based',
    startingPrice: '$0 / mo',
    startingPriceNumeric: 0,
    pricingTiers: [
      {
        name: 'Free',
        monthlyPrice: '$0/mo',
        limitSummary: '20 seats, 10k documents, 100k API reqs',
        highlights: ['Customizable Sanity Studio', 'GROQ & GraphQL APIs', 'Real-time collaboration'],
      },
      {
        name: 'Growth',
        monthlyPrice: '$15 / seat / mo',
        limitSummary: 'Pay-as-you-go API & bandwidth overages',
        highlights: ['Scheduled publishing', 'AI Assist & comments', 'SAML SSO add-on'],
      },
      {
        name: 'Enterprise',
        monthlyPrice: 'Custom',
        limitSummary: 'Dedicated datasets & custom SLAs',
        highlights: ['Custom RBAC', 'Dedicated infrastructure', 'Enterprise support'],
      },
    ],
    cwvImpact: {
      scriptSizeKb: 0,
      lcpImpactMs: 0,
      clsRisk: 'None',
      inpImpact: 'Negligible',
      rating: 'Minimal',
      optimizationTip:
        'Query Sanity at build time (`generateStaticParams`) or via Next.js cached ISR and leverage `@sanity/image-url` with explicit width/height.',
    },
    capabilities: {
      freeTier: true,
      selfHostable: false,
      gdprReady: true,
      realTimeEvents: true,
      customApiWebhooks: true,
      nativeAbTesting: false,
      visualEditor: true,
      ssoEnterprise: true,
      dataWarehouseSync: false,
      sdkTypeScript: true,
    },
    pros: [
      'Zero client-side JS overhead when paired with static Next.js exports',
      'Relational schemas & GROQ make multi-dimensional pSEO matrices effortless',
      'Visual Editing overlays give marketers live preview inside React frontends',
    ],
    cons: [
      'Requires frontend engineering to build and maintain the presentation layer',
      'GROQ query language has a short initial learning curve',
      'API bandwidth overages need caching discipline on high-traffic SSR sites',
    ],
    bestFor: 'Engineering-led growth teams scaling structured programmatic SEO content hubs.',
    tags: ['headless-cms', 'structured-content', 'groq', 'pseo', 'nextjs'],
  },
  {
    slug: 'nextjs',
    name: 'Next.js',
    shortName: 'Next.js',
    tagline: 'React full-stack & static generation framework engineered for high-speed SEO delivery.',
    description:
      'Next.js (App Router) provides static site generation (`generateStaticParams`), incremental static regeneration, built-in metadata APIs, and React Server Components for elite Core Web Vitals.',
    categorySlug: 'frontend-and-data',
    categoryName: 'Frontend & Data Infrastructure',
    monogram: 'NX',
    accentColor: '#111827',
    websiteUrl: 'https://nextjs.org',
    foundedYear: 2016,
    g2Rating: 4.7,
    pricingModel: 'Open-source (MIT) + hosting',
    startingPrice: '$0 / mo',
    startingPriceNumeric: 0,
    pricingTiers: [
      {
        name: 'Open Source / Static Export',
        monthlyPrice: '$0/mo',
        limitSummary: 'Deploy to GitHub Pages, Cloudflare, or any CDN',
        highlights: ['Zero vendor lock-in', 'Full SSG via output: export', 'React 19 Server Components'],
      },
      {
        name: 'Vercel Pro Hosting',
        monthlyPrice: '$20 / seat / mo',
        limitSummary: '1 TB bandwidth, Edge & ISR',
        highlights: ['Preview deployments', 'On-demand ISR revalidation', 'Speed Insights'],
      },
      {
        name: 'Enterprise',
        monthlyPrice: 'Custom',
        limitSummary: 'Multi-region edge & SLA',
        highlights: ['SAML SSO', 'DDoS mitigation', 'Dedicated build concurrency'],
      },
    ],
    cwvImpact: {
      scriptSizeKb: 0,
      lcpImpactMs: 0,
      clsRisk: 'None',
      inpImpact: 'Negligible',
      rating: 'Minimal',
      optimizationTip:
        'Keep pSEO content pages as React Server Components and isolate interactive widgets into small Client Components to minimize hydration JS.',
    },
    capabilities: {
      freeTier: true,
      selfHostable: true,
      gdprReady: true,
      realTimeEvents: false,
      customApiWebhooks: true,
      nativeAbTesting: false,
      visualEditor: false,
      ssoEnterprise: true,
      dataWarehouseSync: false,
      sdkTypeScript: true,
    },
    pros: [
      'Generates thousands of static HTML pSEO pages with typed `generateMetadata()`',
      'React Server Components keep client bundles tiny for 95–100 Lighthouse scores',
      'First-class `sitemap.ts`, `robots.ts`, and static export support',
    ],
    cons: [
      'Requires engineering ownership for design and content updates unless paired with a CMS',
      'Static build times need incremental strategies beyond ~50,000 pages',
      'App Router caching semantics require careful understanding',
    ],
    bestFor: 'Growth engineers building ultra-fast, scalable programmatic SEO hubs and interactive web apps.',
    tags: ['framework', 'react', 'ssg', 'pseo', 'core-web-vitals'],
  },
  {
    slug: 'segment',
    name: 'Twilio Segment',
    shortName: 'Segment',
    tagline: 'Customer Data Platform (CDP) routing clean event streams to 450+ MarTech destinations.',
    description:
      'Segment acts as a single collection layer (`analytics.track`) that validates event schemas once and fans data out to analytics, CRM, email, and data warehouse destinations.',
    categorySlug: 'frontend-and-data',
    categoryName: 'Frontend & Data Infrastructure',
    monogram: 'SG',
    accentColor: '#059669',
    websiteUrl: 'https://segment.com',
    foundedYear: 2011,
    g2Rating: 4.5,
    pricingModel: 'Monthly Tracked Users (MTU)',
    startingPrice: '$0 / mo',
    startingPriceNumeric: 0,
    pricingTiers: [
      {
        name: 'Free',
        monthlyPrice: '$0/mo',
        limitSummary: '1,000 MTUs, 2 sources',
        highlights: ['300+ destinations', 'Basic event debugger', 'No credit card'],
      },
      {
        name: 'Team',
        monthlyPrice: '$120/mo',
        limitSummary: '10,000 MTUs included',
        highlights: ['Unlimited sources', '1 data warehouse destination', 'Public API'],
      },
      {
        name: 'Business',
        monthlyPrice: 'Custom',
        limitSummary: 'Custom MTU volume + Protocols',
        highlights: ['Schema governance (Protocols)', 'Unify identity resolution', 'HIPAA & SSO'],
      },
    ],
    cwvImpact: {
      scriptSizeKb: 46,
      lcpImpactMs: 55,
      clsRisk: 'None',
      inpImpact: 'Low',
      rating: 'Minimal',
      optimizationTip:
        'Route destinations in Cloud-Mode (server-to-server) instead of Device-Mode so Segment replaces 5+ third-party browser scripts with 1.',
    },
    capabilities: {
      freeTier: true,
      selfHostable: false,
      gdprReady: true,
      realTimeEvents: true,
      customApiWebhooks: true,
      nativeAbTesting: false,
      visualEditor: false,
      ssoEnterprise: true,
      dataWarehouseSync: true,
      sdkTypeScript: true,
    },
    pros: [
      'Eliminates duplicate tracking code across Mixpanel, HubSpot, Klaviyo, and warehouses',
      'Cloud-mode routing dramatically improves Core Web Vitals by cutting client scripts',
      'Protocols enforces strict TypeScript-aligned event schemas',
    ],
    cons: [
      'MTU pricing grows rapidly on high-traffic anonymous marketing sites',
      'Adds an extra infrastructure layer for very small early-stage teams',
      'Advanced identity resolution (Unify) is gated behind Business contracts',
    ],
    bestFor: 'Scaling growth engineering teams unifying event tracking across 4+ MarTech tools.',
    tags: ['cdp', 'data-pipeline', 'tracking', 'governance', 'warehouse'],
  },
  {
    slug: 'stripe',
    name: 'Stripe',
    shortName: 'Stripe',
    tagline: 'Programmable payments, SaaS subscriptions, usage billing, and revenue webhooks.',
    description:
      'Stripe powers internet commerce with hosted Checkout, Elements, Billing subscriptions, Tax automation, and reliable webhook events that feed downstream revenue attribution.',
    categorySlug: 'payments-and-billing',
    categoryName: 'Payments & Billing',
    monogram: 'ST',
    accentColor: '#4f46e5',
    websiteUrl: 'https://stripe.com',
    foundedYear: 2010,
    g2Rating: 4.3,
    pricingModel: 'Transaction fee (2.9% + 30¢)',
    startingPrice: '2.9% + 30¢',
    startingPriceNumeric: 0,
    pricingTiers: [
      {
        name: 'Standard',
        monthlyPrice: '$0/mo + 2.9% + 30¢',
        limitSummary: 'Pay per successful card charge',
        highlights: ['Hosted Checkout & Elements', '135+ currencies', 'Real-time webhooks'],
      },
      {
        name: 'Stripe Billing',
        monthlyPrice: '+0.7% recurring volume',
        limitSummary: 'Subscriptions, trials & metering',
        highlights: ['Customer Portal', 'Smart Retries dunning', 'Usage-based metering'],
      },
      {
        name: 'Custom Volume',
        monthlyPrice: 'Custom interchange+',
        limitSummary: 'High-volume SaaS & platforms',
        highlights: ['Volume discounts', 'Dedicated solutions architect', 'Custom SLAs'],
      },
    ],
    cwvImpact: {
      scriptSizeKb: 44,
      lcpImpactMs: 40,
      clsRisk: 'None',
      inpImpact: 'Negligible',
      rating: 'Minimal',
      optimizationTip:
        'Only load `@stripe/stripe-js` on checkout/pricing routes—never globally in root layouts—so marketing and pSEO pages stay completely unaffected.',
    },
    capabilities: {
      freeTier: true,
      selfHostable: false,
      gdprReady: true,
      realTimeEvents: true,
      customApiWebhooks: true,
      nativeAbTesting: false,
      visualEditor: false,
      ssoEnterprise: true,
      dataWarehouseSync: true,
      sdkTypeScript: true,
    },
    pros: [
      'Industry-gold TypeScript SDK, webhook ergonomics, and developer docs',
      'Stripe Sigma & Data Pipeline sync revenue truth directly to warehouses',
      'Hosted Checkout maximizes conversion with Link, Apple Pay, and Google Pay',
    ],
    cons: [
      'Billing + Tax + Invoicing add-ons increase effective take rate beyond 2.9%',
      'Not a Merchant of Record (MoR) out of the box compared to Paddle/Lemon Squeezy',
      'Global fraud tuning requires Radar rules on high-volume self-serve tiers',
    ],
    bestFor: 'SaaS and developer products needing flexible billing and revenue event webhooks.',
    tags: ['payments', 'billing', 'subscriptions', 'webhooks', 'revenue'],
  },
];

export function getToolBySlug(slug: string): ToolRecord | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getCategoryBySlug(slug: string): CategoryDefinition | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getToolsByCategory(categorySlug: CategorySlug): ToolRecord[] {
  return TOOLS.filter((t) => t.categorySlug === categorySlug);
}
