# Next.js Routing Files

Tracks every routing file added to `src/app/` and how to test each one.

---

## Files Added

| File | Convention | Purpose |
|------|-----------|---------|
| `src/app/loading.tsx` | `loading` | Shown automatically while a page or layout suspends |
| `src/app/not-found.tsx` | `not-found` | Rendered when `notFound()` is called or the URL has no match |
| `src/app/error.tsx` | `error` | Catches errors thrown inside the route segment (Client Component) |
| `src/app/global-error.tsx` | `global-error` | Catches errors in the root layout itself (must own `<html>/<body>`) |
| `src/app/api/hello/route.ts` | `route` | API endpoint at `/api/hello` — handles GET and POST |
| `src/app/template.tsx` | `template` | Like layout but **re-mounts** on every navigation |
| `src/app/default.tsx` | `default` | Fallback rendered when a parallel route slot has no matching page |

### Already present (from Create Next App)

| File | Convention | Purpose |
|------|-----------|---------|
| `src/app/layout.tsx` | `layout` | Root layout — persists across navigations, wraps all pages |
| `src/app/page.tsx` | `page` | Home page rendered at `/` |

---

## How to Test Each File

Start the dev server first:

```bash
npm run dev
# → http://localhost:3000
```

---

### `layout.tsx` — Root Layout

Already wraps every page. Verify by navigating between routes and confirming the
`<html>` and `<body>` tags (and any shared UI you add) stay mounted.

---

### `page.tsx` — Home Page

Visit [http://localhost:3000](http://localhost:3000).  
You should see the default Create Next App landing page.

---

### `loading.tsx` — Loading UI

Add a deliberate delay to `src/app/page.tsx` to trigger Suspense:

```tsx
// src/app/page.tsx (temporary)
export default async function Home() {
  await new Promise((r) => setTimeout(r, 3000)); // 3-second fake delay
  return <div>Page loaded</div>;
}
```

Reload the page. The spinner from `loading.tsx` should appear for 3 seconds before
the page content renders. Remove the delay when done.

---

### `not-found.tsx` — 404 Page

Visit any URL that doesn't exist, e.g.:

```
http://localhost:3000/this-does-not-exist
```

You should see the 404 heading and "Back to Home" link.

You can also trigger it programmatically from any Server Component:

```tsx
import { notFound } from "next/navigation";

export default function Page() {
  notFound(); // renders not-found.tsx
}
```

---

### `error.tsx` — Error Boundary

Add a page that throws to see the error UI:

```tsx
// src/app/boom/page.tsx (temporary test file)
export default function BoomPage() {
  throw new Error("Test error from boom page");
}
```

Visit [http://localhost:3000/boom](http://localhost:3000/boom).  
You should see the "Something went wrong!" message and a **Try again** button.

> Note: In development Next.js shows an error overlay on top. Click **outside** the
> overlay or press `Escape` to dismiss it and see your `error.tsx` underneath.

---

### `global-error.tsx` — Global Error Boundary

This catches errors thrown **inside `layout.tsx` itself** — the hardest to trigger.

**Test in production mode** (it doesn't replace the dev overlay in development):

```bash
npm run build && npm start
```

Temporarily throw in `layout.tsx`:

```tsx
export default function RootLayout({ children }) {
  throw new Error("Layout exploded");
  // ...
}
```

Visit any page and you should see the `global-error.tsx` "Critical Error" UI.  
Undo the throw afterward.

---

### `route.ts` — API Endpoint (`/api/hello`)

**GET request** — open in browser or run in terminal:

```bash
curl http://localhost:3000/api/hello
# → {"message":"Hello from the API route!"}
```

**POST request:**

```bash
curl -X POST http://localhost:3000/api/hello \
  -H "Content-Type: application/json" \
  -d '{"name":"Next.js"}'
# → {"message":"Data received","data":{"name":"Next.js"}}
```

---

### `template.tsx` — Re-rendered Layout

`template.tsx` wraps pages just like `layout.tsx`, but **re-mounts on every
navigation** instead of persisting.

To see the difference, add a timestamp or counter inside `template.tsx`:

```tsx
export default function Template({ children }: { children: React.ReactNode }) {
  console.log("Template mounted at", Date.now());
  return <>{children}</>;
}
```

Navigate between two pages and watch the browser console — you'll see a new log
each time, proving the component re-mounted.  
A `layout.tsx` with the same log would only fire once.

---

### `default.tsx` — Parallel Route Fallback

`default.tsx` is only active when you use **parallel routes** (folders prefixed
with `@`, e.g. `@modal`, `@sidebar`).

Minimal setup to test:

1. Create `src/app/@sidebar/page.tsx` — shown when `/` is visited.
2. Create `src/app/@sidebar/about/page.tsx` — shown at `/about`.
3. Visit `/about`. If `@sidebar/about/page.tsx` didn't exist, `default.tsx` would
   render in the `@sidebar` slot instead of a 404.

---

## File Tree (after all additions)

```
src/app/
├── api/
│   └── hello/
│       └── route.ts          ← API endpoint
├── default.tsx               ← Parallel route fallback
├── error.tsx                 ← Route-level error boundary
├── favicon.ico
├── global-error.tsx          ← Root-layout error boundary
├── globals.css
├── layout.tsx                ← Root layout (pre-existing)
├── loading.tsx               ← Suspense loading UI
├── not-found.tsx             ← 404 UI
├── page.tsx                  ← Home page (pre-existing)
└── template.tsx              ← Re-rendered layout
```
