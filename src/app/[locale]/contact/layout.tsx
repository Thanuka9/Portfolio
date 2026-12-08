import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata: Metadata = {
  ...pageMetadata("/contact", "Contact & Consultation", "Contact Thanuka Ellepola to discuss AI integration, data strategy, full-stack engineering or enterprise architecture."),
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
