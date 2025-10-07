import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const TeacherPositionForm = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      console.log('📤 Submitting position:', formData);

      const response = await api.post('/teacher-positions', formData);
      
      console.log('✅ Response:', response.data);

      if (response.data && response.data.success) {
        alert('✅ Tạo vị trí thành công!');
        navigate('/positions');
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
        <h2 style={styles.title}>💼 Tạo Vị Trí Công Tác Mới</h2>
        
        {error && (
          <div style={styles.error}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Tên vị trí <span style={styles.required}>*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="VD: Giáo viên Toán"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Mã vị trí <span style={styles.required}>*</span>
            </label>
            <input
              type="text"
              name="code"
              value={formData.code}
              onChange={handleChange}
              placeholder="VD: GV-TOAN"
              required
              style={styles.input}
            />
            <small style={styles.hint}>
              Mã viết hoa, không dấu, có thể dùng dấu gạch ngang
            </small>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Mô tả</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Nhập mô tả về vị trí công tác"
              rows="4"
              style={styles.textarea}
            />
          </div>

          <div style={styles.actions}>
            <button 
              type="button" 
              onClick={() => navigate('/positions')}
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
              {loading ? '⏳ Đang xử lý...' : '✅ Tạo vị trí'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '700px',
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
    background: '#27ae60',
    color: 'white'
  }
};

export default TeacherPositionForm;
