import { getUser } from "../_lib/data";

// Calls getUser(1) — first caller within this render, fires the real fetch.
export default async function UserHeader({ userId }: { userId: number }) {
  const user = await getUser(userId);
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
      <p className="text-xs font-medium uppercase tracking-wide text-zinc-400 mb-1">
        UserHeader — calls <code className="font-mono">getUser({userId})</code>
      </p>
      <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{user.name}</p>
      <p className="text-sm text-zinc-500">@{user.username} · {user.email}</p>
    </div>
  );
}
