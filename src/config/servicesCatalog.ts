/**
 * Hosted services for UMCS AD 2026.
 * Edit display names/summaries here; full descriptions live in src/assets/services/*.md
 */
export interface IServiceCatalogEntry {
  slug: string;
  name: string;
  summary: string;
  port?: number;
}

export const SERVICES_CATALOG: IServiceCatalogEntry[] = [
  {
    slug: 'service-1',
    name: 'Warmup C2 Operator Console',
    summary: 'Warmup before the game.',
    port: 3687,
  },
  {
    slug: 'service-2',
    name: 'Bayblade Stadium Trial Kit',
    summary: 'Can you win the tournament?',
    port: 44445,
  },
  {
    slug: 'service-3',
    name: 'Cry',
    summary: 'Encryption-as-a-service',
    port: 17171,
  },
  {
    slug: 'service-4',
    name: 'Little Green Men',
    summary: 'Project Little Green Men uplink, sighting reports, orbital relay.',
    port: 38471,
  },
  {
    slug: 'service-5',
    name: 'Postcard',
    summary: 'Digital postcard desk.',
    port: 30456,
  },
];

/** Static imports for Vite — add a loader when you add a new service markdown file. */
export const SERVICE_MD_LOADERS: Record<string, () => Promise<{ default: string }>> = {
  'service-1': () => import('@/assets/services/service-1.md'),
  'service-2': () => import('@/assets/services/service-2.md'),
  'service-3': () => import('@/assets/services/service-3.md'),
  'service-4': () => import('@/assets/services/service-4.md'),
  'service-5': () => import('@/assets/services/service-5.md'),
};
