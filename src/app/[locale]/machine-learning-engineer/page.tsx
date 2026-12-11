import { ExpertisePage, expertiseMetadata } from '@/components/expertise-page';

export const metadata = expertiseMetadata('machine-learning-engineer');

export default function Page() {
  return <ExpertisePage slug="machine-learning-engineer" />;
}
