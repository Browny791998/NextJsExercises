import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "../data";

type Props = {
  params: Promise<{ slug: string }>;
};

// Dynamic metadata: computed per-request from route params (and normally
// a real data fetch). Runs on the server before the page renders.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    // Merges with (and overrides) the root layout's `metadata.openGraph`.
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

// Pre-render known slugs at build time; still works for unknown slugs
// via on-demand generateMetadata + rendering.
export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-semibold">{post.title}</h1>
      <p className="mt-2 text-sm text-zinc-500">{post.publishedAt}</p>
      <p className="mt-6 text-lg text-zinc-700 dark:text-zinc-300">
        {post.excerpt}
      </p>
    </article>
  );
}
