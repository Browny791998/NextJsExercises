export default function DashboardPage() {
  return (
    <section className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
      <h2 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        Overview
      </h2>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        This is the <code className="font-mono">children</code> slot, rendered
        by <code className="font-mono">dashboard/page.tsx</code>. The two cards
        on the right are <code className="font-mono">@analytics</code> and{" "}
        <code className="font-mono">@team</code> — independent named slots
        defined in <code className="font-mono">dashboard/layout.tsx</code>.
      </p>
      <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
        Each slot can stream, suspend, and error independently without affecting
        the others.
      </p>
    </section>
  );
}
