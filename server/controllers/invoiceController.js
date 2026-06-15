// server/controllers/invoiceController.js
import invoiceService from '../services/invoiceService.js';

class InvoiceController {
    async calculate(req, res) {
        try {
            const { stay_id, room_id } = req.query;
            if (!stay_id && !room_id) {
                return res.status(400).json({ message: 'stay_id or room_id is required' });
            }

            const invoice = await invoiceService.calculate({
                stayId: stay_id ? Number(stay_id) : undefined,
                roomId: room_id ? Number(room_id) : undefined
            });

            if (!invoice) {
                return res.status(404).json({ message: 'No stay or invoice data found' });
            }

            return res.status(200).json(invoice);
        } catch (err) {
            return res.status(500).json({ message: err.message });
        }
    }
}

export default new InvoiceController();
