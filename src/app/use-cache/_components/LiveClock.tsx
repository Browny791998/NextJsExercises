import { connection } from "next/server";

// ── connection() ──────────────────────────────────────────────────────────────
// connection() is an awaitable that explicitly opts this component into
// dynamic rendering — it must run on every request.
//
// Why needed: with useCache enabled, Next.js tries to prerender as much as
// possible. Accessing Date.now() or Math.random() inside a cached function
// is an error. connection() marks the boundary: "this part needs a live request."
//
// Typical uses:
//   - Displaying request-specific data (time, IP, headers, cookies)
//   - Anything that must NOT be cached
export default async function LiveClock() {
  await connection(); // waits for a real incoming request before proceeding

  const now = new Date();
  const time = now.toLocaleTimeString("en-US", { hour12: false });
  const date = now.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-800 dark:bg-amber-950">
      <p className="text-xs font-medium uppercase tracking-wide text-amber-500 dark:text-amber-400 mb-1">
        Dynamic — <code className="font-mono">connection()</code>
      </p>
      <p className="text-2xl font-mono font-bold text-amber-900 dark:text-amber-100">
        {time}
      </p>
      <p className="text-sm text-amber-700 dark:text-amber-300">{date}</p>
      <p className="mt-2 text-xs text-amber-600 dark:text-amber-400">
        This timestamp changes on every reload — it is never cached.
      </p>
    </div>
  );
}
