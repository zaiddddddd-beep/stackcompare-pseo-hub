import { type CategorySlug, TOOLS, type ToolRecord } from '@/data/tools';
import { INTEGRATIONS, type IntegrationPlaybook } from '@/data/integrations';
import { type ComparisonPair, getAllComparisonPairs } from '@/lib/pseo';

export interface DirectoryFilterOptions {
  query: string;
  category: CategorySlug | 'all';
}

export interface FilteredDirectoryResult {
  tools: ToolRecord[];
  comparisons: ComparisonPair[];
  integrations: IntegrationPlaybook[];
}

export function filterTools(
  tools: ToolRecord[],
  options: DirectoryFilterOptions
): ToolRecord[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  return tools.filter((tool) => {
    const matchesCategory =
      options.category === 'all' || tool.categorySlug === options.category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const searchable = [
      tool.name,
      tool.tagline,
      tool.categoryName,
      tool.bestFor,
      tool.pricingModel,
      ...tool.tags,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });
}

export function filterComparisons(
  pairs: ComparisonPair[],
  options: DirectoryFilterOptions
): ComparisonPair[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  return pairs.filter((pair) => {
    const matchesCategory =
      options.category === 'all' ||
      pair.toolA.categorySlug === options.category ||
      pair.toolB.categorySlug === options.category;

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const searchable = [
      pair.slug,
      `${pair.toolA.name} vs ${pair.toolB.name}`,
      `${pair.toolB.name} vs ${pair.toolA.name}`,
      pair.toolA.categoryName,
      pair.toolB.categoryName,
      ...pair.toolA.tags,
      ...pair.toolB.tags,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });
}

export function filterIntegrations(
  integrations: IntegrationPlaybook[],
  options: DirectoryFilterOptions,
  toolsIndex: Map<string, ToolRecord>
): IntegrationPlaybook[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  return integrations.filter((item) => {
    const toolA = toolsIndex.get(item.toolASlug);
    const toolB = toolsIndex.get(item.toolBSlug);

    const matchesCategory =
      options.category === 'all' ||
      toolA?.categorySlug === options.category ||
      toolB?.categorySlug === options.category;

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const searchable = [
      item.slug,
      item.title,
      item.summary,
      item.architecturePattern,
      toolA?.name ?? '',
      toolB?.name ?? '',
      ...item.useCases,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });
}

export function filterDirectory(
  options: DirectoryFilterOptions
): FilteredDirectoryResult {
  const toolsIndex = new Map(TOOLS.map((t) => [t.slug, t]));
  const allPairs = getAllComparisonPairs();

  return {
    tools: filterTools(TOOLS, options),
    comparisons: filterComparisons(allPairs, options),
    integrations: filterIntegrations(INTEGRATIONS, options, toolsIndex),
  };
}
