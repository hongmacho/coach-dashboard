import Database from "better-sqlite3";
import path from "path";
import * as schema from "./schema";
import { drizzle } from "drizzle-orm/better-sqlite3";

const dbPath = path.join(process.cwd(), "coach.db");
const sqlite = new Database(dbPath);

// Enable foreign keys
sqlite.pragma("foreign_keys = ON");

const db = drizzle(sqlite, { schema });

export async function migrate() {
  try {
    // Get all tables from schema
    const tables = [
      schema.users,
      schema.clients,
      schema.workoutSessions,
      schema.clientPortfolio,
      schema.invoices,
      schema.classes,
      schema.classAttendance,
    ];

    // Create tables using raw SQL (for simplicity)
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        avatar_url TEXT,
        subscription_status TEXT DEFAULT 'trial',
        created_at INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS clients (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        name TEXT NOT NULL,
        email TEXT,
        phone TEXT,
        goal TEXT,
        height REAL,
        weight REAL,
        status TEXT DEFAULT 'active',
        subscription_plan TEXT,
        subscription_price INTEGER,
        subscription_start TEXT,
        subscription_end TEXT,
        notes TEXT,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS workout_sessions (
        id TEXT PRIMARY KEY,
        client_id TEXT NOT NULL,
        workout_date TEXT NOT NULL,
        exercises TEXT,
        notes TEXT,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS client_portfolio (
        id TEXT PRIMARY KEY,
        client_id TEXT NOT NULL,
        image_url TEXT NOT NULL,
        category TEXT,
        taken_at TEXT,
        notes TEXT,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS invoices (
        id TEXT PRIMARY KEY,
        client_id TEXT NOT NULL,
        amount INTEGER NOT NULL,
        due_date TEXT,
        paid_at TEXT,
        status TEXT DEFAULT 'unpaid',
        created_at INTEGER NOT NULL,
        FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS classes (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        title TEXT NOT NULL,
        scheduled_at INTEGER,
        zoom_link TEXT,
        capacity INTEGER,
        description TEXT,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS class_attendance (
        id TEXT PRIMARY KEY,
        class_id TEXT NOT NULL,
        client_id TEXT NOT NULL,
        attended INTEGER DEFAULT 0,
        feedback TEXT,
        rating INTEGER,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE,
        FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
      );
    `);

    console.log("✓ Tables created successfully");
  } catch (error) {
    console.error("❌ Migration failed:", error);
    throw error;
  }
}
