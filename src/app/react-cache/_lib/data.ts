import { cache } from "react";
import type { User, Post } from "./types";

const BASE = "https://jsonplaceholder.typicode.com";

// cache() wraps an async function so that identical calls within the same
// render pass share one result — no duplicate fetches, no extra state.
// The cache is scoped per request: it resets for every new incoming request.

export const getUser = cache(async (id: number): Promise<User> => {
  // This log only prints ONCE per request even if 10 components call getUser(id).
  console.log(`  [fetch] GET /users/${id}`);
  const res = await fetch(`${BASE}/users/${id}`);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
});

export const getPosts = cache(async (userId: number): Promise<Post[]> => {
  console.log(`  [fetch] GET /posts?userId=${userId}`);
  const res = await fetch(`${BASE}/posts?userId=${userId}&_limit=4`);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
});

// cache() also works for pure computation — memoises within a request.
// Useful for expensive transforms over the same data (e.g. markdown → html).
export const computeStats = cache((posts: Post[]) => {
  console.log("  [compute] computing stats");
  const wordCount = posts.reduce((n, p) => n + p.body.split(/\s+/).length, 0);
  const avgWords = Math.round(wordCount / (posts.length || 1));
  return { total: posts.length, wordCount, avgWords };
});

// Preload: call the cache fn early so the result is ready before the
// component that needs it mounts. Works because cache() fills the memo
// table synchronously — the awaited result will be served from cache.
export function preloadUser(id: number) {
  void getUser(id);
}
