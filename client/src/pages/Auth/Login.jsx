import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginAPI } from '../../api/authApi'

export default function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    async function handleLogin(e) {
        e.preventDefault()
        setError('')
        try {
            const data = await loginAPI({ username, password })
            localStorage.setItem('token', data.token)
            localStorage.setItem('user', JSON.stringify(data.account))
            navigate('/dashboard')
        } catch (err) {
            setError(err?.response?.data?.message || err?.message || 'Login failed')
        }
    }

    return (
        <div style={{ padding: 24 }}>
            <h2>Đăng nhập</h2>
            <form onSubmit={handleLogin}>
                <div>
                    <label>Tài khoản</label>
                    <input name="username" value={username} onChange={e => setUsername(e.target.value)} required />
                </div>
                <div style={{ marginTop: 8 }}>
                    <label>Mật khẩu</label>
                    <input type="password" name="password" value={password} onChange={e => setPassword(e.target.value)} required />
                </div>
                {error && <div style={{ color: 'red', marginTop: 8 }}>{error}</div>}
                <div style={{ marginTop: 12 }}>
                    <button type="submit">Đăng nhập</button>
                </div>
            </form>
        </div>
    )
}