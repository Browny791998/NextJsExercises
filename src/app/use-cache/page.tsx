import { Suspense } from "react";
import { getLatestPost, getUser } from "./_lib/data";
import CachedPostList from "./_components/CachedPostList";
import LiveClock from "./_components/LiveClock";
import InvalidateButtons from "./_components/InvalidateButtons";

function Section({
  title,
  tag,
  tagColor = "zinc",
  note,
  children,
}: {
  title: string;
  tag: string;
  tagColor?: "zinc" | "blue" | "emerald" | "amber" | "violet";
  note?: string;
  children: React.ReactNode;
}) {
  const colors = {
    zinc:   "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
    blue:   "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    emerald:"bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
    amber:  "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
    violet: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
  };
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{title}</h2>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-mono ${colors[tagColor]}`}>{tag}</span>
      </div>
      {note && <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{note}</p>}
      {children}
    </section>
  );
}

export default async function UseCachePage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12 space-y-12">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          <code className="font-mono">&apos;use cache&apos;</code> directive
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Next.js per-function and per-component caching. Requires{" "}
          <code className="font-mono">experimental.useCache: true</code> in{" "}
          <code className="font-mono">next.config.ts</code>.
        </p>
      </div>

      {/* ── 1. Data-level caching ───────────────────────────────────────────── */}
      <Section
        title="1 · Data-level caching"
        tag="'use cache' on async functions"
        tagColor="blue"
        note="Add 'use cache' inside any async function. Next.js caches the return value keyed by the function arguments. Each call with different args gets its own cache entry."
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* getUser — cacheLife('hours') */}
          <Suspense fallback={<div className="h-28 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800" />}>
            <UserCard userId={1} />
          </Suspense>
          {/* getLatestPost — custom cacheLife */}
          <Suspense fallback={<div className="h-28 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800" />}>
            <LatestPostCard />
          </Suspense>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900 space-y-1 text-zinc-600 dark:text-zinc-400">
          <p><span className="text-blue-500">export async function</span> <span className="text-emerald-600">getUser</span>(id: <span className="text-amber-500">number</span>) {"{"}</p>
          <p className="pl-4 text-zinc-400">&apos;use cache&apos;;</p>
          <p className="pl-4"><span className="text-blue-500">cacheLife</span>(<span className="text-emerald-600">&apos;hours&apos;</span>);      <span className="text-zinc-400">// stale 5min · revalidate 1hr · expire 1day</span></p>
          <p className="pl-4"><span className="text-blue-500">cacheTag</span>(<span className="text-emerald-600">&apos;users&apos;</span>, <span className="text-emerald-600">`user-{"${id}"}`</span>);</p>
          <p className="pl-4"><span className="text-blue-500">return</span> fetch(...);</p>
          <p>{"}"}</p>
        </div>
      </Section>

      {/* ── 2. UI-level caching ─────────────────────────────────────────────── */}
      <Section
        title="2 · UI-level caching"
        tag="'use cache' on a Server Component"
        tagColor="emerald"
        note="'use cache' at the top of a Server Component body caches the entire rendered output. The cached-at timestamp stays frozen across reloads — React never re-runs the function until invalidated."
      >
        <Suspense fallback={<div className="h-48 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800" />}>
          <CachedPostList />
        </Suspense>
      </Section>

      {/* ── 3. connection() — dynamic boundary ─────────────────────────────── */}
      <Section
        title="3 · connection() — dynamic boundary"
        tag="import { connection } from 'next/server'"
        tagColor="amber"
        note="connection() opts a component into dynamic (per-request) rendering. Use it for anything that must NOT be cached: request time, cookies, IP address. The cached components above and this component coexist on the same page."
      >
        <Suspense fallback={<div className="h-24 animate-pulse rounded-xl bg-amber-100 dark:bg-amber-900" />}>
          <LiveClock />
        </Suspense>
      </Section>

      {/* ── 4. Cache invalidation ───────────────────────────────────────────── */}
      <Section
        title="4 · Cache invalidation"
        tag="revalidateTag() in a Server Action"
        tagColor="violet"
        note='Server Actions call revalidateTag() to purge specific cache entries. After invalidation, the next request re-runs the cached functions and stores a fresh result.'
      >
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950 space-y-4">
          <div className="font-mono text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
            <p><span className="text-zinc-400">&apos;use server&apos;;</span></p>
            <p><span className="text-blue-500">export async function</span> <span className="text-emerald-600">invalidatePosts</span>() {"{"}</p>
            <p className="pl-4"><span className="text-blue-500">revalidateTag</span>(<span className="text-emerald-600">&apos;posts&apos;</span>);</p>
            <p>{"}"}</p>
          </div>
          <InvalidateButtons />
          <p className="text-xs text-zinc-400">
            After clicking, the page refreshes. The <strong>cached-at</strong> timestamp in the post list updates — that component re-ran.
          </p>
        </div>
      </Section>

      {/* ── 5. cacheLife profiles reference ────────────────────────────────── */}
      <Section
        title="5 · cacheLife profiles"
        tag="built-in profiles"
        tagColor="zinc"
      >
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-left text-zinc-400 border-b border-zinc-200 dark:border-zinc-800">
                <th className="pb-2 font-mono font-normal pr-4">profile</th>
                <th className="pb-2 font-normal pr-4">stale</th>
                <th className="pb-2 font-normal pr-4">revalidate</th>
                <th className="pb-2 font-normal">expire</th>
              </tr>
            </thead>
            <tbody className="text-zinc-600 dark:text-zinc-400">
              {[
                ["seconds", "30s", "1s", "1min"],
                ["minutes", "5min", "1min", "1hr"],
                ["hours",   "5min", "1hr", "1day"],
                ["days",    "5min", "1day", "1week"],
                ["weeks",   "5min", "1week", "30days"],
                ["max",     "5min", "30days", "never"],
              ].map(([p, stale, rev, exp]) => (
                <tr key={p} className="border-b border-zinc-100 dark:border-zinc-800 last:border-0">
                  <td className="py-2 pr-4 font-mono text-blue-600 dark:text-blue-400">&apos;{p}&apos;</td>
                  <td className="py-2 pr-4">{stale}</td>
                  <td className="py-2 pr-4">{rev}</td>
                  <td className="py-2">{exp}</td>
                </tr>
              ))}
              <tr>
                <td className="pt-2 pr-4 font-mono text-blue-600 dark:text-blue-400">{"{ stale, revalidate, expire }"}</td>
                <td className="pt-2 pr-4 text-zinc-400" colSpan={3}>custom seconds — any value</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </main>
  );
}

// ── Small async Server Components for section 1 ───────────────────────────────

async function UserCard({ userId }: { userId: number }) {
  const user = await getUser(userId);
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <p className="text-xs text-zinc-400 mb-1 font-mono">
        cacheLife(&apos;hours&apos;) · cacheTag(&apos;users&apos;, &apos;user-{userId}&apos;)
      </p>
      <p className="font-semibold text-zinc-900 dark:text-zinc-50">{user.name}</p>
      <p className="text-xs text-zinc-500">{user.email}</p>
      <p className="text-xs text-zinc-400">{user.company.name}</p>
    </div>
  );
}

async function LatestPostCard() {
  const post = await getLatestPost();
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <p className="text-xs text-zinc-400 mb-1 font-mono">
        cacheLife({"{ stale:10, revalidate:5, expire:60 }"})
      </p>
      <p className="font-semibold text-zinc-900 capitalize dark:text-zinc-50 line-clamp-2">
        {post.title}
      </p>
      <p className="text-xs text-zinc-500 line-clamp-2 mt-1">{post.body}</p>
    </div>
  );
}
