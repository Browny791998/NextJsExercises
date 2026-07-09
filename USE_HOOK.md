# React `use()` Hook

`use()` is a React 19 API that can unwrap a **Promise** or read a **Context** — and unlike every other hook, it can be called **inside conditionals and loops**.

---

## Files Added

```
src/app/use-hook/
├── page.tsx                        ← Server Component: starts fetches, passes promises as props
├── _lib/
│   └── api.ts                      ← typed fetch helpers (JSONPlaceholder)
└── _components/
    ├── UserCard.tsx                 ← "use client" — use(userPromise)
    ├── PostList.tsx                 ← "use client" — use(postsPromise) + lazy comment fetch
    └── ThemeDemo.tsx                ← "use client" — use(ThemeContext) inside an if-block
```

**External API used:** `https://jsonplaceholder.typicode.com`

---

## Pattern 1 — `use(Promise)`

### What it does

`use(promise)` suspends the component until the promise resolves, then returns the resolved value. The nearest `<Suspense>` boundary above shows its fallback while waiting.

```tsx
"use client";
import { use } from "react";

export default function UserCard({ userPromise }: { userPromise: Promise<User> }) {
  const user = use(userPromise); // suspends here → Suspense fallback shows
  return <div>{user.name}</div>;
}
```

### The critical pattern: start fetch on the server

Promises are created in the **Server Component** (`page.tsx`) — not inside the Client Component. This means fetching starts before the client JS bundle even loads.

```tsx
// page.tsx — Server Component
export default function Page() {
  // No await — just create the promise
  const userPromise = fetchUser(1);   // ← fetch starts here on the server
  const postsPromise = fetchPosts(5); // ← and here, in parallel

  return (
    <Suspense fallback={<Skeleton />}>
      <UserCard userPromise={userPromise} />  {/* promise passed as prop */}
    </Suspense>
  );
}
```

If the promise were created inside the Client Component instead:
- The browser would have to download, parse, and execute the JS bundle first
- **Then** start the fetch — a waterfall

By starting on the server, the fetch runs during SSR and the client receives data much sooner.

### `use()` vs `async/await` in a component

| | `async/await` | `use(promise)` |
|--|---------------|----------------|
| Works in Server Components | ✓ | ✓ |
| Works in Client Components | ✗ | ✓ |
| Can be called conditionally | — | ✓ |
| Requires `<Suspense>` | via `loading.tsx` | ✓ explicit boundary |

---

## Pattern 2 — On-demand nested fetch

`PostList.tsx` shows a second level: comments are **not** eagerly fetched. A new promise is created only when the user clicks "Show comments" on a post, and immediately passed into `use()`.

```tsx
function PostItem({ post }) {
  const [commentsPromise, setCommentsPromise] = useState<Promise<Comment[]> | null>(null);

  function expand() {
    if (!commentsPromise) setCommentsPromise(fetchComments(post.id)); // created on demand
  }

  return (
    <>
      <button onClick={expand}>Show comments</button>
      {commentsPromise && (
        <Suspense fallback={<p>Loading…</p>}>
          <CommentList commentsPromise={commentsPromise} /> {/* use() inside */}
        </Suspense>
      )}
    </>
  );
}
```

Key: the promise is stored in state so it's **stable across re-renders**. Creating a new promise each render would cause an infinite loop.

---

## Pattern 3 — `use(Context)`

### What it does

`use(Context)` reads the nearest matching `Context.Provider` value, exactly like `useContext()` — but it **can be called inside conditionals**, which `useContext` cannot.

```tsx
"use client";
import { use } from "react";
import { ThemeContext } from "./ThemeContext";

function ThemedBox({ visible }: { visible: boolean }) {
  // ✓ Valid — conditional call
  if (!visible) return null;

  const theme = use(ThemeContext); // only called when visible === true
  return <div data-theme={theme}>…</div>;
}
```

The equivalent with `useContext` would throw an error:

```tsx
function ThemedBox({ visible }) {
  if (!visible) return null;
  const theme = useContext(ThemeContext); // ✗ Error: hook called conditionally
}
```

### When this matters

- Reading context inside a loop where not every iteration needs the value
- Guard-clause patterns (`if (!visible) return null` before the read)
- Choosing between two different contexts based on a prop

---

## Test

```bash
npm run dev
# → http://localhost:3000/use-hook
```

### What to verify

| Section | Action | Expected |
|---------|--------|----------|
| **User card** | Page loads | Skeleton appears briefly, then user data from `/users/1` |
| **Post list** | Page loads | 5 post skeletons, then titles from `/posts?_limit=5` |
| **Comments** | Click "Show comments" on any post | "Loading comments…" briefly, then 3 comments from `/posts/:id/comments` |
| **Theme toggle** | Click "Switch to dark" | Box background switches instantly |
| **Hide box** | Click "Hide box" | Box disappears and text confirms `use()` was skipped |
| **Hide then toggle** | Hide box, switch theme, show box | Box appears with the new theme — context was read lazily |

### Verify the waterfall is avoided

1. Open DevTools → Network → Fetch/XHR.
2. Hard-reload (`⌘⇧R`).
3. The `/users/1` and `/posts?_limit=5` requests fire **immediately** — before the
   client JS bundles finish loading. This is because the promises were created in
   the Server Component and the fetches started during SSR.

---

## Key Rules

1. **Never create a Promise inside `use()` directly** — it must be stable. Create it outside the render function (in a Server Component, in `useState`, or via a library like SWR/React Query).
2. **Always wrap `use(promise)` in a `<Suspense>` boundary** — without one, the suspension propagates all the way up to the nearest error/suspense boundary, which may be undesirable.
3. **`use(Context)` does not require a `<Suspense>` boundary** — it reads synchronously just like `useContext`.
4. **`use()` works in both Server and Client Components for Context** — but for Promises, async Server Components (`async function Page()`) are usually simpler than `use()` unless you need the client-side benefits.
