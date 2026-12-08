import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata: Metadata = {
  ...pageMetadata("/experience", "Experience & Technical Expertise", "Professional experience of Thanuka Ellepola in data science, AI engineering, enterprise technology and digital transformation."),
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
