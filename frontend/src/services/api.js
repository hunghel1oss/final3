import axios from 'axios';

const API_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// ✅ API Teachers - Kết nối với MongoDB collection 'teachers'
export const teacherAPI = {
  // GET /teachers - Lấy danh sách giáo viên với phân trang
  getAll: (page = 1, limit = 10) => {
    return api.get(`/teachers?page=${page}&limit=${limit}`);
  },

  // POST /teachers - Tạo giáo viên mới
  create: (data) => {
    return api.post('/teachers', data);
  },

  // GET /teachers/:id - Lấy thông tin chi tiết 1 giáo viên
  getById: (id) => {
    return api.get(`/teachers/${id}`);
  }
};

// ✅ API Teacher Positions - Kết nối với MongoDB collection 'teacherpositions'
export const teacherPositionAPI = {
  // GET /teacher-positions - Lấy danh sách vị trí công tác
  getAll: () => {
    return api.get('/teacher-positions');
  },

  // POST /teacher-positions - Tạo vị trí công tác mới
  create: (data) => {
    return api.post('/teacher-positions', data);
  },

  // GET /teacher-positions/:id - Lấy thông tin chi tiết 1 vị trí công tác
  getById: (id) => {
    return api.get(`/teacher-positions/${id}`);
  }
};

export default api;
