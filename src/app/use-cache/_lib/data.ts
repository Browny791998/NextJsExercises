import { cacheLife, cacheTag } from "next/cache";
import type { Post, User } from "./types";

const BASE = "https://jsonplaceholder.typicode.com";

// ── Data-level caching ────────────────────────────────────────────────────────
// 'use cache' on an async function turns it into a cached entry.
// cacheLife() sets the TTL profile; cacheTag() attaches tags for revalidation.

export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("minutes"); // stale 5min · revalidate 1min · expire 1hr
  cacheTag("posts");    // invalidate with revalidateTag("posts")

  console.log("[data] fetching posts from origin");
  const res = await fetch(`${BASE}/posts?_limit=6`);
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}

export async function getUser(id: number): Promise<User> {
  "use cache";
  cacheLife("hours"); // stale 5min · revalidate 1hr · expire 1day
  cacheTag("users", `user-${id}`); // can invalidate all users or one specific user

  console.log(`[data] fetching user ${id} from origin`);
  const res = await fetch(`${BASE}/users/${id}`);
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}

// Custom cacheLife — explicit stale/revalidate/expire in seconds
export async function getLatestPost(): Promise<Post> {
  "use cache";
  cacheLife({ stale: 10, revalidate: 5, expire: 60 });
  cacheTag("latest-post");

  console.log("[data] fetching latest post from origin");
  const res = await fetch(`${BASE}/posts/1`);
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}
