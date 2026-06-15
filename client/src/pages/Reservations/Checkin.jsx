import { useState } from 'react'
import { searchReservations, checkinReservation, undoCheckinReservation } from '../../api/reservationApi'

export default function Checkin() {
  const [q, setQ] = useState('')
  const [results, setResults] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  async function handleSearch(e) {
    e && e.preventDefault()
    setLoading(true)
    setMessage('')
    setSelected(null)
    try {
      const data = await searchReservations(q)
      setResults(data.reservations || [])
      if (!data.reservations?.length) {
        setMessage('Không tìm thấy đặt phòng nào phù hợp. Vui lòng kiểm tra lại SĐT/CMND.')
      }
    } catch (err) {
      setMessage(err?.response?.data?.message || err?.message || 'Tìm kiếm thất bại')
    } finally {
      setLoading(false)
    }
  }

  async function handleCheckin(id) {
    try {
      await checkinReservation(id)
      setMessage('Check-in thành công. Bạn có thể in thẻ phòng cho khách.')
      const updated = results.map(r => (r.id === id ? { ...r, status: 'checked-in' } : r))
      setResults(updated)
      if (selected?.id === id) setSelected({ ...selected, status: 'checked-in' })
    } catch (err) {
      setMessage(err?.response?.data?.message || err?.message || 'Check-in lỗi')
    }
  }

  async function handleUndo(id) {
    try {
      await undoCheckinReservation(id)
      setMessage('Hoàn tác check-in thành công.')
      const updated = results.map(r => (r.id === id ? { ...r, status: 'booked' } : r))
      setResults(updated)
      if (selected?.id === id) setSelected({ ...selected, status: 'booked' })
    } catch (err) {
      setMessage(err?.response?.data?.message || err?.message || 'Hoàn tác lỗi')
    }
  }

  const handleSelect = (reservation) => {
    setSelected(reservation)
    setMessage('')
  }

  const exactMatch = selected && (selected.phone === q || selected.id_number === q)

  return (
    <div style={{ padding: 24 }}>
      <h2>Check-in khách hàng</h2>
      <p>Nhập đúng SĐT hoặc CMND/CCCD của khách để đối chiếu với đặt phòng.</p>
      <form onSubmit={handleSearch} style={{ marginBottom: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input
          placeholder="Nhập số điện thoại hoặc CMND/CCCD"
          value={q}
          onChange={e => setQ(e.target.value)}
          style={{ flex: '1 1 320px', padding: 8 }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>Tìm</button>
      </form>

      {loading && <div>Đang tìm...</div>}
      {message && <div style={{ margin: '8px 0', color: message.includes('không tìm') ? 'red' : 'green' }}>{message}</div>}

      <div style={{ display: 'grid', gap: 16 }}>
        {results.map(r => {
          const matchText = r.phone === q || r.id_number === q ? 'Khớp chính xác' : 'Khớp nội dung'
          return (
            <div key={r.id} style={{ padding: 16, border: '1px solid #ddd', borderRadius: 10, background: '#fafafa' }}>
              <div style={{ fontWeight: 700, marginBottom: 8 }}>{r.full_name || 'Khách hàng'}</div>
              <div>Phòng: {r.room_number || '---'}</div>
              <div>SĐT: {r.phone || '---'}</div>
              <div>CMND/CCCD: {r.id_number || '---'}</div>
              <div>Nhận: {r.check_in_date || '---'} — Trả: {r.check_out_date || '---'}</div>
              <div>Dịch vụ: {r.services || 'Không'}</div>
              <div>Trạng thái: {r.status || '---'}</div>
              <div style={{ marginTop: 10, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button type="button" onClick={() => handleSelect(r)}>Xem chi tiết</button>
                <span style={{ padding: '4px 8px', background: '#eef', borderRadius: 8, fontSize: 12 }}>{matchText}</span>
              </div>
            </div>
          )
        })}
      </div>

      {selected && (
        <div style={{ marginTop: 24, padding: 20, border: '1px solid #bbb', borderRadius: 12, background: '#fff9e6' }}>
          <h3>Thông tin đối chiếu</h3>
          <div style={{ display: 'grid', gap: 8, maxWidth: 600 }}>
            <div><strong>Họ tên:</strong> {selected.full_name || '---'}</div>
            <div><strong>Số điện thoại:</strong> {selected.phone || '---'}</div>
            <div><strong>CMND/CCCD:</strong> {selected.id_number || '---'}</div>
            <div><strong>Phòng:</strong> {selected.room_number || '---'}</div>
            <div><strong>Nhận:</strong> {selected.check_in_date || '---'}</div>
            <div><strong>Trả:</strong> {selected.check_out_date || '---'}</div>
            <div><strong>Dịch vụ:</strong> {selected.services || 'Không'}</div>
            <div><strong>Trạng thái:</strong> {selected.status || '---'}</div>
          </div>
          <div style={{ marginTop: 16 }}>
            <div style={{ marginBottom: 12 }}>
              Hãy đối chiếu đầy đủ thông tin với khách hàng. Nếu hoàn toàn khớp, bấm xác nhận check-in.
            </div>
            <button
              type="button"
              onClick={() => handleCheckin(selected.id)}
              disabled={!exactMatch || selected.status === 'checked-in'}
              style={{ marginRight: 12, padding: '10px 18px' }}>
              Xác nhận check-in
            </button>
            {selected.status === 'checked-in' && (
              <button type="button" onClick={() => window.print()} style={{ padding: '10px 18px' }}>
                In thẻ phòng
              </button>
            )}
            {selected.status === 'checked-in' && (
              <button type="button" onClick={() => handleUndo(selected.id)} style={{ marginLeft: 12, padding: '10px 18px' }}>
                Hoàn tác
              </button>
            )}
          </div>
          {!exactMatch && (
            <div style={{ marginTop: 12, color: '#a33' }}>
              Không thể xác nhận check-in nếu SĐT/CMND chưa khớp chính xác với dữ liệu đặt phòng.
            </div>
          )}

          {selected.status === 'checked-in' && (
            <div style={{ marginTop: 24, padding: 16, border: '1px dashed #333', borderRadius: 10, background: '#f3f8ff' }}>
              <h4>Thẻ phòng</h4>
              <p><strong>Khách:</strong> {selected.full_name}</p>
              <p><strong>Phòng:</strong> {selected.room_number}</p>
              <p><strong>Nhận:</strong> {selected.check_in_date}</p>
              <p><strong>Trả:</strong> {selected.check_out_date}</p>
              <p><strong>SĐT:</strong> {selected.phone}</p>
              <p><strong>CMND/CCCD:</strong> {selected.id_number}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
