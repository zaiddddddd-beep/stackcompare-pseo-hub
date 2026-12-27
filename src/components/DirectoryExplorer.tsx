'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  GitCompare,
  Plug,
  Search,
  Star,
  X,
  Zap,
} from 'lucide-react';
import {
  CATEGORIES,
  type CategorySlug,
  type ToolRecord,
} from '@/data/tools';
import type { IntegrationPlaybook } from '@/data/integrations';
import type { ComparisonPair } from '@/lib/pseo';
import {
  filterComparisons,
  filterIntegrations,
  filterTools,
} from '@/lib/directory';

interface DirectoryExplorerProps {
  tools: ToolRecord[];
  comparisons: ComparisonPair[];
  integrations: IntegrationPlaybook[];
}

function getCwvBadgeClasses(rating: ToolRecord['cwvImpact']['rating']): string {
  switch (rating) {
    case 'Minimal':
      return 'border-emerald-200 bg-emerald-50 text-emerald-800';
    case 'Moderate':
      return 'border-amber-200 bg-amber-50 text-amber-800';
    case 'Heavy':
      return 'border-rose-200 bg-rose-50 text-rose-800';
  }
}

export function DirectoryExplorer({
  tools,
  comparisons,
  integrations,
}: DirectoryExplorerProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>('all');
  const [showAllComparisons, setShowAllComparisons] = useState(false);

  const toolsIndex = useMemo(() => new Map(tools.map((t) => [t.slug, t])), [tools]);

  const filteredTools = useMemo(
    () => filterTools(tools, { query, category: selectedCategory }),
    [tools, query, selectedCategory]
  );

  const filteredComparisons = useMemo(
    () => filterComparisons(comparisons, { query, category: selectedCategory }),
    [comparisons, query, selectedCategory]
  );

  const filteredIntegrations = useMemo(
    () =>
      filterIntegrations(
        integrations,
        { query, category: selectedCategory },
        toolsIndex
      ),
    [integrations, query, selectedCategory, toolsIndex]
  );

  const displayedComparisons = showAllComparisons
    ? filteredComparisons
    : filteredComparisons.slice(0, 12);

  return (
    <div id="directory" className="space-y-14">
      {/* Search & Category Controls */}
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950">
              Explore the Stack Directory
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Filter {tools.length} tools, {comparisons.length} programmatic comparisons, and{' '}
              {integrations.length} integration playbooks in real time.
            </p>
          </div>
          <div className="relative w-full sm:w-80">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search PostHog, Webflow, CDP, email..."
              aria-label="Search tools, comparisons, and integrations"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter by category"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            aria-pressed={selectedCategory === 'all'}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              selectedCategory === 'all'
                ? 'bg-slate-950 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            All Categories ({tools.length})
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => setSelectedCategory(category.slug)}
              aria-pressed={selectedCategory === category.slug}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === category.slug
                  ? 'bg-slate-950 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Tools Grid */}
      <section aria-labelledby="tools-grid-heading">
        <div className="mb-4 flex items-center justify-between">
          <h3
            id="tools-grid-heading"
            className="text-sm font-semibold uppercase tracking-wider text-slate-500"
          >
            MarTech &amp; Frontend Tools ({filteredTools.length})
          </h3>
          {selectedCategory !== 'all' && (
            <Link
              href={`/category/${selectedCategory}/`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Open Category Hub
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        {filteredTools.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
            No tools match &ldquo;{query}&rdquo;. Try another keyword or reset category filters.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool) => {
              const topPair = comparisons.find(
                (p) =>
                  (p.toolA.slug === tool.slug || p.toolB.slug === tool.slug) &&
                  p.sameCategory
              ) ?? comparisons.find((p) => p.toolA.slug === tool.slug || p.toolB.slug === tool.slug);

              return (
                <article
                  key={tool.slug}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-slate-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold text-white shadow-sm"
                          style={{ backgroundColor: tool.accentColor }}
                        >
                          {tool.monogram}
                        </span>
                        <div>
                          <h4 className="text-base font-bold text-slate-950">{tool.name}</h4>
                          <Link
                            href={`/category/${tool.categorySlug}/`}
                            className="text-xs font-medium text-slate-500 hover:text-indigo-600"
                          >
                            {tool.categoryName}
                          </Link>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                        {tool.g2Rating.toFixed(1)}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {tool.tagline}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${getCwvBadgeClasses(
                          tool.cwvImpact.rating
                        )}`}
                      >
                        <Zap className="h-3 w-3" aria-hidden="true" />
                        {tool.cwvImpact.scriptSizeKb} KB ({tool.cwvImpact.rating})
                      </span>
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700">
                        From {tool.startingPrice}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-semibold">
                    {topPair ? (
                      <Link
                        href={`/compare/${topPair.slug}/`}
                        className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800"
                      >
                        <GitCompare className="h-3.5 w-3.5" aria-hidden="true" />
                        Compare {topPair.toolA.shortName} vs {topPair.toolB.shortName}
                      </Link>
                    ) : (
                      <span />
                    )}
                    <Link
                      href={`/category/${tool.categorySlug}/`}
                      className="text-slate-500 hover:text-slate-900"
                    >
                      Hub →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Programmatic Comparisons Grid */}
      <section aria-labelledby="comparisons-grid-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3
            id="comparisons-grid-heading"
            className="text-sm font-semibold uppercase tracking-wider text-slate-500"
          >
            Head-to-Head Comparison Pages ({filteredComparisons.length})
          </h3>
          {filteredComparisons.length > 12 && (
            <button
              type="button"
              onClick={() => setShowAllComparisons((prev) => !prev)}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
            >
              {showAllComparisons
                ? 'Show fewer comparisons'
                : `View all ${filteredComparisons.length} comparisons`}
            </button>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {displayedComparisons.map((pair) => (
            <Link
              key={pair.slug}
              href={`/compare/${pair.slug}/`}
              className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-indigo-300 hover:shadow-sm"
            >
              <div>
                <div className="text-sm font-bold text-slate-950 group-hover:text-indigo-700">
                  {pair.toolA.shortName}{' '}
                  <span className="font-normal text-slate-400">vs</span>{' '}
                  {pair.toolB.shortName}
                </div>
                <div className="mt-1 flex items-center gap-2 font-mono text-[11px] text-slate-500">
                  <span>{pair.sameCategory ? pair.toolA.categoryName : 'Cross-Stack'}</span>
                  <span>·</span>
                  <span>
                    {pair.toolA.cwvImpact.scriptSizeKb}KB vs {pair.toolB.cwvImpact.scriptSizeKb}KB
                  </span>
                </div>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Integration Playbooks Grid */}
      <section id="integrations" aria-labelledby="integrations-grid-heading">
        <div className="mb-4 flex items-center justify-between">
          <h3
            id="integrations-grid-heading"
            className="text-sm font-semibold uppercase tracking-wider text-slate-500"
          >
            Integration Playbooks ({filteredIntegrations.length})
          </h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {filteredIntegrations.map((playbook) => (
            <Link
              key={playbook.slug}
              href={`/integrations/${playbook.slug}/`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-indigo-300 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-700">
                    <Plug className="h-3 w-3" aria-hidden="true" />
                    {playbook.difficulty}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {playbook.estimatedMinutes} min
                  </span>
                </div>

                <h4 className="mt-3 text-base font-bold text-slate-950 group-hover:text-indigo-700">
                  {playbook.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {playbook.summary}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-xs text-slate-500">
                <span>{playbook.architecturePattern}</span>
                <span className="font-sans font-semibold text-indigo-600">Read guide →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
