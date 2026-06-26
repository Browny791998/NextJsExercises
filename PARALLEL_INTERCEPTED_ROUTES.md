# Parallel Routes & Intercepted Routes

Two advanced App Router features for slot-based layouts and modal routing.

---

## Concepts

### Parallel Routes (`@slot`)

A parent layout can render **multiple independent page trees at the same time** by declaring named slots as props. Each slot has its own `page.tsx`, `loading.tsx`, and `error.tsx` and can stream/suspend independently.

```
app/dashboard/
├── layout.tsx          ← receives { children, analytics, team }
├── page.tsx            ← fills the children slot
├── @analytics/
│   ├── page.tsx        ← fills the analytics slot
│   └── default.tsx     ← fallback when no page matches
└── @team/
    ├── page.tsx        ← fills the team slot
    └── default.tsx
```

### Intercepted Routes

An intercepted route **hijacks a navigation** and renders a different UI (usually a modal) without changing the URL pattern. When the user visits the URL directly (hard reload / new tab), the normal page renders instead.

| Pattern | Intercepts | Example |
|---------|-----------|---------|
| `(.)folder` | Same level | `gallery/@modal/(.)photos/[id]` intercepts `gallery/photos/[id]` |
| `(..)folder` | One level up | `app/feed/@modal/(..)post/[id]` intercepts `app/post/[id]` |
| `(..)(..)folder` | Two levels up | Deeply nested overlay |
| `(...)folder` | App root | `app/shop/@modal/(...)product/[id]` intercepts root-level `/product/:id` |

---

## Files Added

```
src/app/
├── dashboard/
│   ├── layout.tsx                     ← parallel layout: children + @analytics + @team
│   ├── page.tsx                       ← children slot
│   ├── @analytics/
│   │   ├── page.tsx                   ← analytics slot
│   │   └── default.tsx                ← fallback (returns null)
│   └── @team/
│       ├── page.tsx                   ← team slot
│       └── default.tsx                ← fallback (returns null)
└── gallery/
    ├── _lib/
    │   └── photos.ts                  ← shared photo data
    ├── _components/
    │   └── Modal.tsx                  ← "use client" modal wrapper (router.back() on close)
    ├── layout.tsx                     ← parallel layout: children + @modal
    ├── page.tsx                       ← photo grid
    ├── photos/
    │   └── [id]/
    │       └── page.tsx               ← full-page photo (shown on direct URL)
    └── @modal/
        ├── default.tsx                ← null (no modal open)
        └── (.)photos/
            └── [id]/
                └── page.tsx           ← modal photo (shown on client-side nav)
```

---

## How to Test

```bash
npm run dev
```

---

### Parallel Routes — `/dashboard`

```
http://localhost:3000/dashboard
```

**What you should see:**

```
┌─────────────────────────────┬──────────────┐
│  Overview (children)        │  Analytics   │
│                             │  Team        │
└─────────────────────────────┴──────────────┘
```

- The main column is `dashboard/page.tsx` (the `children` slot).
- The two right-side cards are `@analytics/page.tsx` and `@team/page.tsx` — separate page trees rendered in the same layout.
- Open DevTools Network tab and notice that in a real app each slot can independently stream its data.

**Why `default.tsx` matters:**

Without `default.tsx`, navigating to a child URL that has no matching page for a slot causes a **404**. The `default.tsx` returning `null` is the safe fallback that keeps the layout intact.

---

### Intercepted Routes — `/gallery` (modal routing)

#### Step 1 — See the interception

```
http://localhost:3000/gallery
```

Click any photo card. The URL changes to `/gallery/photos/1` (or whichever id), but:

- The gallery grid stays mounted in the background.
- A modal overlay appears, rendered by `@modal/(.)photos/[id]/page.tsx`.
- Click outside the modal or press ✕ to go back (`router.back()`).

#### Step 2 — See the bypass (direct URL)

Copy the photo URL (`/gallery/photos/1`) and open it in a **new tab** (or hard-reload).

- No interception happens — the normal `gallery/photos/[id]/page.tsx` renders as a full page.
- This is the fallback for users who share or bookmark the URL.

#### Step 3 — "Open full page" link

Inside the modal there is an "Open full page →" link. Clicking it uses a plain `<a>` (full navigation), which bypasses interception and loads the full-page view.

---

## How Interception Is Wired Up

```
gallery/
├── layout.tsx              ← props: { children, modal }
│                              renders both slots side-by-side
├── @modal/
│   ├── default.tsx         ← modal = null  (no overlay)
│   └── (.)photos/          ← "(.) " = intercept same-level /photos
│       └── [id]/
│           └── page.tsx    ← modal = <Modal> overlay
└── photos/
    └── [id]/
        └── page.tsx        ← shown only on direct URL access
```

When Next.js sees a **client-side navigation** from `/gallery` → `/gallery/photos/1`:
1. It matches `(.)photos/[id]` inside `@modal`.
2. Renders `gallery/layout.tsx` with `children = gallery/page.tsx` and `modal = @modal/(.)photos/1/page.tsx`.
3. Result: gallery stays visible, modal appears on top.

When the user **hard-loads** `/gallery/photos/1`:
1. No interception — `(.)` only activates for soft navigations.
2. Renders `gallery/photos/[id]/page.tsx` as the normal page.

---

## Other Interception Patterns (Reference)

### `(..)` — One level up

```
app/
├── post/
│   └── [id]/
│       └── page.tsx          ← full post page at /post/:id
└── feed/
    ├── layout.tsx            ← { children, modal }
    ├── page.tsx              ← feed list
    └── @modal/
        └── (..)post/         ← intercepts /post/:id from one level up
            └── [id]/
                └── page.tsx  ← modal version
```

URL `/post/42` opened via client nav from `/feed` → shows modal over feed.  
URL `/post/42` opened directly → shows full post page.

### `(...)` — From app root

```
app/
├── product/
│   └── [id]/
│       └── page.tsx          ← full product page at /product/:id
└── shop/
    └── category/
        ├── layout.tsx        ← { children, modal }
        ├── page.tsx
        └── @modal/
            └── (...)product/ ← intercepts /product/:id from root, regardless of depth
                └── [id]/
                    └── page.tsx
```

Use `(...)` when the target route is at the app root and the intercepting slot is deeply nested.

---

## Key Rules

1. **`default.tsx` is required** in every slot. Without it, navigating to a URL with no matching slot page throws a 404.
2. **Interception is soft-nav only.** Hard reloads, new tabs, and direct URL visits skip interception entirely and render the real page.
3. **`router.back()` is the idiomatic close action.** It pops the history stack, returning to the page the modal was opened from.
4. **The `@modal` slot renders `null` via `default.tsx`** when no photo is open — this is what keeps the layout from breaking on the gallery index.
5. **Slot folders (`@folder`) are invisible to the URL.** They exist only in the file system to pass render trees to the parent layout.
