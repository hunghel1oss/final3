const express = require('express');
const router = express.Router();
const {
  getTeachers,
  createTeacher,
  updateTeacher,
  deleteTeacher
} = require('../controllers/teacherController');

// GET /api/teachers - Lấy danh sách giáo viên
router.get('/', getTeachers);

// POST /api/teachers - Tạo giáo viên mới
router.post('/', createTeacher);

// PUT /api/teachers/:id - Cập nhật giáo viên
router.put('/:id', updateTeacher);

// DELETE /api/teachers/:id - Xóa giáo viên
router.delete('/:id', deleteTeacher);

module.exports = router;
