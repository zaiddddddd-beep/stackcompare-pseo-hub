import type { MetadataRoute } from 'next';
import { CATEGORIES } from '@/data/tools';
import { INTEGRATIONS } from '@/data/integrations';
import { getAllComparisonPairs, getSiteBaseUrl } from '@/lib/pseo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteBaseUrl();
  const lastModified = new Date();

  const homeEntry: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
  ];

  const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.map((category) => ({
    url: `${baseUrl}/category/${category.slug}/`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const comparisonEntries: MetadataRoute.Sitemap = getAllComparisonPairs().map(
    (pair) => ({
      url: `${baseUrl}/compare/${pair.slug}/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: pair.sameCategory ? 0.85 : 0.75,
    })
  );

  const integrationEntries: MetadataRoute.Sitemap = INTEGRATIONS.map((item) => ({
    url: `${baseUrl}/integrations/${item.slug}/`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    ...homeEntry,
    ...categoryEntries,
    ...comparisonEntries,
    ...integrationEntries,
  ];
}
