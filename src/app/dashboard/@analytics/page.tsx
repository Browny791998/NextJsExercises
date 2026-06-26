const stats = [
  { label: "Page views", value: "12,483" },
  { label: "Visitors", value: "3,201" },
  { label: "Bounce rate", value: "42%" },
  { label: "Avg. session", value: "2m 14s" },
];

export default function AnalyticsSlot() {
  return (
    <section className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
      <h3 className="mb-3 font-semibold text-zinc-900 dark:text-zinc-50">
        Analytics
      </h3>
      <ul className="flex flex-col gap-2">
        {stats.map((s) => (
          <li key={s.label} className="flex justify-between text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">{s.label}</span>
            <span className="font-medium text-zinc-900 dark:text-zinc-50">
              {s.value}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
