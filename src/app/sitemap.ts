import { MetadataRoute } from 'next';

import { BLOG_SLUGS } from '@/lib/public-article-slugs';
import { PUBLIC_PROJECTS } from '@/lib/public-projects';
import { EXPERTISE } from '@/lib/public-expertise';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://thanukaellepola.com';

  const pages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/en`,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/en/about`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/experience`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/projects`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/en/skills`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/services`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/labs`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/blog`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/en/education`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/en/contact`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/en/terms`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const blogArticles: MetadataRoute.Sitemap = BLOG_SLUGS.map((slug) => ({
    url: `${baseUrl}/en/blog/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const projectPages: MetadataRoute.Sitemap = PUBLIC_PROJECTS.map(({ slug }) => ({
    url: `${baseUrl}/en/projects/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const expertisePages: MetadataRoute.Sitemap = EXPERTISE.map(({ slug }) => ({
    url: `${baseUrl}/en/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...pages, ...blogArticles, ...projectPages, ...expertisePages];
}
