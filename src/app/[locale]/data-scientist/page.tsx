import { ExpertisePage, expertiseMetadata } from '@/components/expertise-page';

export const metadata = expertiseMetadata('data-scientist');

export default function Page() {
  return <ExpertisePage slug="data-scientist" />;
}
