"use client";

import Link from "next/link";
import { useLinkStatus } from "next/link";
import type { ComponentProps } from "react";

// Must be a descendant of <Link> for useLinkStatus to subscribe to that link's navigation.
function Spinner() {
  const { pending } = useLinkStatus();
  return pending ? (
    <span
      aria-hidden
      className="inline-block h-3.5 w-3.5 animate-spin rounded-full border border-current border-t-transparent"
    />
  ) : (
    <span className="inline-block h-3.5 w-3.5" />
  );
}

type Props = ComponentProps<typeof Link> & {
  label: string;
  strategy: string;
};

export default function NavLink({ label, strategy, ...linkProps }: Props) {
  return (
    <Link
      {...linkProps}
      className="flex items-center justify-between rounded-xl border border-zinc-200 px-4 py-3 text-sm transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
    >
      <div>
        <p className="font-medium text-zinc-900 dark:text-zinc-50">{label}</p>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">{strategy}</p>
      </div>
      <Spinner />
    </Link>
  );
}
