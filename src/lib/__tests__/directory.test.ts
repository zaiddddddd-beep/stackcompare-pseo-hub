import { describe, expect, it } from 'vitest';
import { TOOLS } from '@/data/tools';
import { INTEGRATIONS } from '@/data/integrations';
import { getAllComparisonPairs } from '@/lib/pseo';
import {
  filterComparisons,
  filterDirectory,
  filterIntegrations,
  filterTools,
} from '@/lib/directory';

describe('Directory search & category filtering logic', () => {
  it('returns all tools when category is "all" and query is empty', () => {
    const result = filterTools(TOOLS, { query: '', category: 'all' });
    expect(result).toHaveLength(TOOLS.length);
  });

  it('filters tools accurately by category slug', () => {
    const analytics = filterTools(TOOLS, {
      query: '',
      category: 'product-analytics',
    });
    expect(analytics.length).toBe(3);
    expect(analytics.map((t) => t.slug).sort()).toEqual([
      'ga4',
      'mixpanel',
      'posthog',
    ]);
  });

  it('filters tools by name, tag, and description keywords case-insensitively', () => {
    const byName = filterTools(TOOLS, { query: 'SANITY', category: 'all' });
    expect(byName.map((t) => t.slug)).toEqual(['sanity']);

    const byTag = filterTools(TOOLS, { query: 'session-replay', category: 'all' });
    expect(byTag.map((t) => t.slug)).toEqual(['posthog']);

    const noMatch = filterTools(TOOLS, { query: 'nonexistent-xyz', category: 'all' });
    expect(noMatch).toHaveLength(0);
  });

  it('filters comparison pairs regardless of "A vs B" or "B vs A" query order', () => {
    const pairs = getAllComparisonPairs();

    const forward = filterComparisons(pairs, {
      query: 'PostHog vs Mixpanel',
      category: 'all',
    });
    const reverse = filterComparisons(pairs, {
      query: 'Mixpanel vs PostHog',
      category: 'all',
    });

    expect(forward).toHaveLength(1);
    expect(reverse).toHaveLength(1);
    expect(forward[0].slug).toBe('mixpanel-vs-posthog');
    expect(reverse[0].slug).toBe('mixpanel-vs-posthog');
  });

  it('filters integration playbooks by category and architecture keywords', () => {
    const toolsIndex = new Map(TOOLS.map((t) => [t.slug, t]));

    const stripeIntegrations = filterIntegrations(
      INTEGRATIONS,
      { query: '', category: 'payments-and-billing' },
      toolsIndex
    );
    expect(stripeIntegrations.length).toBeGreaterThanOrEqual(3);

    const cloudMode = filterIntegrations(
      INTEGRATIONS,
      { query: 'cloud-mode', category: 'all' },
      toolsIndex
    );
    expect(cloudMode.some((i) => i.slug === 'segment-and-mixpanel')).toBe(true);
  });

  it('returns coordinated results from filterDirectory', () => {
    const result = filterDirectory({
      query: 'webflow',
      category: 'web-builders-and-cms',
    });

    expect(result.tools.map((t) => t.slug)).toEqual(['webflow']);
    expect(result.comparisons.length).toBeGreaterThan(0);
    expect(result.integrations.length).toBeGreaterThanOrEqual(2);
  });
});
