import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getProfileAPI, updateProfileAPI } from '../../api/profileApi.js'

export default function Profile() {
  const [profile, setProfile] = useState({ full_name: '', phone: '', address: '', dob: '', email: '', gender: '' })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const token = window.localStorage.getItem('token')
    if (!token) {
      navigate('/login')
      return
    }

    async function loadProfile() {
      try {
        const data = await getProfileAPI()
        setProfile({
          full_name: data.profile.full_name || '',
          phone: data.profile.phone || '',
          address: data.profile.address || '',
          dob: data.profile.dob ? data.profile.dob.substring(0, 10) : '',
          email: data.profile.email || '',
          gender: data.profile.gender || '',
        })
      } catch (err) {
        setError(err?.response?.data?.message || 'Could not load profile')
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [navigate])

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')
    try {
      await updateProfileAPI({
        full_name: profile.full_name,
        phone: profile.phone,
        address: profile.address,
        dob: profile.dob,
      })
      setMessage('Profile updated successfully.')
    } catch (err) {
      setError(err?.response?.data?.message || 'Update failed')
    }
  }

  if (loading) {
    return <div className="page-shell"><div className="page-card">Loading...</div></div>
  }

  return (
    <div className="page-shell">
      <div className="page-card">
        <div className="page-head">
          <span className="page-tag">Profile</span>
          <h2>Thông tin cá nhân</h2>
          <p>Chỉnh sửa các trường sau để cập nhật hồ sơ của bạn.</p>
        </div>
        {message && <div className="form-success">{message}</div>}
        {error && <div className="form-error">{error}</div>}
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field">
            <label>Họ và tên</label>
            <input name="full_name" value={profile.full_name} onChange={handleChange} required />
          </div>
          <div className="form-field">
            <label>Số điện thoại</label>
            <input name="phone" value={profile.phone} onChange={handleChange} required />
          </div>
          <div className="form-field">
            <label>Địa chỉ</label>
            <input name="address" value={profile.address} onChange={handleChange} required />
          </div>
          <div className="form-field">
            <label>Ngày sinh</label>
            <input type="date" name="dob" value={profile.dob} onChange={handleChange} required />
          </div>
          <div className="form-field">
            <label>Email</label>
            <input value={profile.email} disabled />
          </div>
          <div className="form-field">
            <label>Giới tính</label>
            <input value={profile.gender} disabled />
          </div>
          <button type="submit" className="primary-button">Cập nhật hồ sơ</button>
        </form>
      </div>
    </div>
  )
}
