type Sortable = { id: string; data: { order: number; title: string; draft?: boolean; discipline?: string } };

export function sortCaseStudies<T extends Sortable>(entries: T[]): T[] {
  return [...entries].sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

/** What the site shows: unpublished case studies only in dev (Ed, round 13). */
export function publishedCaseStudies<T extends Sortable>(entries: T[], dev: boolean): T[] {
  return sortCaseStudies(entries.filter((e) => dev || !e.data.draft));
}

/** The Work section's two tabs: product work (product design and design systems), and branding. */
export const isBranding = (e: Sortable) => e.data.discipline === 'branding';

export const DISCIPLINE_LABEL: Record<string, string> = {
  'product-design': 'Product design',
  'design-system': 'Design system',
  branding: 'Branding',
};

export function neighbours<T extends { id: string }>(sorted: T[], id: string): { prev: T; next: T } {
  const i = sorted.findIndex((x) => x.id === id);
  const n = sorted.length;
  return { prev: sorted[(i - 1 + n) % n], next: sorted[(i + 1) % n] };
}
