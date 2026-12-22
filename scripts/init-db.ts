import "dotenv/config";
import { config as loadEnv } from "dotenv";
import path from "node:path";
import bcrypt from "bcryptjs";
import mysql from "mysql2/promise";
import type { RowDataPacket } from "mysql2/promise";

loadEnv({ path: path.resolve(process.cwd(), ".env.local"), override: false });

async function main() {
  const host = process.env.DB_HOST;
  const port = Number.parseInt(process.env.DB_PORT ?? "3306", 10);
  const user = process.env.DB_USER;
  const password = process.env.DB_PASS;
  const database = process.env.DB_NAME;

  if (!host || !user || !password || !database) {
    throw new Error(
      "Missing DB_HOST, DB_USER, DB_PASS, or DB_NAME in .env.local"
    );
  }

  const adminUsername = (process.env.ADMIN_INITIAL_USER ?? "admin").trim();
  const adminPassword = process.env.ADMIN_INITIAL_PASSWORD;
  if (!adminPassword || adminPassword.length < 8) {
    throw new Error(
      "Set ADMIN_INITIAL_PASSWORD (min 8 chars) in .env.local before running db:init"
    );
  }

  const connection = await mysql.createConnection({
    host,
    port: Number.isFinite(port) ? port : 3306,
    user,
    password,
    database,
    connectTimeout: 12_000,
    charset: "utf8mb4",
  });

  try {
    console.log(`Connected to ${database}@${host}:${port}`);

    // Strictly ONLY CREATE TABLE IF NOT EXISTS with "involtrix_" prefix.
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS involtrix_admins (
        id INT(10) UNSIGNED NOT NULL AUTO_INCREMENT,
        username VARCHAR(60) NOT NULL,
        display_name VARCHAR(100) NOT NULL DEFAULT 'Administrator',
        email VARCHAR(150) NULL,
        password_hash VARCHAR(255) NOT NULL,
        role ENUM('superadmin', 'manager') NOT NULL DEFAULT 'superadmin',
        is_active TINYINT(1) NOT NULL DEFAULT 1,
        last_login_at DATETIME NULL,
        last_login_ip VARCHAR(45) NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY uk_involtrix_admins_username (username)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS involtrix_sessions (
        id BIGINT(20) UNSIGNED NOT NULL AUTO_INCREMENT,
        token_hash CHAR(64) NOT NULL,
        admin_id INT(10) UNSIGNED NOT NULL,
        ip_address VARCHAR(64) NULL,
        user_agent VARCHAR(255) NULL,
        expires_at DATETIME NOT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY uk_involtrix_sessions_token_hash (token_hash),
        KEY idx_involtrix_sessions_admin_id (admin_id),
        KEY idx_involtrix_sessions_expires_at (expires_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS involtrix_login_attempts (
        id INT(10) UNSIGNED NOT NULL AUTO_INCREMENT,
        ip_address VARCHAR(45) NOT NULL,
        username VARCHAR(60) NOT NULL DEFAULT '',
        attempted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        KEY idx_involtrix_login_ip_time (ip_address, attempted_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS involtrix_enquiries (
        id INT(10) UNSIGNED NOT NULL AUTO_INCREMENT,
        reference_code VARCHAR(24) NOT NULL,
        full_name VARCHAR(120) NOT NULL,
        email VARCHAR(160) NOT NULL,
        phone VARCHAR(40) NULL,
        company VARCHAR(140) NULL,
        service_interest VARCHAR(120) NOT NULL DEFAULT 'General Consultation',
        budget_range VARCHAR(60) NULL,
        timeline VARCHAR(60) NULL,
        subject VARCHAR(180) NOT NULL,
        message TEXT NOT NULL,
        status ENUM('new', 'in_review', 'quoted', 'resolved', 'archived') NOT NULL DEFAULT 'new',
        priority ENUM('low', 'normal', 'high', 'urgent') NOT NULL DEFAULT 'normal',
        source_page VARCHAR(60) NOT NULL DEFAULT 'contact',
        ip_address VARCHAR(45) NULL,
        user_agent VARCHAR(255) NULL,
        assigned_admin_id INT(10) UNSIGNED NULL,
        responded_at DATETIME NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY uk_involtrix_enquiries_ref (reference_code),
        KEY idx_involtrix_enquiries_status (status),
        KEY idx_involtrix_enquiries_priority (priority),
        KEY idx_involtrix_enquiries_created_at (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS involtrix_enquiry_notes (
        id INT(10) UNSIGNED NOT NULL AUTO_INCREMENT,
        enquiry_id INT(10) UNSIGNED NOT NULL,
        admin_id INT(10) UNSIGNED NULL,
        admin_name VARCHAR(100) NOT NULL DEFAULT 'Admin',
        note_text TEXT NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        KEY idx_involtrix_notes_enquiry_id (enquiry_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS involtrix_audit_logs (
        id INT(10) UNSIGNED NOT NULL AUTO_INCREMENT,
        admin_id INT(10) UNSIGNED NULL,
        admin_username VARCHAR(60) NOT NULL DEFAULT 'system',
        action VARCHAR(80) NOT NULL,
        entity_type VARCHAR(40) NULL,
        entity_id INT(10) UNSIGNED NULL,
        details VARCHAR(255) NULL,
        ip_address VARCHAR(45) NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        KEY idx_involtrix_audit_created_at (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    console.log("Verified all involtrix_* tables exist.");

    const [existing] = await connection.execute<RowDataPacket[]>(
      "SELECT id FROM involtrix_admins WHERE username = ? LIMIT 1",
      [adminUsername]
    );

    if (existing.length === 0) {
      const passwordHash = await bcrypt.hash(adminPassword, 12);
      await connection.execute(
        `INSERT INTO involtrix_admins (username, password_hash, display_name, role, is_active)
         VALUES (?, ?, 'Involtrix Administrator', 'superadmin', 1)`,
        [adminUsername, passwordHash]
      );
      console.log(`Seeded admin account: ${adminUsername} (bcrypt cost 12)`);
    } else {
      console.log(
        `Admin account '${adminUsername}' already exists — left untouched.`
      );
    }

    const [tables] = await connection.execute<RowDataPacket[]>(
      "SHOW TABLES LIKE 'involtrix_%'"
    );
    console.log(
      "Active involtrix_* tables:",
      tables.map((r) => Object.values(r)[0])
    );
  } finally {
    await connection.end();
  }
}

main().catch((err) => {
  console.error("db:init failed:", err.message ?? err);
  process.exit(1);
});
