import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Gauge,
  Plug,
  Star,
} from 'lucide-react';
import {
  CATEGORIES,
  getCategoryBySlug,
  getToolsByCategory,
} from '@/data/tools';
import { INTEGRATIONS } from '@/data/integrations';
import { getAllComparisonPairs, getSiteBaseUrl } from '@/lib/pseo';
import { JsonLdScript } from '@/components/JsonLdScript';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return CATEGORIES.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return { title: 'Category Not Found' };
  }

  const baseUrl = getSiteBaseUrl();
  return {
    title: `${category.name} Comparisons & Benchmarks`,
    description: category.seoDescription,
    alternates: {
      canonical: `${baseUrl}/category/${slug}/`,
    },
    openGraph: {
      title: `${category.name} — StackCompare Category Hub`,
      description: category.seoDescription,
      type: 'website',
      url: `${baseUrl}/category/${slug}/`,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    notFound();
  }

  const categoryTools = getToolsByCategory(category.slug);
  const toolSlugs = new Set(categoryTools.map((t) => t.slug));
  const avgScriptKb = Math.round(
    categoryTools.reduce((sum, t) => sum + t.cwvImpact.scriptSizeKb, 0) /
      Math.max(categoryTools.length, 1)
  );

  const allPairs = getAllComparisonPairs();
  const categoryComparisons = allPairs
    .filter(
      (pair) =>
        toolSlugs.has(pair.toolA.slug) || toolSlugs.has(pair.toolB.slug)
    )
    .sort((a, b) => Number(b.sameCategory) - Number(a.sameCategory));

  const categoryIntegrations = INTEGRATIONS.filter(
    (item) => toolSlugs.has(item.toolASlug) || toolSlugs.has(item.toolBSlug)
  );

  const baseUrl = getSiteBaseUrl();

  const collectionSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${category.name} Tools & Comparisons`,
    description: category.seoDescription,
    url: `${baseUrl}/category/${category.slug}/`,
  };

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
        name: category.name,
        item: `${baseUrl}/category/${category.slug}/`,
      },
    ],
  };

  return (
    <>
      <JsonLdScript id="schema-collection" data={collectionSchema} />
      <JsonLdScript id="schema-breadcrumb" data={breadcrumbSchema} />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-900">
            Directory
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-slate-900">{category.name}</span>
        </nav>

        {/* Category Hero */}
        <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
                Category Hub · {categoryTools.length} Benchmarked Tools
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                {category.name}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {category.seoDescription}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-right">
              <div className="flex items-center justify-end gap-1.5 font-mono text-xs text-slate-500">
                <Gauge className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                Avg. Client Script
              </div>
              <div className="mt-1 font-mono text-2xl font-bold text-slate-950">
                {avgScriptKb} KB
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Evaluation Criteria
            </h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {category.evaluationCriteria.map((criterion) => (
                <li key={criterion} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{criterion}</span>
                </li>
              ))}
            </ul>
          </div>
        </header>

        {/* Tools in Category */}
        <section className="mt-10" aria-labelledby="cat-tools-heading">
          <h2 id="cat-tools-heading" className="text-xl font-bold tracking-tight text-slate-950">
            Tools in {category.name}
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categoryTools.map((tool) => (
              <div
                key={tool.slug}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-bold text-white"
                      style={{ backgroundColor: tool.accentColor }}
                    >
                      {tool.monogram}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-slate-950">{tool.name}</h3>
                      <span className="font-mono text-xs text-slate-500">
                        From {tool.startingPrice}
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                    {tool.g2Rating.toFixed(1)}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-600">{tool.description}</p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-xs text-slate-600">
                  <span>CWV: {tool.cwvImpact.scriptSizeKb} KB ({tool.cwvImpact.rating})</span>
                  <span>Founded {tool.foundedYear}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* All Comparisons for Category */}
        <section className="mt-12" aria-labelledby="cat-comparisons-heading">
          <h2
            id="cat-comparisons-heading"
            className="text-xl font-bold tracking-tight text-slate-950"
          >
            {category.name} Head-to-Head Comparisons ({categoryComparisons.length})
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categoryComparisons.map((pair) => (
              <Link
                key={pair.slug}
                href={`/compare/${pair.slug}/`}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-indigo-300 hover:shadow-sm"
              >
                <div>
                  <div className="text-sm font-bold text-slate-950 group-hover:text-indigo-700">
                    {pair.toolA.shortName} vs {pair.toolB.shortName}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-slate-500">
                    {pair.sameCategory ? 'Direct Competitors' : 'Cross-Stack Matchup'}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-indigo-600" />
              </Link>
            ))}
          </div>
        </section>

        {/* Related Integrations */}
        {categoryIntegrations.length > 0 && (
          <section className="mt-12" aria-labelledby="cat-integrations-heading">
            <h2
              id="cat-integrations-heading"
              className="text-xl font-bold tracking-tight text-slate-950"
            >
              Related Integration Playbooks
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {categoryIntegrations.map((item) => (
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

        {/* Other Categories Cross-Links */}
        <section className="mt-12 border-t border-slate-200 pt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            Explore Other Category Hubs
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {CATEGORIES.filter((c) => c.slug !== category.slug).map((other) => (
              <Link
                key={other.slug}
                href={`/category/${other.slug}/`}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700"
              >
                {other.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
