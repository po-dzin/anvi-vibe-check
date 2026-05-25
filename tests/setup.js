import { rmSync } from "node:fs";
import { resolve } from "node:path";

const testDatabasePath = resolve(".tmp/test-reflections.db");

process.env.REFLECTIONS_DB_PATH = testDatabasePath;

rmSync(testDatabasePath, { force: true });
