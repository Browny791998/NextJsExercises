import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq, and, gt } from "drizzle-orm";
import { db } from "@/lib/db";
import { sessions, users } from "@/lib/db/schema";
import { decrypt } from "@/lib/session";
import type { SafeUser } from "@/lib/definitions";

// Secure check: verifies the session id from the cookie against the
// `sessions` table (not just that the JWT decrypts), and redirects
// unauthenticated users. cache() memoizes this per request/render pass.
export const verifySession = cache(async () => {
  const cookie = (await cookies()).get("session")?.value;
  const payload = await decrypt(cookie);

  if (!payload?.sessionId) {
    redirect("/login");
  }

  const [row] = await db
    .select({ userId: sessions.userId })
    .from(sessions)
    .where(and(eq(sessions.id, payload.sessionId), gt(sessions.expiresAt, new Date())));

  if (!row) {
    redirect("/login");
  }

  return { isAuth: true, userId: row.userId };
});

export const getUser = cache(async (): Promise<SafeUser | null> => {
  const session = await verifySession();
  if (!session) return null;

  try {
    const data = await db.query.users.findMany({
      where: eq(users.id, session.userId),
      // Explicitly return only the columns needed by the UI, not the
      // password hash or anything else sensitive.
      columns: {
        id: true,
        name: true,
        email: true,
        role: true,
        team: true,
      },
    });

    return data[0] ?? null;
  } catch {
    console.log("Failed to fetch user");
    return null;
  }
});
