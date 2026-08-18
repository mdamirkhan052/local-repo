/**
 * CONTROLLER / BOOK
 * ==================
 * Controller ka kaam: request ko samajhna (validate karna), Model ko
 * bulake database se kaam karwana, aur response wapas bhejna.
 * Ismein koi raw SQL NAHI hota -- wo Model ka kaam hai.
 */

const bookModel = require('../models/bookModel');
const { sendJSON } = require('../utils/helpers');

function addBook(res, body) {
  const { title, author, isbn, copies = 1 } = body;
  if (!title || !author) {
    return sendJSON(res, 400, { error: 'title aur author dono zaroori hain' });
  }
  try {
    const id = bookModel.create({ title, author, isbn, copies });
    sendJSON(res, 201, { message: 'Book add ho gayi', id });
  } catch (err) {
    sendJSON(res, 400, { error: 'Is ISBN wali kitaab pehle se maujood hai' });
  }
}

function getBooks(res) {
  sendJSON(res, 200, bookModel.findAll());
}

function searchBooks(res, _body, _params, query) {
  const q = query.get('q') || '';
  sendJSON(res, 200, bookModel.search(q));
}

function getBook(res, _body, params) {
  const book = bookModel.findById(params.id);
  if (!book) return sendJSON(res, 404, { error: 'Book nahi mili' });
  sendJSON(res, 200, book);
}

function updateBook(res, body, params) {
  const book = bookModel.findById(params.id);
  if (!book) return sendJSON(res, 404, { error: 'Book nahi mili' });

  bookModel.update(params.id, {
    title: body.title ?? book.title,
    author: body.author ?? book.author,
    isbn: body.isbn ?? book.isbn,
  });
  sendJSON(res, 200, { message: 'Book update ho gayi' });
}

function deleteBook(res, _body, params) {
  const book = bookModel.findById(params.id);
  if (!book) return sendJSON(res, 404, { error: 'Book nahi mili' });

  try {
    bookModel.remove(params.id);
    sendJSON(res, 200, { message: 'Book delete ho gayi' });
  } catch (err) {
    // Isi book ki koi issue/return history maujood hai, isliye database
    // delete rok deta hai (FOREIGN KEY constraint).
    sendJSON(res, 409, {
      error: 'Ye book delete nahi ho sakti kyunki iski issue/return history hai',
    });
  }
}

module.exports = { addBook, getBooks, searchBooks, getBook, updateBook, deleteBook };
