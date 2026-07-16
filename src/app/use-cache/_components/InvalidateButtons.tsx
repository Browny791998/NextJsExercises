"use client";

import { invalidatePosts, invalidateAll } from "../_lib/actions";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

export default function InvalidateButtons() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handle(action: () => Promise<void>) {
    startTransition(async () => {
      await action();
      router.refresh(); // re-render the page to see the effect
    });
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => handle(invalidatePosts)}
        disabled={isPending}
        className="rounded-full bg-zinc-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-zinc-700 disabled:opacity-40 dark:bg-zinc-50 dark:text-zinc-900"
      >
        {isPending ? "Invalidating…" : 'revalidateTag("posts")'}
      </button>
      <button
        onClick={() => handle(invalidateAll)}
        disabled={isPending}
        className="rounded-full border border-zinc-300 px-4 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-300"
      >
        Invalidate all tags
      </button>
    </div>
  );
}
