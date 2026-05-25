import { scoreReflection } from "@/lib/sentiment";
import { getDatabase } from "@/lib/sqlite";

export function getReflections() {
  const database = getDatabase();
  const reflections = database
    .prepare(
      `
        SELECT id, text, sentiment, created_at
        FROM reflections
        ORDER BY rowid DESC
      `
    )
    .all();

  return reflections.map((reflection) => ({
    id: reflection.id,
    text: reflection.text,
    sentiment: reflection.sentiment,
    createdAt: reflection.created_at
  }));
}

export function addReflection(text) {
  const database = getDatabase();
  const entry = {
    id: crypto.randomUUID(),
    text,
    createdAt: new Date().toISOString(),
    ...scoreReflection(text)
  };

  database
    .prepare(
      `
        INSERT INTO reflections (id, text, sentiment, created_at)
        VALUES (?, ?, ?, ?)
      `
    )
    .run(entry.id, entry.text, entry.sentiment, entry.createdAt);

  return entry;
}

export function deleteReflection(id) {
  const result = getDatabase()
    .prepare(
      `
        DELETE FROM reflections
        WHERE id = ?
      `
    )
    .run(id);

  return result.changes > 0;
}

export function resetReflections() {
  getDatabase().prepare("DELETE FROM reflections").run();
}
