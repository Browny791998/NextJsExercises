import { logout } from "@/actions/auth";

export function LogoutButton() {
  return (
    <form action={logout}>
      <button type="submit" className="rounded border px-3 py-1.5 text-sm">
        Log out
      </button>
    </form>
  );
}
