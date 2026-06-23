// Shown when a parallel route slot (@folder) has no matching page for the current URL.
// Prevents a hard 404 by rendering a safe fallback instead.
export default function Default() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <p className="text-zinc-500 dark:text-zinc-400">
        Default fallback — no parallel route matched.
      </p>
    </div>
  );
}
