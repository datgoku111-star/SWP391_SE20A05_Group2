import React, { useState } from 'react';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api';

const roomTypes = [
  'All',
  'Standard Single',
  'Standard Double',
  'Family',
  'Suite',
];

export default function SearchRooms() {
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [roomType, setRoomType] = useState('All');
  const [rooms, setRooms] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setRooms([]);

    if (!checkInDate || !checkOutDate) {
      setError('Vui lòng nhập cả ngày nhận và ngày trả.');
      return;
    }

    if (new Date(checkInDate) >= new Date(checkOutDate)) {
      setError('Ngày nhận phải nhỏ hơn ngày trả.');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.get(`${API_BASE}/rooms/search`, {
        params: {
          checkInDate,
          checkOutDate,
          roomType,
        },
      });

      if (response.data.success) {
        const data = response.data.data || [];
        setRooms(data);
        setMessage(response.data.message || (data.length ? '' : 'Không có phòng trống phù hợp.'));
      } else {
        setError(response.data.message || 'Lỗi khi tìm phòng.');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Lỗi mạng khi gọi API.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Tìm phòng trống</h2>

        <form onSubmit={handleSearch} style={styles.form}>
          <label style={styles.label}>
            Ngày nhận phòng
            <input
              style={styles.input}
              type="date"
              value={checkInDate}
              onChange={(e) => setCheckInDate(e.target.value)}
              required
            />
          </label>

          <label style={styles.label}>
            Ngày trả phòng
            <input
              style={styles.input}
              type="date"
              value={checkOutDate}
              onChange={(e) => setCheckOutDate(e.target.value)}
              required
            />
          </label>

          <label style={styles.label}>
            Loại phòng
            <select
              style={styles.input}
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
            >
              {roomTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? 'Đang tìm...' : 'Tìm kiếm'}
          </button>
        </form>

        {error && <div style={styles.error}>{error}</div>}
        {!error && message && <div style={styles.info}>{message}</div>}

        {rooms.length > 0 && (
          <div style={styles.grid}>
            {rooms.map((room) => (
              <div key={room.room_id} style={styles.roomCard}>
                <div style={styles.roomNumber}>Phòng {room.room_number}</div>
                <div style={styles.roomType}>Loại: {room.type_name}</div>
                <div style={styles.roomStatus}>Trạng thái: {room.status}</div>
                <div style={styles.roomPrice}>Giá/ngày: {room.price_per_night?.toLocaleString('vi-VN')} VND</div>
                <div style={styles.roomCapacity}>Sức chứa: {room.capacity}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#0b1120',
    color: '#e6edf3',
    padding: '40px 20px',
    fontFamily: 'Inter, system-ui, sans-serif',
  },
  card: {
    maxWidth: '960px',
    margin: '0 auto',
    padding: '32px',
    borderRadius: '20px',
    backgroundColor: '#111827',
    boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
    border: '1px solid rgba(148,163,184,0.12)',
  },
  title: {
    marginBottom: '24px',
    color: '#7dd3fc',
  },
  form: {
    display: 'grid',
    gap: '18px',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    marginBottom: '24px',
  },
  label: {
    display: 'grid',
    gap: '8px',
    fontSize: '0.95rem',
  },
  input: {
    width: '100%',
    padding: '12px 14px',
    borderRadius: '12px',
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    color: '#f8fafc',
  },
  button: {
    gridColumn: '1 / -1',
    padding: '14px 18px',
    borderRadius: '12px',
    border: 'none',
    backgroundColor: '#38bdf8',
    color: '#0f172a',
    fontWeight: '700',
    cursor: 'pointer',
  },
  error: {
    padding: '14px',
    borderRadius: '12px',
    backgroundColor: '#7f1d1d',
    color: '#fee2e2',
  },
  info: {
    padding: '14px',
    borderRadius: '12px',
    backgroundColor: '#1d4ed8',
    color: '#dbeafe',
  },
  grid: {
    display: 'grid',
    gap: '16px',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
  },
  roomCard: {
    padding: '18px',
    borderRadius: '16px',
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
  },
  roomNumber: {
    fontSize: '1.2rem',
    fontWeight: '700',
    marginBottom: '10px',
  },
  roomType: {
    color: '#7dd3fc',
    marginBottom: '8px',
  },
  roomStatus: {
    marginBottom: '8px',
    color: '#cbd5e1',
  },
  roomPrice: {
    marginBottom: '8px',
    color: '#a5f3fc',
  },
  roomCapacity: {
    color: '#cbd5e1',
  },
};
