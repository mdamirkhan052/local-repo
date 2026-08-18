/**
 * ROUTES / INDEX
 * ===============
 * Saare alag-alag route files (book, member, issue) ko yahan
 * ek hi list mein jod dete hain. server.js sirf isi ek file ko
 * import karega -- usko ye jaanne ki zaroorat nahi ki andar
 * kitni files hain.
 */

const { sendJSON } = require('../utils/helpers');
const bookRoutes = require('./bookRoutes');
const memberRoutes = require('./memberRoutes');
const issueRoutes = require('./issueRoutes');

function home(res) {
  sendJSON(res, 200, {
    message: 'Library Management System API is running',
    endpoints: {
      books: '/books',
      members: '/members',
      issue_book: '/issue',
      return_book: '/return',
      all_issues: '/issues',
    },
  });
}

module.exports = [
  ['GET', /^\/$/, home, []],
  ...bookRoutes,
  ...memberRoutes,
  ...issueRoutes,
];
