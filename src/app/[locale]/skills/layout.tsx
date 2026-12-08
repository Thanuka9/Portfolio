import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata: Metadata = {
  ...pageMetadata("/skills", "Skills & Certifications", "Technical competencies in autonomous AI systems, predictive modeling, machine learning, full-stack architecture and data engineering."),
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
