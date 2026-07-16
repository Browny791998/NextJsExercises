import { cacheLife, cacheTag } from "next/cache";
import { getPosts } from "../_lib/data";

// ── UI-level caching ──────────────────────────────────────────────────────────
// 'use cache' can be placed at the top of a Server Component function body.
// The entire rendered output is cached — React skips re-running the component.
// cacheTag here lets the page invalidate the whole UI block with one tag.
export default async function CachedPostList() {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts-ui"); // separate tag from the data tag — can invalidate independently

  console.log("[ui] rendering CachedPostList");

  // getPosts() is also 'use cache' — nested cache calls are fine.
  // The inner cache entry has its own TTL and tags.
  const posts = await getPosts();

  // Stamp when this render was cached — stays the same across requests until invalidated
  const renderedAt = new Date().toLocaleTimeString("en-US", { hour12: false });

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-3 flex items-center justify-between flex-wrap gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
          UI-level cache — <code className="font-mono">CachedPostList</code>
        </p>
        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-mono text-blue-600 dark:bg-blue-950 dark:text-blue-300">
          cached at {renderedAt}
        </span>
      </div>
      <ul className="space-y-2">
        {posts.map((post) => (
          <li
            key={post.id}
            className="rounded-lg bg-zinc-50 px-4 py-2.5 dark:bg-zinc-900"
          >
            <p className="text-sm font-medium capitalize text-zinc-800 dark:text-zinc-200">
              {post.title}
            </p>
            <p className="mt-0.5 text-xs text-zinc-500 line-clamp-1">{post.body}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-zinc-400">
        Reload the page — this timestamp stays fixed until you invalidate the cache.
      </p>
    </div>
  );
}
