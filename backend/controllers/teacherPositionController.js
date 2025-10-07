const TeacherPosition = require('../models/TeacherPosition');
const { generateUniquePositionCode } = require('../utils/generateCode');

/**
 * @route   GET /teacher-positions
 * @desc    Lấy danh sách tất cả vị trí công tác
 * @points  1đ
 */
exports.getTeacherPositions = async (req, res) => {
  try {
    // ✅ Lấy dữ liệu từ collection 'teacherpositions'
    const positions = await TeacherPosition.find({ isDeleted: false })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: positions,
      total: positions.length
    });
  } catch (error) {
    console.error('Error in getTeacherPositions:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy danh sách vị trí công tác',
      error: error.message
    });
  }
};

/**
 * @route   POST /teacher-positions
 * @desc    Tạo vị trí công tác mới
 * @body    { name, des }
 * @points  1đ
 */
exports.createTeacherPosition = async (req, res) => {
  try {
    const { name, des } = req.body;

    // Validate
    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Tên vị trí công tác là bắt buộc'
      });
    }

    // ✅ Sinh mã code unique
    const code = await generateUniquePositionCode(TeacherPosition);

    // ✅ Tạo vị trí công tác mới trong collection 'teacherpositions'
    const newPosition = new TeacherPosition({
      name,
      code,
      des
    });

    await newPosition.save();

    res.status(201).json({
      success: true,
      message: 'Tạo vị trí công tác thành công',
      data: newPosition
    });
  } catch (error) {
    console.error('Error in createTeacherPosition:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi tạo vị trí công tác',
      error: error.message
    });
  }
};

/**
 * @route   GET /teacher-positions/:id
 * @desc    Lấy thông tin chi tiết 1 vị trí công tác
 */
exports.getTeacherPositionById = async (req, res) => {
  try {
    const { id } = req.params;

    const position = await TeacherPosition.findById(id);

    if (!position || position.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy vị trí công tác'
      });
    }

    res.status(200).json({
      success: true,
      data: position
    });
  } catch (error) {
    console.error('Error in getTeacherPositionById:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy thông tin vị trí công tác',
      error: error.message
    });
  }
};
