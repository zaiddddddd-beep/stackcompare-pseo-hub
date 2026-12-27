import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { getSiteBaseUrl } from '@/lib/pseo';
import './globals.css';

const siteUrl = getSiteBaseUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'StackCompare — Programmatic MarTech & Frontend Comparison Directory',
    template: '%s | StackCompare',
  },
  description:
    'Compare 12+ MarTech & Frontend tools across Core Web Vitals, pricing tiers, capabilities, and integration playbooks. 87 statically generated pSEO pages.',
  openGraph: {
    type: 'website',
    siteName: 'StackCompare',
    title: 'StackCompare — Programmatic MarTech & Frontend Comparison Directory',
    description:
      'Head-to-head SaaS comparisons, Core Web Vitals benchmarks, and code-backed integration playbooks built for growth engineering teams.',
    url: siteUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StackCompare — Programmatic MarTech & Frontend Comparison Directory',
    description:
      'Compare MarTech & Frontend tools across Core Web Vitals, pricing, and integration architecture.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col font-sans">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
