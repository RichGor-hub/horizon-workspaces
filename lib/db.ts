import { Pool } from "pg";

const globalForPool = globalThis as typeof globalThis & { horizonDbPool?: Pool };

function createPool() {
  return new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.PGSSLMODE === "require" ? true : undefined,
    max: 5,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000
  });
}

export const db = globalForPool.horizonDbPool ?? createPool();

if (process.env.NODE_ENV !== "production") {
  globalForPool.horizonDbPool = db;
}
