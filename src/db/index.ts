import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// Lazy initialization — the connection is only created when first used,
// not at module import time. This allows `next build` to succeed without
// DATABASE_URL being present in the build environment.
function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error(
      "DATABASE_URL is not set. Add it to .env.local for development or to your Vercel environment variables for production."
    );
  }
  const sql = neon(process.env.DATABASE_URL);
  return drizzle(sql, { schema });
}

let _db: ReturnType<typeof getDb> | null = null;

export function db() {
  if (!_db) _db = getDb();
  return _db;
}

