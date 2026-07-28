# Authentication example

Implementation of the patterns from the Next.js [authentication guide](https://nextjs.org/docs/app/guides/authentication), wired up end-to-end against a real SQLite database (via `better-sqlite3` + `drizzle-orm`) instead of pseudocode.

This is a hand-rolled educational implementation, not a production auth system. The guide itself recommends a library (Auth.js, Clerk, etc.) for real projects.

## What's implemented

| Guide section | File(s) |
| --- | --- |
| Sign-up/login forms + Server Actions | [src/ui/signup-form.tsx](src/ui/signup-form.tsx), [src/ui/login-form.tsx](src/ui/login-form.tsx), [src/actions/auth.ts](src/actions/auth.ts) |
| Form validation with Zod | [src/lib/definitions.ts](src/lib/definitions.ts) |
| Password hashing | `bcryptjs` in [src/actions/auth.ts](src/actions/auth.ts) |
| Stateless session signing (JWT via `jose`) | `encrypt`/`decrypt` in [src/lib/session.ts](src/lib/session.ts) |
| Database sessions | `sessions` table in [src/lib/db/schema.ts](src/lib/db/schema.ts), `createSession`/`updateSession`/`deleteSession` in [src/lib/session.ts](src/lib/session.ts) |
| Optimistic checks with Proxy (formerly Middleware) | [src/proxy.ts](src/proxy.ts) |
| Data Access Layer (DAL) | [src/lib/dal.ts](src/lib/dal.ts) — `verifySession()` (checks the JWT **and** the `sessions` row), `getUser()` |
| Data Transfer Objects (DTO) | [src/lib/dto.ts](src/lib/dto.ts) — `getProfileDTO()` masks fields by viewer role/team |
| Auth checks in Server Components (role-based render) | [src/app/dashboard/page.tsx](src/app/dashboard/page.tsx) |
| Auth checks in layouts (fetch data, don't gate) | [src/app/dashboard/layout.tsx](src/app/dashboard/layout.tsx) |
| Auth checks in leaf components | [src/ui/admin-actions.tsx](src/ui/admin-actions.tsx) |
| Auth checks in Server Actions | [src/actions/admin.ts](src/actions/admin.ts) (`promoteToAdmin`, admin-only) |
| Auth checks in Route Handlers (401 vs 403) | [src/app/api/profile/route.ts](src/app/api/profile/route.ts) |

**Not implemented:** the "Context Providers" section. It documents a caveat about a hypothetical third-party `auth-lib` React context and doesn't apply here — there's nothing to build for it.

## How it fits together

- Passwords are hashed with `bcryptjs` before being stored in the `users` table.
- On signup/login, a row is inserted into `sessions` (`userId`, `expiresAt`), and a JWT containing `{ sessionId, userId }` is signed and set as an `httpOnly`, `sameSite=lax` cookie named `session`.
- `src/proxy.ts` runs on every request and does an **optimistic** check: it decrypts the cookie (no DB call) and redirects unauthenticated users away from `/dashboard`, and authenticated users away from `/login`/`/signup`.
- `verifySession()` in the DAL does the **secure** check: it decrypts the cookie *and* confirms the session id still exists (and isn't expired) in the `sessions` table, so a deleted/expired session is rejected even if the JWT itself still verifies.
- `/api/profile` demonstrates the two-tier check from the guide: no session → `401`, session but wrong role → `403`.
- The `role` column on `users` (`user` | `admin`) drives all the role-based examples (dashboard messaging, `AdminActions` leaf component, `/api/profile`, `promoteToAdmin` action).

## Setup

Dependencies are already installed. A `SESSION_SECRET` was generated into `.env` (gitignored). The SQLite file (`sqlite.db`) is created automatically on first run and is also gitignored — delete it any time to reset all users/sessions.

```bash
npm run dev
```

## How to test

### Walkthrough in the browser

1. Visit `http://localhost:3000/` — you'll see Sign up / Log in / Dashboard links.
2. Go to `/dashboard` directly while logged out → redirected to `/login` (Proxy optimistic check).
3. `/signup` → fill in a name, a valid email, and a password meeting the policy (8+ chars, letter, number, special char). Field-level errors show inline as you submit invalid data.
4. On success you're redirected to `/dashboard`, showing your name, role (`user` by default), a JSON profile rendered through the DTO layer, and a "regular user" message. The admin-only buttons are absent.
5. Try signing up again with the same email → "An account with that email already exists."
6. Log out from the dashboard nav → redirected to `/login`, and revisiting `/dashboard` bounces you back to `/login`.
7. Log back in at `/login` with a wrong password → generic "Invalid email or password." (doesn't reveal whether the email exists).

### Promote a user to admin and see role-gating flip

```bash
sqlite3 sqlite.db "update users set role='admin' where email='you@example.com';"
```

Reload `/dashboard` — the admin-only buttons and "You have admin privileges" message now appear.

### Route Handler tiered auth

```bash
# No session cookie -> 401
curl -i http://localhost:3000/api/profile

# Logged in as a non-admin -> 403
curl -i -b cookies.txt http://localhost:3000/api/profile

# Logged in as admin -> 200 with { id, name, email }
curl -i -b cookies.txt http://localhost:3000/api/profile
```

(Use `curl -c cookies.txt ...` against the login form, or copy the `session` cookie from your browser's dev tools, to populate `cookies.txt`.)

### Inspect the database directly

```bash
sqlite3 sqlite.db "select id, name, email, role from users;"
sqlite3 sqlite.db "select * from sessions;"
```

Logging out deletes the corresponding row from `sessions` (and clears the cookie) — confirm with the query above before/after.

## Verified while building this

All of the above was exercised directly (build + `npm run dev` + `curl`/`sqlite3`), not just written and assumed to work:
- Signup creates a `users` row (hashed password) and a `sessions` row, and sets the cookie.
- Dashboard renders the correct name/role/DTO output for the logged-in user.
- `/dashboard` and `/api/profile` correctly gate by auth state and role (307 / 401 / 403 as expected).
- Duplicate signup and wrong-password login return the expected error messages.
- Logout deletes the `sessions` row and the cookie; `/dashboard` then redirects to `/login` again.
