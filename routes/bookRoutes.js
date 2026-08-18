/**
 * ROUTES / BOOK
 * ==============
 * Sirf ek kaam: bata dena ki kaunsa URL + method aane par
 * kaunsa controller function chalega. Yahan koi logic nahi likha.
 */

const controller = require('../controllers/bookController');

// Har entry: [METHOD, url-pattern (regex), controller function, param-names]
module.exports = [
  ['POST', /^\/books$/, controller.addBook, []],
  ['GET', /^\/books$/, controller.getBooks, []],
  ['GET', /^\/books\/search$/, controller.searchBooks, []],
  ['GET', /^\/books\/(\d+)$/, controller.getBook, ['id']],
  ['PUT', /^\/books\/(\d+)$/, controller.updateBook, ['id']],
  ['DELETE', /^\/books\/(\d+)$/, controller.deleteBook, ['id']],
];
