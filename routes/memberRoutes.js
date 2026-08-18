/**
 * ROUTES / MEMBER
 * ================
 */

const controller = require('../controllers/memberController');

module.exports = [
  ['POST', /^\/members$/, controller.addMember, []],
  ['GET', /^\/members$/, controller.getMembers, []],
  ['GET', /^\/members\/(\d+)$/, controller.getMember, ['id']],
  ['DELETE', /^\/members\/(\d+)$/, controller.deleteMember, ['id']],
];
