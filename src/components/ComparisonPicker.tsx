'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeftRight, ArrowRight, Sparkles } from 'lucide-react';
import type { ToolRecord } from '@/data/tools';
import { buildCanonicalComparisonSlug } from '@/lib/pseo';

interface ComparisonPickerProps {
  tools: ToolRecord[];
  defaultToolASlug?: string;
  defaultToolBSlug?: string;
}

const QUICK_PRESETS: Array<{ label: string; a: string; b: string }> = [
  { label: 'PostHog vs Mixpanel', a: 'posthog', b: 'mixpanel' },
  { label: 'Webflow vs Framer', a: 'webflow', b: 'framer' },
  { label: 'HubSpot vs Klaviyo', a: 'hubspot', b: 'klaviyo' },
  { label: 'Next.js vs Webflow', a: 'nextjs', b: 'webflow' },
];

export function ComparisonPicker({
  tools,
  defaultToolASlug = 'posthog',
  defaultToolBSlug = 'mixpanel',
}: ComparisonPickerProps) {
  const [toolASlug, setToolASlug] = useState<string>(defaultToolASlug);
  const [toolBSlug, setToolBSlug] = useState<string>(defaultToolBSlug);

  const toolA = useMemo(
    () => tools.find((t) => t.slug === toolASlug) ?? tools[0],
    [tools, toolASlug]
  );
  const toolB = useMemo(
    () => tools.find((t) => t.slug === toolBSlug) ?? tools[1],
    [tools, toolBSlug]
  );

  const isSameTool = toolA.slug === toolB.slug;

  const canonicalSlug = useMemo(() => {
    if (isSameTool) return '';
    return buildCanonicalComparisonSlug(toolA.slug, toolB.slug);
  }, [isSameTool, toolA.slug, toolB.slug]);

  const handleSelectToolA = (nextSlug: string) => {
    if (nextSlug === toolBSlug) {
      setToolBSlug(toolASlug);
    }
    setToolASlug(nextSlug);
  };

  const handleSelectToolB = (nextSlug: string) => {
    if (nextSlug === toolASlug) {
      setToolASlug(toolBSlug);
    }
    setToolBSlug(nextSlug);
  };

  const handleSwap = () => {
    setToolASlug(toolBSlug);
    setToolBSlug(toolASlug);
  };

  const applyPreset = (a: string, b: string) => {
    setToolASlug(a);
    setToolBSlug(b);
  };

  return (
    <section
      id="compare-builder"
      aria-labelledby="compare-builder-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Instant Programmatic Route Builder
          </p>
          <h2
            id="compare-builder-heading"
            className="mt-1 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
          >
            Pick Any 2 Tools to Compare
          </h2>
        </div>
        {!isSameTool && (
          <span
            data-testid="canonical-route-preview"
            className="inline-flex w-fit items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-600"
          >
            /compare/{canonicalSlug}/
          </span>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 items-end gap-3 md:grid-cols-[1fr_auto_1fr_auto]">
        <div>
          <label
            htmlFor="compare-tool-a"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
          >
            First Tool
          </label>
          <select
            id="compare-tool-a"
            aria-label="First Tool"
            value={toolA.slug}
            onChange={(e) => handleSelectToolA(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 shadow-sm transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            {tools.map((tool) => (
              <option key={tool.slug} value={tool.slug}>
                {tool.name} ({tool.categoryName})
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleSwap}
          aria-label="Swap selected tools"
          title="Swap tools"
          className="inline-flex h-[42px] w-full items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3 text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950 md:w-[42px]"
        >
          <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <div>
          <label
            htmlFor="compare-tool-b"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
          >
            Second Tool
          </label>
          <select
            id="compare-tool-b"
            aria-label="Second Tool"
            value={toolB.slug}
            onChange={(e) => handleSelectToolB(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 shadow-sm transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            {tools.map((tool) => (
              <option key={tool.slug} value={tool.slug}>
                {tool.name} ({tool.categoryName})
              </option>
            ))}
          </select>
        </div>

        <Link
          href={isSameTool ? '/' : `/compare/${canonicalSlug}/`}
          aria-disabled={isSameTool}
          data-testid="compare-go-link"
          className="inline-flex h-[42px] items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Compare Now
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Live quick stat preview */}
      <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 text-xs sm:grid-cols-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold text-slate-900">{toolA.name}</span>
          <span className="font-mono text-slate-600">
            {toolA.cwvImpact.scriptSizeKb} KB · {toolA.startingPrice}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 sm:border-l sm:border-slate-200 sm:pl-3">
          <span className="font-semibold text-slate-900">{toolB.name}</span>
          <span className="font-mono text-slate-600">
            {toolB.cwvImpact.scriptSizeKb} KB · {toolB.startingPrice}
          </span>
        </div>
      </div>

      {/* Popular Presets */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500">Popular matchups:</span>
        {QUICK_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => applyPreset(preset.a, preset.b)}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </section>
  );
}
