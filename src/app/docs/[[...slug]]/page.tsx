type Props = {
  params: Promise<{ slug?: string[] }>;
};

export default async function DocsPage({ params }: Props) {
  const { slug } = await params;

  const breadcrumbs = slug ? ["docs", ...slug] : ["docs"];
  const title = slug
    ? slug[slug.length - 1].replace(/-/g, " ")
    : "Docs Home";

  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <p className="mb-2 text-sm text-zinc-500 dark:text-zinc-400">
        {breadcrumbs.join(" / ")}
      </p>
      <h1 className="text-3xl font-bold capitalize text-zinc-900 dark:text-zinc-50">
        {title}
      </h1>

      {!slug ? (
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          <code className="rounded bg-zinc-100 px-1 font-mono text-sm dark:bg-zinc-800">
            slug
          </code>{" "}
          is <strong>undefined</strong> here — the double brackets make the
          segment optional, so <code className="font-mono">/docs</code> renders
          this same page with no params.
        </p>
      ) : (
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          Segments:{" "}
          <code className="rounded bg-zinc-100 px-1 font-mono text-sm dark:bg-zinc-800">
            {JSON.stringify(slug)}
          </code>
        </p>
      )}
    </main>
  );
}
