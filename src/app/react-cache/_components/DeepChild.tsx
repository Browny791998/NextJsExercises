import { getUser } from "../_lib/data";

// Deeply nested — would normally require prop-drilling.
// cache() lets it fetch its own data without a second network call.
export default async function DeepChild({ userId }: { userId: number }) {
  const user = await getUser(userId);
  return (
    <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400 border-t border-zinc-100 dark:border-zinc-800 pt-3">
      DeepChild also called <code className="font-mono">getUser({userId})</code> — got{" "}
      <strong className="text-zinc-700 dark:text-zinc-300">{user.name}</strong> from cache instantly.
    </p>
  );
}
