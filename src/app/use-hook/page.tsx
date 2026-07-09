import { Suspense } from "react";
import UserCard from "./_components/UserCard";
import PostList from "./_components/PostList";
import ThemeDemo from "./_components/ThemeDemo";
import { fetchUser, fetchPosts } from "./_lib/api";

function CardSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="h-4 w-32 rounded bg-zinc-200 dark:bg-zinc-700" />
          <div className="h-3 w-20 rounded bg-zinc-100 dark:bg-zinc-800" />
          <div className="h-3 w-40 rounded bg-zinc-100 dark:bg-zinc-800" />
        </div>
        <div className="space-y-1 text-right">
          <div className="h-3 w-24 rounded bg-zinc-200 dark:bg-zinc-700" />
          <div className="h-3 w-32 rounded bg-zinc-100 dark:bg-zinc-800" />
        </div>
      </div>
    </div>
  );
}

function ListSkeleton() {
  return (
    <div className="animate-pulse space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
        >
          <div className="mb-2 h-3 w-12 rounded bg-zinc-100 dark:bg-zinc-800" />
          <div className="h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-700" />
          <div className="mt-2 h-3 w-full rounded bg-zinc-100 dark:bg-zinc-800" />
          <div className="mt-1 h-3 w-5/6 rounded bg-zinc-100 dark:bg-zinc-800" />
        </div>
      ))}
    </div>
  );
}

export default function UseHookPage() {
  // Promises are started here on the server — NOT awaited.
  // Passing them as props means fetching begins before any client JS loads,
  // eliminating the client-side waterfall entirely.
  const userPromise = fetchUser(1);
  const postsPromise = fetchPosts(5);

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        React <code className="font-mono text-xl">use()</code>
      </h1>
      <p className="mb-10 text-sm text-zinc-500 dark:text-zinc-400">
        Two patterns from React 19:{" "}
        <strong className="text-zinc-700 dark:text-zinc-300">
          use(Promise)
        </strong>{" "}
        — unwrap async data in a Client Component without making it async;{" "}
        <strong className="text-zinc-700 dark:text-zinc-300">
          use(Context)
        </strong>{" "}
        — read context conditionally (impossible with{" "}
        <code className="rounded bg-zinc-100 px-1 font-mono dark:bg-zinc-800">
          useContext
        </code>
        ).
      </p>

      {/* ── use(Promise) — single object ─────────────────────── */}
      <section className="mb-10">
        <h2 className="mb-1 text-xs font-semibold uppercase tracking-widest text-zinc-400">
          use(Promise) — object
        </h2>
        <p className="mb-3 text-xs text-zinc-400">
          Fetching{" "}
          <code className="font-mono">
            jsonplaceholder.typicode.com/users/1
          </code>
        </p>
        <Suspense fallback={<CardSkeleton />}>
          <UserCard userPromise={userPromise} />
        </Suspense>
      </section>

      {/* ── use(Promise) — array + lazy comments ─────────────── */}
      <section className="mb-10">
        <h2 className="mb-1 text-xs font-semibold uppercase tracking-widest text-zinc-400">
          use(Promise) — array + on-demand nested fetch
        </h2>
        <p className="mb-3 text-xs text-zinc-400">
          Fetching{" "}
          <code className="font-mono">
            jsonplaceholder.typicode.com/posts?_limit=5
          </code>
          . Click <em>Show comments</em> on any post to trigger a second{" "}
          <code className="font-mono">use()</code> call for that post's
          comments.
        </p>
        <Suspense fallback={<ListSkeleton />}>
          <PostList postsPromise={postsPromise} />
        </Suspense>
      </section>

      {/* ── use(Context) — conditional ───────────────────────── */}
      <section>
        <h2 className="mb-1 text-xs font-semibold uppercase tracking-widest text-zinc-400">
          use(Context) — conditional read
        </h2>
        <p className="mb-3 text-xs text-zinc-400">
          Hide the box — the{" "}
          <code className="font-mono">use(ThemeContext)</code> call is inside an{" "}
          <code className="font-mono">if</code> block and is skipped entirely.
        </p>
        <ThemeDemo />
      </section>
    </main>
  );
}
