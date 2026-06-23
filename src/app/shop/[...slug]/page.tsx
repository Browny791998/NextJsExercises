type Props = {
  params: Promise<{ slug: string[] }>;
};

export default async function ShopPage({ params }: Props) {
  const { slug } = await params;

  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <p className="mb-2 text-sm text-zinc-500 dark:text-zinc-400">
        {["shop", ...slug].join(" / ")}
      </p>
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Shop</h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        Segments captured by <code className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-sm dark:bg-zinc-800">[...slug]</code>:
      </p>
      <ol className="mt-3 flex flex-wrap gap-2">
        {slug.map((segment, i) => (
          <li
            key={i}
            className="rounded bg-zinc-100 px-2 py-1 font-mono text-sm text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
          >
            [{i}] {segment}
          </li>
        ))}
      </ol>
    </main>
  );
}
