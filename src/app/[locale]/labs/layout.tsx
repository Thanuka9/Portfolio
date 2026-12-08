import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata: Metadata = {
  ...pageMetadata("/labs", "AI Labs & Interactive Simulations", "Explore interactive retrieval-augmented generation and predictive analytics simulations in Thanuka Ellepola’s AI Labs."),
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
