import type { Metadata } from 'next';

export const siteUrl = 'https://thanukaellepola.com';

export function pageMetadata(path: string, title: string, description: string, type: 'website' | 'article' = 'website'): Metadata {
  const url = `${siteUrl}/en${path}`;
  const includesName = /thanuka ellepola/i.test(title);
  const fullTitle = includesName ? title : `${title} | Thanuka Ellepola`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle, description, url, type,
      siteName: 'Thanuka Ellepola',
      locale: 'en_US',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Thanuka Ellepola Portfolio' }],
    },
    twitter: {
      card: 'summary_large_image', title: fullTitle, description,
      images: ['/twitter-image.png'],
    },
  };
}
