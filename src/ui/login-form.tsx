"use client";

import { useActionState } from "react";
import { login } from "@/actions/auth";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <form action={action} className="flex flex-col gap-4">
      <div>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" placeholder="Email" className="block w-full rounded border px-3 py-2" />
        {state?.errors?.email && <p className="text-sm text-red-600">{state.errors.email}</p>}
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" className="block w-full rounded border px-3 py-2" />
        {state?.errors?.password && <p className="text-sm text-red-600">{state.errors.password}</p>}
      </div>

      {state?.message && <p className="text-sm text-red-600">{state.message}</p>}

      <button disabled={pending} type="submit" className="rounded bg-black px-4 py-2 text-white disabled:opacity-50">
        {pending ? "Logging in..." : "Log In"}
      </button>
    </form>
  );
}
