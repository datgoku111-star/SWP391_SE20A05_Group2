import { useMemo, useState } from 'react'
import DataTable from '../../components/admin/DataTable'

function RequestApproval({ requests, onUpdateRequest }) {
  const [keyword, setKeyword] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  const filteredRequests = useMemo(() => {
    const search = keyword.toLowerCase().trim()

    return requests.filter((request) =>
      (request.type || '').toLowerCase().includes(search) ||
      (request.sender || '').toLowerCase().includes(search) ||
      (request.status || '').toLowerCase().includes(search)
    )
  }, [requests, keyword])

  const updateStatus = async (id, status) => {
    try {
      setUpdatingId(id)
      await onUpdateRequest(id, status)
    } catch (error) {
      alert(error.message || 'Không cập nhật được yêu cầu.')
    } finally {
      setUpdatingId(null)
    }
  }

  const columns = [
    { key: 'type', label: 'Loại yêu cầu' },
    { key: 'sender', label: 'Người gửi' },
    { key: 'content', label: 'Nội dung' },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (row) => (
        <span
          className={`badge ${
            row.status === 'Đã duyệt'
              ? 'success'
              : row.status === 'Từ chối'
              ? 'danger'
              : 'warning'
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: 'approve',
      label: 'Duyệt nhanh',
      render: (row) =>
        row.status === 'Chờ duyệt' ? (
          <div className="quick-actions">
            <button
              className="btn btn-primary"
              disabled={updatingId === row.id}
              onClick={() => updateStatus(row.id, 'Đã duyệt')}
            >
              Duyệt
            </button>

            <button
              className="btn btn-danger"
              disabled={updatingId === row.id}
              onClick={() => updateStatus(row.id, 'Từ chối')}
            >
              Từ chối
            </button>
          </div>
        ) : (
          '—'
        ),
    },
  ]

  return (
    <section className="page-section">
      <div className="panel">
        <div className="panel-title row-title">
          <div>
            <h2>Duyệt yêu cầu</h2>
            <p>Lấy từ bảng Booking, trạng thái Pending/Confirmed/Cancelled</p>
          </div>

          <input
            className="search-input"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Tìm yêu cầu..."
          />
        </div>

        <DataTable columns={columns} rows={filteredRequests} />
      </div>
    </section>
  )
}

export default RequestApproval