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
      </div>
    </div>
  )
}
