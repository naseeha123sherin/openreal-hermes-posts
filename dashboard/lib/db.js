import Database from "better-sqlite3";
import { join } from "node:path";
import { existsSync } from "node:fs";

// Singleton connection. The DB is created/seeded by `npm run seed` (predev).
let _db = null;

export function getDb() {
  if (_db) return _db;
  const dbPath = join(process.cwd(), "data", "dashboard.db");
  if (!existsSync(dbPath)) {
    // No DB yet — caller should fall back to mock data.
    return null;
  }
  _db = new Database(dbPath, { readonly: true, fileMustExist: true });
  _db.pragma("journal_mode = WAL");
  return _db;
}

export function query(sql, params = []) {
  const db = getDb();
  if (!db) return null;
  try {
    return db.prepare(sql).all(...params);
  } catch {
    return null;
  }
}

export function queryOne(sql, params = []) {
  const rows = query(sql, params);
  return rows && rows.length ? rows[0] : null;
}
