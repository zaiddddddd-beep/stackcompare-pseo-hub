import Link from 'next/link';
import { CATEGORIES } from '@/data/tools';
import { INTEGRATIONS } from '@/data/integrations';
import { getFeaturedComparisonPairs, getPseoArchitectureStats } from '@/lib/pseo';

export function SiteFooter() {
  const featuredComparisons = getFeaturedComparisonPairs(6);
  const featuredIntegrations = INTEGRATIONS.slice(0, 6);
  const stats = getPseoArchitectureStats();

  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-50/80">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="text-base font-bold tracking-tight text-slate-950">
              StackCompare
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              Programmatic SEO content hub &amp; SaaS comparison directory built with
              Next.js App Router static exports, structured JSON-LD, and zero-bloat
              Core Web Vitals.
            </p>
            <p className="font-mono text-xs text-slate-500">
              {stats.totalStaticRoutes} pre-rendered HTML routes · {stats.totalComparisons}{' '}
              comparisons · {stats.totalIntegrations} playbooks
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Category Hubs
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/category/${category.slug}/`}
                    className="text-slate-600 transition-colors hover:text-slate-950"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Top Comparisons
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {featuredComparisons.map((pair) => (
                <li key={pair.slug}>
                  <Link
                    href={`/compare/${pair.slug}/`}
                    className="text-slate-600 transition-colors hover:text-slate-950"
                  >
                    {pair.toolA.shortName} vs {pair.toolB.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Integration Playbooks
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {featuredIntegrations.map((playbook) => (
                <li key={playbook.slug}>
                  <Link
                    href={`/integrations/${playbook.slug}/`}
                    className="text-slate-600 transition-colors hover:text-slate-950"
                  >
                    {playbook.title.replace(' Integration Playbook', '').replace(' Playbook', '')}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} StackCompare. Statically exported for GitHub Pages.
          </p>
          <div className="flex items-center gap-5 font-mono">
            <a href="sitemap.xml" className="hover:text-slate-900">
              sitemap.xml
            </a>
            <a href="robots.txt" className="hover:text-slate-900">
              robots.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
