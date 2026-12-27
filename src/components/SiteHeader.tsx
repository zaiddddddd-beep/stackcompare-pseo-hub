import Link from 'next/link';
import { Layers, GitCompare, Plug, Grid2X2 } from 'lucide-react';
import { getPseoArchitectureStats } from '@/lib/pseo';

export function SiteHeader() {
  const stats = getPseoArchitectureStats();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-slate-950 transition-opacity hover:opacity-80"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950 text-white shadow-sm">
            <Layers className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight">StackCompare</span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-500">
              pSEO Directory
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          <Link
            href="/#compare-builder"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950"
          >
            <GitCompare className="h-3.5 w-3.5" aria-hidden="true" />
            Compare Tools
          </Link>
          <Link
            href="/#directory"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950"
          >
            <Grid2X2 className="h-3.5 w-3.5" aria-hidden="true" />
            Directory
          </Link>
          <Link
            href="/#integrations"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950"
          >
            <Plug className="h-3.5 w-3.5" aria-hidden="true" />
            Integrations
          </Link>
          <Link
            href="/#pseo-inspector"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            {stats.totalStaticRoutes} Static Routes
          </Link>
        </nav>

        <Link
          href="/#compare-builder"
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 md:hidden"
        >
          Compare
        </Link>
      </div>
    </header>
  );
}
