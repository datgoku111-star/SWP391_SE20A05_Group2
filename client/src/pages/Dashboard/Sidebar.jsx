import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

function Sidebar() {
  const navigate = useNavigate();
  const auth = useContext(AuthContext);

  const handleLogout = () => {
    // Xóa thông tin đăng nhập, cập nhật context và điều hướng về trang login
    try { localStorage.removeItem('user'); localStorage.removeItem('token') } catch (e) {}
    if (auth?.logout) auth.logout()
    navigate('/login')
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: '80px', backgroundColor: '#1e1e1e', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', zIndex: 1000, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#00ccff' }}>
          HSRM MENU
        </div>

        <nav>
          <ul style={{ display: 'flex', listStyle: 'none', padding: 0, margin: 0, gap: '20px', alignItems: 'center' }}>
            <li>
              <NavLink to="/dashboard" end style={({ isActive }) => ({
                color: isActive ? '#38bdf8' : '#fff',
                backgroundColor: isActive ? 'rgba(56,189,248,0.15)' : 'transparent',
                padding: '10px 14px',
                borderRadius: '10px',
                textDecoration: 'none',
                fontSize: '16px',
                fontWeight: isActive ? 700 : 500,
                transition: 'all 0.2s ease',
              })}>
                🏠 Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/search-rooms" style={({ isActive }) => ({
                color: isActive ? '#38bdf8' : '#fff',
                backgroundColor: isActive ? 'rgba(56,189,248,0.15)' : 'transparent',
                padding: '10px 14px',
                borderRadius: '10px',
                textDecoration: 'none',
                fontSize: '16px',
                fontWeight: isActive ? 700 : 500,
                transition: 'all 0.2s ease',
              })}>
                🔍 Tìm Phòng Trống
              </NavLink>
            </li>
            <li style={{ color: '#888', fontSize: '16px', padding: '10px 14px', borderRadius: '10px' }}>
              📅 Đặt Phòng
            </li>
            <li style={{ color: '#888', fontSize: '16px', padding: '10px 14px', borderRadius: '10px' }}>
              👤 Khách Hàng
            </li>
            <li>
              <NavLink to="/profile" style={({ isActive }) => ({
                color: isActive ? '#38bdf8' : '#fff',
                backgroundColor: isActive ? 'rgba(56,189,248,0.15)' : 'transparent',
                padding: '10px 14px',
                borderRadius: '10px',
                textDecoration: 'none',
                fontSize: '16px',
                fontWeight: isActive ? 700 : 500,
                transition: 'all 0.2s ease',
              })}>
                👤 Hồ Sơ
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>

      <button onClick={handleLogout} style={{ backgroundColor: '#ff4d4d', color: '#fff', border: 'none', padding: '12px 22px', borderRadius: '8px', cursor: 'pointer', fontSize: '15px' }}>
        Đăng Xuất
      </button>
    </div>
  );
}

export default Sidebar;