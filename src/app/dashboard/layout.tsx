import { getUser } from "@/lib/dal";
import { LogoutButton } from "@/ui/logout-button";

// Layouts don't re-render on navigation between sibling routes (partial
// rendering), so the actual auth check must live in the DAL (getUser ->
// verifySession), not here. This layout only reads data for the shared nav.
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUser();

  return (
    <div>
      <nav className="flex items-center justify-between border-b px-6 py-4">
        <span className="font-medium">Dashboard</span>
        <div className="flex items-center gap-4">
          <span className="text-sm text-zinc-500">
            {user?.name} ({user?.role})
          </span>
          <LogoutButton />
        </div>
      </nav>
      <main>{children}</main>
    </div>
  );
}
