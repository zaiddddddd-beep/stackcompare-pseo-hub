import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { TOOLS } from '@/data/tools';
import { ComparisonPicker } from '@/components/ComparisonPicker';

describe('ComparisonPicker interactive UI', () => {
  it('renders default pair and displays canonical comparison route link', () => {
    render(<ComparisonPicker tools={TOOLS} />);

    const selectA = screen.getByLabelText('First Tool') as HTMLSelectElement;
    const selectB = screen.getByLabelText('Second Tool') as HTMLSelectElement;
    const goLink = screen.getByTestId('compare-go-link');

    expect(selectA.value).toBe('posthog');
    expect(selectB.value).toBe('mixpanel');
    expect(screen.getByTestId('canonical-route-preview')).toHaveTextContent(
      '/compare/mixpanel-vs-posthog/'
    );
    expect(goLink.getAttribute('href')).toMatch(
      /^\/compare\/mixpanel-vs-posthog\/?$/
    );
  });

  it('updates canonical comparison URL when selecting different tools', () => {
    render(<ComparisonPicker tools={TOOLS} />);

    const selectA = screen.getByLabelText('First Tool');
    const selectB = screen.getByLabelText('Second Tool');

    fireEvent.change(selectA, { target: { value: 'webflow' } });
    fireEvent.change(selectB, { target: { value: 'framer' } });

    expect(screen.getByTestId('canonical-route-preview')).toHaveTextContent(
      '/compare/framer-vs-webflow/'
    );
    expect(screen.getByTestId('compare-go-link').getAttribute('href')).toMatch(
      /^\/compare\/framer-vs-webflow\/?$/
    );
  });

  it('automatically swaps when choosing the same tool as the other selector', () => {
    render(
      <ComparisonPicker
        tools={TOOLS}
        defaultToolASlug="posthog"
        defaultToolBSlug="mixpanel"
      />
    );

    const selectA = screen.getByLabelText('First Tool') as HTMLSelectElement;
    const selectB = screen.getByLabelText('Second Tool') as HTMLSelectElement;

    // Selecting Mixpanel for Tool A should swap Tool B to PostHog
    fireEvent.change(selectA, { target: { value: 'mixpanel' } });

    expect(selectA.value).toBe('mixpanel');
    expect(selectB.value).toBe('posthog');
    expect(screen.getByTestId('compare-go-link').getAttribute('href')).toMatch(
      /^\/compare\/mixpanel-vs-posthog\/?$/
    );
  });

  it('swaps selected tools when clicking the swap button', () => {
    render(
      <ComparisonPicker
        tools={TOOLS}
        defaultToolASlug="hubspot"
        defaultToolBSlug="klaviyo"
      />
    );

    const selectA = screen.getByLabelText('First Tool') as HTMLSelectElement;
    const selectB = screen.getByLabelText('Second Tool') as HTMLSelectElement;

    fireEvent.click(screen.getByRole('button', { name: /swap selected tools/i }));

    expect(selectA.value).toBe('klaviyo');
    expect(selectB.value).toBe('hubspot');
    expect(screen.getByTestId('compare-go-link').getAttribute('href')).toMatch(
      /^\/compare\/hubspot-vs-klaviyo\/?$/
    );
  });

  it('applies popular preset matchups on click', () => {
    render(<ComparisonPicker tools={TOOLS} />);

    fireEvent.click(screen.getByRole('button', { name: 'Next.js vs Webflow' }));

    expect(screen.getByTestId('canonical-route-preview')).toHaveTextContent(
      '/compare/nextjs-vs-webflow/'
    );
    expect(screen.getByTestId('compare-go-link').getAttribute('href')).toMatch(
      /^\/compare\/nextjs-vs-webflow\/?$/
    );
  });
});
