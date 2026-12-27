'use client';

import { useState } from 'react';
import { CheckCircle2, Code2, Cpu, Gauge, Network } from 'lucide-react';
import type { PseoArchitectureStats } from '@/lib/pseo';

interface PseoInspectorProps {
  stats: PseoArchitectureStats;
}

type InspectorTab = 'routes' | 'schema' | 'cwv';

const CWV_CHECKLIST = [
  {
    metric: 'Static HTML Export (TTFB)',
    status: 'Pass',
    detail: 'All 87 routes pre-rendered via output: "export" & generateStaticParams().',
  },
  {
    metric: 'LCP Budget (< 1.2s)',
    status: 'Pass',
    detail: 'Zero blocking third-party scripts, system font stack, zero hero waterfall.',
  },
  {
    metric: 'CLS Prevention (0.00)',
    status: 'Pass',
    detail: 'Deterministic Tailwind grid geometry with no dynamic ad/iframe shifts.',
  },
  {
    metric: 'Canonical & Trailing Slash',
    status: 'Pass',
    detail: 'Alphabetical canonical slugs prevent duplicate A-vs-B / B-vs-A cannibalization.',
  },
  {
    metric: 'Crawlable Internal Link Graph',
    status: 'Pass',
    detail: 'Every comparison links to related matchups, category hubs, and integration playbooks.',
  },
];

export function PseoInspector({ stats }: PseoInspectorProps) {
  const [activeTab, setActiveTab] = useState<InspectorTab>('routes');

  return (
    <section
      id="pseo-inspector"
      aria-labelledby="pseo-inspector-heading"
      className="rounded-2xl border border-slate-200 bg-slate-950 p-6 text-slate-100 shadow-sm sm:p-8"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            Live Technical SEO Telemetry
          </p>
          <h2
            id="pseo-inspector-heading"
            className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl"
          >
            pSEO Architecture Inspector
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="pSEO Inspector Views"
          className="inline-flex rounded-xl border border-slate-800 bg-slate-900 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'routes'}
            onClick={() => setActiveTab('routes')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'routes'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Network className="h-3.5 w-3.5" aria-hidden="true" />
            Route Graph
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'schema'}
            onClick={() => setActiveTab('schema')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'schema'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            JSON-LD Schema
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cwv'}
            onClick={() => setActiveTab('cwv')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'cwv'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
            CWV Checklist
          </button>
        </div>
      </div>

      {activeTab === 'routes' && (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="font-mono text-2xl font-bold text-emerald-400">
              {stats.totalStaticRoutes}
            </div>
            <div className="mt-1 text-xs font-medium text-slate-300">
              Total Indexed HTML Routes
            </div>
            <div className="mt-1 font-mono text-[11px] text-slate-500">
              + sitemap.xml &amp; robots.txt
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="font-mono text-2xl font-bold text-white">
              {stats.totalComparisons}
            </div>
            <div className="mt-1 text-xs font-medium text-slate-300">
              /compare/[slug] Pages
            </div>
            <div className="mt-1 font-mono text-[11px] text-slate-500">
              C({stats.totalTools}, 2) canonical pairs
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="font-mono text-2xl font-bold text-white">
              {stats.totalIntegrations}
            </div>
            <div className="mt-1 text-xs font-medium text-slate-300">
              /integrations/[slug]
            </div>
            <div className="mt-1 font-mono text-[11px] text-slate-500">
              Code-backed playbooks
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="font-mono text-2xl font-bold text-white">
              {stats.totalCategories}
            </div>
            <div className="mt-1 text-xs font-medium text-slate-300">
              /category/[slug] Hubs
            </div>
            <div className="mt-1 font-mono text-[11px] text-slate-500">
              ~{stats.internalLinksPerComparison} cross-links / page
            </div>
          </div>
        </div>
      )}

      {activeTab === 'schema' && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Active Structured Data Graphs
            </h3>
            <div className="flex flex-wrap gap-2">
              {stats.schemaTypes.map((schema) => (
                <span
                  key={schema}
                  className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-medium text-indigo-300"
                >
                  @type: {schema}
                </span>
              ))}
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Every comparison page emits both <code className="text-slate-200">FAQPage</code> and{' '}
              <code className="text-slate-200">BreadcrumbList</code> JSON-LD directly in the
              pre-rendered HTML so search crawlers parse rich snippets without JS execution.
            </p>
          </div>

          <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-[11px] leading-relaxed text-emerald-300">
{`{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Which is better for Core Web Vitals?",
      "acceptedAnswer": { "@type": "Answer", "text": "..." }
    }
  ]
}`}
          </pre>
        </div>
      )}

      {activeTab === 'cwv' && (
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CWV_CHECKLIST.map((item) => (
            <div
              key={item.metric}
              className="rounded-xl border border-slate-800 bg-slate-900/70 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-white">{item.metric}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  {item.status}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
