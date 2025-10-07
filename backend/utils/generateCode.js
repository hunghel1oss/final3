// backend/utils/generateCode.js
const Teacher = require('../models/Teacher');
const TeacherPosition = require('../models/TeacherPosition');

const generateCode = () => {
  return Math.floor(1000000000 + Math.random() * 9000000000).toString();
};

const generateUniqueTeacherCode = async () => {
  let code;
  let isUnique = false;

  while (!isUnique) {
    code = generateCode();
    const existingTeacher = await Teacher.findOne({ code });
    if (!existingTeacher) {
      isUnique = true;
    }
  }

  return code;
};

const generateUniquePositionCode = async () => {
  let code;
  let isUnique = false;

  while (!isUnique) {
    code = generateCode();
    const existingPosition = await TeacherPosition.findOne({ code });
    if (!existingPosition) {
      isUnique = true;
    }
  }

  return code;
};

module.exports = {
  generateCode,
  generateUniqueTeacherCode,
  generateUniquePositionCode
};
