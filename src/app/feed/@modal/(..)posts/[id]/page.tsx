import { notFound } from "next/navigation";
import Modal from "../../../../gallery/_components/Modal";
import { getPost } from "../../../_lib/posts";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function PostModal({ params }: Props) {
  const { id } = await params;
  const post = getPost(id);

  if (!post) {
    notFound();
  }

  return (
    <Modal>
      {/* Banner with gradient */}
      <div className={`-mx-6 -mt-6 h-36 bg-gradient-to-br ${post.bgColor} p-6 flex flex-col justify-end rounded-t-2xl`}>
        <span className="inline-block self-start rounded-full bg-white/20 backdrop-blur-md px-2 py-0.5 text-[10px] font-semibold text-white uppercase tracking-wider">
          {post.category}
        </span>
        <h2 className="mt-2 text-lg font-bold text-white leading-tight">
          {post.title}
        </h2>
      </div>

      {/* Content */}
      <div className="mt-4">
        <div className="mb-4 flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
          <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            By {post.author}
          </span>
          <span className="text-xs text-zinc-400">
            {post.date}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          {post.content}
        </p>

        <div className="mt-6 flex flex-col items-center gap-2 border-t border-zinc-100 pt-4 dark:border-zinc-800">
          <p className="text-xs text-zinc-400">
            Intercepted — feed remains visible behind this modal.
          </p>
          <a
            href={`/posts/${id}`}
            className="text-xs font-semibold text-zinc-900 underline hover:text-zinc-700 dark:text-zinc-50 dark:hover:text-zinc-300"
          >
            Open full page →
          </a>
        </div>
      </div>
    </Modal>
  );
}
