export interface IntegrationStep {
  title: string;
  description: string;
  codeSnippet?: string;
  language?: string;
}

export interface IntegrationPlaybook {
  slug: string;
  toolASlug: string;
  toolBSlug: string;
  title: string;
  summary: string;
  architecturePattern: string;
  syncDirection: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  cwvImpactNote: string;
  useCases: string[];
  steps: IntegrationStep[];
}

export const INTEGRATIONS: IntegrationPlaybook[] = [
  {
    slug: 'nextjs-and-posthog',
    toolASlug: 'nextjs',
    toolBSlug: 'posthog',
    title: 'Next.js + PostHog Integration Playbook',
    summary:
      'Capture pageviews, custom conversion events, and feature flags in Next.js App Router without hurting Core Web Vitals or breaking static exports.',
    architecturePattern: 'Client Provider + Reverse Proxy Rewrites',
    syncDirection: 'Next.js App → PostHog Cloud (EU/US)',
    difficulty: 'Beginner',
    estimatedMinutes: 15,
    cwvImpactNote:
      'Keep PostHog isolated in a small Client Component mounted inside RootLayout; static HTML renders immediately with zero LCP penalty.',
    useCases: [
      'Track programmatic SEO landing page → signup conversion funnels',
      'Run A/B tests on hero headlines and pricing CTAs with feature flags',
      'Inspect session replays on high-exit comparison pages',
    ],
    steps: [
      {
        title: 'Install posthog-js and configure environment variables',
        description:
          'Add the browser SDK and expose your public project API key and host (US or EU cloud).',
        language: 'bash',
        codeSnippet: `npm install posthog-js
# .env.local
NEXT_PUBLIC_POSTHOG_KEY=phc_your_project_key
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com`,
      },
      {
        title: 'Create a lightweight PostHog Client Provider',
        description:
          'Initialize PostHog once inside a client component with manual App Router pageview tracking so SPA route changes are captured accurately.',
        language: 'tsx',
        codeSnippet: `'use client';
import posthog from 'posthog-js';
import { PostHogProvider } from 'posthog-js/react';
import { useEffect } from 'react';

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY ?? '', {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
      capture_pageview: false, // trigger manually on pathname changes
      person_profiles: 'identified_only',
    });
  }, []);

  return <PostHogProvider client={posthog}>{children}</PostHogProvider>;
}`,
      },
      {
        title: 'Emit structured pSEO conversion events',
        description:
          'Attach template type and slug properties to every CTA click so you can segment conversion rate by programmatic template.',
        language: 'ts',
        codeSnippet: `posthog.capture('pseo_cta_clicked', {
  template: 'comparison_page',
  slug: 'posthog-vs-mixpanel',
  position: 'hero_verdict',
});`,
      },
    ],
  },
  {
    slug: 'sanity-and-nextjs',
    toolASlug: 'sanity',
    toolBSlug: 'nextjs',
    title: 'Sanity + Next.js Programmatic SEO Pipeline',
    summary:
      'Model relational tool datasets in Sanity Content Lake and statically generate thousands of high-speed Next.js App Router pages via GROQ and generateStaticParams.',
    architecturePattern: 'Headless Content Lake → Build-Time SSG',
    syncDirection: 'Sanity CDN → Next.js Build / Webhook Revalidation',
    difficulty: 'Intermediate',
    estimatedMinutes: 30,
    cwvImpactNote:
      'All GROQ queries resolve at build time—zero Sanity SDK code is shipped to the browser, enabling 100/100 Lighthouse performance.',
    useCases: [
      'Power 1,000+ comparison, glossary, and integration landing pages from one schema',
      'Give SEO editors live Visual Editing without touching Git',
      'Trigger GitHub Actions rebuilds on Sanity publish webhooks',
    ],
    steps: [
      {
        title: 'Define a typed GROQ query for comparison pairs',
        description:
          'Fetch only the fields needed for static generation and JSON-LD schema to keep build payloads compact.',
        language: 'ts',
        codeSnippet: `export const COMPARISON_SLUGS_QUERY = \`
  *[_type == "comparison" && defined(slug.current)]{
    "slug": slug.current,
    updatedAt
  }
\`;`,
      },
      {
        title: 'Wire generateStaticParams in App Router',
        description:
          'Pre-render every published Sanity document into static HTML routes compatible with GitHub Pages or edge CDNs.',
        language: 'tsx',
        codeSnippet: `export async function generateStaticParams() {
  const docs = await sanityClient.fetch<Array<{ slug: string }>>(
    COMPARISON_SLUGS_QUERY
  );
  return docs.map((doc) => ({ slug: doc.slug }));
}`,
      },
      {
        title: 'Trigger static rebuilds via Sanity Webhook',
        description:
          'Configure a Sanity GROQ-filtered webhook pointing to GitHub Actions `repository_dispatch` so content edits publish automatically in under 2 minutes.',
      },
    ],
  },
  {
    slug: 'nextjs-and-stripe',
    toolASlug: 'nextjs',
    toolBSlug: 'stripe',
    title: 'Next.js + Stripe Checkout & Attribution Playbook',
    summary:
      'Connect high-converting Next.js pricing and pSEO pages to Stripe Checkout while passing organic landing page metadata for full-funnel revenue attribution.',
    architecturePattern: 'Lazy-Loaded Checkout + Metadata Attribution',
    syncDirection: 'Next.js → Stripe Checkout → Warehouse / CRM',
    difficulty: 'Intermediate',
    estimatedMinutes: 25,
    cwvImpactNote:
      'Never import Stripe.js in your root layout; load it strictly on checkout interaction or redirect directly to Stripe Payment Links.',
    useCases: [
      'Attribute paid SaaS subscriptions back to the first-touch pSEO comparison URL',
      'Launch self-serve trials from static pricing tables using Stripe Payment Links',
      'Sync subscription upgrades into CRM and email lifecycle tools',
    ],
    steps: [
      {
        title: 'Persist first-touch pSEO landing slug in session storage',
        description:
          'Record the entry slug and UTM parameters on the visitor’s first pageview so attribution survives multi-page browsing.',
        language: 'ts',
        codeSnippet: `export function captureFirstTouch(pathname: string) {
  if (typeof window === 'undefined') return;
  if (!sessionStorage.getItem('first_touch_path')) {
    sessionStorage.setItem('first_touch_path', pathname);
  }
}`,
      },
      {
        title: 'Attach client_reference_id to Stripe Payment Links',
        description:
          'On static exports (without API routes), pass an encoded attribution key via `client_reference_id` to Stripe Payment Links.',
        language: 'ts',
        codeSnippet: `const checkoutUrl = new URL('https://buy.stripe.com/your_link');
checkoutUrl.searchParams.set('client_reference_id', 'pseo_posthog-vs-mixpanel');`,
      },
    ],
  },
  {
    slug: 'segment-and-mixpanel',
    toolASlug: 'segment',
    toolBSlug: 'mixpanel',
    title: 'Segment + Mixpanel Cloud-Mode Event Routing',
    summary:
      'Stream clean, schema-validated Segment events to Mixpanel in Cloud-Mode to eliminate extra browser scripts while maintaining rich user profiles and funnels.',
    architecturePattern: 'Single Client SDK → Cloud-Mode Fan-Out',
    syncDirection: 'Segment CDP → Mixpanel Ingestion API',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    cwvImpactNote:
      'Using Mixpanel in Segment Cloud-Mode removes ~31 KB of client-side JavaScript and saves one extra third-party DNS/TLS handshake.',
    useCases: [
      'Standardize `Signup Completed` and `Comparison Viewed` events once across all tools',
      'Enforce property naming conventions using Segment Protocols',
      'Backfill historical events into Mixpanel without redeploying frontend code',
    ],
    steps: [
      {
        title: 'Enable Mixpanel (Actions) destination in Cloud-Mode',
        description:
          'In Segment Destinations, select Mixpanel (Actions), supply your Mixpanel Project Token and EU/US region, and choose Cloud-Mode.',
      },
      {
        title: 'Track canonical product events via analytics.js',
        description:
          'Use consistent snake_case or Title Case naming conventions mapped to Mixpanel funnel steps.',
        language: 'ts',
        codeSnippet: `analytics.track('Tool Comparison Viewed', {
  comparison_slug: 'mixpanel-vs-posthog',
  category: 'product-analytics',
  source: 'directory_picker',
});`,
      },
    ],
  },
  {
    slug: 'segment-and-posthog',
    toolASlug: 'segment',
    toolBSlug: 'posthog',
    title: 'Segment + PostHog Unified Product Telemetry',
    summary:
      'Pipe server and client Segment events into PostHog while selectively enabling PostHog’s native SDK only where session replay or feature flags are required.',
    architecturePattern: 'Hybrid CDP Ingestion + Selective Feature Flags',
    syncDirection: 'Segment → PostHog Actions Destination',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    cwvImpactNote:
      'Avoid double-tracking pageviews by disabling automatic pageviews in PostHog if Segment is already forwarding `analytics.page()`.',
    useCases: [
      'Unify backend billing events from Stripe/Segment with frontend PostHog funnels',
      'Maintain a single `identify()` call across HubSpot, PostHog, and Klaviyo',
      'Control feature flag rollouts using Segment-enriched user properties',
    ],
    steps: [
      {
        title: 'Connect PostHog Destination in Segment',
        description:
          'Add your PostHog Project API Key and API host (`https://us.i.posthog.com` or `https://eu.i.posthog.com`) in Segment.',
      },
      {
        title: 'Map identify calls to PostHog person properties',
        description:
          'Pass plan tier, company size, and acquisition channel in `analytics.identify()` to power B2B cohort segmentation.',
        language: 'ts',
        codeSnippet: `analytics.identify(user.id, {
  email: user.email,
  plan: 'growth',
  acquisition_page: '/compare/posthog-vs-mixpanel/',
});`,
      },
    ],
  },
  {
    slug: 'webflow-and-hubspot',
    toolASlug: 'webflow',
    toolBSlug: 'hubspot',
    title: 'Webflow + HubSpot High-Speed Lead Capture',
    summary:
      'Sync Webflow marketing forms directly into HubSpot CRM pipelines without embedding heavy HubSpot iframes that tank mobile LCP and CLS scores.',
    architecturePattern: 'Native Webflow Form → HubSpot Forms API',
    syncDirection: 'Webflow Site → HubSpot CRM Contacts',
    difficulty: 'Beginner',
    estimatedMinutes: 20,
    cwvImpactNote:
      'Replacing the embedded HubSpot form iframe with a native Webflow form saves ~120 KB of JS and completely eliminates iframe layout shift (CLS = 0).',
    useCases: [
      'Capture demo requests on Webflow pSEO landing pages with full UTM attribution',
      'Trigger instant HubSpot sales routing workflows on form submission',
      'Preserve 95+ mobile Lighthouse scores on paid acquisition pages',
    ],
    steps: [
      {
        title: 'Map Webflow form field names to HubSpot internal property names',
        description:
          'Ensure input `name` attributes match HubSpot properties (`email`, `firstname`, `company`, `utm_campaign`).',
      },
      {
        title: 'Submit via the HubSpot v3 Forms API',
        description:
          'Intercept form submission with a tiny 20-line script that sends JSON directly to HubSpot and preserves the `hubspotutk` cookie.',
        language: 'ts',
        codeSnippet: `await fetch(
  \`https://api.hsforms.com/submissions/v3/integration/submit/\${portalId}/\${formGuid}\`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: [{ name: 'email', value: email }],
      context: { pageUri: window.location.href, pageName: document.title },
    }),
  }
);`,
      },
    ],
  },
  {
    slug: 'webflow-and-ga4',
    toolASlug: 'webflow',
    toolBSlug: 'ga4',
    title: 'Webflow + GA4 SEO & Conversion Tracking',
    summary:
      'Instrument Webflow CMS collections with GA4 Measurement ID, custom content group dimensions, and deferred tag loading for clean organic search reporting.',
    architecturePattern: 'Deferred gtag.js + CMS Content Grouping',
    syncDirection: 'Webflow CMS Pages → GA4 → BigQuery',
    difficulty: 'Beginner',
    estimatedMinutes: 15,
    cwvImpactNote:
      'Use Webflow’s native GA4 integration or defer GTM until user interaction to avoid blocking initial paint on mobile devices.',
    useCases: [
      'Measure organic entrance traffic by Webflow CMS collection type',
      'Link GA4 with Google Search Console to track pSEO keyword CTR',
      'Export raw session data to BigQuery for multi-touch SEO attribution',
    ],
    steps: [
      {
        title: 'Add GA4 Measurement ID in Webflow Site Settings',
        description:
          'Navigate to Project Settings → Apps & Integrations → Google Analytics and enter your `G-XXXXXXXXXX` Measurement ID.',
      },
      {
        title: 'Push CMS template metadata to dataLayer',
        description:
          'Inject the collection name in each CMS Template’s `<head>` custom code so GA4 groups programmatic pages automatically.',
        language: 'html',
        codeSnippet: `<script>
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    content_group: 'pSEO_Comparison',
    cms_template: 'tool-vs-tool'
  });
</script>`,
      },
    ],
  },
  {
    slug: 'framer-and-ga4',
    toolASlug: 'framer',
    toolBSlug: 'ga4',
    title: 'Framer + GA4 Lightweight Analytics Setup',
    summary:
      'Configure GA4 in Framer with custom CTA event tracking and consent-mode defaults while preserving Framer’s fast static rendering.',
    architecturePattern: 'Native Measurement ID + React Event Overrides',
    syncDirection: 'Framer Site → GA4 Property',
    difficulty: 'Beginner',
    estimatedMinutes: 10,
    cwvImpactNote:
      'Framer natively defers the GA4 script; keep custom event overrides minimal to avoid re-renders on animated buttons.',
    useCases: [
      'Track pricing toggle and waitlist signup conversions on Framer launches',
      'Monitor organic search landing page engagement rates',
      'Feed conversion events back into Google Ads campaigns',
    ],
    steps: [
      {
        title: 'Configure Google Analytics in Framer Site Settings',
        description:
          'Paste your GA4 Measurement ID under Site Settings → General → Google Analytics and publish.',
      },
      {
        title: 'Add a Framer Code Override for CTA conversion events',
        description:
          'Wrap primary CTA buttons with a reusable override that calls `window.gtag` on click.',
        language: 'tsx',
        codeSnippet: `import type { ComponentType } from 'react';

export function withTrackCta(Component: ComponentType<Record<string, unknown>>) {
  return function TrackedCta(props: Record<string, unknown>) {
    return (
      <Component
        {...props}
        onClick={() => {
          window.gtag?.('event', 'cta_click', { location: 'hero' });
        }}
      />
    );
  };
}`,
      },
    ],
  },
  {
    slug: 'stripe-and-hubspot',
    toolASlug: 'stripe',
    toolBSlug: 'hubspot',
    title: 'Stripe + HubSpot Closed-Loop Revenue Sync',
    summary:
      'Sync Stripe customers, subscriptions, and MRR invoices into HubSpot CRM deals so marketing can prove exact ARR generated by organic SEO content.',
    architecturePattern: 'Webhook Worker → HubSpot CRM Objects API',
    syncDirection: 'Stripe Webhooks → HubSpot Deals & Contacts',
    difficulty: 'Intermediate',
    estimatedMinutes: 30,
    cwvImpactNote:
      '100% server-to-server integration—zero client-side JavaScript or Core Web Vitals impact.',
    useCases: [
      'Automatically mark HubSpot Deals as Closed-Won when `invoice.paid` fires',
      'Update contact MRR and plan tier properties for expansion campaigns',
      'Report ARR by original SEO landing page inside HubSpot Attribution',
    ],
    steps: [
      {
        title: 'Subscribe to Stripe subscription lifecycle webhooks',
        description:
          'Listen for `checkout.session.completed`, `invoice.paid`, and `customer.subscription.deleted`.',
      },
      {
        title: 'Upsert HubSpot contact & deal properties',
        description:
          'Match on customer email and stamp Stripe MRR and subscription status onto the HubSpot Contact record.',
        language: 'ts',
        codeSnippet: `async function syncStripeInvoiceToHubSpot(email: string, mrrCents: number) {
  await fetch('https://api.hubapi.com/crm/v3/objects/contacts/batch/upsert', {
    method: 'POST',
    headers: {
      Authorization: \`Bearer \${process.env.HUBSPOT_TOKEN}\`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      inputs: [{ id: email, idProperty: 'email', properties: { stripe_mrr: mrrCents / 100 } }],
    }),
  });
}`,
      },
    ],
  },
  {
    slug: 'klaviyo-and-stripe',
    toolASlug: 'klaviyo',
    toolBSlug: 'stripe',
    title: 'Klaviyo + Stripe Billing Lifecycle Automation',
    summary:
      'Trigger high-converting trial-ending, failed-payment dunning, and upgrade onboarding emails in Klaviyo directly from Stripe billing events.',
    architecturePattern: 'Stripe Webhook → Klaviyo Events API',
    syncDirection: 'Stripe → Klaviyo Profile Events',
    difficulty: 'Intermediate',
    estimatedMinutes: 25,
    cwvImpactNote:
      'Server-side webhook relay keeps billing lifecycle automation completely invisible to browser performance metrics.',
    useCases: [
      'Send personalized dunning sequences within 60 seconds of `invoice.payment_failed`',
      'Trigger VIP onboarding flows when annual subscriptions activate',
      'Suppress promo emails automatically for active paying subscribers',
    ],
    steps: [
      {
        title: 'Forward Stripe billing events to Klaviyo Events API',
        description:
          'Transform Stripe webhook payloads into Klaviyo metric events keyed by customer email.',
        language: 'ts',
        codeSnippet: `await fetch('https://a.klaviyo.com/api/events/', {
  method: 'POST',
  headers: {
    Authorization: \`Klaviyo-API-Key \${process.env.KLAVIYO_PRIVATE_KEY}\`,
    revision: '2024-10-15',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    data: {
      type: 'event',
      attributes: {
        metric: { data: { type: 'metric', attributes: { name: 'Subscription Started' } } },
        profile: { data: { type: 'profile', attributes: { email } } },
        properties: { plan: 'Pro', mrr: 99 },
      },
    },
  }),
});`,
      },
    ],
  },
  {
    slug: 'segment-and-klaviyo',
    toolASlug: 'segment',
    toolBSlug: 'klaviyo',
    title: 'Segment + Klaviyo Real-Time Behavioral Triggers',
    summary:
      'Route product usage milestones from Segment straight into Klaviyo to automate product-qualified lead (PQL) emails and churn rescue sequences.',
    architecturePattern: 'CDP Event Stream → Klaviyo Cloud Destination',
    syncDirection: 'Segment → Klaviyo Profiles & Metrics',
    difficulty: 'Beginner',
    estimatedMinutes: 15,
    cwvImpactNote:
      'Cloud-mode forwarding removes Klaviyo’s browser snippet from your web app while keeping real-time trigger accuracy.',
    useCases: [
      'Email users who compare 3+ tools but have not created an account',
      'Sync user traits (`plan_tier`, `team_size`) to Klaviyo segments automatically',
      'Trigger activation nudges when key onboarding steps stall',
    ],
    steps: [
      {
        title: 'Connect Klaviyo (Actions) in Segment',
        description:
          'Authenticate using a Klaviyo Private API Key with `events:write` and `profiles:write` scopes.',
      },
      {
        title: 'Emit high-intent product events',
        description:
          'Send normalized Segment track calls that immediately enroll users into Klaviyo flows.',
        language: 'ts',
        codeSnippet: `analytics.track('Activated Core Workflow', {
  workspace_id: 'ws_104',
  integrations_connected: 2,
});`,
      },
    ],
  },
  {
    slug: 'nextjs-and-ga4',
    toolASlug: 'nextjs',
    toolBSlug: 'ga4',
    title: 'Next.js + GA4 Performance-First Measurement',
    summary:
      'Deploy GA4 in Next.js App Router using `@next/third-parties/google` for non-blocking script scheduling and clean SEO acquisition attribution.',
    architecturePattern: 'Official @next/third-parties Deferred Loader',
    syncDirection: 'Next.js Static Pages → GA4',
    difficulty: 'Beginner',
    estimatedMinutes: 10,
    cwvImpactNote:
      'Using `@next/third-parties/google` automatically defers `gtag.js` until after hydration, protecting LCP on mobile connections.',
    useCases: [
      'Monitor organic search performance across all statically exported pSEO directories',
      'Track outbound affiliate or vendor clicks with `sendGAEvent`',
      'Export Next.js page engagement into BigQuery',
    ],
    steps: [
      {
        title: 'Install @next/third-parties and mount GoogleAnalytics',
        description:
          'Render `<GoogleAnalytics />` once in your root layout with your GA4 Measurement ID.',
        language: 'tsx',
        codeSnippet: `import { GoogleAnalytics } from '@next/third-parties/google';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  );
}`,
      },
    ],
  },
  {
    slug: 'webflow-and-mailchimp',
    toolASlug: 'webflow',
    toolBSlug: 'mailchimp',
    title: 'Webflow + Mailchimp Newsletter Growth Loop',
    summary:
      'Connect Webflow blog and resource hub forms directly to Mailchimp audiences with source tagging and double opt-in compliance.',
    architecturePattern: 'Native Form Action / Webhook Automation',
    syncDirection: 'Webflow Forms → Mailchimp Audience',
    difficulty: 'Beginner',
    estimatedMinutes: 15,
    cwvImpactNote:
      'Avoid Mailchimp’s JavaScript embed modal; style a native Webflow form for instant paint and zero layout shift.',
    useCases: [
      'Convert organic SEO readers into weekly newsletter subscribers',
      'Tag subscribers by the Webflow CMS category they opted in from',
      'Deliver gated templates automatically via Mailchimp Customer Journeys',
    ],
    steps: [
      {
        title: 'Extract your Mailchimp Form Action URL',
        description:
          'In Mailchimp Embedded Forms, copy the `action="https://...list-manage.com/subscribe/post?..."` URL and paste it into Webflow Form Settings (Method: POST).',
      },
      {
        title: 'Add a hidden source tag field',
        description:
          'Pass the current Webflow CMS category as a merge tag so welcome emails match the reader’s topic.',
        language: 'html',
        codeSnippet: `<input type="hidden" name="SOURCE" value="pseo_directory" />`,
      },
    ],
  },
  {
    slug: 'sanity-and-stripe',
    toolASlug: 'sanity',
    toolBSlug: 'stripe',
    title: 'Sanity + Stripe Dynamic Pricing & Catalog Sync',
    summary:
      'Keep SaaS pricing tiers, promotional banners, and Stripe Price IDs synchronized in Sanity so marketing can launch pricing experiments safely.',
    architecturePattern: 'Stripe Product Sync → Sanity Pricing Documents',
    syncDirection: 'Stripe Catalog ↔ Sanity Content Lake',
    difficulty: 'Advanced',
    estimatedMinutes: 35,
    cwvImpactNote:
      'Pricing tables render statically from Sanity at build time with zero runtime Stripe catalog API calls.',
    useCases: [
      'Update pricing page copy and feature matrices in Sanity without redeploys',
      'Keep Stripe Price IDs validated against production billing SKUs',
      'Localize currency copy alongside regional Stripe pricing tiers',
    ],
    steps: [
      {
        title: 'Model a pricingTier schema in Sanity Studio',
        description:
          'Store `stripePriceId`, display price, and feature bullets in a structured Sanity document.',
        language: 'ts',
        codeSnippet: `export const pricingTier = {
  name: 'pricingTier',
  type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'stripePriceId', type: 'string' },
    { name: 'monthlyPriceUsd', type: 'number' },
  ],
};`,
      },
    ],
  },
];

export function getIntegrationBySlug(slug: string): IntegrationPlaybook | undefined {
  return INTEGRATIONS.find((item) => item.slug === slug);
}

export function getIntegrationsForTool(toolSlug: string): IntegrationPlaybook[] {
  return INTEGRATIONS.filter(
    (item) => item.toolASlug === toolSlug || item.toolBSlug === toolSlug
  );
}
