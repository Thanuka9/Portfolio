import type { Metadata } from 'next';
import HomeContent from './home-content';
import { ExpertiseLinks } from '@/components/expertise-page';
import { pageMetadata, siteUrl } from '@/lib/page-metadata';

export const metadata: Metadata = {
  ...pageMetadata('', 'AI Engineer & Data Scientist in Sri Lanka', 'Thanuka Ellepola is an AI engineer and data scientist in Sri Lanka. Explore agentic AI, machine learning, predictive analytics and full-stack projects.'),
};

export default function HomePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': siteUrl + '/en#profile',
    url: siteUrl + '/en',
    name: 'Thanuka Ellepola – Official Portfolio',
    mainEntity: { '@id': siteUrl + '/en#person' },
    isPartOf: { '@id': siteUrl + '/en#website' },
    inLanguage: 'en',
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <HomeContent />
    <ExpertiseLinks />
  </>;
}
