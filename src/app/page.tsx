import Link from 'next/link';
import { ArrowRight, Layers } from 'lucide-react';
import { CATEGORIES, TOOLS } from '@/data/tools';
import { INTEGRATIONS } from '@/data/integrations';
import {
  getAllComparisonPairs,
  getPseoArchitectureStats,
  getSiteBaseUrl,
} from '@/lib/pseo';
import { ComparisonPicker } from '@/components/ComparisonPicker';
import { DirectoryExplorer } from '@/components/DirectoryExplorer';
import { PseoInspector } from '@/components/PseoInspector';
import { JsonLdScript } from '@/components/JsonLdScript';

export default function HomePage() {
  const allComparisons = getAllComparisonPairs();
  const stats = getPseoArchitectureStats();
  const baseUrl = getSiteBaseUrl();

  const websiteSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'StackCompare',
    url: baseUrl,
    description:
      'Programmatic SEO directory comparing MarTech & Frontend SaaS platforms across Core Web Vitals, pricing tiers, and integration playbooks.',
  };

  return (
    <>
      <JsonLdScript id="schema-website" data={websiteSchema} />

      {/* Hero Section */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-700">
              <Layers className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
              Programmatic SEO Hub · {stats.totalStaticRoutes} Statically Generated Routes
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Compare MarTech &amp; Frontend stacks with real{' '}
              <span className="text-indigo-600">Core Web Vitals</span> data.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              StackCompare turns a headless-CMS-style structured dataset of{' '}
              {stats.totalTools} real-world tools into {stats.totalComparisons} canonical
              head-to-head comparison pages, {stats.totalIntegrations} code-backed
              integration playbooks, and {stats.totalCategories} category hubs—all
              pre-rendered as static HTML with JSON-LD structured data.
            </p>
          </div>

          {/* Interactive Comparison Picker */}
          <div className="mt-10">
            <ComparisonPicker tools={TOOLS} />
          </div>

          {/* Category Hub Quick Strip */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((category) => {
              const count = TOOLS.filter((t) => t.categorySlug === category.slug).length;
              return (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}/`}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 transition-all hover:border-indigo-300 hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-950 group-hover:text-indigo-700">
                      {category.name}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      {count} tools · Category Hub
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        <PseoInspector stats={stats} />
        <DirectoryExplorer
          tools={TOOLS}
          comparisons={allComparisons}
          integrations={INTEGRATIONS}
        />
      </div>
    </>
  );
}
