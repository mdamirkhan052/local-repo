/**
 * MODEL / ISSUE
 * ==============
 * "issues" table se related saare database queries -- kaun si kitaab
 * kisko di gayi, kab wapas aayi. Books/Members tables ke saath JOIN
 * bhi yahin hote hain.
 */

const { db } = require('../config/database');

function create({ bookId, memberId, issueDate, dueDate }) {
  const stmt = db.prepare(
    'INSERT INTO issues (book_id, member_id, issue_date, due_date, status) VALUES (?, ?, ?, ?, ?)'
  );
  const info = stmt.run(bookId, memberId, issueDate, dueDate, 'issued');
  return Number(info.lastInsertRowid);
}

function findById(id) {
  return db.prepare('SELECT * FROM issues WHERE id = ?').get(id);
}

function markReturned(id, returnDate) {
  db.prepare("UPDATE issues SET status = 'returned', return_date = ? WHERE id = ?").run(
    returnDate,
    id
  );
}

function findAllWithDetails() {
  return db
    .prepare(
      `SELECT issues.id, books.title, members.name, issues.issue_date,
              issues.due_date, issues.return_date, issues.status
       FROM issues
       JOIN books ON issues.book_id = books.id
       JOIN members ON issues.member_id = members.id
       ORDER BY issues.id DESC`
    )
    .all();
}

function findByMember(memberId) {
  return db
    .prepare(
      `SELECT issues.id, books.title, issues.issue_date,
              issues.due_date, issues.return_date, issues.status
       FROM issues
       JOIN books ON issues.book_id = books.id
       WHERE issues.member_id = ?
       ORDER BY issues.id DESC`
    )
    .all(memberId);
}

module.exports = { create, findById, markReturned, findAllWithDetails, findByMember };
