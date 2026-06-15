import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
})

export async function loginAPI(credentials) {
  const res = await apiClient.post('/auth/login', credentials)
  return res.data
}

export async function registerAPI(userData) {
  const res = await apiClient.post('/auth/register', userData)
  return res.data
}

export async function logoutAPI() {
  const res = await apiClient.post('/auth/logout')
  return res.data
}

export async function refreshTokenAPI() {
  const res = await apiClient.post('/auth/refresh')
  return res.data
}
