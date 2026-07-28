import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { getUser } from "@/lib/dal";
import type { SafeUser } from "@/lib/definitions";

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for symmetry with canSeeTeam below
function canSeeEmail(viewer: SafeUser | null) {
  return true;
}

function canSeeTeam(viewer: SafeUser | null, team: string) {
  return viewer?.role === "admin" || viewer?.team === team;
}

// Data Transfer Object: returns only the fields the current viewer is
// allowed to see for a given profile, instead of the raw db row (which
// includes the password hash).
export async function getProfileDTO(userId: number) {
  const data = await db.query.users.findMany({
    where: eq(users.id, userId),
    columns: { id: true, name: true, email: true, team: true },
  });
  const profile = data[0];
  if (!profile) return null;

  const viewer = await getUser();

  return {
    name: profile.name,
    email: canSeeEmail(viewer) ? profile.email : null,
    team: canSeeTeam(viewer, profile.team) ? profile.team : null,
  };
}
