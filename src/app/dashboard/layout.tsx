export default function DashboardLayout({
  children,
  analytics,
  team,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  team: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-8 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Dashboard
      </h1>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* children slot — rendered by dashboard/page.tsx */}
        <div className="lg:col-span-2">{children}</div>

        {/* named parallel slots — each fetches and renders independently */}
        <aside className="flex flex-col gap-6">
          {analytics}
          {team}
        </aside>
      </div>
    </div>
  );
}
