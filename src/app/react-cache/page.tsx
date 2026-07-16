import { Suspense } from "react";
import { preloadUser } from "./_lib/data";
import UserHeader from "./_components/UserHeader";
import PostList from "./_components/PostList";
import DeepChild from "./_components/DeepChild";

// ── Preload pattern ───────────────────────────────────────────────────────────
// Call the cache fn at the top of the tree BEFORE any child awaits it.
// By the time UserHeader and PostList render, the promise is already in-flight
// (or resolved), so they never wait on a cold start.
preloadUser(1);

function Card({
  title,
  tag,
  tagColor = "zinc",
  note,
  children,
}: {
  title: string;
  tag: string;
  tagColor?: "zinc" | "blue" | "emerald" | "amber";
  note?: string;
  children: React.ReactNode;
}) {
  const colors = {
    zinc:    "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
    blue:    "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    emerald: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
    amber:   "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  };
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{title}</h2>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-mono ${colors[tagColor]}`}>
          {tag}
        </span>
      </div>
      {note && (
        <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{note}</p>
      )}
      {children}
    </section>
  );
}

export default function ReactCachePage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12 space-y-12">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          React <code className="font-mono">cache()</code>
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Server-side memoisation scoped to a single request. Open the{" "}
          <strong>terminal</strong> — count how many{" "}
          <code className="font-mono">[fetch]</code> lines appear.
        </p>
      </div>

      {/* ── 1. Deduplication ───────────────────────────────────────────────── */}
      <Card
        title="1 · Deduplication"
        tag="cache(fn)"
        tagColor="blue"
        note="UserHeader and PostList both call getUser(1). Without cache() that is two fetches. With cache() the second call is served from the memo table — zero extra network requests."
      >
        <Suspense fallback={<p className="text-xs text-zinc-400">Loading…</p>}>
          <UserHeader userId={1} />
        </Suspense>
        <Suspense fallback={<p className="text-xs text-zinc-400">Loading posts…</p>}>
          {/* PostList also calls getUser(1) internally — deduplicated */}
          <PostList userId={1} />
        </Suspense>
      </Card>

      {/* ── 2. Avoid prop drilling ─────────────────────────────────────────── */}
      <Card
        title="2 · No prop drilling"
        tag="getUser() from anywhere"
        tagColor="emerald"
        note="DeepChild calls getUser(1) independently — no need to pass the user down through props. cache() makes cross-tree data sharing safe and free."
      >
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
            Parent component (gets its own data)
          </p>
          <Suspense fallback={<p className="text-xs text-zinc-400">Loading…</p>}>
            <DeepChild userId={1} />
          </Suspense>
        </div>
      </Card>

      {/* ── 3. Preload ─────────────────────────────────────────────────────── */}
      <Card
        title="3 · Preload pattern"
        tag="preloadUser(id)"
        tagColor="amber"
        note="preloadUser(1) is called at the top of this file — before any component awaits the result. It fires the fetch eagerly so children find the promise already warm when they call getUser(1)."
      >
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950 text-xs font-mono text-zinc-600 dark:text-zinc-400 space-y-1">
          <p><span className="text-zinc-400">// top of page.tsx</span></p>
          <p><span className="text-blue-500">preloadUser</span>(1);</p>
          <p className="mt-2 text-zinc-400">
            // fires getUser(1) immediately — no await needed
          </p>
          <p><span className="text-zinc-400">// children that call getUser(1) later get a cached Promise</span></p>
        </div>
      </Card>

      {/* ── 4. Compute memoisation ─────────────────────────────────────────── */}
      <Card
        title="4 · Compute memoisation"
        tag="cache(pureFn)"
        tagColor="zinc"
        note="cache() is not limited to fetch — wrap any pure, potentially expensive function. computeStats(posts) is called inside PostList; if a second component called it with the same posts array it would return the memoised result."
      >
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950 text-xs font-mono text-zinc-600 dark:text-zinc-400 space-y-1">
          <p><span className="text-blue-500">export const</span> computeStats = <span className="text-blue-500">cache</span>((posts: Post[]) =&gt; {"{"}</p>
          <p className="pl-4">console.<span className="text-amber-500">log</span>(<span className="text-emerald-600">&quot;[compute] computing stats&quot;</span>);</p>
          <p className="pl-4"><span className="text-blue-500">const</span> wordCount = posts.<span className="text-amber-500">reduce</span>(...);</p>
          <p className="pl-4"><span className="text-blue-500">return</span> {"{ total, wordCount, avgWords }"};</p>
          <p>{"}"});</p>
          <p className="mt-2 text-zinc-400">
            // terminal prints &quot;[compute]&quot; exactly once per request
          </p>
        </div>
      </Card>

      {/* ── Key rules ──────────────────────────────────────────────────────── */}
      <section className="rounded-xl bg-zinc-50 p-5 dark:bg-zinc-900 text-xs text-zinc-600 dark:text-zinc-400 space-y-2">
        <p className="font-semibold text-zinc-800 dark:text-zinc-200 text-sm mb-3">Key rules</p>
        {[
          ["Server only", "cache() only runs on the server — not in Client Components."],
          ["Per-request scope", "The memo table resets on every new request. No stale cross-user data."],
          ["Stable arguments", "Arguments are compared with Object.is() — same primitive values hit the same cache entry."],
          ["Complements fetch()", "Next.js already deduplicates fetch() calls. Use cache() for DB queries, ORMs, or any non-fetch data source."],
          ["No Suspense required", "Works with plain async/await Server Components — Suspense is optional."],
        ].map(([title, desc]) => (
          <p key={title as string}>
            <span className="font-mono font-medium text-zinc-700 dark:text-zinc-300">{title}</span>
            {" — "}{desc}
          </p>
        ))}
      </section>
    </main>
  );
}
