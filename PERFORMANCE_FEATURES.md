# Performance Features

Covers streaming, prefetching, bundle analysis, `useLinkStatus`, and the native History API.

---

## Files Added / Changed

```
src/app/
├── streaming/
│   ├── page.tsx                      ← Suspense streaming demo (4 independent boundaries)
│   └── _components/
│       └── SlowBlock.tsx             ← async server component with configurable delay
├── prefetch/
│   ├── page.tsx                      ← three prefetch strategies + useLinkStatus demo
│   └── _components/
│       └── NavLink.tsx               ← "use client" Link wrapper with Spinner (useLinkStatus)
└── native-history/
    └── page.tsx                      ← "use client" pushState / replaceState / popstate demo

next.config.ts                        ← wrapped with withBundleAnalyzer
package.json                          ← added "analyze" script
```

---

## 1. Streaming

**URL:** `http://localhost:3000/streaming`

### How it works

Next.js uses React's streaming render pipeline: the HTML shell is sent to the browser immediately, then each `<Suspense>` boundary flushes its content as a separate chunk once the async work behind it resolves.

```tsx
// Synchronous — part of the first HTML chunk
<InstantBlock />

// Each boundary resolves and streams independently
<Suspense fallback={<Skeleton />}>
  <SlowBlock delay={1000} />   {/* streams at ~1s */}
</Suspense>

<Suspense fallback={<Skeleton />}>
  <SlowBlock delay={2500} />   {/* streams at ~2.5s */}
</Suspense>

<Suspense fallback={<Skeleton />}>
  <SlowBlock delay={4000} />   {/* streams at ~4s */}
</Suspense>
```

`SlowBlock` is an **async Server Component**:

```tsx
export default async function SlowBlock({ delay, label, items }) {
  await new Promise<void>((r) => setTimeout(r, delay)); // simulates a slow DB/API
  return <div>...</div>;
}
```

### Test steps

```bash
npm run dev
# → http://localhost:3000/streaming
```

1. Open the page and watch the skeleton placeholders appear instantly.
2. Block A (green dot) swaps in after ~1s, Block B after ~2.5s, Block C after ~4s.
3. **Verify streaming in DevTools:**
   - Network tab → filter by `Doc` or `streaming`
   - Disable cache (☐ checkbox)
   - Hard-reload (`⌘⇧R` / `Ctrl+Shift+R`)
   - In the "Timing" panel you'll see TTFB near 0ms and content arriving in chunks over time

### Key rule

Without a `<Suspense>` boundary, any async work in a Server Component blocks the entire route's HTML. Wrap each independently-fetchable piece in its own boundary.

---

## 2. Prefetching

**URL:** `http://localhost:3000/prefetch`

### How it works

The Next.js `<Link>` component accepts a `prefetch` prop with three values:

| Prop value | Behaviour (production) |
|------------|----------------------|
| `true` | Fetches the full route payload immediately when the link mounts |
| `null` (default) | Fetches static segment data when the link enters the viewport |
| `false` | No prefetch — fetches only when the user clicks |

> **Development note:** Prefetch is disabled in `next dev` regardless of the prop. Use `npm run build && npm start` to observe real differences.

### Test steps (production mode)

```bash
npm run build && npm start
# → http://localhost:3000/prefetch
```

1. Open DevTools → Network → filter by `Fetch/XHR`.
2. **`prefetch={true}` row:** A prefetch request fires as soon as the page loads.
3. **`prefetch={null}` row:** A prefetch fires when the link scrolls into view.
4. **`prefetch={false}` row:** No prefetch — the request fires only on click. You'll see the spinner.

---

## 3. `useLinkStatus`

**File:** [src/app/prefetch/_components/NavLink.tsx](src/app/prefetch/_components/NavLink.tsx)

### How it works

`useLinkStatus` is a hook from `next/link` that returns `{ pending: boolean }`. It must be called inside a **descendant** of `<Link>` — it subscribes to the pending state of its nearest enclosing `<Link>`.

```tsx
"use client";
import { useLinkStatus } from "next/link";

function Spinner() {
  const { pending } = useLinkStatus(); // true while navigation is in-flight
  return pending ? <LoadingIcon /> : null;
}

// Spinner must be rendered INSIDE the <Link>:
<Link href="/streaming" prefetch={false}>
  Dashboard
  <Spinner />       {/* ✓ descendant of Link */}
</Link>
```

