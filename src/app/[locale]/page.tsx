import type { Metadata } from 'next';
import HomeContent from './home-content';
import { pageMetadata, siteUrl } from '@/lib/page-metadata';

export const metadata: Metadata = {
  ...pageMetadata('', 'Official Portfolio – AI Engineer & Data Scientist', 'Official portfolio of Thanuka Ellepola (Thanuka), an AI engineer, data scientist and full-stack developer in Sri Lanka. Explore projects, professional experience and technical articles.'),
  title: { absolute: 'Thanuka Ellepola | Official Portfolio – AI Engineer & Data Scientist' },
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
  </>;
}
