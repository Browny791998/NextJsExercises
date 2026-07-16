# React `cache()` Demo

Route: `/react-cache`

`cache()` is a React API for server-side memoisation. It deduplicates identical function calls within a single render pass and resets between requests.

---

## Files Added

```
src/app/react-cache/
├── _lib/
│   ├── types.ts                  # User, Post types
│   └── data.ts                   # cache()-wrapped functions + preloadUser()
├── _components/
│   ├── UserHeader.tsx            # Server Component — calls getUser(id)
│   ├── PostList.tsx              # Server Component — also calls getUser(id) + getPosts()
│   └── DeepChild.tsx             # Server Component — calls getUser(id) from deep in tree
└── page.tsx                      # Server Component page — composes all patterns
```

---

## `_lib/data.ts` — What's inside

```ts
import { cache } from "react";

// Deduplication: identical calls within one render share one fetch
export const getUser = cache(async (id: number): Promise<User> => {
  console.log(`  [fetch] GET /users/${id}`); // prints once even if called 3×
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  return res.json();
});

export const getPosts = cache(async (userId: number): Promise<Post[]> => {
  console.log(`  [fetch] GET /posts?userId=${userId}`);
  const res = await fetch(`...`);
  return res.json();
});

// cache() works on pure computation too, not just fetches
export const computeStats = cache((posts: Post[]) => {
  console.log("  [compute] computing stats"); // prints once even if called many times
  const wordCount = posts.reduce((n, p) => n + p.body.split(/\s+/).length, 0);
  return { total: posts.length, wordCount, avgWords: Math.round(wordCount / posts.length) };
});

// Preload: fire the cache fn early so children find the Promise already warm
export function preloadUser(id: number) {
  void getUser(id); // no await — just fills the memo table
}
```

---

## Patterns Demonstrated

### 1. Deduplication

`UserHeader` and `PostList` both call `getUser(1)` independently. Without `cache()` that fires two fetches. With `cache()` the second call is served from the memo table — one fetch, zero duplication.

```
UserHeader  ──── getUser(1) ──── real fetch  ✓
PostList    ──── getUser(1) ──── memo hit    (no fetch)
DeepChild   ──── getUser(1) ──── memo hit    (no fetch)
```

### 2. No prop drilling

`DeepChild` calls `getUser(1)` on its own — no need for the parent to pass the user object down through props. Because the result is already in the memo table, it's free.

### 3. Preload pattern

```ts
// top of page.tsx — before any component awaits
preloadUser(1);
```

Fires `getUser(1)` synchronously at the top of the page component so the fetch is in-flight before React starts rendering children. Children that later `await getUser(1)` find the Promise already resolving.

### 4. Compute memoisation

`cache()` is not limited to network requests. Wrap any expensive pure function:

```ts
export const computeStats = cache((posts: Post[]) => { ... });
```

`computeStats(posts)` prints `[compute]` exactly once per request regardless of how many components call it with the same argument.

---

## Key Rules

| Rule | Detail |
|---|---|
| **Server only** | `cache()` runs on the server. It is a no-op (passthrough) in Client Components. |
| **Per-request scope** | The memo table is created fresh for every incoming request — no stale cross-user data leaks. |
| **Argument comparison** | Arguments are compared with `Object.is()`. Same primitive values → same cache entry. Pass objects by reference carefully. |
| **Complements `fetch()`** | Next.js auto-deduplicates `fetch()` calls. Use `cache()` for DB queries, ORMs, file reads — any non-fetch data source. |
| **No Suspense required** | Works with plain `async` Server Components. `<Suspense>` is optional and only affects streaming. |

---

## How to Test

### 1. Start the dev server

```bash
npm run dev
```

Open `http://localhost:3000/react-cache`.

### 2. Count the fetches in the terminal

When the page loads, look at the terminal output. You should see:

```
  [fetch] GET /users/1       ← only ONE line, not three
  [fetch] GET /posts?userId=1
  [compute] computing stats
```

`getUser(1)` is called by `UserHeader`, `PostList`, and `DeepChild` — but `[fetch] GET /users/1` appears **exactly once**. That proves deduplication.

### 3. Verify per-request reset

Reload the page (force refresh with `Cmd+Shift+R`). The same three lines appear again — the cache was reset between requests and a fresh fetch fired.

### 4. Verify the preload

Add a `console.log("before preloadUser")` just before `preloadUser(1)` in `page.tsx` and another `console.log("after preloadUser")` just after. In the terminal you will see the log appear, then the fetch line, even though no component has awaited yet — proof that `preloadUser` initiated the fetch eagerly.

### 5. Compare without `cache()`

Remove `cache()` from `getUser` in `_lib/data.ts`:

```ts
// Before
export const getUser = cache(async (id) => { ... });

// After (remove cache wrapper)
export const getUser = async (id: number) => { ... };
```

Reload — now `[fetch] GET /users/1` prints **three times** (once each for `UserHeader`, `PostList`, `DeepChild`). Wrap it back with `cache()` and it collapses to one.
