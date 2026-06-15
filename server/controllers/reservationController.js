import * as service from '../services/reservationService.js'

async function searchHandler(req, res) {
  try {
    const { q } = req.query
    const results = await service.search(q)
    res.json({ reservations: results })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

async function getHandler(req, res) {
  try {
    const id = parseInt(req.params.id, 10)
    const reservation = await service.getById(id)
    if (!reservation) return res.status(404).json({ message: 'Reservation not found' })
    res.json({ reservation })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

async function checkInHandler(req, res) {
  try {
    const id = parseInt(req.params.id, 10)
    const employeeId = req.user?.id || req.body.employee || 'system'
    const result = await service.checkIn(id, employeeId)
    if (result?.error) return res.status(400).json({ message: result.error })
    res.json({ message: 'Checked in', result })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

async function undoCheckInHandler(req, res) {
  try {
    const id = parseInt(req.params.id, 10)
    const employeeId = req.user?.id || req.body.employee || 'system'
    const result = await service.undoCheckIn(id, employeeId)
    if (result?.error) return res.status(400).json({ message: result.error })
    res.json({ message: 'Undo check-in successful', result })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export { searchHandler, getHandler, checkInHandler, undoCheckInHandler }
// Reservation controller placeholder
