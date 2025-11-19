import { notFound } from 'next/navigation';
import { modules } from '@/data/modules';

export default function ModulePage({ params }: { params: { slug: string } }) {
  const mod = modules.find(m => m.slug === params.slug);
  if (!mod) return notFound();
  return (
    <article>
      <h1 style={{ marginBottom: 8 }}>{mod.title}</h1>
      <p className="tag">{mod.summary}</p>
      <div className="section">{mod.content}</div>
    </article>
  );
}
