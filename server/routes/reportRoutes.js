// server/routes/reportRoutes.js
import express from 'express';
import reportController from '../controllers/reportController.js';

const router = express.Router();

router.get('/revenue/monthly', reportController.revenueByMonth);
router.get('/revenue/room-types', reportController.revenueByRoomType);

export default router;
