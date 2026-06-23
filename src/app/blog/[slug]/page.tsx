import { notFound } from "next/navigation";
import { getPost } from "../_lib/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <p className="mb-2 text-sm text-zinc-500 dark:text-zinc-400">
        blog /{" "}
        <span className="font-mono text-zinc-700 dark:text-zinc-300">{slug}</span>
      </p>
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
        {post.title}
      </h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">{post.excerpt}</p>
    </main>
  );
}
