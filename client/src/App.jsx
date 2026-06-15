import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Login from './pages/Auth/Login';
import SearchRooms from './pages/Rooms/SearchRooms'; 
import Sidebar from './pages/Dashboard/Sidebar';

// Tạo Khung bố cục chung cho Dashboard (Sidebar cố định bên trái, Nội dung bên phải)
const MainLayout = () => {
  return (
    <div style={{ display: 'flex' }}>
      {/* Menu Sidebar */}
      <Sidebar />
      
      {/* Vùng hiển thị nội dung tính năng */}
      <div style={{ marginLeft: '250px', width: 'calc(100% - 250px)', padding: '20px', minHeight: '100vh', backgroundColor: '#121212', color: '#fff' }}>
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

        {/* Cụm chức năng có Menu điều hướng sau khi đăng nhập */}
        <Route path="/dashboard" element={<MainLayout />}>
          {/* Trang mặc định khi vừa vào /dashboard */}
          <Route index element={<h2>Chào mừng bạn đến với Hệ thống Quản lý Khách sạn!</h2>} />
          
          {/* Đường dẫn khớp với Link to="/dashboard/search-rooms" ở Sidebar */}
          <Route path="search-rooms" element={<SearchRooms />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;