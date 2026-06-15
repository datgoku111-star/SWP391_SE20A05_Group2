// server/routes/roomRoutes.js
import express from 'express';
import roomController from '../controllers/roomController.js';

const router = express.Router();

// Đường dẫn hành động GET: http://localhost:5000/api/rooms
router.get('/', roomController.getRooms);

export default router;