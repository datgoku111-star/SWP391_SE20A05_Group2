// server/routes/serviceOrderRoutes.js
import express from 'express';
import serviceOrderController from '../controllers/serviceOrderController.js';

const router = express.Router();

// POST /api/service-orders
router.post('/', serviceOrderController.create);

export default router;
