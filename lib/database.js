import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";

let db = null;
export async function getDatabase() {
  if (!db) {
    db = await open({
      filename: path.join(process.cwd(), "foodies.db"),
      driver: sqlite3.Database,
    });
    await initializeTables();
  }
  return db;
}

async function initializeTables() {
  await db.exec(`
        CREATE TABLE IF NOT EXISTS meals(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        instructions TEXT NOT NULL,
        image TEXT,
        author TEXT NOT NULL,
        author_email TEXT NOT NULL,
        category TEXT NOT NULL,
        prep_time INTEGER,
        cook_time INTEGER,
        servings INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        likes INTEGER DEFAULT 0
        );
    `);
  await db.exec(`
        CREATE TABLE IF NOT EXISTS categories(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT UNIQUE NOT NULL
      );
    `);

  console.log("Database tables initialized successfully");
}
