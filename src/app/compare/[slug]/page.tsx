import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Award,
  Check,
  ChevronRight,
  DollarSign,
  Gauge,
  HelpCircle,
  Minus,
  Plug,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import {
  getAllComparisonPairs,
  getComparisonPageData,
  getSiteBaseUrl,
} from '@/lib/pseo';
import { JsonLdScript } from '@/components/JsonLdScript';

interface ComparePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getAllComparisonPairs().map((pair) => ({
    slug: pair.slug,
  }));
}

export async function generateMetadata({
  params,
}: ComparePageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = getComparisonPageData(slug);
  if (!data) {
    return { title: 'Comparison Not Found' };
  }

  const { toolA, toolB, verdict } = data;
  const baseUrl = getSiteBaseUrl();
  const title = `${toolA.name} vs ${toolB.name} (2025): Pricing, Core Web Vitals & Feature Matrix`;
  const description = `${verdict.summary} Compare ${toolA.name} (${toolA.startingPrice}) and ${toolB.name} (${toolB.startingPrice}) side by side.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${baseUrl}/compare/${slug}/`,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${baseUrl}/compare/${slug}/`,
    },
  };
}

export default async function ComparePage({ params }: ComparePageProps) {
  const { slug } = await params;
  const data = getComparisonPageData(slug);

  if (!data) {
    notFound();
  }

  const {
    toolA,
    toolB,
    verdict,
    featureMatrix,
    faqs,
    relatedComparisons,
    relatedIntegrations,
  } = data;

  const baseUrl = getSiteBaseUrl();
  const maxScriptKb = Math.max(
    toolA.cwvImpact.scriptSizeKb,
    toolB.cwvImpact.scriptSizeKb,
    10
  );

  const breadcrumbSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${baseUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: toolA.categoryName,
        item: `${baseUrl}/category/${toolA.categorySlug}/`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${toolA.name} vs ${toolB.name}`,
        item: `${baseUrl}/compare/${slug}/`,
      },
    ],
  };

  const faqSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLdScript id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLdScript id="schema-faq" data={faqSchema} />

      <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-900">
            Directory
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href={`/category/${toolA.categorySlug}/`} className="hover:text-slate-900">
            {toolA.categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-slate-900">
            {toolA.shortName} vs {toolB.shortName}
          </span>
        </nav>

        {/* Hero Header */}
        <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-bold text-white"
              style={{ backgroundColor: toolA.accentColor }}
            >
              {toolA.monogram}
            </span>
            <span className="font-mono text-xs font-bold uppercase text-slate-400">VS</span>
            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-bold text-white"
              style={{ backgroundColor: toolB.accentColor }}
            >
              {toolB.monogram}
            </span>
            <span className="ml-auto rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-600">
              {data.sameCategory ? toolA.categoryName : 'Cross-Stack Comparison'}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {toolA.name} vs {toolB.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
            {verdict.summary}
          </p>

          {/* Verdict Cards */}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
                Lightest CWV Footprint
              </div>
              <div className="mt-1.5 text-base font-bold text-slate-950">
                {verdict.performanceWinner.name}
              </div>
              <div className="mt-0.5 font-mono text-xs text-slate-600">
                {verdict.performanceWinner.cwvImpact.scriptSizeKb} KB client script (~
                {verdict.performanceWinner.cwvImpact.lcpImpactMs} ms LCP)
              </div>
            </div>

            <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-800">
                <DollarSign className="h-3.5 w-3.5" aria-hidden="true" />
                Lowest Starting Price
              </div>
              <div className="mt-1.5 text-base font-bold text-slate-950">
                {verdict.valueWinner.name}
              </div>
              <div className="mt-0.5 font-mono text-xs text-slate-600">
                Starts at {verdict.valueWinner.startingPrice}
              </div>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Highest G2 Rating
              </div>
              <div className="mt-1.5 text-base font-bold text-slate-950">
                {verdict.ratingWinner.name}
              </div>
              <div className="mt-0.5 font-mono text-xs text-slate-600">
                {verdict.ratingWinner.g2Rating.toFixed(1)} / 5.0 user score
              </div>
            </div>
          </div>
        </header>

        {/* Quick Verdict: Choose A vs Choose B */}
        <section aria-labelledby="verdict-heading" className="mt-10">
          <h2 id="verdict-heading" className="text-xl font-bold tracking-tight text-slate-950">
            Executive Verdict
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-600">
                Choose {toolA.name} if...
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {verdict.chooseToolAIf}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-600">
                Choose {toolB.name} if...
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {verdict.chooseToolBIf}
              </p>
            </div>
          </div>
        </section>

        {/* Core Web Vitals Comparison */}
        <section aria-labelledby="cwv-heading" className="mt-10">
          <h2 id="cwv-heading" className="text-xl font-bold tracking-tight text-slate-950">
            Core Web Vitals &amp; Script Payload Impact
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {[toolA, toolB].map((tool) => {
              const barWidth = Math.max(
                4,
                Math.round((tool.cwvImpact.scriptSizeKb / maxScriptKb) * 100)
              );
              return (
                <div
                  key={tool.slug}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-slate-950">{tool.name}</h3>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-700">
                      {tool.cwvImpact.rating} Impact
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="flex justify-between font-mono text-xs text-slate-600">
                      <span>Client JS Payload</span>
                      <span>{tool.cwvImpact.scriptSizeKb} KB (gzipped est.)</span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${barWidth}%`,
                          backgroundColor: tool.accentColor,
                        }}
                      />
                    </div>
                  </div>

                  <dl className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center font-mono text-xs">
                    <div>
                      <dt className="text-[10px] uppercase text-slate-500">LCP Delta</dt>
                      <dd className="mt-0.5 font-bold text-slate-900">
                        +{tool.cwvImpact.lcpImpactMs}ms
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase text-slate-500">CLS Risk</dt>
                      <dd className="mt-0.5 font-bold text-slate-900">
                        {tool.cwvImpact.clsRisk}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase text-slate-500">INP Risk</dt>
                      <dd className="mt-0.5 font-bold text-slate-900">
                        {tool.cwvImpact.inpImpact}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-xs leading-relaxed text-slate-600">
                    <strong className="text-slate-900">Optimization tip:</strong>{' '}
                    {tool.cwvImpact.optimizationTip}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Feature Matrix Table */}
        <section aria-labelledby="matrix-heading" className="mt-10">
          <h2 id="matrix-heading" className="text-xl font-bold tracking-tight text-slate-950">
            Head-to-Head Capability Matrix
          </h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th scope="col" className="px-5 py-3.5 font-semibold text-slate-900">
                    Capability
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-center font-semibold text-slate-900">
                    {toolA.shortName}
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-center font-semibold text-slate-900">
                    {toolB.shortName}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {featureMatrix.map((row) => (
                  <tr key={row.key} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <div className="font-medium text-slate-900">{row.label}</div>
                      <div className="text-xs text-slate-500">{row.description}</div>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      {row.toolAValue ? (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                          <Check className="h-3.5 w-3.5" aria-label="Supported" />
                        </span>
                      ) : (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                          <Minus className="h-3.5 w-3.5" aria-label="Not natively supported" />
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      {row.toolBValue ? (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                          <Check className="h-3.5 w-3.5" aria-label="Supported" />
                        </span>
                      ) : (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                          <Minus className="h-3.5 w-3.5" aria-label="Not natively supported" />
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Pricing Breakdown */}
        <section aria-labelledby="pricing-heading" className="mt-10">
          <h2 id="pricing-heading" className="text-xl font-bold tracking-tight text-slate-950">
            Pricing Tiers Breakdown
          </h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {[toolA, toolB].map((tool) => (
              <div
                key={tool.slug}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-950">{tool.name}</h3>
                  <span className="font-mono text-xs text-slate-500">{tool.pricingModel}</span>
                </div>
                <div className="mt-4 space-y-3">
                  {tool.pricingTiers.map((tier) => (
                    <div
                      key={tier.name}
                      className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900">{tier.name}</span>
                        <span className="font-mono text-sm font-bold text-indigo-700">
                          {tier.monthlyPrice}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">{tier.limitSummary}</p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {tier.highlights.map((h) => (
                          <li
                            key={h}
                            className="rounded-md bg-white px-2 py-0.5 text-[11px] text-slate-600 ring-1 ring-slate-200"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pros & Cons */}
        <section aria-labelledby="pros-cons-heading" className="mt-10">
          <h2 id="pros-cons-heading" className="text-xl font-bold tracking-tight text-slate-950">
            Pros &amp; Trade-Offs
          </h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {[toolA, toolB].map((tool) => (
              <div
                key={tool.slug}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <h3 className="text-base font-bold text-slate-950">{tool.name}</h3>
                <div className="mt-4 space-y-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                      <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                      Strengths
                    </div>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                      {tool.pros.map((pro) => (
                        <li key={pro} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-700">
                      <ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" />
                      Limitations
                    </div>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                      {tool.cons.map((con) => (
                        <li key={con} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Programmatic FAQ (paired with FAQPage JSON-LD) */}
        <section aria-labelledby="faq-heading" className="mt-10">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-indigo-600" aria-hidden="true" />
            <h2 id="faq-heading" className="text-xl font-bold tracking-tight text-slate-950">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {faqs.map((faq) => (
              <div key={faq.question} className="p-6">
                <h3 className="text-base font-bold text-slate-950">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Cross-Links: Related Integrations & Comparisons */}
        {relatedIntegrations.length > 0 && (
          <section aria-labelledby="related-integrations-heading" className="mt-12">
            <h2
              id="related-integrations-heading"
              className="text-lg font-bold tracking-tight text-slate-950"
            >
              Related Integration Playbooks
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {relatedIntegrations.map((item) => (
                <Link
                  key={item.slug}
                  href={`/integrations/${item.slug}/`}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-indigo-300 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-bold text-slate-950 group-hover:text-indigo-700">
                      <Plug className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                      {item.title}
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{item.architecturePattern}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-indigo-600" />
                </Link>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="related-comparisons-heading" className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="related-comparisons-heading"
              className="text-lg font-bold tracking-tight text-slate-950"
            >
              Related Head-to-Head Comparisons
            </h2>
            <div className="flex gap-3 text-xs font-semibold text-indigo-600">
              <Link href={`/category/${toolA.categorySlug}/`} className="hover:underline">
                {toolA.categoryName} Hub →
              </Link>
              {toolB.categorySlug !== toolA.categorySlug && (
                <Link href={`/category/${toolB.categorySlug}/`} className="hover:underline">
                  {toolB.categoryName} Hub →
                </Link>
              )}
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {relatedComparisons.map((pair) => (
              <Link
                key={pair.slug}
                href={`/compare/${pair.slug}/`}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-300 hover:text-indigo-700"
              >
                {pair.toolA.shortName} vs {pair.toolB.shortName}
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
