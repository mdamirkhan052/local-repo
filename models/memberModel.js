/**
 * MODEL / MEMBER
 * ===============
 * "members" table se related saare database queries yahan.
 */

const { db } = require('../config/database');

function create({ name, email, phone, joinDate }) {
  const stmt = db.prepare(
    'INSERT INTO members (name, email, phone, join_date) VALUES (?, ?, ?, ?)'
  );
  const info = stmt.run(name, email, phone ?? null, joinDate);
  return Number(info.lastInsertRowid);
}

function findAll() {
  return db.prepare('SELECT * FROM members').all();
}

function findById(id) {
  return db.prepare('SELECT * FROM members WHERE id = ?').get(id);
}

function remove(id) {
  db.prepare('DELETE FROM members WHERE id = ?').run(id);
}

module.exports = { create, findAll, findById, remove };
