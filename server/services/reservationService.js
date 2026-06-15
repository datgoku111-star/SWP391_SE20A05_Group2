import * as dao from '../dao/reservationDao.js'

async function search(term) {
  if (!term) return []
  return dao.searchReservations(term)
}

async function getById(id) {
  return dao.getReservationById(id)
}

async function checkIn(id, employeeId) {
  return dao.markCheckedIn(id, employeeId)
}

async function undoCheckIn(id, employeeId) {
  return dao.undoCheckIn(id, employeeId)
}

export { search, getById, checkIn, undoCheckIn }
// Reservation service placeholder
