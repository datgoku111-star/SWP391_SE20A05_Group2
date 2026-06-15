import express from 'express';
import serviceController from '../controllers/serviceController.js';
import { requireRole } from '../middlewares/roleMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', serviceController.getAll);
router.get('/:id', serviceController.getById);

// Protected routes - only Manager or Admin
router.post('/', requireRole(['Admin', 'Manager']), serviceController.create);
router.put('/:id', requireRole(['Admin', 'Manager']), serviceController.update);
router.delete('/:id', requireRole(['Admin', 'Manager']), serviceController.remove);

export default router;
