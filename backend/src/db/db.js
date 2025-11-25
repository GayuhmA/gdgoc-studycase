const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./menu.db", (err) => {
  if (err) console.log("DB Error:", err);
  else console.log("Database connected");
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS menu (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      category TEXT,
      calories INTEGER,
      price REAL,
      ingredients TEXT,
      description TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

module.exports = db;
