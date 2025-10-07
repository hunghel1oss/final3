require('dotenv').config();
const mongoose = require('mongoose');
const Teacher = require('../models/Teacher');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected Successfully!');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

const fixTeachers = async () => {
  try {
    console.log('🔧 Starting to fix teacher records...');
    
    // Tìm tất cả teachers có teacherId null hoặc thiếu thông tin cơ bản
    const brokenTeachers = await Teacher.find({
      $or: [
        { teacherId: null },
        { name: null },
        { email: null },
        { name: '' },
        { email: '' }
      ]
    });
    
    console.log(`📊 Found ${brokenTeachers.length} broken teacher records`);
    
    if (brokenTeachers.length === 0) {
      console.log('✅ No broken records found!');
      return;
    }
    
    // Xóa các records bị lỗi
    const deleteResult = await Teacher.deleteMany({
      $or: [
        { teacherId: null },
        { name: null },
        { email: null },
        { name: '' },
        { email: '' }
      ]
    });
    
    console.log(`🗑️ Deleted ${deleteResult.deletedCount} broken records`);
    
    // Đếm lại số teachers còn lại
    const remainingCount = await Teacher.countDocuments();
    console.log(`📈 Remaining teachers: ${remainingCount}`);
    
    // Test tạo teacher mới
    console.log('🧪 Testing teacher creation...');
    const testTeacher = new Teacher({
      name: 'Test Teacher',
      email: 'test@example.com',
      phone: '0123456789',
      address: 'Test Address'
    });
    
    await testTeacher.save();
    console.log('✅ Test teacher created successfully:', testTeacher.teacherId);
    
    // Xóa test teacher
    await Teacher.findByIdAndDelete(testTeacher._id);
    console.log('🗑️ Test teacher deleted');
    
    console.log('🎉 Fix completed successfully!');
    
  } catch (error) {
    console.error('❌ Error fixing teachers:', error);
  } finally {
    await mongoose.connection.close();
    console.log('📡 Database connection closed');
  }
};

// Chạy script
connectDB().then(() => {
  fixTeachers();
});
