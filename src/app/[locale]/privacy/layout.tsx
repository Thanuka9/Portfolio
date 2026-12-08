import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata: Metadata = {
  ...pageMetadata("/privacy", "Privacy Policy", "How personal information is collected, used and protected on Thanuka Ellepola’s portfolio."),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
