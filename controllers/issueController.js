/**
 * CONTROLLER / ISSUE
 * ===================
 * Ye "asli library" ka logic hai -- isliye ye teeno models
 * (book, member, issue) ko ek saath use karta hai.
 */

const bookModel = require('../models/bookModel');
const memberModel = require('../models/memberModel');
const issueModel = require('../models/issueModel');
const { sendJSON, todayStr, addDays } = require('../utils/helpers');

function issueBook(res, body) {
  const { book_id, member_id } = body;
  if (!book_id || !member_id) {
    return sendJSON(res, 400, { error: 'book_id aur member_id dono zaroori hain' });
  }

  const book = bookModel.findById(book_id);
  if (!book) return sendJSON(res, 404, { error: 'Book nahi mili' });

  const member = memberModel.findById(member_id);
  if (!member) return sendJSON(res, 404, { error: 'Member nahi mila' });

  if (book.available_copies <= 0) {
    return sendJSON(res, 400, { error: 'Is kitaab ki koi copy available nahi hai abhi' });
  }

  const issueDate = todayStr();
  const dueDate = addDays(14); // 14 din ki deadline

  const issueId = issueModel.create({ bookId: book_id, memberId: member_id, issueDate, dueDate });
  bookModel.decrementAvailable(book_id);

  sendJSON(res, 201, { message: 'Book issue ho gayi', issue_id: issueId, due_date: dueDate });
}

function returnBook(res, body) {
  const { issue_id } = body;
  if (!issue_id) return sendJSON(res, 400, { error: 'issue_id zaroori hai' });

  const issue = issueModel.findById(issue_id);
  if (!issue) return sendJSON(res, 404, { error: 'Issue record nahi mila' });
  if (issue.status === 'returned') {
    return sendJSON(res, 400, { error: 'Ye kitaab pehle hi wapas ho chuki hai' });
  }

  const returnDate = todayStr();
  issueModel.markReturned(issue_id, returnDate);
  bookModel.incrementAvailable(issue.book_id);

  sendJSON(res, 200, { message: 'Book return ho gayi', return_date: returnDate });
}

function getAllIssues(res) {
  sendJSON(res, 200, issueModel.findAllWithDetails());
}

function getMemberIssues(res, _body, params) {
  sendJSON(res, 200, issueModel.findByMember(params.id));
}

module.exports = { issueBook, returnBook, getAllIssues, getMemberIssues };
