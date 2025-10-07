const Teacher = require('../models/Teacher');
const TeacherPosition = require('../models/TeacherPosition');

// Tạo giáo viên mới
exports.createTeacher = async (req, res) => {
  try {
    console.log('📥 Creating teacher with data:', req.body);

    const { name, email, phone, address, positions, startDate, endDate, degrees } = req.body;

    // Kiểm tra email đã tồn tại
    const existingTeacher = await Teacher.findOne({ email });
    if (existingTeacher) {
      return res.status(400).json({
        success: false,
        message: 'Email đã tồn tại trong hệ thống'
      });
    }

    // Kiểm tra positions có tồn tại
    if (positions && positions.length > 0) {
      const validPositions = await TeacherPosition.find({ _id: { $in: positions } });
      if (validPositions.length !== positions.length) {
        return res.status(400).json({
          success: false,
          message: 'Một số vị trí công tác không tồn tại'
        });
      }
    }

    // Tạo giáo viên mới
    const teacher = new Teacher({
      name,
      email,
      phone,
      address,
      positions: positions || [],
      startDate: startDate || null,
      endDate: endDate || null,
      degrees: degrees || [],
      status: 'active' // Mặc định là hoạt động
    });

    await teacher.save();

    // Populate positions để trả về đầy đủ thông tin
    await teacher.populate('positions');

    console.log('✅ Teacher created successfully:', teacher);

    res.status(201).json({
      success: true,
      message: 'Tạo giáo viên thành công',
      data: teacher
    });

  } catch (error) {
    console.error('❌ Error creating teacher:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Email hoặc mã giáo viên đã tồn tại'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Lỗi khi tạo giáo viên',
      error: error.message
    });
  }
};

// Lấy danh sách giáo viên
exports.getTeachers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    
    const query = search ? {
      $or: [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { teacherId: { $regex: search, $options: 'i' } }
      ]
    } : {};

    const teachers = await Teacher.find(query)
      .populate('positions')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Teacher.countDocuments(query);

    res.json({
      success: true,
      data: teachers,
      currentPage: parseInt(page),
      totalPages: Math.ceil(total / limit),
      totalTeachers: total
    });

  } catch (error) {
    console.error('❌ Error getting teachers:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy danh sách giáo viên',
      error: error.message
    });
  }
};

// Lấy chi tiết giáo viên
exports.getTeacherById = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id).populate('positions');
    
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy giáo viên'
      });
    }

    res.json({
      success: true,
      data: teacher
    });

  } catch (error) {
    console.error('❌ Error getting teacher:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy thông tin giáo viên',
      error: error.message
    });
  }
};

// Cập nhật giáo viên
exports.updateTeacher = async (req, res) => {
  try {
    const { name, email, phone, address, positions, startDate, endDate, degrees, status } = req.body;

    // Kiểm tra email trùng (ngoại trừ chính nó)
    if (email) {
      const existingTeacher = await Teacher.findOne({ 
        email, 
        _id: { $ne: req.params.id } 
      });
      
      if (existingTeacher) {
        return res.status(400).json({
          success: false,
          message: 'Email đã tồn tại'
        });
      }
    }

    const teacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      {
        name,
        email,
        phone,
        address,
        positions,
        startDate,
        endDate,
        degrees,
        status
      },
      { new: true, runValidators: true }
    ).populate('positions');

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy giáo viên'
      });
    }

    res.json({
      success: true,
      message: 'Cập nhật giáo viên thành công',
      data: teacher
    });

  } catch (error) {
    console.error('❌ Error updating teacher:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi cập nhật giáo viên',
      error: error.message
    });
  }
};

// Xóa giáo viên
exports.deleteTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndDelete(req.params.id);

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy giáo viên'
      });
    }

    res.json({
      success: true,
      message: 'Xóa giáo viên thành công'
    });

  } catch (error) {
    console.error('❌ Error deleting teacher:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi xóa giáo viên',
      error: error.message
    });
  }
};
