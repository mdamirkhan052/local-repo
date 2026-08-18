/**
 * CONTROLLER / MEMBER
 * ====================
 */

const memberModel = require('../models/memberModel');
const { sendJSON, todayStr } = require('../utils/helpers');

function addMember(res, body) {
  const { name, email, phone } = body;
  if (!name || !email) {
    return sendJSON(res, 400, { error: 'name aur email dono zaroori hain' });
  }
  try {
    const id = memberModel.create({ name, email, phone, joinDate: todayStr() });
    sendJSON(res, 201, { message: 'Member add ho gaya', id });
  } catch (err) {
    sendJSON(res, 400, { error: 'Is email wala member pehle se maujood hai' });
  }
}

function getMembers(res) {
  sendJSON(res, 200, memberModel.findAll());
}

function getMember(res, _body, params) {
  const member = memberModel.findById(params.id);
  if (!member) return sendJSON(res, 404, { error: 'Member nahi mila' });
  sendJSON(res, 200, member);
}

function deleteMember(res, _body, params) {
  const member = memberModel.findById(params.id);
  if (!member) return sendJSON(res, 404, { error: 'Member nahi mila' });

  try {
    memberModel.remove(params.id);
    sendJSON(res, 200, { message: 'Member delete ho gaya' });
  } catch (err) {
    // Database khud yahan rok deta hai (FOREIGN KEY constraint) agar is
    // member ke naam koi issue record (purana ya current) maujood hai --
    // taaki history na toote. Usi ko ek samajh aane wala message bana rahe hain.
    sendJSON(res, 409, {
      error: 'Ye member delete nahi ho sakta kyunki iske naam kitaab issue/return ki history hai',
    });
  }
}

module.exports = { addMember, getMembers, getMember, deleteMember };
