"use client";

import { useEffect, useState } from "react";

type Entry = { path: string; action: "push" | "replace" | "pop" };

const ACTION_STYLE: Record<Entry["action"], string> = {
  push: "text-emerald-600 dark:text-emerald-400",
  replace: "text-amber-600 dark:text-amber-400",
  pop: "text-blue-600 dark:text-blue-400",
};

export default function NativeHistoryPage() {
  const [currentPath, setCurrentPath] = useState("/native-history");
  const [log, setLog] = useState<Entry[]>([
    { path: "/native-history", action: "push" },
  ]);

  // Sync URL display on initialisation (avoids hydration mismatch)
  useEffect(() => {
    setCurrentPath(window.location.pathname);
  }, []);

  // Listen for browser Back / Forward buttons
  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname;
      setCurrentPath(path);
      setLog((prev) => [...prev, { path, action: "pop" }]);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function push(path: string) {
    window.history.pushState({ path }, "", path);
    setCurrentPath(path);
    setLog((prev) => [...prev, { path, action: "push" }]);
  }

  function replace(path: string) {
    window.history.replaceState({ path }, "", path);
    setCurrentPath(path);
    // Replace swaps the tail entry in the log rather than appending
    setLog((prev) => [...prev.slice(0, -1), { path, action: "replace" }]);
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Native History API
      </h1>
      <p className="mb-8 text-sm text-zinc-500 dark:text-zinc-400">
        <code className="rounded bg-zinc-100 px-1 font-mono dark:bg-zinc-800">
          window.history.pushState
        </code>{" "}
        and{" "}
        <code className="rounded bg-zinc-100 px-1 font-mono dark:bg-zinc-800">
          replaceState
        </code>{" "}
        update the URL without triggering a navigation. Next.js 14.3+ syncs its
        router to these calls, so{" "}
        <code className="rounded bg-zinc-100 px-1 font-mono dark:bg-zinc-800">
          usePathname
        </code>{" "}
        /{" "}
        <code className="rounded bg-zinc-100 px-1 font-mono dark:bg-zinc-800">
          useSearchParams
        </code>{" "}
        stay in sync automatically.
      </p>

      {/* Current URL display */}
      <div className="mb-6 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <p className="text-xs text-zinc-400">Current URL</p>
        <p className="mt-1 font-mono text-sm text-zinc-900 dark:text-zinc-50">
          {currentPath}
        </p>
      </div>

      {/* Controls */}
      <div className="mb-6 grid grid-cols-2 gap-3">
        <button
          onClick={() => push("/native-history/step-1")}
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          pushState → /step-1
        </button>
        <button
          onClick={() => push("/native-history/step-2")}
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          pushState → /step-2
        </button>
        <button
          onClick={() => replace("/native-history/replaced")}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
        >
          replaceState → /replaced
        </button>
        <button
          onClick={() => window.history.back()}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
        >
          history.back()
        </button>
      </div>

      {/* History log */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div className="border-b border-zinc-200 px-4 py-2 dark:border-zinc-800">
          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            History log
          </p>
        </div>
        <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {log.map((entry, i) => (
            <li key={i} className="flex items-center justify-between px-4 py-2">
              <span className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
                {entry.path}
              </span>
              <span
                className={`text-xs font-semibold ${ACTION_STYLE[entry.action]}`}
              >
                {entry.action}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-4 text-xs text-zinc-400 dark:text-zinc-500">
        Use the browser Back / Forward buttons to fire{" "}
        <code className="font-mono">popstate</code> events — they appear in blue
        in the log above.
      </p>
    </main>
  );
}
