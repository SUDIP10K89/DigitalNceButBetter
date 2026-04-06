import SubjectPageClient from './SubjectPageClient';

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ id: string; subjectSlug: string }>;
}) {
  const { id, subjectSlug } = await params;
  return <SubjectPageClient id={id} subjectSlug={subjectSlug} />;
}
