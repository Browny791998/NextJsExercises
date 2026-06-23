import { posts } from "./_lib/data";
import Post from "./_components/Post";

export default function BlogIndex() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Blog</h1>
      <div className="mt-8">
        {posts.map((post) => (
          <Post key={post.slug} {...post} />
        ))}
      </div>
    </main>
  );
}
