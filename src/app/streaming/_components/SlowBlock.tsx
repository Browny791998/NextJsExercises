type Props = {
  delay: number;
  label: string;
  items: string[];
};

export default async function SlowBlock({ delay, label, items }: Props) {
  await new Promise<void>((resolve) => setTimeout(resolve, delay));

  return (
    <div className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
      <div className="mb-3 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          {label}
        </h3>
        <span className="text-xs text-zinc-400">streamed after {delay}ms</span>
      </div>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item} className="text-sm text-zinc-600 dark:text-zinc-400">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
