export default function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">About</h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        This file lives at{" "}
        <code className="rounded bg-zinc-100 px-1 font-mono text-sm dark:bg-zinc-800">
          app/(marketing)/about/page.tsx
        </code>{" "}
        but its URL is{" "}
        <code className="rounded bg-zinc-100 px-1 font-mono text-sm dark:bg-zinc-800">
          /about
        </code>
        . The{" "}
        <code className="rounded bg-zinc-100 px-1 font-mono text-sm dark:bg-zinc-800">
          (marketing)
        </code>{" "}
        group name is stripped from the URL — it only affects file organisation
        and shared layouts.
      </p>
    </main>
  );
}
