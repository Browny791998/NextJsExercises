# Dynamic Routes, Route Groups & Private Folders

Tracks every file added for dynamic routing, route groups, and private folders.

---

## Concepts at a Glance

| Pattern | Syntax | What it does |
|---------|--------|--------------|
| Dynamic segment | `[segment]` | Captures one URL segment as a string param |
| Catch-all | `[...segment]` | Captures one **or more** segments as a string array |
| Optional catch-all | `[[...segment]]` | Same as catch-all but also matches the bare parent URL |
| Route group | `(group)` | Groups files without affecting the URL; enables shared layouts |
| Private folder | `_folder` | Opts the folder out of routing; safe for colocated utilities |

---

## Files Added

```
src/app/
├── (marketing)/
│   └── about/
│       └── page.tsx          ← /about  (group name stripped from URL)
├── (shop)/
│   ├── layout.tsx            ← shared nav for all (shop) routes
│   └── cart/
│       └── page.tsx          ← /cart
├── blog/
│   ├── _components/
│   │   └── Post.tsx          ← private UI component (not routable)
│   ├── _lib/
│   │   └── data.ts           ← private data/utils (not routable)
│   ├── [slug]/
│   │   └── page.tsx          ← /blog/:slug
│   └── page.tsx              ← /blog
├── docs/
│   └── [[...slug]]/
│       └── page.tsx          ← /docs  AND  /docs/a/b/c
└── shop/
    └── [...slug]/
        └── page.tsx          ← /shop/a  AND  /shop/a/b/c
```

---

## How to Test Each Pattern

Start the dev server first:

```bash
npm run dev
# → http://localhost:3000
```

---

### `[slug]` — Single Dynamic Segment

**File:** `src/app/blog/[slug]/page.tsx`  
**Receives:** `params.slug` → `string`

| URL | `slug` value |
|-----|-------------|
| `/blog/my-first-post` | `"my-first-post"` |
| `/blog/dynamic-routes-in-nextjs` | `"dynamic-routes-in-nextjs"` |
| `/blog/anything` | `"anything"` (triggers 404 via `notFound()`) |

**Test URLs:**
```
http://localhost:3000/blog
http://localhost:3000/blog/my-first-post
http://localhost:3000/blog/dynamic-routes-in-nextjs
http://localhost:3000/blog/route-groups-explained
http://localhost:3000/blog/does-not-exist   ← should show 404
```

---

### `[...slug]` — Catch-All Segment

**File:** `src/app/shop/[...slug]/page.tsx`  
**Receives:** `params.slug` → `string[]`

| URL | `slug` value |
|-----|-------------|
| `/shop/clothing` | `["clothing"]` |
| `/shop/clothing/shirts` | `["clothing", "shirts"]` |
| `/shop/a/b/c/d` | `["a", "b", "c", "d"]` |
| `/shop` | 404 — catch-all requires at least one segment |

**Test URLs:**
```
http://localhost:3000/shop/clothing
http://localhost:3000/shop/clothing/shirts
http://localhost:3000/shop/electronics/laptops/gaming
```

> The page renders each segment as a labelled badge so you can see the array structure.

---

### `[[...slug]]` — Optional Catch-All Segment

**File:** `src/app/docs/[[...slug]]/page.tsx`  
**Receives:** `params.slug` → `string[] | undefined`

| URL | `slug` value |
|-----|-------------|
| `/docs` | `undefined` |
| `/docs/layouts-and-pages` | `["layouts-and-pages"]` |
| `/docs/api-reference/use-router` | `["api-reference", "use-router"]` |

**Test URLs:**
```
http://localhost:3000/docs
http://localhost:3000/docs/layouts-and-pages
http://localhost:3000/docs/api-reference/use-router
```

> When `slug` is `undefined` the page shows a special "Docs Home" message explaining the optional behaviour.

---

### `(marketing)` — Route Group

**File:** `src/app/(marketing)/about/page.tsx`  
**URL:** `/about` (the `(marketing)` folder name is invisible to the router)

```
http://localhost:3000/about
```

- The page tells you its own file path vs its URL to make the contrast clear.
- You can add a `(marketing)/layout.tsx` to give `/about` (and any sibling pages) a shared header/footer without affecting routes outside the group.

---

### `(shop)` — Route Group with Shared Layout

**Files:**
- `src/app/(shop)/layout.tsx` — renders a nav bar shared by all `(shop)` pages
- `src/app/(shop)/cart/page.tsx` → `/cart`

```
http://localhost:3000/cart
```

- The "Shop Nav" bar at the top comes from `(shop)/layout.tsx`.
- Add more pages (e.g. `(shop)/checkout/page.tsx`) and they will all get the same nav bar automatically.
- Pages outside `(shop)` (like `/blog` or `/docs`) do **not** get this layout.

---

### `_components` & `_lib` — Private Folders

**Files:**
- `src/app/blog/_components/Post.tsx` — UI card, imported by `blog/page.tsx`
- `src/app/blog/_lib/data.ts` — mock post list and `getPost()` helper

These are **not routable**. Visiting `/blog/_components` returns a 404 — the underscore prefix tells Next.js to exclude the folder from the routing system entirely.

**Verify non-routability:**
```
http://localhost:3000/blog/_components   ← should 404
http://localhost:3000/blog/_lib          ← should 404
```

**Verify the files are used:**
```
http://localhost:3000/blog               ← index page, uses Post.tsx + data.ts
http://localhost:3000/blog/my-first-post ← detail page, uses data.ts for lookup
```

---

## Key Rules to Remember

1. **`[...slug]` requires at least one segment.** `/shop` alone is a 404; use `[[...slug]]` if you also need the bare URL.
2. **`[[...slug]]` at the root of a segment handles both the index and all deeper paths** — one file covers `/docs` and `/docs/a/b/c`.
3. **Route groups do not affect URLs** — `(group)` only matters for layout nesting and file organisation.
4. **Private folders are never routable** — prefix any folder with `_` to safely colocate components, hooks, or utilities next to the pages that use them.
5. **`params` is a Promise in Next.js 15+** — always `await params` before destructuring.