### When `pending` is `true`

From the moment the user clicks the link until the destination page's data is ready and the route transition commits. With `prefetch={false}`, this is very visible because nothing is preloaded.

### Test steps

```
http://localhost:3000/prefetch
```

1. Click **"prefetch={false} — Disabled"** link.
2. A spinner appears immediately on the right side of the row while `/streaming` loads.
3. The spinner disappears once the streaming page is ready.

---

## 4. Bundle Analyzer

### Setup

`@next/bundle-analyzer` wraps the Next.js config and, when `ANALYZE=true`, opens two interactive treemap visualisations after a build:
- **Client bundle** — JavaScript sent to the browser
- **Server bundle** — JavaScript run on the server/edge

**`next.config.ts`:**
```ts
import withBundleAnalyzer from "@next/bundle-analyzer";

export default withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
})({ /* nextConfig */ });
```

**`package.json`:**
```json
"analyze": "ANALYZE=true next build"
```

### Run the analyzer

```bash
npm run analyze
```

Two HTML files open in your browser automatically:
- `.next/analyze/client.html` — client bundle treemap
- `.next/analyze/server.html` — server bundle treemap

### How to read the treemap

- **Rectangle size** = bytes in the bundle.
- **Hover** a rectangle to see the exact module path and size.
- **Click** to zoom into a package.

### What to look for

| Signal | Action |
|--------|--------|
| A library takes up a large share | Check if it has a lighter alternative or can be dynamically imported |
| `node_modules` dominates a client chunk | Move that import to a Server Component so it never ships to the browser |
| A page chunk is unexpectedly large | Check for accidental barrel-file imports that pull in the entire library |

### Optimising with dynamic import

```tsx
// Before — entire charting library in every client bundle
import { LineChart } from "recharts";

// After — loaded only when the component renders on the client
import dynamic from "next/dynamic";
const LineChart = dynamic(() => import("recharts").then((m) => m.LineChart));
```

---

## 5. Native History API

**URL:** `http://localhost:3000/native-history`

### How it works

`window.history.pushState` and `window.history.replaceState` update the browser URL bar and the browser's history stack **without** triggering a page navigation. Next.js 14.3+ monitors these calls and syncs its internal router — so hooks like `usePathname()` and `useSearchParams()` update automatically.

| Method | Effect on history stack | Back button |
|--------|------------------------|-------------|
| `pushState(state, "", path)` | Adds a new entry | Goes back to the previous URL |
| `replaceState(state, "", path)` | Replaces the current entry | Goes back to the entry before the replaced one |

The `popstate` DOM event fires whenever the user presses Back / Forward — listen for it to keep your React state in sync.

```tsx
useEffect(() => {
  const onPop = () => setCurrentPath(window.location.pathname);
  window.addEventListener("popstate", onPop);
  return () => window.removeEventListener("popstate", onPop);
}, []);
```

### Test steps

```
http://localhost:3000/native-history
```

1. Click **pushState → /step-1** → URL changes, a "push" entry appears in the log.
2. Click **pushState → /step-2** → another push entry.
3. Click **replaceState → /replaced** → the last log entry changes to "replace" (no new entry added).
4. Click **history.back()** (or browser Back button) → URL reverts, a "pop" entry appears in blue.
5. Notice that the page **never reloads** — all URL changes are in-memory only.

### When to use this instead of `router.push()`

| Use | Why |
|-----|-----|
| Multi-step form with browser back support | `pushState` per step without fetching a new page |
| Filter / sort state in the URL | `replaceState` keeps the URL readable without growing the history stack |
| Wizard flows where "back" should undo a step | `pushState`, then listen to `popstate` to revert the UI |

---

## Start all demos

```bash
npm run dev
```

| Page | URL |
|------|-----|
| Streaming | http://localhost:3000/streaming |
| Prefetch + useLinkStatus | http://localhost:3000/prefetch |
| Native History API | http://localhost:3000/native-history |
| Bundle analyzer | `npm run analyze` (build required) |
