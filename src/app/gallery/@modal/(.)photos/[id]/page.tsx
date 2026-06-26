import { notFound } from "next/navigation";
import Modal from "../../../_components/Modal";
import { getPhoto } from "../../../_lib/photos";

type Props = {
  params: Promise<{ id: string }>;
};

// Activated only when navigating client-side from /gallery to /gallery/photos/:id.
// Direct URL access bypasses this and renders gallery/photos/[id]/page.tsx instead.
export default async function PhotoModal({ params }: Props) {
  const { id } = await params;
  const photo = getPhoto(id);

  if (!photo) notFound();

  return (
    <Modal>
      <div
        className={`${photo.color} flex h-56 items-center justify-center rounded-xl`}
      >
        <span className="text-xl font-semibold text-zinc-700">{photo.label}</span>
      </div>
      <div className="mt-4 text-center">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Intercepted — gallery is still mounted behind this overlay.
        </p>
        <a
          href={`/gallery/photos/${id}`}
          className="mt-1 inline-block text-sm font-medium text-zinc-900 underline dark:text-zinc-50"
        >
          Open full page →
        </a>
      </div>
    </Modal>
  );
}
