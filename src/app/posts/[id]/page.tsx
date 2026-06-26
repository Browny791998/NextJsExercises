import { notFound } from "next/navigation";
import Link from "next/link";
import { getPost } from "../../feed/_lib/posts";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function PostPage({ params }: Props) {
  const { id } = await params;
  const post = getPost(id);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <Link
        href="/feed"
        className="mb-6 inline-flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 transition-colors"
      >
        ← Back to feed
      </Link>

      <article className="overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        {/* Banner with gradient */}
        <div className={`h-48 bg-gradient-to-br ${post.bgColor} p-8 flex flex-col justify-end`}>
          <span className="inline-block self-start rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white uppercase tracking-wider">
            {post.category}
          </span>
          <h1 className="mt-4 text-2xl font-bold text-white md:text-3xl leading-tight">
            {post.title}
          </h1>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="mb-6 flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              By {post.author}
            </span>
            <span className="text-sm text-zinc-400 dark:text-zinc-500">
              {post.date}
            </span>
          </div>

          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            {post.content}
          </p>

          <div className="mt-8 border-t border-zinc-100 pt-6 dark:border-zinc-800 text-center">
            <span className="inline-block text-xs font-mono text-zinc-400">
              Standalone Full Page View — `/posts/{post.id}`
            </span>
          </div>
        </div>
      </article>
    </main>
  );
}
