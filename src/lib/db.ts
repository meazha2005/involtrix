import mysql from "mysql2/promise";

declare global {
  // eslint-disable-next-line no-var
  var __involtrixDbPool: mysql.Pool | undefined;
}

function getRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required database environment variable: ${name}`);
  }
  return value;
}

export function getDbPool(): mysql.Pool {
  if (!globalThis.__involtrixDbPool) {
    const port = Number.parseInt(process.env.DB_PORT ?? "3306", 10);
    const useSsl = (process.env.DB_SSL ?? "false").toLowerCase() === "true";

    globalThis.__involtrixDbPool = mysql.createPool({
      host: getRequiredEnv("DB_HOST"),
      port: Number.isFinite(port) ? port : 3306,
      user: getRequiredEnv("DB_USER"),
      password: getRequiredEnv("DB_PASS"),
      database: getRequiredEnv("DB_NAME"),
      waitForConnections: true,
      connectionLimit: 10,
      maxIdle: 5,
      idleTimeout: 60_000,
      queueLimit: 0,
      connectTimeout: 10_000,
      enableKeepAlive: true,
      keepAliveInitialDelay: 10_000,
      timezone: "Z",
      charset: "utf8mb4",
      ssl: useSsl ? { rejectUnauthorized: true } : undefined,
    });
  }

  return globalThis.__involtrixDbPool;
}

export async function pingDatabase(): Promise<boolean> {
  const pool = getDbPool();
  const [rows] = await pool.query("SELECT 1 AS ok");
  return Array.isArray(rows) && rows.length > 0;
}
