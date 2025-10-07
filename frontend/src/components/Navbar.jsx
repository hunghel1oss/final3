import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <h1 style={styles.logo}>🎓 Quản Lý Giáo Viên</h1>
        <div style={styles.menu}>
          <Link to="/" style={styles.link}>Danh Sách Giáo Viên</Link>
          <Link to="/create-teacher" style={styles.link}>Tạo Giáo Viên</Link>
          <Link to="/positions" style={styles.link}>Vị Trí Công Tác</Link>
          <Link to="/create-position" style={styles.link}>Tạo Vị Trí</Link>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: '#2c3e50',
    padding: '1rem 0',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    color: 'white',
    margin: 0,
    fontSize: '1.5rem'
  },
  menu: {
    display: 'flex',
    gap: '2rem'
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1rem',
    transition: 'color 0.3s',
    ':hover': {
      color: '#3498db'
    }
  }
};

export default Navbar;
