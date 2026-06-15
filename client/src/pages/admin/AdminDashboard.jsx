import StatCard from '../../components/admin/StatCard'

function AdminDashboard({ users, invoices, requests }) {
  const paidRevenue = invoices
    .filter((invoice) => invoice.status === 'Đã thanh toán')
    .reduce((sum, invoice) => sum + invoice.amount, 0)
  const pendingRequests = requests.filter((request) => request.status === 'Chờ duyệt').length

  const chartData = [
    { label: 'T2', value: 32 },
    { label: 'T3', value: 45 },
    { label: 'T4', value: 54 },
    { label: 'T5', value: 48 },
    { label: 'T6', value: 62 },
    { label: 'T7', value: 70 },
  ]

  return (
    <section className="page-section">
      <div className="stats-grid">
        <StatCard title="Người dùng" value={users.length} note="Tài khoản đang quản lý" icon="👥" />
        <StatCard title="Doanh thu" value={paidRevenue.toLocaleString('vi-VN') + 'đ'} note="Từ hóa đơn đã thanh toán" icon="💰" />
        <StatCard title="Yêu cầu chờ" value={pendingRequests} note="Cần Admin/Staff duyệt" icon="⏳" />
        <StatCard title="Tỷ lệ lấp đầy" value="72%" note="Ước tính trong tháng" icon="🏨" />
      </div>

      <div className="dashboard-grid">
        <div className="panel chart-panel">
          <div className="panel-title">
            <h2>Biểu đồ doanh thu</h2>
            <p>Doanh thu 6 tháng gần nhất</p>
          </div>
          <div className="bar-chart">
            {chartData.map((item) => (
              <div className="bar-item" key={item.label}>
                <div className="bar" style={{ height: `${item.value}%` }}></div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-title">
            <h2>Hoạt động gần đây</h2>
            <p>Lưu vết thao tác quan trọng</p>
          </div>
          <ul className="activity-list">
            <li><b>Admin</b> tạo tài khoản lễ tân mới.</li>
            <li><b>Staff</b> duyệt yêu cầu bảo trì phòng 203.</li>
            <li><b>Lễ tân</b> xác nhận hóa đơn HD003.</li>
            <li><b>Hệ thống</b> cập nhật phòng Dirty → Available.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default AdminDashboard
