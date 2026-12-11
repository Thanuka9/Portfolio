import { ExpertisePage, expertiseMetadata } from '@/components/expertise-page';

export const metadata = expertiseMetadata('ai-architect');

export default function Page() {
  return <ExpertisePage slug="ai-architect" />;
}
