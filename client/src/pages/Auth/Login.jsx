import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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

    const bannerImages = [banner1, banner2, banner3];

    // Auto-rotate carousel
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(interval);
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        const creds = { username, password };
        console.log('Login attempt', creds);
        try {
            const data = await loginAPI(creds);
            console.log('Login response', data);
            alert(data.message); // Hiển thị "Đăng nhập thành công!"

            // Lưu thông tin người dùng và quyền hạn (role) vào localStorage để phân quyền sau này
            localStorage.setItem('user', JSON.stringify(data.account));

            // Điều hướng người dùng vào trang Dashboard
            window.location.href = '/dashboard';
        } catch (err) {
            console.error('Login error', err);
            const serverMsg = err?.response?.data?.message || err?.message;
            setError(serverMsg || 'Đăng nhập thất bại');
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
        <div className="login-page">
            <div className="login-banner">
                {/* Carousel Banner */}
                <div className="carousel-container">
                    <div className="carousel-wrapper">
                        {bannerImages.map((image, index) => (
                            <div
                                key={index}
                                className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
                            >
                                <img src={image} alt={`Banner ${index + 1}`} />
                            </div>
                        ))}
                    </div>

                    {/* Navigation Buttons */}
                    <button className="carousel-btn prev-btn" onClick={prevSlide}>
                        &#10094;
                    </button>
                    <button className="carousel-btn next-btn" onClick={nextSlide}>
                        &#10095;
                    </button>

                    {/* Indicator Dots */}
                    <div className="carousel-indicators">
                        {bannerImages.map((_, index) => (
                            <button
                                key={index}
                                className={`indicator-dot ${index === currentSlide ? 'active' : ''}`}
                                onClick={() => goToSlide(index)}
                            ></button>
                        ))}
                    </div>
                </div>

                {/* Login Form */}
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