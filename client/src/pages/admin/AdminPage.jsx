import { useEffect, useState } from 'react'
import AdminLayout from '../../components/admin/AdminLayout'
import AdminDashboard from './AdminDashboard'
import UserManagement from './UserManagement'
import InvoiceList from './InvoiceList'
import RequestApproval from './RequestApproval'
import { adminApi } from '../../services/adminApi'

const fallbackUsers = [
  {
    id: 1,
    username: 'admin',
    name: 'Nguyễn Thành Đạt',
    email: 'dat@hsrm.vn',
    phone: '0900000001',
    role: 'Admin',
    position: 'Quản trị viên',
    status: 'Active',
  },
]

const fallbackInvoices = [
  {
    id: 1,
    code: 'HD001',
    customer: 'Nguyễn Văn An',
    room: '101',
    amount: 1750000,
    method: 'Cash',
    status: 'Đã thanh toán',
  },
]

const fallbackRequests = [
  {
    id: 1,
    type: 'Duyệt đặt phòng',
    sender: 'Nguyễn Văn An',
    content: 'Khách Nguyễn Văn An đặt phòng 101',
    status: 'Chờ duyệt',
  },
]

function AdminPage() {
  const [activePage, setActivePage] = useState('dashboard')
  const [users, setUsers] = useState(fallbackUsers)
  const [invoices, setInvoices] = useState(fallbackInvoices)
  const [requests, setRequests] = useState(fallbackRequests)
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState('')

  useEffect(() => {
  const loadDashboardData = async () => {
    try {
      setLoading(true)
      setApiError('')

      const [usersData, invoicesData, requestsData] = await Promise.all([
        adminApi.getUsers(),
        adminApi.getInvoices(),
        adminApi.getRequests(),
      ])

      setUsers(usersData)
      setInvoices(invoicesData)
      setRequests(requestsData)
    } catch (error) {
      setApiError('Chưa kết nối được database. Đang hiển thị dữ liệu mẫu.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  loadDashboardData()
}, [])

  const handleCreateUser = async (form) => {
    const createdUser = await adminApi.createUser(form)
    setUsers((prev) => [createdUser, ...prev])
  }

  const handleUpdateUser = async (id, form) => {
    await adminApi.updateUser(id, form)

    setUsers((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, ...form } : user
      )
    )
  }

  const handleDeleteUser = async (id) => {
    await adminApi.deleteUser(id)
    setUsers((prev) => prev.filter((user) => user.id !== id))
  }

  const handleUpdateRequest = async (id, status) => {
    await adminApi.updateRequestStatus(id, status)

    setRequests((prev) =>
      prev.map((request) =>
        request.id === id ? { ...request, status } : request
      )
    )
  }

  const renderPage = () => {
    if (activePage === 'users') {
      return (
        <UserManagement
          users={users}
          onCreateUser={handleCreateUser}
          onUpdateUser={handleUpdateUser}
          onDeleteUser={handleDeleteUser}
        />
      )
    }

    if (activePage === 'invoices') {
      return <InvoiceList invoices={invoices} />
    }

    if (activePage === 'requests') {
      return (
        <RequestApproval
          requests={requests}
          onUpdateRequest={handleUpdateRequest}
        />
      )
    }

    return (
      <AdminDashboard
        users={users}
        invoices={invoices}
        requests={requests}
      />
    )
  }

  return (
    <AdminLayout activePage={activePage} onChangePage={setActivePage}>
      {apiError && <div className="alert-warning">{apiError}</div>}

      {loading ? (
        <div className="panel loading-panel">Đang tải dữ liệu...</div>
      ) : (
        renderPage()
      )}
    </AdminLayout>
  )
}

export default AdminPage