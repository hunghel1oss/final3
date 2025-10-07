import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const TeacherForm = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    positions: [],
    startDate: '',
    endDate: '',
    degrees: []
  });

  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPositions();
  }, []);

  const fetchPositions = async () => {
    try {
      const response = await api.get('/teacher-positions');
      console.log('✅ Positions loaded:', response.data);
      
      if (response.data && response.data.success) {
        setPositions(response.data.data || []);
      }
    } catch (error) {
      console.error('❌ Error loading positions:', error);
      setError('Không thể tải danh sách vị trí');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePositionChange = (e) => {
    const options = e.target.options;
    const selected = [];
    
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selected.push(options[i].value);
      }
    }
    
    setFormData(prev => ({
      ...prev,
      positions: selected
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      console.log('📤 Submitting teacher:', formData);

      const response = await api.post('/teachers', formData);
      
      console.log('✅ Response:', response.data);

      if (response.data && response.data.success) {
        alert('✅ Tạo giáo viên thành công!');
        navigate('/');
      } else {
        throw new Error('Invalid response');
      }
    } catch (error) {
      console.error('❌ Error:', error);
      
      const errorMessage = error?.response?.data?.message || 'Có lỗi xảy ra';
      setError(errorMessage);
      alert('❌ ' + errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>📝 Tạo Giáo Viên Mới</h2>
        
        {error && (
          <div style={styles.error}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Họ và tên <span style={styles.required}>*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Nhập họ và tên"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Email <span style={styles.required}>*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Số điện thoại</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="0123456789"
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Địa chỉ</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Nhập địa chỉ"
              rows="3"
              style={styles.textarea}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Vị trí công tác <span style={styles.required}>*</span>
            </label>
            <select
              multiple
              name="positions"
              value={formData.positions}
              onChange={handlePositionChange}
              required
              size="5"
              style={styles.select}
            >
              {positions.length === 0 ? (
                <option disabled>Không có vị trí nào</option>
              ) : (
                positions.map(pos => (
                  <option key={pos._id} value={pos._id}>
                    {pos.name} ({pos.code})
                  </option>
                ))
              )}
            </select>
            <small style={styles.hint}>
              Giữ Ctrl (Windows) hoặc Cmd (Mac) để chọn nhiều vị trí
            </small>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Ngày bắt đầu</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Ngày kết thúc</label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.actions}>
            <button 
              type="button" 
              onClick={() => navigate('/')}
              disabled={loading}
              style={styles.btnCancel}
            >
              ❌ Hủy
            </button>
            <button 
              type="submit" 
              disabled={loading}
              style={styles.btnSubmit}
            >
              {loading ? '⏳ Đang xử lý...' : '✅ Tạo giáo viên'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '40px auto',
    padding: '20px'
  },
  card: {
    background: 'white',
    borderRadius: '12px',
    padding: '30px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  title: {
    marginBottom: '30px',
    color: '#2c3e50',
    fontSize: '24px'
  },
  error: {
    background: '#fee',
    border: '1px solid #fcc',
    color: '#c33',
    padding: '12px',
    borderRadius: '6px',
    marginBottom: '20px'
  },
  formGroup: {
    marginBottom: '20px'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#34495e'
  },
  required: {
    color: '#e74c3c'
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
    boxSizing: 'border-box'
  },
  textarea: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
    boxSizing: 'border-box',
    fontFamily: 'inherit'
  },
  select: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
    boxSizing: 'border-box'
  },
  hint: {
    display: 'block',
    marginTop: '5px',
    color: '#7f8c8d',
    fontSize: '12px'
  },
  actions: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'flex-end',
    marginTop: '30px'
  },
  btnCancel: {
    padding: '10px 24px',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    background: '#ecf0f1',
    color: '#7f8c8d'
  },
  btnSubmit: {
    padding: '10px 24px',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    background: '#3498db',
    color: 'white'
  }
};

export default TeacherForm;
