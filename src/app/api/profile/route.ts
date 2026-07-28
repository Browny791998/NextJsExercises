import { cookies } from "next/headers";
import { decrypt } from "@/lib/session";
import { getUser } from "@/lib/dal";

export async function GET() {
  const cookie = (await cookies()).get("session")?.value;
  const payload = await decrypt(cookie);

  // Tier 1: is there a session at all?
  if (!payload) {
    return new Response(null, { status: 401 });
  }

  const user = await getUser();

  // Tier 2: does this authenticated user have the right role?
  if (user?.role !== "admin") {
    return new Response(null, { status: 403 });
  }

  return Response.json({ id: user.id, name: user.name, email: user.email });
}
