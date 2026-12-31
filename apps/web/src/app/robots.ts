import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/command-center', '/api/'],
      },
    ],
    sitemap: 'https://aurelion.global/sitemap.xml',
  };
}
