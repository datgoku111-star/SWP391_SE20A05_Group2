import apiClient from '../services/api.js'

export async function loginAPI(credentials) {
  const response = await apiClient.post('/auth/login', credentials)
  return response.data
}

export async function logoutAPI() {
  const response = await apiClient.post('/auth/logout')
  return response.data
}
