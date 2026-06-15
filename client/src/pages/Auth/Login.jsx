import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginAPI } from '../../api/authApi'

const Login = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault();
        const creds = { username, password };
        try {
            const data = await loginAPI(creds);
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.account));
            navigate('/dashboard');
        } catch (err) {
            const serverMsg = err?.response?.data?.message || err?.message;
            setError(serverMsg || 'Đăng nhập thất bại');
        }
    };

    return (
        <div className="page-shell">
            <div className="page-card login-card">
                <div className="page-head">
                    <span className="page-tag">Hotel Manager</span>
                    <h2>Đăng nhập</h2>
                    <p>Vui lòng đăng nhập để tiếp tục quản lý hồ sơ và đặt phòng.</p>
                </div>
                <form onSubmit={handleLogin} className="form-grid">
                    <div className="form-field">
                        <label>Tài khoản</label>
                        <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="Nhập tài khoản" required />
                    </div>
                    <div className="form-field">
                        <label>Mật khẩu</label>
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Nhập mật khẩu" required />
                    </div>
                    {error && <div className="form-error">{error}</div>}
                    <button type="submit" className="primary-button">Đăng nhập</button>
                </form>
            </div>
        </div>
    );
};

export default Login;