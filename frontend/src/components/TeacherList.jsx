import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './TeacherList.css';

const TeacherList = () => {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchTeachers();
  }, [currentPage, searchTerm]);

  const fetchTeachers = async () => {
    try {
      setLoading(true);
      const response = await api.get('/teachers', {
        params: {
          page: currentPage,
          limit: 10,
          search: searchTerm
        }
      });

      console.log('✅ Teachers loaded:', response.data);

      if (response.data && response.data.success) {
        setTeachers(response.data.data || []);
        setTotalPages(response.data.totalPages || 1);
      }
    } catch (error) {
      console.error('❌ Error loading teachers:', error);
      setError('Không thể tải danh sách giáo viên');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa giáo viên này?')) {
      return;
    }

    try {
      await api.delete(`/teachers/${id}`);
      alert('✅ Xóa giáo viên thành công!');
      fetchTeachers();
    } catch (error) {
      console.error('❌ Error deleting teacher:', error);
      alert('❌ Không thể xóa giáo viên');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Chưa có';
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN');
  };

  const getPositionNames = (positions) => {
    if (!positions || positions.length === 0) return 'Chưa có';
    return positions.map(p => p.name).join(', ');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Đang tải dữ liệu...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>⚠️ {error}</p>
        <button onClick={fetchTeachers}>🔄 Thử lại</button>
      </div>
    );
  }

  return (
    <div className="teacher-list-container">
      <div className="header">
        <h2>📋 Danh Sách Giáo Viên</h2>
        <button 
          className="btn-create"
          onClick={() => navigate('/create-teacher')}
        >
          ➕ Tạo Giáo Viên
        </button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="🔍 Tìm kiếm theo tên, email, mã GV..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="stats">
        <span>Tổng số: <strong>{teachers.length}</strong> giáo viên</span>
        <span>Trang: <strong>{currentPage}/{totalPages}</strong></span>
      </div>

      {teachers.length === 0 ? (
        <div className="empty-state">
          <p>📭 Chưa có giáo viên nào</p>
          <button onClick={() => navigate('/create-teacher')}>
            ➕ Tạo giáo viên đầu tiên
          </button>
        </div>
      ) : (
        <>
          <div className="table-container">
            <table className="teacher-table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>MÃ GV</th>
                  <th>TÊN</th>
                  <th>EMAIL</th>
                  <th>SỐ ĐIỆN THOẠI</th>
                  <th>ĐỊA CHỈ</th>
                  <th>VỊ TRÍ CÔNG TÁC</th>
                  <th>HỌC VẤN</th>
                  <th>TRẠNG THÁI</th>
                  <th>THAO TÁC</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((teacher, index) => (
                  <tr key={teacher._id}>
                    <td>{(currentPage - 1) * 10 + index + 1}</td>
                    <td>{teacher.teacherId || 'N/A'}</td>
                    <td className="name-cell">{teacher.name || 'Chưa có'}</td>
                    <td>{teacher.email || 'Chưa có'}</td>
                    <td>{teacher.phone || 'Chưa có'}</td>
                    <td>{teacher.address || 'Chưa có'}</td>
                    <td>{getPositionNames(teacher.positions)}</td>
                    <td>{teacher.degrees?.length > 0 ? teacher.degrees.join(', ') : 'Chưa có'}</td>
                    <td>
                      <span className={`status-badge ${teacher.status === 'active' ? 'active' : 'inactive'}`}>
                        {teacher.status === 'active' ? '✅ Hoạt động' : '❌ Không hoạt động'}
                      </span>
                    </td>
                    <td className="actions">
                      <button 
                        className="btn-view"
                        onClick={() => navigate(`/teachers/${teacher._id}`)}
                        title="Xem chi tiết"
                      >
                        👁️
                      </button>
                      <button 
                        className="btn-edit"
                        onClick={() => navigate(`/teachers/${teacher._id}/edit`)}
                        title="Chỉnh sửa"
                      >
                        ✏️
                      </button>
                      <button 
                        className="btn-delete"
                        onClick={() => handleDelete(teacher._id)}
                        title="Xóa"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="btn-page"
              >
                ⬅️ Trước
              </button>
              
              <span className="page-info">
                {currentPage}
              </span>

              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="btn-page"
              >
                Sau ➡️
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TeacherList;
