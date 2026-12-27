import { describe, expect, it } from 'vitest';
import { TOOLS, getToolBySlug } from '@/data/tools';
import {
  CAPABILITY_META,
  buildCanonicalComparisonSlug,
  buildFeatureMatrix,
  getAllComparisonPairs,
  getComparisonPageData,
  getPseoArchitectureStats,
  parseComparisonSlug,
} from '@/lib/pseo';

describe('pSEO slug generation & comparison matrix builder', () => {
  it('generates canonical alphabetically ordered comparison slugs', () => {
    expect(buildCanonicalComparisonSlug('posthog', 'mixpanel')).toBe(
      'mixpanel-vs-posthog'
    );
    expect(buildCanonicalComparisonSlug('mixpanel', 'posthog')).toBe(
      'mixpanel-vs-posthog'
    );
    expect(buildCanonicalComparisonSlug('Webflow', 'Framer')).toBe(
      'framer-vs-webflow'
    );
  });

  it('throws when given identical or empty tool slugs', () => {
    expect(() => buildCanonicalComparisonSlug('posthog', 'posthog')).toThrow();
    expect(() => buildCanonicalComparisonSlug('', 'posthog')).toThrow();
  });

  it('generates C(n, 2) unique canonical comparison pairs across all tools', () => {
    const pairs = getAllComparisonPairs();
    const expectedCount = (TOOLS.length * (TOOLS.length - 1)) / 2;

    expect(pairs).toHaveLength(expectedCount);
    expect(pairs.length).toBeGreaterThanOrEqual(66);

    const uniqueSlugs = new Set(pairs.map((p) => p.slug));
    expect(uniqueSlugs.size).toBe(expectedCount);

    for (const pair of pairs) {
      expect(pair.toolA.slug < pair.toolB.slug).toBe(true);
      expect(pair.slug).toBe(`${pair.toolA.slug}-vs-${pair.toolB.slug}`);
    }
  });

  it('parses only valid canonical comparison slugs and rejects reversed or malformed slugs', () => {
    const valid = parseComparisonSlug('mixpanel-vs-posthog');
    expect(valid).not.toBeNull();
    expect(valid?.toolA.slug).toBe('mixpanel');
    expect(valid?.toolB.slug).toBe('posthog');

    // Reversed order must not resolve so we prevent duplicate-content URLs
    expect(parseComparisonSlug('posthog-vs-mixpanel')).toBeNull();
    expect(parseComparisonSlug('posthog-vs-posthog')).toBeNull();
    expect(parseComparisonSlug('unknown-vs-posthog')).toBeNull();
    expect(parseComparisonSlug('invalid-slug')).toBeNull();
  });

  it('builds a complete feature matrix matching every capability definition', () => {
    const posthog = getToolBySlug('posthog');
    const mixpanel = getToolBySlug('mixpanel');
    expect(posthog).toBeDefined();
    expect(mixpanel).toBeDefined();

    const matrix = buildFeatureMatrix(mixpanel!, posthog!);
    expect(matrix).toHaveLength(CAPABILITY_META.length);

    const selfHostRow = matrix.find((r) => r.key === 'selfHostable');
    expect(selfHostRow).toBeDefined();
    expect(selfHostRow?.toolAValue).toBe(false); // Mixpanel
    expect(selfHostRow?.toolBValue).toBe(true); // PostHog
  });

  it('assembles full comparison page data with verdict, FAQs, and internal cross-links', () => {
    const pageData = getComparisonPageData('mixpanel-vs-posthog');
    expect(pageData).not.toBeNull();
    expect(pageData?.sameCategory).toBe(true);
    expect(pageData?.verdict.performanceWinner.slug).toBe('mixpanel');
    expect(pageData?.faqs.length).toBeGreaterThanOrEqual(4);
    expect(pageData?.relatedComparisons.length).toBeGreaterThan(0);
    expect(pageData?.relatedIntegrations.length).toBeGreaterThan(0);
  });

  it('reports 50+ statically generated routes in pSEO architecture stats', () => {
    const stats = getPseoArchitectureStats();
    expect(stats.totalTools).toBeGreaterThanOrEqual(12);
    expect(stats.totalComparisons).toBeGreaterThanOrEqual(66);
    expect(stats.totalIntegrations).toBeGreaterThanOrEqual(12);
    expect(stats.totalStaticRoutes).toBeGreaterThanOrEqual(80);
    expect(stats.schemaTypes).toContain('FAQPage');
    expect(stats.schemaTypes).toContain('BreadcrumbList');
  });
});
