import Link from "next/link";
import { photos } from "./_lib/photos";

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Gallery
      </h1>
      <p className="mb-8 text-sm text-zinc-500 dark:text-zinc-400">
        Click a photo to open it as a <strong>modal</strong> (intercepted
        route). Copy the URL and open it in a new tab to see the{" "}
        <strong>full-page</strong> version instead.
      </p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {photos.map((photo) => (
          <Link
            key={photo.id}
            href={`/gallery/photos/${photo.id}`}
            className="group overflow-hidden rounded-xl"
          >
            <div
              className={`${photo.color} flex h-40 items-center justify-center transition-opacity group-hover:opacity-75`}
            >
              <span className="text-sm font-medium text-zinc-700">
                {photo.label}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
