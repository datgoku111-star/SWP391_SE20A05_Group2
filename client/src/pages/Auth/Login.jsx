import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginAPI } from '../../api/authApi';
import '../Auth/Login.css';

// Import banner images
import banner1 from '../../assets/login/banner1.png';
import banner2 from '../../assets/login/banner2.jpg';
import banner3 from '../../assets/login/banner3.jpg';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const bannerImages = [banner1, banner2, banner3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  async function handleLogin(e) {
    e.preventDefault();
    setError('');
    try {
      const data = await loginAPI({ username, password });
      if (data.token) localStorage.setItem('token', data.token);
      if (data.account) {
        localStorage.setItem('user', JSON.stringify(data.account));
      }
      // set context user via fallback: read from localStorage
      try {
        const stored = localStorage.getItem('user')
        if (stored) {
          const acct = JSON.parse(stored)
          // update context if available
          // (we'll use a safe approach: dispatch after render via custom event)
          window.dispatchEvent(new CustomEvent('auth:login', { detail: acct }))
        }
      } catch (e) {
        // ignore
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Đăng nhập thất bại');
    }
  }

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + bannerImages.length) % bannerImages.length);
  const goToSlide = (index) => setCurrentSlide(index);

  return (
    <div className="login-page">
      <div className="login-banner">
        <div className="carousel-container">
          <div className="carousel-wrapper">
            {bannerImages.map((image, index) => (
              <div key={index} className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}>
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
                className={`indicator-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                type="button"
              />
            ))}
          </div>
        </div>

        <div className="login-panel">
          <div>
            <h2>Đăng Nhập</h2>
            <p style={{ color: '#64748b', marginTop: '8px' }}>Hệ Thống Quản Lý Khách Sạn</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="username">Tài khoản</label>
              <input
                id="username"
                type="text"
                className="form-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Nhập tài khoản của bạn"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Mật khẩu</label>
              <input
                id="password"
                type="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu của bạn"
                required
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button type="submit" className="login-btn">
              Đăng Nhập
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '12px' }}>
            <Link to="/register" style={{ color: '#3b82f6', textDecoration: 'none', fontSize: '0.9rem' }}>
              Chưa có tài khoản? Đăng ký ngay
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
