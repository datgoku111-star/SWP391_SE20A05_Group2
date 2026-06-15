const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/admin'

const request = async (path, options = {}) => {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.message || 'API request failed')
  }

  return response.json()
}

export const adminApi = {
  getUsers: () => request('/users'),

  createUser: (data) =>
    request('/users', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateUser: (id, data) =>
    request(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteUser: (id) =>
    request(`/users/${id}`, {
      method: 'DELETE',
    }),

  getInvoices: () => request('/invoices'),

  getRequests: () => request('/requests'),

  updateRequestStatus: (id, status) =>
    request(`/requests/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
}