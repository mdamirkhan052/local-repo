/**
 * MODEL / BOOK
 * =============
 * Model ka sirf ek kaam hota hai: database se data uthana ya usmein
 * daalna. Ismein koi HTTP/response ka code NAHI hota -- ye sirf
 * "books" table se baat karta hai. Controller isko bulata hai.
 */

const { db } = require('../config/database');

function create({ title, author, isbn, copies }) {
  const stmt = db.prepare(
    'INSERT INTO books (title, author, isbn, total_copies, available_copies) VALUES (?, ?, ?, ?, ?)'
  );
  const info = stmt.run(title, author, isbn ?? null, copies, copies);
  return Number(info.lastInsertRowid);
}

function findAll() {
  return db.prepare('SELECT * FROM books').all();
}

function findById(id) {
  return db.prepare('SELECT * FROM books WHERE id = ?').get(id);
}

function search(query) {
  const stmt = db.prepare('SELECT * FROM books WHERE title LIKE ? OR author LIKE ?');
  return stmt.all(`%${query}%`, `%${query}%`);
}

function update(id, { title, author, isbn }) {
  db.prepare('UPDATE books SET title = ?, author = ?, isbn = ? WHERE id = ?').run(
    title,
    author,
    isbn,
    id
  );
}

function remove(id) {
  db.prepare('DELETE FROM books WHERE id = ?').run(id);
}

function decrementAvailable(id) {
  db.prepare('UPDATE books SET available_copies = available_copies - 1 WHERE id = ?').run(id);
}

function incrementAvailable(id) {
  db.prepare('UPDATE books SET available_copies = available_copies + 1 WHERE id = ?').run(id);
}

module.exports = {
  create,
  findAll,
  findById,
  search,
  update,
  remove,
  decrementAvailable,
  incrementAvailable,
};
