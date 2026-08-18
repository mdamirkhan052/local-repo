/**
 * CONFIG / DATABASE
 * ==================
 * Iska kaam sirf ek hai: database se connect karna aur tables bana dena.
 * Baaki koi bhi file (models) yahi connection use karegi -- isliye ye
 * pura project mein sirf EK jagah likha jaata hai.
 */

const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync(path.join(__dirname, '..', 'library.db'));

function initDB() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      isbn TEXT UNIQUE,
      total_copies INTEGER DEFAULT 1,
      available_copies INTEGER DEFAULT 1
    )
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      phone TEXT,
      join_date TEXT
    )
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS issues (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      book_id INTEGER NOT NULL,
      member_id INTEGER NOT NULL,
      issue_date TEXT,
      due_date TEXT,
      return_date TEXT,
      status TEXT DEFAULT 'issued',
      FOREIGN KEY (book_id) REFERENCES books (id),
      FOREIGN KEY (member_id) REFERENCES members (id)
    )
  `);
}

// module.exports se hum 'db' aur 'initDB' dono bahar bhejte hain,
// taaki dusri files 'require' karke inhe use kar sakein.
module.exports = { db, initDB };
