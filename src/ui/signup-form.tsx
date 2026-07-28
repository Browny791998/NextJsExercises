"use client";

import { useActionState } from "react";
import { signup } from "@/actions/auth";

export function SignupForm() {
  const [state, action, pending] = useActionState(signup, undefined);

  return (
    <form action={action} className="flex flex-col gap-4">
      <div>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" placeholder="Name" className="block w-full rounded border px-3 py-2" />
        {state?.errors?.name && <p className="text-sm text-red-600">{state.errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" placeholder="Email" className="block w-full rounded border px-3 py-2" />
        {state?.errors?.email && <p className="text-sm text-red-600">{state.errors.email}</p>}
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" className="block w-full rounded border px-3 py-2" />
        {state?.errors?.password && (
          <div className="text-sm text-red-600">
            <p>Password must:</p>
            <ul className="list-disc pl-5">
              {state.errors.password.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {state?.message && <p className="text-sm text-red-600">{state.message}</p>}

      <button disabled={pending} type="submit" className="rounded bg-black px-4 py-2 text-white disabled:opacity-50">
        {pending ? "Signing up..." : "Sign Up"}
      </button>
    </form>
  );
}
