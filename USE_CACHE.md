# `'use cache'` Directive Demo

Route: `/use-cache`

`'use cache'` is a Next.js directive (like `'use client'`) that marks an async function or Server Component as a cached entry. Requires `experimental.useCache: true` in `next.config.ts`.

---

## Files Added / Changed

```
next.config.ts                              # added experimental.useCache: true

src/app/use-cache/
├── _lib/
│   ├── types.ts                            # Post, User types
│   ├── data.ts                             # 'use cache' data functions
│   └── actions.ts                          # Server Actions: revalidateTag()
├── _components/
│   ├── CachedPostList.tsx                  # 'use cache' on a Server Component (UI-level)
│   ├── LiveClock.tsx                       # connection() — dynamic per-request component
│   └── InvalidateButtons.tsx              # Client Component — triggers Server Actions
└── page.tsx                                # composes all patterns
```

---

## Patterns Demonstrated

### 1. Data-level caching — `'use cache'` on an async function

```ts
// _lib/data.ts
import { cacheLife, cacheTag } from "next/cache";

export async function getUser(id: number): Promise<User> {
  "use cache";
  cacheLife("hours");              // stale 5min · revalidate 1hr · expire 1day
  cacheTag("users", `user-${id}`); // fine-grained invalidation tags

  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  return res.json();
}
```

- The return value is stored in Next.js's server cache keyed by `(function, arguments)`.
- Different `id` values produce independent cache entries.
- Call `revalidateTag("users")` to purge all user entries; call `revalidateTag("user-3")` for one.

**Custom cacheLife:**

```ts
cacheLife({ stale: 10, revalidate: 5, expire: 60 }); // all in seconds
```

### 2. UI-level caching — `'use cache'` on a Server Component

```tsx
// _components/CachedPostList.tsx
export default async function CachedPostList() {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts-ui");

  const posts = await getPosts();
  const renderedAt = new Date().toLocaleTimeString(); // frozen in cache

  return <ul>...</ul>;
}
```

Next.js caches the **entire rendered output** of the component — React skips re-running it on subsequent requests until the cache entry expires or is invalidated. The `renderedAt` timestamp stays fixed across reloads, which proves it.

### 3. `connection()` — dynamic boundary

```tsx
// _components/LiveClock.tsx
import { connection } from "next/server";

export default async function LiveClock() {
  await connection(); // this component runs on EVERY request, never cached

  const time = new Date().toLocaleTimeString();
  return <p>{time}</p>;
}
```

**Why it's needed:** With `useCache` enabled, Next.js aggressively prerenders pages. Accessing `Date.now()`, `Math.random()`, `cookies()`, or `headers()` inside a cached function is an error. `connection()` marks the boundary — "this part needs a live incoming request."

The page renders with:
- `<CachedPostList />` — cached, fast, same output until invalidated
- `<LiveClock />` — dynamic, runs every request, shows current server time

Both coexist in the same route.

### 4. Cache invalidation via `revalidateTag()`

```ts
// _lib/actions.ts
"use server";
import { revalidateTag } from "next/cache";

export async function invalidatePosts() {
  revalidateTag("posts"); // purges all 'use cache' entries tagged with "posts"
}
```

After calling `revalidateTag()`, the next request to any route that used that tag re-runs the cached function and stores a fresh result.

---

## How `cacheLife` Profiles Work

| Profile | stale | revalidate | expire |
|---|---|---|---|
| `'seconds'` | 30s | 1s | 1min |
| `'minutes'` | 5min | 1min | 1hr |
| `'hours'` | 5min | 1hr | 1day |
| `'days'` | 5min | 1day | 1week |
| `'weeks'` | 5min | 1week | 30days |
| `'max'` | 5min | 30days | never |
| `{ stale, revalidate, expire }` | custom seconds | custom | custom |

- **stale** — client may serve cached data for this long before asking the server
- **revalidate** — if a request arrives after this time, revalidate in the background (SWR-style)
- **expire** — hard TTL; entry is deleted after no traffic for this duration

---

## Differences from other caching APIs

| API | Where | Scope |
|---|---|---|
| `'use cache'` directive | Server functions & components | Per-function output, per-arguments |
| `React.cache()` | Server Components | Per-request deduplication only (no persistence) |
| `fetch()` dedup | Inside fetch() calls | Per-request deduplication only |
| `unstable_cache()` | Server | Persistent, manual key, no per-arg tracking |
| `revalidatePath()` | Server Action | Purge by URL path |
| `revalidateTag()` | Server Action | Purge by tag — works with `'use cache'` |

---

## How to Test

### 1. Enable and start

```bash
npm run dev
```

Open `http://localhost:3000/use-cache`.

### 2. Verify data-level caching

Open the terminal. On the first load you see:
```
[data] fetching user 1 from origin
[data] fetching posts from origin
[data] fetching latest post from origin
[ui] rendering CachedPostList
```

**Reload the page** — none of those lines appear again. The cache is serving the stored result.

### 3. Verify UI-level caching

The blue `cached at HH:MM:SS` badge inside `CachedPostList` is frozen. Reload multiple times — it stays the same. This proves the component's rendered HTML was cached, not just the data.

### 4. Verify `connection()` / LiveClock

The amber "Dynamic" clock updates on every reload. Even though the rest of the page is cached, `connection()` forces `LiveClock` to run per-request.

### 5. Test cache invalidation

Click **`revalidateTag("posts")`** — the page refreshes. The `cached at` timestamp in `CachedPostList` updates, and the terminal shows:
```
[data] fetching posts from origin
[ui] rendering CachedPostList
```
Those functions ran again because their cache entries were purged.

### 6. Verify per-argument isolation (data-level)

Change `getUser(1)` to `getUser(2)` in `page.tsx`. Reload — `[data] fetching user 2 from origin` fires (new args = new cache entry), but `[data] fetching user 1 from origin` does not (user 1 is still cached separately).
