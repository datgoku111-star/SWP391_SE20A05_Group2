// server/controllers/reportController.js
import reportService from '../services/reportService.js';

class ReportController {
    async revenueByMonth(req, res) {
        try {
            const year = req.query.year ? Number(req.query.year) : undefined;
            const data = await reportService.revenueByMonth(year);
            return res.status(200).json(data);
        } catch (err) {
            return res.status(500).json({ message: err.message });
        }
    }

    async revenueByRoomType(req, res) {
        try {
            const data = await reportService.revenueByRoomType();
            return res.status(200).json(data);
        } catch (err) {
            return res.status(500).json({ message: err.message });
        }
    }
}

export default new ReportController();
