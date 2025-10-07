const express = require('express');
const router = express.Router();
const teacherPositionController = require('../controllers/teacherPositionController');

// GET /teacher-positions - Lấy danh sách vị trí công tác
router.get('/', teacherPositionController.getTeacherPositions);

// POST /teacher-positions - Tạo vị trí công tác mới
router.post('/', teacherPositionController.createTeacherPosition);

// GET /teacher-positions/:id - Lấy thông tin chi tiết 1 vị trí công tác
router.get('/:id', teacherPositionController.getTeacherPositionById);

module.exports = router;
