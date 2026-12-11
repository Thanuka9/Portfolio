import type { Expertise } from '@/lib/public-expertise';
import { EXPERTISE } from '@/lib/public-expertise';
import { PUBLIC_PROJECTS } from '@/lib/public-projects';
import { pageMetadata, siteUrl } from '@/lib/page-metadata';
import { Link } from '@/i18n/routing';
import { getTranslations } from 'next-intl/server';

export function expertiseMetadata(slug: string) {
  const role = EXPERTISE.find((item) => item.slug === slug)!;
  return pageMetadata('/' + role.slug, role.title, role.description);
}

export async function ExpertisePage({ slug }: { slug: string }) {
  const role = EXPERTISE.find((item) => item.slug === slug)!;
  const t = await getTranslations({ locale: 'en', namespace: 'CaseStudies' });
  const url = siteUrl + '/en/' + slug;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url + '#page',
    url,
    name: role.title + ' | Thanuka Ellepola',
    description: role.description,
    about: { '@id': siteUrl + '/en#person' },
    isPartOf: { '@id': siteUrl + '/en#website' },
    inLanguage: 'en',
    mentions: role.projects.map(project => ({ '@id': siteUrl + '/en/projects/' + project.slug + '#case-study' })),
  };
  return (
    <article className="space-y-12 py-12 lg:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary">Home</Link> / <Link href="/about" className="hover:text-primary">About</Link> / <span aria-current="page">{role.label}</span>
      </nav>
      <header className="glass-panel rounded-[2.5rem] p-8 md:p-12 space-y-5">
        <p className="uppercase tracking-widest text-xs font-black text-primary">Professional expertise · Thanuka Ellepola</p>
        <h1 className="text-4xl md:text-6xl font-black font-headline tracking-tighter">{role.title}</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">{role.intro}</p>
        <p className="leading-relaxed text-muted-foreground">{role.focus}</p>
        <Link href="/about" className="inline-block font-bold text-primary hover:underline">Professional biography and background</Link>
      </header>
      <section className="space-y-6">
        <h2 className="text-3xl font-black font-headline">Technical focus</h2>
        {role.sections.map(section => (
          <div key={section.heading} className="glass-panel rounded-3xl p-8 space-y-3">
            <h3 className="text-xl font-bold">{section.heading}</h3>
            <p className="leading-relaxed text-muted-foreground">{section.body}</p>
          </div>
        ))}
      </section>
      <section className="space-y-6">
        <h2 className="text-3xl font-black font-headline">Selected project evidence</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {role.projects.map(ref => {
            const project = PUBLIC_PROJECTS.find(item => item.slug === ref.slug)!;
            return (
              <div key={ref.slug} className="glass-panel rounded-3xl p-6 space-y-3">
                <h3 className="text-xl font-bold"><Link href={'/projects/' + ref.slug} className="hover:text-primary">{t(project.key + '.title')}</Link></h3>
                <p className="text-muted-foreground">{ref.why}</p>
                <div className="flex flex-wrap gap-4 text-primary font-bold text-sm">
                  <Link href={'/projects/' + ref.slug}>Read case study</Link>
                  {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">Source repository</a>}
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="glass-panel rounded-3xl p-8 space-y-4">
        <h2 className="text-2xl font-black font-headline">Tools and methods</h2>
        <ul className="flex flex-wrap gap-3">{role.skills.map(skill => <li key={skill} className="rounded-xl border border-primary/20 px-4 py-2 text-sm">{skill}</li>)}</ul>
      </section>
      <section className="space-y-5">
        <h2 className="text-2xl font-black font-headline">Technical articles</h2>
        <ul className="space-y-3">{role.articles.map(article => <li key={article.slug}><Link href={'/blog/' + article.slug} className="block glass-panel rounded-xl p-4 hover:text-primary font-medium">{article.title}</Link></li>)}</ul>
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-black font-headline">Related areas of expertise</h2>
        <ul className="flex flex-wrap gap-4">{EXPERTISE.filter(item => item.slug !== slug).map(item => <li key={item.slug}><Link href={'/' + item.slug} className="text-primary font-bold hover:underline">{item.label}</Link></li>)}</ul>
        <p className="text-sm text-muted-foreground">The projects described here are public portfolio work, separate from current employment.</p>
        <Link href="/contact" className="inline-block text-primary font-bold hover:underline">Contact Thanuka Ellepola</Link>
      </section>
    </article>
  );
}

export function ExpertiseLinks() {
  return (
    <section aria-labelledby="professional-expertise-heading" className="space-y-6 py-10">
      <h2 id="professional-expertise-heading" className="text-3xl font-black font-headline tracking-tight">Professional expertise</h2>
      <p className="text-muted-foreground">Explore my engineering and data science work through selected projects and technical articles.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {EXPERTISE.map(role => <Link key={role.slug} href={'/' + role.slug} className="glass-panel rounded-3xl p-6 space-y-2 hover:border-primary/50 transition-colors"><h3 className="text-xl font-bold text-primary">{role.label}</h3><p className="text-muted-foreground text-sm">{role.description}</p></Link>)}
      </div>
    </section>
  );
}
