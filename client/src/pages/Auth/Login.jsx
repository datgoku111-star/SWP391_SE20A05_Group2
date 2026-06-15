import React, { useState } from 'react';
import { loginAPI } from '../../api/authApi';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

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

    return (
        <div style={{ padding: '50px', maxWidth: '400px', margin: '0 auto' }}>
            <h2>Đăng Nhập Hệ Thống Khách Sạn</h2>
            <form onSubmit={handleLogin}>
                <div>
                    <label>Tài khoản:</label>
                    <input type="text" value={username} onChange={e => setUsername(e.target.value)} required />
                </div>
                <div style={{ marginTop: '10px' }}>
                    <label>Mật khẩu:</label>
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                </div>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button type="submit" style={{ marginTop: '15px' }}>Đăng nhập</button>
            </form>
        </div>
    );
};

export default Login;