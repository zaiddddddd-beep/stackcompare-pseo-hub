import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  GitCompare,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { INTEGRATIONS, getIntegrationBySlug } from '@/data/integrations';
import { getToolBySlug } from '@/data/tools';
import { buildCanonicalComparisonSlug, getSiteBaseUrl } from '@/lib/pseo';
import { JsonLdScript } from '@/components/JsonLdScript';
import { CopyCodeButton } from '@/components/CopyCodeButton';

interface IntegrationPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return INTEGRATIONS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: IntegrationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const playbook = getIntegrationBySlug(slug);
  if (!playbook) {
    return { title: 'Integration Not Found' };
  }

  const baseUrl = getSiteBaseUrl();
  return {
    title: `${playbook.title} — Setup Guide & Code`,
    description: playbook.summary,
    alternates: {
      canonical: `${baseUrl}/integrations/${slug}/`,
    },
    openGraph: {
      title: playbook.title,
      description: playbook.summary,
      type: 'article',
      url: `${baseUrl}/integrations/${slug}/`,
    },
  };
}

export default async function IntegrationPage({ params }: IntegrationPageProps) {
  const { slug } = await params;
  const playbook = getIntegrationBySlug(slug);

  if (!playbook) {
    notFound();
  }

  const toolA = getToolBySlug(playbook.toolASlug);
  const toolB = getToolBySlug(playbook.toolBSlug);
  const baseUrl = getSiteBaseUrl();

  const comparisonSlug =
    toolA && toolB ? buildCanonicalComparisonSlug(toolA.slug, toolB.slug) : null;

  const otherIntegrations = INTEGRATIONS.filter(
    (item) =>
      item.slug !== playbook.slug &&
      (item.toolASlug === playbook.toolASlug ||
        item.toolBSlug === playbook.toolASlug ||
        item.toolASlug === playbook.toolBSlug ||
        item.toolBSlug === playbook.toolBSlug)
  ).slice(0, 4);

  const howToSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: playbook.title,
    description: playbook.summary,
    totalTime: `PT${playbook.estimatedMinutes}M`,
    step: playbook.steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.description,
    })),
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
        name: 'Integrations',
        item: `${baseUrl}/#integrations`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: playbook.title,
        item: `${baseUrl}/integrations/${slug}/`,
      },
    ],
  };

  return (
    <>
      <JsonLdScript id="schema-howto" data={howToSchema} />
      <JsonLdScript id="schema-breadcrumb" data={breadcrumbSchema} />

      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-900">
            Directory
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/#integrations" className="hover:text-slate-900">
            Integrations
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-slate-900">{playbook.title}</span>
        </nav>

        {/* Header */}
        <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-semibold text-indigo-700">
              {playbook.difficulty}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-slate-700">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {playbook.estimatedMinutes} min setup
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-slate-700">
              {playbook.architecturePattern}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {playbook.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">{playbook.summary}</p>

          <dl className="mt-6 grid gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-xs sm:grid-cols-2">
            <div>
              <dt className="font-mono uppercase text-slate-500">Data Flow</dt>
              <dd className="mt-1 font-semibold text-slate-900">{playbook.syncDirection}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase text-slate-500">Core Web Vitals Impact</dt>
              <dd className="mt-1 text-slate-700">{playbook.cwvImpactNote}</dd>
            </div>
          </dl>
        </header>

        {/* High-Impact Use Cases */}
        <section aria-labelledby="use-cases-heading" className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 id="use-cases-heading" className="flex items-center gap-2 text-lg font-bold text-slate-950">
            <ShieldCheck className="h-5 w-5 text-emerald-600" aria-hidden="true" />
            Production Growth Use Cases
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {playbook.useCases.map((useCase) => (
              <li key={useCase} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>{useCase}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Step-by-Step Implementation */}
        <section aria-labelledby="steps-heading" className="mt-10 space-y-5">
          <h2 id="steps-heading" className="text-xl font-bold tracking-tight text-slate-950">
            Step-by-Step Implementation
          </h2>

          {playbook.steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-950 font-mono text-xs font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="text-base font-bold text-slate-950">{step.title}</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>

              {step.codeSnippet && (
                <div className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
                  <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
                    <span className="font-mono text-[11px] uppercase text-slate-400">
                      {step.language ?? 'code'}
                    </span>
                    <CopyCodeButton code={step.codeSnippet} />
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-100">
                    <code>{step.codeSnippet}</code>
                  </pre>
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Internal Linking CTA */}
        <section className="mt-10 grid gap-4 sm:grid-cols-2">
          {comparisonSlug && toolA && toolB && (
            <Link
              href={`/compare/${comparisonSlug}/`}
              className="group flex items-center justify-between rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5 transition-colors hover:bg-indigo-100/70"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-indigo-700">
                  <GitCompare className="h-3.5 w-3.5" aria-hidden="true" />
                  Compare Side-by-Side
                </div>
                <div className="mt-1 text-base font-bold text-slate-950">
                  {toolA.name} vs {toolB.name}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-indigo-600 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}

          {toolA && (
            <Link
              href={`/category/${toolA.categorySlug}/`}
              className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-500">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Category Hub
                </div>
                <div className="mt-1 text-base font-bold text-slate-950">
                  Explore {toolA.categoryName}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </section>

        {otherIntegrations.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-bold tracking-tight text-slate-950">
              More Integration Playbooks
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {otherIntegrations.map((item) => (
                <Link
                  key={item.slug}
                  href={`/integrations/${item.slug}/`}
                  className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-900 transition-colors hover:border-indigo-300 hover:text-indigo-700"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
