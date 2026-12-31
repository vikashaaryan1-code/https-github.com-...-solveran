import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin',
          '/command-center',
          '/developer',
          '/broker',
          '/partners',
          '/franchise',
          '/enterprise',
          '/certificates',
          '/documents',
          '/portal',
          '/wealth-ai',
          '/company-os',
          '/video-studio',
          '/ai-architecture',
          '/api/',
        ],
      },
      {
        userAgent: ['GPTBot', 'Google-Extended', 'PerplexityBot', 'ClaudeBot'],
        allow: ['/', '/llms.txt', '/seo-geo', '/buy', '/rent', '/projects', '/luxury', '/commercial', '/investment'],
        disallow: ['/admin', '/certificates', '/portal', '/api/'],
      },
    ],
    sitemap: 'https://solveran.akuldravin.com/sitemap.xml',
  };
}
