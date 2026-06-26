import { notFound } from "next/navigation";
import { getPhoto } from "../../_lib/photos";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function PhotoPage({ params }: Props) {
  const { id } = await params;
  const photo = getPhoto(id);

  if (!photo) notFound();

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <a
        href="/gallery"
        className="mb-6 inline-block text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
      >
        ← Back to gallery
      </a>
      <div
        className={`${photo.color} flex h-80 items-center justify-center rounded-2xl`}
      >
        <span className="text-2xl font-semibold text-zinc-700">
          {photo.label}
        </span>
      </div>
      <p className="mt-4 text-center text-xs text-zinc-400">
        Full-page view (no interception) —{" "}
        <code className="font-mono">/gallery/photos/{id}</code>
      </p>
    </main>
  );
}
