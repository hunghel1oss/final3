const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  teacherId: {
    type: String,
    unique: true,
    sparse: true
  },
  name: {
    type: String,
    required: [true, 'Tên giáo viên là bắt buộc'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email là bắt buộc'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Email không hợp lệ']
  },
  phone: {
    type: String,
    trim: true
  },
  address: {
    type: String,
    trim: true
  },
  positions: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TeacherPosition'
  }],
  startDate: {
    type: Date
  },
  endDate: {
    type: Date
  },
  degrees: [{
    type: String,
    trim: true
  }],
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  }
}, {
  timestamps: true
});

// 🔥 AUTO GENERATE TEACHER ID
teacherSchema.pre('save', async function(next) {
  if (!this.teacherId) {
    try {
      // Đếm số giáo viên hiện có
      const count = await mongoose.model('Teacher').countDocuments();
      
      // Generate mã: GV + số thứ tự (10 chữ số)
      this.teacherId = `GV${String(count + 1).padStart(10, '0')}`;
      
      console.log('✅ Generated teacherId:', this.teacherId);
    } catch (error) {
      console.error('❌ Error generating teacherId:', error);
      return next(error);
    }
  }
  next();
});

// Index để tìm kiếm nhanh
teacherSchema.index({ name: 'text', email: 'text', teacherId: 'text' });

const Teacher = mongoose.model('Teacher', teacherSchema);

module.exports = Teacher;
