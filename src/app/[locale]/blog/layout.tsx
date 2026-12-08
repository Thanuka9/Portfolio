import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata: Metadata = {
  ...pageMetadata("/blog", "Articles & Insights", "Technical articles and engineering insights on autonomous AI agents, RAG architectures, machine learning and predictive analytics."),
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
