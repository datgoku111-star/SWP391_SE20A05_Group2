import apiClient from '../services/api.js'

export async function getReservations(params = '') {
  const res = await apiClient.get(`/reservations${params ? `?${params}` : ''}`)
  return res.data
}

export async function searchReservations(q = '') {
  const res = await apiClient.get('/reservations/search', { params: { q } })
  return res.data
}

export async function getReservation(reservationId) {
  const res = await apiClient.get(`/reservations/${reservationId}`)
  return res.data
}

export async function createReservation(reservationData) {
  const res = await apiClient.post('/reservations', reservationData)
  return res.data
}

export async function updateReservation(reservationId, reservationData) {
  const res = await apiClient.put(`/reservations/${reservationId}`, reservationData)
  return res.data
}

export async function cancelReservation(reservationId) {
  const res = await apiClient.delete(`/reservations/${reservationId}`)
  return res.data
}

export async function checkinReservation(reservationId) {
  const res = await apiClient.post(`/reservations/${reservationId}/checkin`)
  return res.data
}

export async function undoCheckinReservation(reservationId) {
  const res = await apiClient.post(`/reservations/${reservationId}/undo-checkin`)
  return res.data
}
