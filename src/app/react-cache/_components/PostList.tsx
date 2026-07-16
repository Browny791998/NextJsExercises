import { getUser, getPosts, computeStats } from "../_lib/data";

// Also calls getUser(userId) — but cache() deduplicates it.
// No second fetch fires; the memo table returns the same Promise.
export default async function PostList({ userId }: { userId: number }) {
  const [user, posts] = await Promise.all([getUser(userId), getPosts(userId)]);
  const stats = computeStats(posts);

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
      <p className="text-xs font-medium uppercase tracking-wide text-zinc-400 mb-3">
        PostList — also calls <code className="font-mono">getUser({userId})</code>{" "}
        <span className="text-emerald-500">(served from cache, no 2nd fetch)</span>
      </p>

      <div className="flex gap-3 mb-4 flex-wrap">
        {[
          { label: "posts", value: stats.total },
          { label: "total words", value: stats.wordCount },
          { label: "avg words/post", value: stats.avgWords },
        ].map(({ label, value }) => (
          <span
            key={label}
            className="rounded-full border border-zinc-200 px-3 py-0.5 text-xs text-zinc-500 dark:border-zinc-700"
          >
            <span className="font-mono font-medium">{label}</span>: {value}
          </span>
        ))}
      </div>

      <ul className="space-y-2">
        {posts.map((post) => (
          <li key={post.id} className="rounded-lg bg-zinc-50 px-4 py-2.5 dark:bg-zinc-900">
            <p className="text-sm font-medium text-zinc-800 capitalize dark:text-zinc-200">
              {post.title}
            </p>
            <p className="mt-0.5 text-xs text-zinc-500 line-clamp-1">{post.body}</p>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-xs text-zinc-400">
        Posts for <strong className="text-zinc-600 dark:text-zinc-300">{user.company.name}</strong> ·{" "}
        {user.address.city}
      </p>
    </div>
  );
}
