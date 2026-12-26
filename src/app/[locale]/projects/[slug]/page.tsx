import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { pageMetadata, siteUrl } from '@/lib/page-metadata';
import { PUBLIC_PROJECTS } from '@/lib/public-projects';
import { EXPERTISE } from '@/lib/public-expertise';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PUBLIC_PROJECTS.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props['params']) {
  const { locale, slug } = await params;
  const project = PUBLIC_PROJECTS.find((item) => item.slug === slug);
  if (!project || locale !== 'en') notFound();
  const t = await getTranslations({ locale, namespace: 'CaseStudies' });
  return { project, locale, title: t(project.key + '.title'), role: t(project.key + '.role'), summary: t(project.key + '.summary'), challenge: t(project.key + '.challenge'), solution: t(project.key + '.solution'), impact: t(project.key + '.impact') };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getProject(params);
  return pageMetadata('/projects/' + item.project.slug, item.title, item.summary);
}

export default async function ProjectDetailPage({ params }: Props) {
  const { project, locale, title, role, summary, challenge, solution, impact } = await getProject(params);
  setRequestLocale(locale);
  const url = siteUrl + '/en/projects/' + project.slug;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': url + '#case-study',
    url,
    name: title,
    description: summary,
    author: { '@id': siteUrl + '/en#person' },
    inLanguage: 'en',
    keywords: project.tags.join(', '),
    isPartOf: { '@id': siteUrl + '/en#website' },
  };
  const related = PUBLIC_PROJECTS.filter((item) => item.slug !== project.slug);
  const t = await getTranslations({ locale, namespace: 'CaseStudies' });

  return (
    <article className="space-y-12 py-12 lg:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary">Home</Link> / <Link href="/projects" className="hover:text-primary">Projects</Link> / <span aria-current="page">{title}</span>
      </nav>
      <header className="glass-panel rounded-[2.5rem] p-8 md:p-12 space-y-5">
        <p className="uppercase tracking-widest text-xs font-black text-primary">Project case study · Thanuka Ellepola</p>
        <h1 className="text-4xl md:text-6xl font-black font-headline tracking-tighter">{title}</h1>
        <p className="font-bold text-primary">{role}</p>
        <p className="text-lg text-muted-foreground leading-relaxed">{summary}</p>
      </header>
      <div className="grid gap-6">
        {[['The challenge', challenge], ['The solution', solution], ['Reported impact', impact]].map(([heading, body]) => (
          <section key={heading} className="glass-panel rounded-3xl p-8 space-y-4">
            <h2 className="text-2xl font-black font-headline">{heading}</h2>
            <p className="leading-relaxed text-muted-foreground">{body}</p>
          </section>
        ))}
        {project.slug === 'healthcare-payment-forecasting' && (
          <section className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-black font-headline">Predictive payment model results</h2>
            <p className="text-muted-foreground">The target was the fraction of an individual bill paid within 90 days. The table reports the chronological hold-out metrics from the original study, not future production performance.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left tabular-nums">
                <caption className="sr-only">Reported model comparison on the transaction-level target</caption>
                <thead><tr className="border-b border-primary/20"><th scope="col" className="py-3 pr-3">Model</th><th scope="col" className="py-3 pr-3">R²</th><th scope="col" className="py-3">MAE</th></tr></thead>
                <tbody>
                  {[
                    ['Linear Regression', '0.7409', '0.0060243'],
                    ['Decision Tree', '0.8929', '0.0019225'],
                    ['Random Forest', '0.9102', '0.0016033'],
                    ['Neural Network', '0.9191', '0.0037950'],
                  ].map(([model, r2, mae]) => (
                    <tr key={model} className="border-b border-primary/10"><th scope="row" className="py-3 pr-3 font-medium">{model}</th><td className="py-3 pr-3">{r2}</td><td className="py-3">{mae}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-muted-foreground">The neural network had the strongest fit; Random Forest had the lowest normalized absolute error. Separately, provider-level prediction achieved R² = 0.2934 and aggregate revenue forecasting R² = 0.1246. A proposed collections workflow would require prospective validation, point-in-time features, currency-denominated errors and a human review process. The underlying records are not publicly available.</p>
            <Link href="/blog/healthcare-rcm-payment-prediction" className="inline-block text-primary font-bold hover:underline">Read the complete machine learning study and validation limitations</Link>
          </section>
        )}
        <section className="glass-panel rounded-3xl p-8 space-y-4">
          <h2 className="text-2xl font-black font-headline">Technology stack</h2>
          <ul className="flex flex-wrap gap-3">{project.tags.map((tag) => <li key={tag} className="rounded-xl border border-primary/20 px-4 py-2 text-sm">{tag}</li>)}</ul>
          <div className="flex flex-wrap gap-5 text-primary font-bold">
            {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">Source repository</a>}
            {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">Project demo</a>}
          </div>
        </section>
      </div>
      {EXPERTISE.some(role => role.projects.some(ref => ref.slug === project.slug)) && (
        <section className="space-y-4">
          <h2 className="text-2xl font-black font-headline">Related professional expertise</h2>
          <ul className="flex flex-wrap gap-4">{EXPERTISE.filter(role => role.projects.some(ref => ref.slug === project.slug)).map(role => <li key={role.slug}><Link href={'/' + role.slug} className="text-primary font-bold hover:underline">{role.label}</Link></li>)}</ul>
        </section>
      )}
      <section className="space-y-4">
        <h2 className="text-2xl font-black font-headline">Explore other projects</h2>
        <ul className="grid gap-3 md:grid-cols-2">{related.map((item) => <li key={item.slug}><Link className="block glass-panel rounded-xl p-4 hover:text-primary" href={'/projects/' + item.slug}>{t(item.key + '.title')}</Link></li>)}</ul>
        <Link href="/projects" className="inline-block text-primary font-bold">Back to all projects</Link>
      </section>
    </article>
  );
}
