import React from 'react';
import type {Metadata} from 'next';
import { Inter, Outfit } from 'next/font/google';
import '../globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });


export const metadata: Metadata = {
  metadataBase: new URL('https://thanukaellepola.com'),
  title: {
    default: 'Thanuka Ellepola | AI Architect & Full-Stack Solutions',
    template: `%s | Thanuka Ellepola`,
  },
  description: 'AI architect and full-stack developer building practical intelligent systems. Currently working at the Central Bank of Sri Lanka.',
  keywords: ["AI Architect", "AI Engineer", "Full Stack Developer", "Autonomous Agents", "RAG Pipeline", "Generative AI", "Predictive Modeling", "Healthcare Analytics", "RCM Automation", "Technical Consultant", "Enterprise Architecture"],
  creator: 'Thanuka Ellepola',
  authors: [{ name: 'Thanuka Ellepola', url: 'https://thanukaellepola.com/en' }],
  verification: {
    google: 'ZQtbsNwZsL_u6jqqqC2oep-_N2sU-5RJ8IxgWrspGOI',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  openGraph: {
    title: 'Thanuka Ellepola | AI Architect & Full-Stack Solutions',
    description: 'Specialized AI Engineering and Full-Stack development for modern enterprises.',
    url: 'https://thanukaellepola.com/en',
    siteName: 'Thanuka Ellepola Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Thanuka Ellepola Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thanuka Ellepola | AI Architect',
    description: 'Transforming complex data into intelligent business assets.',
    images: ['/twitter-image.png'],
  }
};

const personSchema = {
  '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://thanukaellepola.com/en#person',
    name: 'Thanuka Ellepola',
    alternateName: 'Thanuka',
    givenName: 'Thanuka',
    familyName: 'Ellepola',
    image: 'https://thanukaellepola.com/Profile.png',
    description: 'AI architect and full-stack developer with experience building autonomous agent architectures, predictive systems, and scalable enterprise software. Currently working at the Central Bank of Sri Lanka.',
    url: 'https://thanukaellepola.com/en',
    jobTitle: 'Data Scientist',
    worksFor: [
      {
        '@type': 'Organization',
        name: 'Central Bank of Sri Lanka',
      },
    ],
    alumniOf: { '@type': 'EducationalOrganization', name: 'University of Colombo' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Colombo',
      addressCountry: 'LK',
    },
    sameAs: [
      'https://www.linkedin.com/in/thanuka-ellepola-a559b01aa/',
      'https://github.com/Thanuka9',
    ],
    knowsAbout: ["AI Engineering", "Generative AI", "Data Science", "Full Stack Development", "Predictive Analytics", "Healthcare Analytics", "Revenue Cycle Management", "Autonomous Agents", "Model Context Protocol", "Cloud Architecture"]
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Thanuka Ellepola',
  alternateName: 'Thanuka',
  url: 'https://thanukaellepola.com/en',
  '@id': 'https://thanukaellepola.com/en#website',
  inLanguage: 'en',
  publisher: { '@id': 'https://thanukaellepola.com/en#person' },
};




import { ClientOverlays } from '@/components/client-overlays';

import { GlobalErrorBoundary } from '@/components/error-boundary';
import { Suspense } from 'react';
import { PageShell } from '@/components/page-shell';

import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
      <head>
        <noscript><style>{'main [style*="opacity:0"], main [style*="opacity: 0"] { opacity: 1 !important; transform: none !important; } main .animate-reveal { animation: none !important; opacity: 1 !important; transform: none !important; }'}</style></noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, '\\u003c') }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, '\\u003c') }}
        />
      </head>
      <body className="font-sans antialiased selection:bg-primary/20 bg-background text-foreground min-h-screen relative overflow-x-hidden">
        <NextIntlClientProvider messages={messages}>
          {/* Optimized Background Layering */}
          <div className="fixed inset-0 bg-background -z-30 transition-colors duration-500" />
          <div className="fixed inset-0 mesh-gradient opacity-[var(--mesh-opacity)] pointer-events-none -z-20 transition-opacity duration-500" />
          <ClientOverlays />
          
          <GlobalErrorBoundary>
            <Suspense fallback={<div className="fixed inset-0 bg-[#060e20] z-[100] flex items-center justify-center text-primary font-black animate-pulse uppercase tracking-[0.5em] text-xs">Synchronizing Neural Interface...</div>}>
              <PageShell>
                {children}
              </PageShell>
            </Suspense>
          </GlobalErrorBoundary>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
