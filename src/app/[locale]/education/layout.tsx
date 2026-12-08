import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata: Metadata = {
  ...pageMetadata("/education", "Education & Academic Background", "Academic background and technical education of Thanuka Ellepola in data science and engineering."),
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
