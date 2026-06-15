import { useMemo, useState } from 'react'
import DataTable from '../../components/admin/DataTable'

function InvoiceList({ invoices }) {
  const [keyword, setKeyword] = useState('')

  const filteredInvoices = useMemo(() => {
    const search = keyword.toLowerCase().trim()

    return invoices.filter((invoice) =>
      (invoice.code || '').toLowerCase().includes(search) ||
      (invoice.customer || '').toLowerCase().includes(search) ||
      (invoice.status || '').toLowerCase().includes(search)
    )
  }, [invoices, keyword])

  const columns = [
    { key: 'code', label: 'Mã hóa đơn' },
    { key: 'customer', label: 'Khách hàng' },
    { key: 'room', label: 'Phòng' },
    {
      key: 'amount',
      label: 'Tổng tiền',
      render: (row) =>
        Number(row.amount || 0).toLocaleString('vi-VN') + 'đ',
    },
    { key: 'method', label: 'Phương thức' },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (row) => (
        <span className="badge success">
          {row.status || 'Đã thanh toán'}
        </span>
      ),
    },
  ]

  return (
    <section className="page-section">
      <div className="panel">
        <div className="panel-title row-title">
          <div>
            <h2>Xem danh sách hóa đơn</h2>
            <p>Dữ liệu lấy từ bảng Invoice + Stay + Customer + Room</p>
          </div>

          <input
            className="search-input"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Tìm mã, khách hàng..."
          />
        </div>

        <DataTable columns={columns} rows={filteredInvoices} />
      </div>
    </section>
  )
}

export default InvoiceList