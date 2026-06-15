// server/routes/invoiceRoutes.js
import express from 'express';
import invoiceController from '../controllers/invoiceController.js';

const router = express.Router();

// GET /api/invoices/calculate?stay_id=... or ?room_id=...
router.get('/calculate', invoiceController.calculate);

export default router;
