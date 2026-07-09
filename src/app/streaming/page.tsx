import { Suspense } from "react";
import SlowBlock from "./_components/SlowBlock";

function CardSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="animate-pulse rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
      <div className="mb-3 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-3 w-28 rounded bg-zinc-200 dark:bg-zinc-700" />
        <div className="h-3 w-16 rounded bg-zinc-100 dark:bg-zinc-800" />
      </div>
      <div className="space-y-2">
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className={`h-3 rounded bg-zinc-100 dark:bg-zinc-800 ${
              i === rows - 1 ? "w-2/3" : "w-full"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function StreamingPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Streaming
      </h1>
      <p className="mb-8 text-sm text-zinc-500 dark:text-zinc-400">
        Each{" "}
        <code className="rounded bg-zinc-100 px-1 font-mono dark:bg-zinc-800">
          &lt;Suspense&gt;
        </code>{" "}
        boundary resolves independently. The page HTML shell arrives immediately
        while async blocks stream in chunk by chunk. Open DevTools → Network →
        disable cache, then reload to watch the chunks arrive.
      </p>

      <div className="space-y-4">
        {/* Synchronous — part of the initial HTML shell */}
        <div className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Instant Block
            </h3>
            <span className="text-xs text-zinc-400">0ms — no Suspense</span>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Synchronous content — ships in the first HTML chunk with no waiting.
          </p>
        </div>

        <Suspense fallback={<CardSkeleton />}>
          <SlowBlock
            delay={1000}
            label="Block A"
            items={["User profile", "Account settings", "Recent sessions"]}
          />
        </Suspense>

        <Suspense fallback={<CardSkeleton />}>
          <SlowBlock
            delay={2500}
            label="Block B"
            items={["Revenue metrics", "Conversion funnel", "Traffic sources"]}
          />
        </Suspense>

        <Suspense fallback={<CardSkeleton rows={2} />}>
          <SlowBlock
            delay={4000}
            label="Block C"
            items={["Background sync complete", "Cache warmed"]}
          />
        </Suspense>
      </div>
    </main>
  );
}
