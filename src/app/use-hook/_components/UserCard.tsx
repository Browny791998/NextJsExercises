"use client";

import { use } from "react";
import type { User } from "../_lib/api";

type Props = {
  userPromise: Promise<User>;
};

// use(userPromise) suspends this component until the promise resolves.
// The <Suspense> boundary above shows the fallback in the meantime.
export default function UserCard({ userPromise }: Props) {
  const user = use(userPromise);

  return (
    <div className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-semibold text-zinc-900 dark:text-zinc-50">
            {user.name}
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            @{user.username}
          </p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            {user.email}
          </p>
        </div>
        <div className="text-right text-xs text-zinc-400">
          <p className="font-medium text-zinc-700 dark:text-zinc-300">
            {user.company.name}
          </p>
          <p className="italic">{user.company.catchPhrase}</p>
          <p className="mt-1">{user.address.city}</p>
        </div>
      </div>
    </div>
  );
}
