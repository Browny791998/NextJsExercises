"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { verifySession, getUser } from "@/lib/dal";

// Server Actions are public-facing endpoints: never trust that a disabled
// or hidden button on the client was enough. Re-check role on the server.
export async function promoteToAdmin(userId: number) {
  await verifySession();
  const user = await getUser();

  if (user?.role !== "admin") {
    return { message: "Not authorized." };
  }

  await db.update(users).set({ role: "admin" }).where(eq(users.id, userId));
  revalidatePath("/dashboard");
  return { message: "User promoted to admin." };
}
