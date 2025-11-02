const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, 'dopravnikove_pasy.db'));

// Vytvorenie tabuliek
const sql = `
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'admin',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS belts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    width INTEGER NOT NULL,
    length INTEGER NOT NULL,
    color TEXT NOT NULL,
    is_rough INTEGER DEFAULT 0,
    is_rubberized INTEGER DEFAULT 0,
    description TEXT,
    price REAL,
    stock INTEGER DEFAULT 0,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT
  );

  CREATE TABLE IF NOT EXISTS belt_categories (
    belt_id INTEGER,
    category_id INTEGER,
    FOREIGN KEY (belt_id) REFERENCES belts(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    PRIMARY KEY (belt_id, category_id)
  );

  CREATE INDEX IF NOT EXISTS idx_belts_code ON belts(code);
  CREATE INDEX IF NOT EXISTS idx_belts_width ON belts(width);
  CREATE INDEX IF NOT EXISTS idx_belts_length ON belts(length);
  CREATE INDEX IF NOT EXISTS idx_belts_color ON belts(color);
`;

db.exec(sql, (err) => {
  if (err) {
    console.error('❌ Chyba pri vytváraní databázy:', err.message);
  } else {
    console.log('✅ Databáza bola úspešne inicializovaná!');
    console.log('📁 Súbor: dopravnikove_pasy.db');
  }
  db.close();
});
