export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <nav className="border-b border-zinc-200 px-6 py-3 dark:border-zinc-800">
        <div className="mx-auto flex max-w-2xl items-center gap-6">
          <a
            href="/cart"
            className="text-sm font-medium text-zinc-900 hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300"
          >
            Cart
          </a>
          <span className="text-xs text-zinc-400">
            Shared layout for <code className="font-mono">(shop)</code> group
          </span>
        </div>
      </nav>
      {children}
    </div>
  );
}
