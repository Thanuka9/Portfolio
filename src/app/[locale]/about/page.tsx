import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight, Github, Linkedin } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { ExpertiseLinks } from '@/components/expertise-page';
import { pageMetadata, siteUrl } from '@/lib/page-metadata';

export const metadata: Metadata = pageMetadata(
  '/about',
  'About Thanuka Ellepola',
  'Meet Thanuka Ellepola, a Sri Lanka-based data scientist, AI engineer and full-stack developer. Explore his professional background, technical expertise and public projects.'
);

export default function AboutPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': siteUrl + '/en/about#page',
    url: siteUrl + '/en/about',
    name: 'About Thanuka Ellepola',
    mainEntity: { '@id': siteUrl + '/en#person' },
    isPartOf: { '@id': siteUrl + '/en#website' },
    inLanguage: 'en',
  };
  const sections = [
    { href: '/experience', title: 'Professional experience', description: 'Explore formal career history and professional experience.' },
    { href: '/projects', title: 'Public projects', description: 'Case studies in autonomous agents, predictive modeling and enterprise software.' },
    { href: '/skills', title: 'Technical expertise', description: 'AI engineering, data science, machine learning, software engineering and certifications.' },
    { href: '/education', title: 'Education', description: 'Academic background and technical education.' },
    { href: '/blog', title: 'Articles and insights', description: 'Technical writing on AI systems, data science and engineering.' },
    { href: '/contact', title: 'Contact', description: 'Get in touch about professional collaboration.' },
  ] as const;
  return (
    <div className="space-y-16 py-12 lg:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <header className="glass-panel rounded-[2.5rem] p-8 md:p-12 space-y-8">
        <Image src="/Profile.png" alt="Thanuka Ellepola" width={140} height={140} className="rounded-3xl object-cover border-2 border-primary/20" />
        <div className="space-y-4">
          <p className="text-primary uppercase tracking-widest text-xs font-black">Professional biography</p>
          <h1 className="text-4xl md:text-6xl font-black font-headline tracking-tighter">About Thanuka Ellepola</h1>
          <p className="text-xl font-bold text-primary">AI Engineer · Data Scientist · Full-Stack Developer</p>
          <p className="text-lg leading-relaxed text-muted-foreground">Thanuka Ellepola is a technology professional based in Sri Lanka, currently working as a Data Scientist at the Central Bank of Sri Lanka. His professional background includes healthcare and enterprise technology.</p>
          <p className="text-lg leading-relaxed text-muted-foreground">His public portfolio demonstrates independent work in autonomous AI agents, retrieval-augmented generation, predictive analytics and full-stack software engineering. These projects and technical articles are separate from his current employment.</p>
        </div>
        <div className="flex flex-wrap gap-6">
          <a href="https://github.com/Thanuka9" rel="noopener noreferrer" target="_blank" className="inline-flex items-center gap-2 font-bold text-primary hover:underline"><Github size={20} aria-hidden="true" /> GitHub</a>
          <a href="https://www.linkedin.com/in/thanuka-ellepola-a559b01aa/" rel="noopener noreferrer" target="_blank" className="inline-flex items-center gap-2 font-bold text-primary hover:underline"><Linkedin size={20} aria-hidden="true" /> LinkedIn</a>
        </div>
      </header>
      <section aria-labelledby="explore-heading" className="space-y-6">
        <h2 id="explore-heading" className="text-3xl font-headline font-black tracking-tight">Explore the portfolio</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {sections.map(section => (
            <Link key={section.href} href={section.href} className="glass-panel rounded-3xl p-8 space-y-3 hover:border-primary/50 transition-colors group">
              <h3 className="text-xl font-bold flex items-center gap-2">{section.title}<ArrowRight size={18} aria-hidden="true" className="text-primary group-hover:translate-x-1 transition-transform" /></h3>
              <p className="text-muted-foreground leading-relaxed">{section.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <ExpertiseLinks />
    </div>
  );
}
