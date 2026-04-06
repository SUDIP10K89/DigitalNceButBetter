import SemesterPageClient from './SemesterPageClient';

export default async function SemesterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <SemesterPageClient id={id} />;
}
