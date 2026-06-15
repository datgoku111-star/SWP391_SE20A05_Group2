import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import SearchRooms from './pages/Rooms/SearchRooms'; 
import Sidebar from './pages/Dashboard/Sidebar';
import Profile from './pages/Auth/Profile';
import ProtectedRoute from './pages/routes/ProtectedRoute';

// Tạo Khung bố cục chung cho Dashboard (Sidebar cố định bên trái, Nội dung bên phải)
const MainLayout = () => {
  return (
    <div>
      {/* Thanh menu ngang */}
      <Sidebar />

      {/* Vùng hiển thị nội dung tính năng */}
      <div style={{ paddingTop: '100px', paddingLeft: '24px', paddingRight: '24px', minHeight: '100vh', backgroundColor: '#121212', color: '#fff' }}>
        <Outlet />
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Đường dẫn mặc định chuyển sang trang Login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Cụm chức năng có Menu điều hướng sau khi đăng nhập */}
        <Route path="/dashboard" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
          {/* Trang mặc định khi vừa vào /dashboard */}
          <Route index element={<h2>Chào mừng bạn đến với Hệ thống Quản lý Khách sạn!</h2>} />
          
          {/* Đường dẫn khớp với Link to="/dashboard/search-rooms" ở Sidebar */}
          <Route path="search-rooms" element={<SearchRooms />} />
        </Route>

        {/* Profile page (outside /dashboard path so Sidebar still shows via MainLayout) */}
        <Route path="/profile" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
          <Route index element={<Profile />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;