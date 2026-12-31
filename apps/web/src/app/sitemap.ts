import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://aurelion.global';
  const routes = [
    '',
    '/buy',
    '/rent',
    '/projects',
    '/luxury',
    '/commercial',
    '/investment',
    '/map',
    '/valuation',
    '/mortgage',
    '/directory',
    '/insights',
    '/help',
    '/compliance/rera',
    '/compliance/banking',
    '/compliance/company-policy',
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date('2026-12-29'),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
