import React, { useState, useEffect } from 'react';
import { teacherPositionAPI } from '../services/api';

const TeacherPositionList = () => {
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ Lấy dữ liệu từ MongoDB collection 'teacherpositions' thông qua API
  const fetchPositions = async () => {
    try {
      setLoading(true);
      const response = await teacherPositionAPI.getAll();
      
      if (response.data.success) {
        setPositions(response.data.data);
      }
    } catch (err) {
      setError('Không thể tải danh sách vị trí công tác');
      console.error('Error fetching positions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPositions();
  }, []);

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>⏳ Đang tải dữ liệu từ MongoDB...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div style={styles.error}>❌ {error}</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>💼 Danh Sách Vị Trí Công Tác</h2>
        <div style={styles.info}>
          <span>Tổng số: <strong>{positions.length}</strong> vị trí</span>
        </div>
      </div>

      {positions.length === 0 ? (
        <div style={styles.noData}>
          <p>📭 Chưa có vị trí công tác nào trong hệ thống</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {positions.map((position, index) => (
            <div key={position._id} style={styles.card}>
              <div style={styles.cardHeader}>
                <span style={styles.cardNumber}>#{index + 1}</span>
                <span style={{
                  ...styles.status,
                  ...(position.isActive ? styles.statusActive : styles.statusInactive)
                }}>
                  {position.isActive ? '✅ Hoạt động' : '❌ Không hoạt động'}
                </span>
              </div>
              
              <div style={styles.cardBody}>
                <h3 style={styles.cardTitle}>{position.name}</h3>
                <div style={styles.cardInfo}>
                  <div style={styles.infoItem}>
                    <span style={styles.infoLabel}>Mã:</span>
                    <span style={styles.infoValue}>{position.code}</span>
                  </div>
                  {position.des && (
                    <div style={styles.infoItem}>
                      <span style={styles.infoLabel}>Mô tả:</span>
                      <span style={styles.infoValue}>{position.des}</span>
                    </div>
                  )}
                  <div style={styles.infoItem}>
                    <span style={styles.infoLabel}>Ngày tạo:</span>
                    <span style={styles.infoValue}>
                      {new Date(position.createdAt).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '2rem auto',
    padding: '0 20px'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    gap: '1rem'
  },
  title: {
    color: '#2c3e50',
    margin: 0,
    fontSize: '1.8rem'
  },
  info: {
    fontSize: '0.95rem',
    color: '#7f8c8d'
  },
  loading: {
    textAlign: 'center',
    padding: '3rem',
    fontSize: '1.2rem',
    color: '#3498db'
  },
  error: {
    textAlign: 'center',
    padding: '2rem',
    backgroundColor: '#e74c3c',
    color: 'white',
    borderRadius: '8px',
    fontSize: '1.1rem'
  },
  noData: {
    textAlign: 'center',
    padding: '3rem',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    color: '#7f8c8d',
    fontSize: '1.1rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem'
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    transition: 'transform 0.3s, box-shadow 0.3s',
    cursor: 'pointer'
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    backgroundColor: '#34495e',
    color: 'white'
  },
  cardNumber: {
    fontSize: '1.2rem',
    fontWeight: 'bold'
  },
  cardBody: {
    padding: '1.5rem'
  },
  cardTitle: {
    color: '#2c3e50',
    marginBottom: '1rem',
    fontSize: '1.3rem',
    fontWeight: '600'
  },
  cardInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem'
  },
  infoItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem'
  },
  infoLabel: {
    fontSize: '0.85rem',
    color: '#7f8c8d',
    fontWeight: '500'
  },
  infoValue: {
    fontSize: '0.95rem',
    color: '#2c3e50'
  },
  status: {
    padding: '0.4rem 0.8rem',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: '500'
  },
  statusActive: {
    backgroundColor: '#d4edda',
    color: '#155724'
  },
  statusInactive: {
    backgroundColor: '#f8d7da',
    color: '#721c24'
  }
};

export default TeacherPositionList;
