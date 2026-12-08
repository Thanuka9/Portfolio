import type { ReactNode } from 'react';
import { pageMetadata } from '@/lib/page-metadata';
export const metadata = pageMetadata('/terms', 'Terms & Conditions', 'Permitted use, intellectual property, disclaimers and terms for Thanuka Ellepola’s portfolio.');
export default function TermsLayout({ children }: { children: ReactNode }) { return <>{children}</>; }
