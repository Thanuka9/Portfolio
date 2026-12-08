import type { Metadata } from 'next';
import HomeContent from './home-content';
import { pageMetadata, siteUrl } from '@/lib/page-metadata';

export const metadata: Metadata = {
  ...pageMetadata('', 'AI Architect, Data Scientist & Full-Stack Engineer in Sri Lanka', 'Thanuka Ellepola builds AI systems, predictive analytics, and enterprise software in Sri Lanka. Explore professional experience, projects and technical articles.'),
  title: { absolute: 'Thanuka Ellepola | AI Architect, Data Scientist & Full-Stack Engineer in Sri Lanka' },
};

export default function HomePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': siteUrl + '/en#profile',
    url: siteUrl + '/en',
    mainEntity: { '@id': siteUrl + '/en#person' },
    inLanguage: 'en',
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <HomeContent />
  </>;
}
