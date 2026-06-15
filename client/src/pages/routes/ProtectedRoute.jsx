import { Navigate } from 'react-router-dom'
import { useContext, useEffect } from 'react'
import AuthContext from '../context/AuthContext'

export default function ProtectedRoute({ children }) {
  const { user, login } = useContext(AuthContext)

  useEffect(() => {
    // If context has no user but localStorage contains one, hydrate context
    if (!user) {
      try {
        const stored = window.localStorage.getItem('user')
        if (stored && login) login(JSON.parse(stored))
      } catch (e) {
        // ignore
      }
    }
  }, [user, login])

  // If still no user, allow when token+user exist in localStorage (page reload case)
  if (!user) {
    const token = window.localStorage.getItem('token')
    const stored = window.localStorage.getItem('user')
    if (token && stored) return children
    return <Navigate to="/login" replace />
  }

  return children
}
