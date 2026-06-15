import { Link } from 'react-router-dom'

export default function Dashboard() {
  return (
    <div className="page-shell">
      <div className="page-card">
        <div className="page-head">
          <span className="page-tag">Dashboard</span>
          <h2>Chào mừng đến hệ thống quản lý khách sạn</h2>
          <p>Xem thông tin hồ sơ và quản lý dịch vụ nhanh chóng, trực quan.</p>
        </div>
        <div className="dashboard-card">
          <h3>Hồ sơ cá nhân</h3>
          <p>Bạn có thể xem và cập nhật thông tin cá nhân tại đây.</p>
          <Link to="/profile" className="secondary-button">Quản lý hồ sơ</Link>
        </div>
        <div className="dashboard-card" style={{ marginTop: 16 }}>
          <h3>Check-in khách</h3>
          <p>Xác thực thông tin khách hàng theo SĐT/CMND và hoàn tất quy trình check-in.</p>
          <Link to="/checkin" className="primary-button">Đi đến check-in</Link>
        </div>
      </div>
    </div>
  )
}
