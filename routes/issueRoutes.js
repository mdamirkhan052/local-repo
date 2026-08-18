/**
 * ROUTES / ISSUE
 * ===============
 */

const controller = require('../controllers/issueController');

module.exports = [
  ['POST', /^\/issue$/, controller.issueBook, []],
  ['POST', /^\/return$/, controller.returnBook, []],
  ['GET', /^\/issues$/, controller.getAllIssues, []],
  ['GET', /^\/issues\/member\/(\d+)$/, controller.getMemberIssues, ['id']],
];
