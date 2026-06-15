// server/services/reportService.js
import reportDao from '../dao/reportDao.js';

class ReportService {
    async revenueByMonth(year) {
        return await reportDao.getRevenueByMonth(year);
    }

    async revenueByRoomType() {
        return await reportDao.getRevenueByRoomType();
    }
}

export default new ReportService();
