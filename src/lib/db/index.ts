import "server-only";
import path from "node:path";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";

const sqlite = new Database(path.join(process.cwd(), "sqlite.db"), {
  // Next.js collects page data across several worker processes that can
  // all open this file at once; wait instead of throwing SQLITE_BUSY.
  timeout: 5000,
});
sqlite.pragma("journal_mode = WAL");
sqlite.pragma("foreign_keys = ON");

// Educational setup: tables are created directly instead of via drizzle-kit
// migrations to keep this example runnable with no extra CLI steps.
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user',
    team TEXT NOT NULL DEFAULT 'general',
    created_at TEXT NOT NULL DEFAULT (current_timestamp)
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  );
`);

export const db = drizzle(sqlite, { schema });
