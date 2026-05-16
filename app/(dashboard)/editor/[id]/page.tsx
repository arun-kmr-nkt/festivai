import CanvasEditor from '@/components/editor/CanvasEditor';

export const metadata = { title: 'Editor — FestivaAI' };

export default async function EditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CanvasEditor projectId={id} />;
}
