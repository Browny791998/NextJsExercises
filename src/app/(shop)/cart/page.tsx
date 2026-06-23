export default function CartPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Cart</h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        This file lives at{" "}
        <code className="rounded bg-zinc-100 px-1 font-mono text-sm dark:bg-zinc-800">
          app/(shop)/cart/page.tsx
        </code>{" "}
        and its URL is{" "}
        <code className="rounded bg-zinc-100 px-1 font-mono text-sm dark:bg-zinc-800">
          /cart
        </code>
        . It shares the{" "}
        <code className="rounded bg-zinc-100 px-1 font-mono text-sm dark:bg-zinc-800">
          (shop)/layout.tsx
        </code>{" "}
        nav bar with all other pages in this group.
      </p>
    </main>
  );
}
