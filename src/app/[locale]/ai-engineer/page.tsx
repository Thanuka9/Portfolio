import { ExpertisePage, expertiseMetadata } from '@/components/expertise-page';

export const metadata = expertiseMetadata('ai-engineer');

export default function Page() {
  return <ExpertisePage slug="ai-engineer" />;
}
