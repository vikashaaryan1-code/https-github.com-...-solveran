import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://solveran.akuldravin.com';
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
    '/seo-geo',
    '/directory',
    '/insights',
    '/help',
    '/brand-kit',
    '/download',
    '/compliance/rera',
    '/compliance/banking',
    '/compliance/company-policy',
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route === '/seo-geo' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : route === '/seo-geo' ? 0.95 : 0.85,
  }));
}
