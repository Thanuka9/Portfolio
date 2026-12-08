import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata: Metadata = {
  ...pageMetadata("/projects", "AI & Data Science Projects", "Case studies in autonomous AI agents, predictive analytics, healthcare RCM automation, voice AI and enterprise software."),
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
