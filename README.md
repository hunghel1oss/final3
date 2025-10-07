# 🎓 Teacher Management System

Hệ thống quản lý giáo viên - Dự án cuối khóa học

## 📋 Mô tả

Ứng dụng web quản lý thông tin giáo viên và vị trí công tác, được xây dựng với kiến trúc full-stack hiện đại.

## 🚀 Tính năng

### Backend (Node.js + Express + MongoDB)
- ✅ CRUD operations cho giáo viên
- ✅ CRUD operations cho vị trí công tác
- ✅ API RESTful với pagination và search
- ✅ Kết nối MongoDB Atlas
- ✅ Auto-generate Teacher ID
- ✅ Validation và error handling
- ✅ CORS configuration

### Frontend (React + Vite)
- ✅ Giao diện hiện đại và responsive
- ✅ Form validation
- ✅ Pagination
- ✅ Search functionality
- ✅ Real-time updates
- ✅ Error handling

## 🛠️ Công nghệ sử dụng

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React 19** - UI library
- **Vite** - Build tool
- **Axios** - HTTP client
- **React Router DOM** - Routing
- **CSS3** - Styling

## 📦 Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js >= 18.0.0
- npm >= 8.0.0
- MongoDB Atlas account

### Backend Setup

```bash
cd backend
npm install
```

Tạo file `.env` trong thư mục backend:
```env
PORT=5001
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/school?retryWrites=true&w=majority
```

Chạy backend:
```bash
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
```

Chạy frontend:
```bash
npm run dev
```

## 🌐 URLs

- **Frontend:** http://localhost:5173 (hoặc port khác nếu 5173 bị chiếm)
- **Backend API:** http://localhost:5001
- **API Documentation:** http://localhost:5001/

## 📊 API Endpoints

### Teachers
- `GET /teachers` - Lấy danh sách giáo viên (có pagination)
- `POST /teachers` - Tạo giáo viên mới
- `GET /teachers/:id` - Lấy thông tin chi tiết giáo viên
- `PUT /teachers/:id` - Cập nhật thông tin giáo viên
- `DELETE /teachers/:id` - Xóa giáo viên

### Teacher Positions
- `GET /teacher-positions` - Lấy danh sách vị trí công tác
- `POST /teacher-positions` - Tạo vị trí công tác mới
- `GET /teacher-positions/:id` - Lấy thông tin chi tiết vị trí
- `PUT /teacher-positions/:id` - Cập nhật vị trí công tác
- `DELETE /teacher-positions/:id` - Xóa vị trí công tác

## 🗄️ Database Schema

### Teachers Collection
```javascript
{
  teacherId: String (unique, auto-generated),
  name: String (required),
  email: String (required, unique),
  phone: String,
  address: String,
  positions: [ObjectId] (ref: TeacherPosition),
  startDate: Date,
  endDate: Date,
  degrees: [String],
  status: String (enum: ['active', 'inactive']),
  createdAt: Date,
  updatedAt: Date
}
```

### TeacherPositions Collection
```javascript
{
  name: String (required),
  code: String (unique, auto-generated),
  description: String,
  isActive: Boolean,
  isDeleted: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔧 Scripts hữu ích

### Backend Scripts
- `scripts/fixTeachers.js` - Sửa lỗi teacher records
- `scripts/cleanupIndexes.js` - Dọn dẹp database indexes
- `scripts/importData.js` - Import dữ liệu mẫu

## 🐛 Troubleshooting

### Lỗi thường gặp

1. **Port đã được sử dụng**
   ```bash
   # Tìm và kill process
   lsof -ti:5001 | xargs kill
   ```

2. **MongoDB connection error**
   - Kiểm tra MONGODB_URI trong .env
   - Đảm bảo IP được whitelist trong MongoDB Atlas

3. **CORS error**
   - Kiểm tra CORS configuration trong server.js
   - Đảm bảo frontend URL được thêm vào origin list

## 📝 Changelog

### v1.0.0 (2025-10-07)
- ✅ Initial release
- ✅ Complete CRUD operations
- ✅ Database optimization
- ✅ Error handling improvements
- ✅ UI/UX enhancements

## 👨‍💻 Tác giả

**Nguyễn Vũ Công Huân**
- Email: nguyenvuconghuana9hq@gmail.com
- GitHub: [@huan68-org](https://github.com/huan68-org)

## 📄 License

MIT License - Xem file [LICENSE](LICENSE) để biết thêm chi tiết.

---

⭐ **Nếu dự án hữu ích, hãy cho một star nhé!** ⭐
