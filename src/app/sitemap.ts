import { MetadataRoute } from 'next';

const BLOG_SLUGS = [
  'reviewradar-sentiment-ensemble-metrics',
  'job-hunter-autonomous-rag-agent',
  'revops-ai-multi-agent-rcm-auditing',
  'trainiq-multi-tenant-lms-local-ai',
  'monday-com-graphql-data-auditor',
  'agentic-commerce-model-context-protocol',
  'multitask-deep-learning-scene-emission',
  'statistical-rigor-before-machine-learning',
  'building-production-rag-pipelines-2026',
  'healthcare-rcm-payment-prediction',
  'autonomous-agents-vs-traditional-automation',
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://thanukaellepola.com';

  const pages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/en`,

      changeFrequency: 'weekly',
      priority: 1,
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

  return [...pages, ...blogArticles];
}
