import React, { useState, useEffect } from 'react';
import { registerAPI } from '../../api/authApi';
import '../Auth/Login.css';

// Import banner images
import banner1 from '../../assets/login/banner1.png';
import banner2 from '../../assets/login/banner2.jpg';
import banner3 from '../../assets/login/banner3.jpg';

const Register = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState('');
    const [currentSlide, setCurrentSlide] = useState(0);

    const bannerImages = [banner1, banner2, banner3];

    // Auto-rotate carousel
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };

    const validateForm = () => {
        const newErrors = {};

        const nameRegex = /^[\p{L} ]+$/u;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Vui lòng nhập họ và tên';
        } else if (formData.fullName.length < 3) {
            newErrors.fullName = 'Họ và tên phải ít nhất 3 ký tự';
        } else if (!nameRegex.test(formData.fullName)) {
            newErrors.fullName = 'Họ và tên không được chứa số hoặc ký tự đặc biệt';
        }

        if (!formData.username.trim()) {
            newErrors.username = 'Vui lòng nhập tài khoản';
        } else if (formData.username.length < 3) {
            newErrors.username = 'Tài khoản phải ít nhất 3 ký tự';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Vui lòng nhập email';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Email không hợp lệ';
        }

        if (!formData.password) {
            newErrors.password = 'Vui lòng nhập mật khẩu';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Mật khẩu phải ít nhất 6 ký tự';
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Vui lòng xác nhận mật khẩu';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Mật khẩu không khớp';
        }

        return newErrors;
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setSuccessMessage('');

        const newErrors = validateForm();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        try {
            const registerData = {
                fullName: formData.fullName,
                username: formData.username,
                email: formData.email,
                password: formData.password
            };

            const response = await registerAPI(registerData);
            setSuccessMessage('Đăng ký thành công! Vui lòng đăng nhập.');
            
            // Reset form
            setFormData({
                fullName: '',
                username: '',
                email: '',
                password: '',
                confirmPassword: ''
            });

            // Redirect to login after 2 seconds
            setTimeout(() => {
                window.location.href = '/login';
            }, 2000);
        } catch (err) {
            console.error('Register error', err);
            const errorMsg = err?.response?.data?.message || err?.message || 'Đăng ký thất bại';
            setErrors({ submit: errorMsg });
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

                {/* Register Form */}
                <div className="login-panel">
                    <div>
                        <h2>Đăng Ký</h2>
                        <p style={{ color: '#6b7280', marginTop: '8px' }}>Tạo tài khoản mới</p>
                    </div>

                    {successMessage && (
                        <div style={{ padding: '12px 16px', background: '#dcfce7', border: '1px solid #86efac', borderRadius: '4px', color: '#166534', fontSize: '0.9rem' }}>
                            {successMessage}
                        </div>
                    )}

                    <form onSubmit={handleRegister}>
                        <div className="form-group">
                            <label htmlFor="fullName">Họ và Tên</label>
                            <input
                                id="fullName"
                                type="text"
                                name="fullName"
                                className="form-input"
                                value={formData.fullName}
                                onChange={handleInputChange}
                                placeholder="Nhập họ và tên"
                                required
                            />
                            {errors.fullName && <span style={{ color: '#dc2626', fontSize: '0.85rem', marginTop: '4px' }}>{errors.fullName}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="username">Tài khoản</label>
                            <input
                                id="username"
                                type="text"
                                name="username"
                                className="form-input"
                                value={formData.username}
                                onChange={handleInputChange}
                                placeholder="Nhập tài khoản"
                                required
                            />
                            {errors.username && <span style={{ color: '#dc2626', fontSize: '0.85rem', marginTop: '4px' }}>{errors.username}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                className="form-input"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="Nhập email"
                                required
                            />
                            {errors.email && <span style={{ color: '#dc2626', fontSize: '0.85rem', marginTop: '4px' }}>{errors.email}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Mật khẩu</label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                className="form-input"
                                value={formData.password}
                                onChange={handleInputChange}
                                placeholder="Nhập mật khẩu"
                                required
                            />
                            {errors.password && <span style={{ color: '#dc2626', fontSize: '0.85rem', marginTop: '4px' }}>{errors.password}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="confirmPassword">Xác nhận Mật khẩu</label>
                            <input
                                id="confirmPassword"
                                type="password"
                                name="confirmPassword"
                                className="form-input"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                placeholder="Nhập lại mật khẩu"
                                required
                            />
                            {errors.confirmPassword && <span style={{ color: '#dc2626', fontSize: '0.85rem', marginTop: '4px' }}>{errors.confirmPassword}</span>}
                        </div>

                        {errors.submit && <div className="error-message">{errors.submit}</div>}

                        <button type="submit" className="login-btn" style={{ marginTop: '16px' }}>
                            Đăng Ký
                        </button>
                    </form>

                    <div style={{ textAlign: 'center', marginTop: '12px' }}>
                        <a href="/login" style={{ color: '#667eea', textDecoration: 'none', fontSize: '0.9rem' }}>
                            Đã có tài khoản? Đăng nhập ngay
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
