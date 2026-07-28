import { getUser } from "@/lib/dal";

// Leaf component: does its own auth check at render time instead of relying
// on a parent layout/page to have hidden it, since Server Actions and other
// entry points could otherwise be reached directly.
export async function AdminActions() {
  const user = await getUser();

  if (user?.role !== "admin") {
    return null;
  }

  return (
    <div className="mt-4 flex gap-2 rounded border border-dashed p-4">
      <span className="text-sm text-zinc-500">Admin only:</span>
      <button className="rounded border px-3 py-1.5 text-sm">Delete User</button>
      <button className="rounded border px-3 py-1.5 text-sm">Edit Settings</button>
    </div>
  );
}
