require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected Successfully!');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

const cleanupIndexes = async () => {
  try {
    console.log('🔧 Starting to cleanup indexes...');
    
    const db = mongoose.connection.db;
    const collection = db.collection('teachers');
    
    // Lấy danh sách tất cả indexes
    const indexes = await collection.indexes();
    console.log('📋 Current indexes:', indexes.map(idx => idx.name));
    
    // Xóa index code_1 nếu tồn tại
    try {
      await collection.dropIndex('code_1');
      console.log('🗑️ Dropped index: code_1');
    } catch (error) {
      if (error.code === 27) {
        console.log('ℹ️ Index code_1 does not exist');
      } else {
        console.error('❌ Error dropping code_1 index:', error.message);
      }
    }
    
    // Tạo lại indexes cần thiết
    await collection.createIndex({ teacherId: 1 }, { unique: true, sparse: true });
    console.log('✅ Created teacherId index');
    
    await collection.createIndex({ email: 1 }, { unique: true });
    console.log('✅ Created email index');
    
    await collection.createIndex({ name: 'text', email: 'text', teacherId: 'text' });
    console.log('✅ Created text search index');
    
    // Kiểm tra lại indexes
    const newIndexes = await collection.indexes();
    console.log('📋 New indexes:', newIndexes.map(idx => idx.name));
    
    console.log('🎉 Index cleanup completed successfully!');
    
  } catch (error) {
    console.error('❌ Error cleaning up indexes:', error);
  } finally {
    await mongoose.connection.close();
    console.log('📡 Database connection closed');
  }
};

// Chạy script
connectDB().then(() => {
  cleanupIndexes();
});
