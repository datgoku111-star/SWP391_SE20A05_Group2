import express from 'express'
import { searchHandler, getHandler, checkInHandler, undoCheckInHandler } from '../controllers/reservationController.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

// Search reservations by phone or ID (q)
router.get('/search', searchHandler)

// Get reservation details
router.get('/:id', getHandler)

// Confirm check-in (requires auth)
router.post('/:id/checkin', authMiddleware, checkInHandler)

// Undo check-in (requires auth)
router.post('/:id/undo-checkin', authMiddleware, undoCheckInHandler)

export default router
// Reservation routes placeholder
