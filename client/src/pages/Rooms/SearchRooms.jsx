import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './SearchRooms.css';

import banner1 from '../../assets/search-room/dt.jpg';
import banner2 from '../../assets/search-room/dt2.jpg';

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
  const [currentSlide, setCurrentSlide] = useState(0);

  const bannerImages = [banner1, banner2];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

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

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + bannerImages.length) % bannerImages.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="search-page">
      <div className="search-card">
        <div className="search-banner">
          <div className="carousel-container">
            <div className="carousel-wrapper">
              {bannerImages.map((image, index) => (
                <div key={image} className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}>
                  <img src={image} alt={`Banner ${index + 1}`} />
                </div>
              ))}
            </div>
            <button className="carousel-btn prev-btn" onClick={prevSlide} type="button">
              &#10094;
            </button>
            <button className="carousel-btn next-btn" onClick={nextSlide} type="button">
              &#10095;
            </button>
            <div className="carousel-indicators">
              {bannerImages.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`indicator-dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                />
              ))}
            </div>
          </div>

          <div className="search-panel">
            <div className="panel-header">
              <h2>BOOK A ROOM ONLINE</h2>
              <p>Nhập ngày nhận và ngày trả phòng để kiểm tra phòng trống nhanh chóng.</p>
            </div>

            <form className="search-form" onSubmit={handleSearch}>
              <label>
                Arrival
                <input
                  type="date"
                  value={checkInDate}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  required
                />
              </label>

              <label>
                Departure
                <input
                  type="date"
                  value={checkOutDate}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  required
                />
              </label>

              <label>
                Room type
                <select value={roomType} onChange={(e) => setRoomType(e.target.value)}>
                  {roomTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <button type="submit" disabled={loading}>
                {loading ? 'Đang tìm...' : 'Book Now'}
              </button>
            </form>

            {error && <div className="search-error">{error}</div>}
            {!error && message && <div className="search-info">{message}</div>}
          </div>
        </div>

        {rooms.length > 0 && (
          <div className="rooms-grid">
            {rooms.map((room) => (
              <div key={room.room_id} className="room-card">
                <h3>Phòng {room.room_number}</h3>
                <p>Loại: {room.type_name}</p>
                <p>Trạng thái: {room.status}</p>
                <p>Giá/ngày: {room.price_per_night?.toLocaleString('vi-VN')} VND</p>
                <p>Sức chứa: {room.capacity}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
