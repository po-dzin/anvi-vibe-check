import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import Database from "better-sqlite3";

const DEFAULT_DB_PATH = "data/reflections.db";

function getDatabasePath() {
  return resolve(process.env.REFLECTIONS_DB_PATH || DEFAULT_DB_PATH);
}

function initializeDatabase(database) {
  database.pragma("journal_mode = WAL");
  database.pragma("synchronous = FULL");
  database.exec(`
    CREATE TABLE IF NOT EXISTS reflections (
      id TEXT PRIMARY KEY,
      text TEXT NOT NULL,
      sentiment TEXT NOT NULL,
      created_at TEXT NOT NULL
    )
  `);
}

export function getDatabase() {
  const databasePath = getDatabasePath();

  if (
    globalThis.__reflectionDatabase &&
    globalThis.__reflectionDatabasePath === databasePath
  ) {
    return globalThis.__reflectionDatabase;
  }

  mkdirSync(dirname(databasePath), { recursive: true });

  const database = new Database(databasePath);
  initializeDatabase(database);

  globalThis.__reflectionDatabase = database;
  globalThis.__reflectionDatabasePath = databasePath;

  return database;
}

export function closeDatabase() {
  if (globalThis.__reflectionDatabase) {
    globalThis.__reflectionDatabase.close();
    globalThis.__reflectionDatabase = undefined;
    globalThis.__reflectionDatabasePath = undefined;
  }
}
