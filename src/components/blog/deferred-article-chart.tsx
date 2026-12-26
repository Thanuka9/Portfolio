'use client';

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { BarChart3, Info } from 'lucide-react';
import type { ArticleChartSpec } from './article-chart';
import { GlobalErrorBoundary } from '@/components/error-boundary';

// The article and its numeric evidence render on the server. The chart library
// is requested only when a reader approaches a chart on the page.
const ArticlePlot = lazy(() => import('./article-chart').then((module) => ({ default: module.ArticlePlot })));

function ChartData({ spec }: { spec: ArticleChartSpec }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs tabular-nums">
        <caption className="sr-only">{spec.title} — chart data</caption>
        <thead><tr className="border-b border-primary/20">
          <th scope="col" className="p-2">Category</th>
          {spec.series.map((series) => <th scope="col" key={series.key} className="p-2">{series.label}</th>)}
        </tr></thead>
        <tbody>
          {spec.data.map((row, index) => (
            <tr className="border-b border-primary/10" key={index}>
              <th scope="row" className="p-2 font-medium">{row[spec.xKey]}</th>
              {spec.series.map((series) => <td key={series.key} className="p-2">{row[series.key] ?? '—'}{spec.unit ?? ''}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DeferredArticleChart({ spec }: { spec: ArticleChartSpec }) {
  const container = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const target = container.current;
    if (!target) return;
    if (!('IntersectionObserver' in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: '300px' });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  const fallback = <div className="overflow-auto" style={{ height: spec.height ?? 300 }}><ChartData spec={spec} /></div>;

  return (
    <figure ref={container} className="my-8 rounded-[2rem] glass-panel border-primary/10 p-6 lg:p-8 space-y-6 overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center text-primary shrink-0"><BarChart3 size={17} /></div>
          <h3 className="text-sm lg:text-base font-black tracking-tight text-foreground leading-snug">{spec.title}</h3>
        </div>
        {spec.illustrative && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[10px] font-black uppercase tracking-wider shrink-0"><Info size={10} /> Illustrative</span>}
      </div>
      {near ? <GlobalErrorBoundary fallback={fallback}><Suspense fallback={fallback}><ArticlePlot spec={spec} /></Suspense></GlobalErrorBoundary> : fallback}
      <details className="text-xs text-muted-foreground">
        <summary className="cursor-pointer font-bold">View chart data</summary>
        <ChartData spec={spec} />
      </details>
      {(spec.caption || spec.source) && <figcaption className="space-y-2 pt-2 border-t border-primary/5">
        {spec.caption && <p className="text-xs text-muted-foreground font-medium leading-relaxed">{spec.caption}</p>}
        {spec.source && <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">Source — {spec.source}</p>}
      </figcaption>}
    </figure>
  );
}
