import { useMemo, useState } from 'react'
import DataTable from '../../components/admin/DataTable'

const emptyForm = {
  username: '',
  password: '',
  name: '',
  email: '',
  phone: '',
  role: 'Employee',
  position: 'Receptionist',
  status: 'Active',
}

function UserManagement({ users, onCreateUser, onUpdateUser, onDeleteUser }) {
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [keyword, setKeyword] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const filteredUsers = useMemo(() => {
    const search = keyword.toLowerCase().trim()

    return users.filter((user) =>
      (user.name || '').toLowerCase().includes(search) ||
      (user.username || '').toLowerCase().includes(search) ||
      (user.email || '').toLowerCase().includes(search) ||
      (user.role || '').toLowerCase().includes(search) ||
      (user.position || '').toLowerCase().includes(search)
    )
  }, [users, keyword])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!form.username.trim() || !form.name.trim() || !form.phone.trim()) {
      setError('Vui lòng nhập username, họ tên và số điện thoại.')
      return
    }

    if (!editingId && !form.password.trim()) {
      setError('Vui lòng nhập mật khẩu cho tài khoản mới.')
      return
    }

    try {
      setSaving(true)

      if (editingId) {
        await onUpdateUser(editingId, form)
      } else {
        await onCreateUser(form)
      }

      setForm(emptyForm)
      setEditingId(null)
    } catch (apiError) {
      setError(apiError.message || 'Không lưu được dữ liệu.')
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (user) => {
    setForm({
      username: user.username || '',
      password: '',
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      role: user.role || 'Employee',
      position: user.position || 'Receptionist',
      status: user.status || 'Active',
    })

    setEditingId(user.id)
  }

  const handleDelete = async (id) => {
    if (!confirm('Bạn có chắc muốn xóa người dùng này?')) return

    try {
      await onDeleteUser(id)
    } catch (apiError) {
      alert(apiError.message || 'Không xóa được dữ liệu.')
    }
  }

  const columns = [
    { key: 'username', label: 'Username' },
    { key: 'name', label: 'Họ tên' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'SĐT' },
    { key: 'role', label: 'Vai trò' },
    { key: 'position', label: 'Chức vụ' },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (row) => (
        <span className="badge success">
          {row.status || 'Active'}
        </span>
      ),
    },
  ]

  return (
    <section className="page-section two-column">
      <div className="panel form-panel">
        <div className="panel-title">
          <h2>{editingId ? 'Sửa người dùng' : 'Thêm người dùng'}</h2>
          <p>Dữ liệu lưu vào bảng Account và Employee.</p>
        </div>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit} className="admin-form">
          <label>
            Username
            <input
              value={form.username}
              onChange={(e) =>
                setForm({ ...form, username: e.target.value })
              }
              placeholder="admin01"
            />
          </label>

          {!editingId && (
            <label>
              Password
              <input
                type="password"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                placeholder="Nhập mật khẩu"
              />
            </label>
          )}

          <label>
            Họ tên
            <input
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              placeholder="Nguyễn Văn A"
            />
          </label>

          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              placeholder="email@hotel.com"
            />
          </label>

          <label>
            Số điện thoại
            <input
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
              placeholder="0900000000"
            />
          </label>

          <label>
            Vai trò
            <select
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
            >
              <option>Admin</option>
              <option>Manager</option>
              <option>Employee</option>
            </select>
          </label>

          <label>
            Chức vụ
            <select
              value={form.position}
              onChange={(e) =>
                setForm({ ...form, position: e.target.value })
              }
            >
              <option>Receptionist</option>
              <option>Housekeeping</option>
              <option>Kitchen</option>
              <option>Manager</option>
              <option>Admin</option>
            </select>
          </label>

          <div className="form-actions">
            <button
              className="btn btn-primary"
              type="submit"
              disabled={saving}
            >
              {saving
                ? 'Đang lưu...'
                : editingId
                ? 'Cập nhật'
                : 'Thêm mới'}
            </button>

            <button
              className="btn btn-light"
              type="button"
              onClick={() => {
                setForm(emptyForm)
                setEditingId(null)
                setError('')
              }}
            >
              Hủy
            </button>
          </div>
        </form>
      </div>

      <div className="panel">
        <div className="panel-title row-title">
          <div>
            <h2>Danh sách người dùng</h2>
            <p>Lấy từ bảng Account + Employee</p>
          </div>

          <input
            className="search-input"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Tìm kiếm..."
          />
        </div>

        <DataTable
          columns={columns}
          rows={filteredUsers}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </section>
  )
}

export default UserManagement