import { readFile } from "node:fs/promises";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL is required to run Horizon database migrations.");
  process.exit(1);
}

const pool = new Pool({
  connectionString,
  ssl: process.env.PGSSLMODE === "require" ? true : undefined,
  max: 1,
  connectionTimeoutMillis: 15_000
});

let client;
try {
  client = await pool.connect();
  const schema = await readFile(new URL("../db/schema.sql", import.meta.url), "utf8");

  // Keep BEGIN, schema DDL and COMMIT on the same PostgreSQL connection.
  await client.query("BEGIN");
  await client.query(schema);
  await client.query("COMMIT");
  console.info("Horizon Workspaces database schema is ready.");
} catch (error) {
  if (client) await client.query("ROLLBACK").catch(() => undefined);
  console.error("Horizon database migration failed:", error);
  process.exitCode = 1;
} finally {
  client?.release();
  await pool.end();
}
