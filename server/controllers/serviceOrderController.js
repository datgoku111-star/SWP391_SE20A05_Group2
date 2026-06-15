// server/controllers/serviceOrderController.js
import serviceOrderService from '../services/serviceOrderService.js';

class ServiceOrderController {
    async create(req, res) {
        try {
            const { stay_id, room_id, items } = req.body;
            const result = await serviceOrderService.placeOrder({ stay_id, room_id, items });
            return res.status(201).json(result);
        } catch (err) {
            return res.status(400).json({ message: err.message });
        }
    }
}

export default new ServiceOrderController();
