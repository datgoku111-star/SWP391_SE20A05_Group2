import { createContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const s = window.localStorage.getItem('user')
      return s ? JSON.parse(s) : null
    } catch (e) {
      return null
    }
  })

  const login = (userData) => {
    try { window.localStorage.setItem('user', JSON.stringify(userData)) } catch (e) {}
    setUser(userData)
  }
  const logout = () => {
    try {
      window.localStorage.removeItem('user')
      window.localStorage.removeItem('token')
    } catch (e) {}
    setUser(null)
  }

  useEffect(() => {
    function onAuthLogin(e) {
      if (e?.detail) login(e.detail)
    }
    window.addEventListener('auth:login', onAuthLogin)
    return () => window.removeEventListener('auth:login', onAuthLogin)
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
