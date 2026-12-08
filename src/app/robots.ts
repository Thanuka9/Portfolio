import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  // Search access is independent of AI training permissions.
  // Preserve the existing private-path restriction for every named crawler.
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/private/' },
      {
        userAgent: ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot'],
        allow: '/',
        disallow: '/private/',
      },
    ],
    sitemap: 'https://thanukaellepola.com/sitemap.xml',
  };
}
