import NavLink from "./_components/NavLink";

export default function PrefetchPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Prefetching & <code className="font-mono">useLinkStatus</code>
      </h1>
      <p className="mb-8 text-sm text-zinc-500 dark:text-zinc-400">
        Each link navigates to the streaming page (which takes ~4s to fully
        resolve). The spinner on the right of each row comes from{" "}
        <code className="rounded bg-zinc-100 px-1 font-mono dark:bg-zinc-800">
          useLinkStatus
        </code>{" "}
        — it reflects the pending state of its enclosing{" "}
        <code className="rounded bg-zinc-100 px-1 font-mono dark:bg-zinc-800">
          &lt;Link&gt;
        </code>
        .
      </p>

      <div className="space-y-3">
        {/* Eagerly prefetches full route payload on mount */}
        <NavLink
          href="/streaming"
          prefetch={true}
          label="prefetch={true} — Eager"
          strategy="Prefetches the full route immediately when this link mounts"
        />

        {/* Default: prefetches static segments when link enters viewport (prod only) */}
        <NavLink
          href="/streaming"
          prefetch={null}
          label="prefetch={null} — Default"
          strategy="Prefetches when the link scrolls into the viewport (production only)"
        />

        {/* No prefetch — best to observe useLinkStatus spinner */}
        <NavLink
          href="/streaming"
          prefetch={false}
          label="prefetch={false} — Disabled"
          strategy="No prefetch — watch the spinner appear on click"
        />
      </div>

      <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950">
        <p className="text-sm font-semibold text-amber-900 dark:text-amber-100">
          Dev mode note
        </p>
        <p className="mt-1 text-xs text-amber-800 dark:text-amber-200">
          Prefetching is disabled in development — all three links behave like
          <code className="mx-1 font-mono">prefetch=false</code> in{" "}
          <code className="font-mono">next dev</code>. Run{" "}
          <code className="font-mono">npm run build && npm start</code> to
          observe real prefetch differences.
        </p>
      </div>
    </main>
  );
}
