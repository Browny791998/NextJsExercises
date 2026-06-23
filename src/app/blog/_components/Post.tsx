import type { Post as PostType } from "../_lib/data";

type Props = Pick<PostType, "title" | "slug" | "excerpt">;

export default function Post({ title, slug, excerpt }: Props) {
  return (
    <article className="border-b border-zinc-200 py-6 last:border-0 dark:border-zinc-800">
      <a href={`/blog/${slug}`} className="group">
        <h2 className="text-xl font-semibold text-zinc-900 transition-colors group-hover:text-zinc-600 dark:text-zinc-50 dark:group-hover:text-zinc-300">
          {title}
        </h2>
        <p className="mt-1 text-zinc-500 dark:text-zinc-400">{excerpt}</p>
      </a>
    </article>
  );
}
