import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import hero from '../../assets/hero.png'
import banner1 from '../../assets/login/banner1.png'
import banner2 from '../../assets/login/banner2.jpg'
import './Dashboard.css'

export default function Dashboard() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const images = [hero, banner1, banner2]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [images.length])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % images.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + images.length) % images.length)

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '40px' }}>
      {/* Carousel Banner */}
      <div style={{ position: 'relative', marginBottom: '40px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
        <div style={{ position: 'relative', width: '100%', paddingBottom: '40%' }}>
          {images.map((img, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: `url(${img})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: idx === currentSlide ? 1 : 0,
                transition: 'opacity 0.5s ease-in-out',
              }}
            />
          ))}
        </div>

        {/* Carousel Controls */}
        <button
          onClick={prevSlide}
          style={{
            position: 'absolute',
            left: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(0,0,0,0.5)',
            color: '#fff',
            border: 'none',
            padding: '12px 16px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '18px',
            zIndex: 10,
          }}
        >
          &#10094;
        </button>
        <button
          onClick={nextSlide}
          style={{
            position: 'absolute',
            right: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(0,0,0,0.5)',
            color: '#fff',
            border: 'none',
            padding: '12px 16px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '18px',
            zIndex: 10,
          }}
        >
          &#10095;
        </button>

        {/* Slide Indicators */}
        <div
          style={{
            position: 'absolute',
            bottom: '16px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '8px',
            zIndex: 10,
          }}
        >
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: idx === currentSlide ? '#38bdf8' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>
      </div>

      {/* Dashboard Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        {/* Profile Card */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid rgba(56,189,248,0.2)',
            borderRadius: '12px',
            padding: '24px',
            transition: 'all 0.3s ease',
            cursor: 'pointer',
            ':hover': { borderColor: 'rgba(56,189,248,0.6)', boxShadow: '0 4px 12px rgba(56,189,248,0.15)' },
          }}
        >
          <div style={{ fontSize: '28px', marginBottom: '12px' }}>👤</div>
          <h3 style={{ color: '#fff', marginBottom: '8px', fontSize: '18px' }}>Hồ sơ cá nhân</h3>
          <p style={{ color: '#888', marginBottom: '16px', fontSize: '14px' }}>Xem và cập nhật thông tin cá nhân của bạn</p>
          <Link
            to="/profile"
            style={{
              display: 'inline-block',
              backgroundColor: '#38bdf8',
              color: '#000',
              padding: '10px 20px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '600',
              transition: 'background-color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = '#0ea5e9')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = '#38bdf8')}
          >
            Quản lý
          </Link>
        </div>

        {/* Rooms Card */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid rgba(56,189,248,0.2)',
            borderRadius: '12px',
            padding: '24px',
            transition: 'all 0.3s ease',
            cursor: 'pointer',
          }}
        >
          <div style={{ fontSize: '28px', marginBottom: '12px' }}>🔍</div>
          <h3 style={{ color: '#fff', marginBottom: '8px', fontSize: '18px' }}>Tìm phòng trống</h3>
          <p style={{ color: '#888', marginBottom: '16px', fontSize: '14px' }}>Tìm kiếm và đặt phòng khách sạn</p>
          <Link
            to="/dashboard/search-rooms"
            style={{
              display: 'inline-block',
              backgroundColor: '#38bdf8',
              color: '#000',
              padding: '10px 20px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '600',
              transition: 'background-color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = '#0ea5e9')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = '#38bdf8')}
          >
            Tìm kiếm
          </Link>
        </div>

        {/* Services Card */}
        <div
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid rgba(56,189,248,0.2)',
            borderRadius: '12px',
            padding: '24px',
            transition: 'all 0.3s ease',
            cursor: 'pointer',
          }}
        >
          <div style={{ fontSize: '28px', marginBottom: '12px' }}>🛎️</div>
          <h3 style={{ color: '#fff', marginBottom: '8px', fontSize: '18px' }}>Dịch vụ</h3>
          <p style={{ color: '#888', marginBottom: '16px', fontSize: '14px' }}>Đặt các dịch vụ bổ sung cho phòng</p>
          <button
            style={{
              display: 'inline-block',
              backgroundColor: 'rgba(56,189,248,0.2)',
              color: '#38bdf8',
              padding: '10px 20px',
              borderRadius: '8px',
              border: '1px solid #38bdf8',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#38bdf8'
              e.target.style.color = '#000'
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'rgba(56,189,248,0.2)'
              e.target.style.color = '#38bdf8'
            }}
            disabled
          >
            Sắp có
          </button>
        </div>
      </div>
    </div>
  )
}
