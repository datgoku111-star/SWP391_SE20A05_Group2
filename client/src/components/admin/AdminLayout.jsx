const menuItems = [
  { key: 'dashboard', label: 'Dashboard', icon: '📊' },
  { key: 'users', label: 'Quản lý người dùng', icon: '👥' },
  { key: 'invoices', label: 'Danh sách hóa đơn', icon: '🧾' },
  { key: 'requests', label: 'Duyệt yêu cầu', icon: '✅' },
]

function AdminLayout({ activePage, onChangePage, children }) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="brand-box">
          <div className="brand-logo">H</div>
          <div>
            <h2>HSRM Admin</h2>
            <p>Hotel Management</p>
          </div>
        </div>
        <nav>
          {menuItems.map((item) => (
            <button
              key={item.key}
              className={activePage === item.key ? 'nav-item active' : 'nav-item'}
              onClick={() => onChangePage(item.key)}
            >
              <span>{item.icon}</span>{item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <p className="eyebrow">Quản trị hệ thống</p>
            <h1>Admin / Staff Dashboard</h1>
          </div>
          <div className="admin-profile">
            <span className="avatar">Đ</span>
            <div>
              <strong>Nguyễn Thành Đạt</strong>
              <p>Admin</p>
            </div>
          </div>
        </header>
        {children}
      </main>
    </div>
  )
}

export default AdminLayout
