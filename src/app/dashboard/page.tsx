import { verifySession, getUser } from "@/lib/dal";
import { getProfileDTO } from "@/lib/dto";
import { AdminActions } from "@/ui/admin-actions";

export default async function DashboardPage() {
  // Secure check: verifies the session id against the `sessions` table
  // (redirects to /login if invalid) rather than trusting the cookie alone.
  const session = await verifySession();
  const user = await getUser();

  // Data Transfer Object: the profile below only exposes fields the
  // current viewer (self, in this case) is allowed to see.
  const profile = await getProfileDTO(session.userId);

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="text-2xl font-semibold">Welcome, {user?.name}</h1>
      <p className="mt-1 text-sm text-zinc-500">Role: {user?.role}</p>

      <div className="mt-6 rounded border p-4">
        <h2 className="font-medium">Profile (via DTO)</h2>
        <pre className="mt-2 text-sm">{JSON.stringify(profile, null, 2)}</pre>
      </div>

      {/* Server Component role-based rendering */}
      {user?.role === "admin" ? (
        <p className="mt-6 text-sm">You have admin privileges.</p>
      ) : (
        <p className="mt-6 text-sm">You are logged in as a regular user.</p>
      )}

      {/* Leaf component does its own auth check independently */}
      <AdminActions />
    </div>
  );
}
