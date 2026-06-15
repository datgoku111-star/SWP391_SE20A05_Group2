import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Xóa thông tin đăng nhập và điều hướng về trang login
    localStorage.removeItem('user'); 
    navigate('/login');
  };

  return (
    <div style={{ width: '250px', backgroundColor: '#1e1e1e', color: '#fff', height: '100vh', padding: '20px', position: 'fixed', top: 0, left: 0 }}>
      <h2 style={{ color: '#00ccff', borderBottom: '1px solid #444', paddingBottom: '10px', marginTop: 0 }}>HSRM MENU</h2>
      
      <ul style={{ listStyle: 'none', padding: 0, marginTop: '30px' }}>
        {/* Menu trang chủ Dashboard */}
        <li style={{ marginBottom: '20px' }}>
          <Link to="/dashboard" style={{ color: '#fff', textDecoration: 'none', fontSize: '18px', display: 'block' }}>
            🏠 Dashboard
          </Link>
        </li>
        
        {/* Chức năng Tìm phòng trống */}
        <li style={{ marginBottom: '20px' }}>
          <Link to="/dashboard/search-rooms" style={{ color: '#fff', textDecoration: 'none', fontSize: '18px', display: 'block' }}>
            🔍 Tìm Phòng Trống
          </Link>
        </li>

        {/* Các chức năng chờ phát triển */}
        <li style={{ marginBottom: '20px', color: '#888', fontSize: '18px' }}>📅 Đặt Phòng</li>
        <li style={{ marginBottom: '20px', color: '#888', fontSize: '18px' }}>👤 Khách Hàng</li>
      </ul>

      {/* Nút Đăng xuất */}
      <div style={{ position: 'absolute', bottom: '20px', left: '20px', width: 'calc(100% - 40px)' }}>
        <button onClick={handleLogout} style={{ backgroundColor: '#ff4d4d', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', width: '100%', fontSize: '16px' }}>
          Đăng Xuất
        </button>
      </div>
    </div>
  );
}

export default Sidebar;