import { ExpertisePage, expertiseMetadata } from '@/components/expertise-page';

export const metadata = expertiseMetadata('full-stack-developer');

export default function Page() {
  return <ExpertisePage slug="full-stack-developer" />;
}
