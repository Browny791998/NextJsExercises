const members = [
  { name: "Alice", role: "Engineer" },
  { name: "Bob", role: "Designer" },
  { name: "Carol", role: "PM" },
];

export default function TeamSlot() {
  return (
    <section className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
      <h3 className="mb-3 font-semibold text-zinc-900 dark:text-zinc-50">
        Team
      </h3>
      <ul className="flex flex-col gap-2">
        {members.map((m) => (
          <li key={m.name} className="flex justify-between text-sm">
            <span className="text-zinc-900 dark:text-zinc-50">{m.name}</span>
            <span className="text-zinc-500 dark:text-zinc-400">{m.role}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
