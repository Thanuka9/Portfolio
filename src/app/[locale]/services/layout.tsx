import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata: Metadata = {
  ...pageMetadata("/services", "AI Engineering & Consulting Services", "AI engineering and full-stack services: autonomous agents, RAG pipelines, predictive analytics and enterprise architecture."),
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
