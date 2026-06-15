// server/services/invoiceService.js
import invoiceDao from '../dao/invoiceDao.js';

class InvoiceService {
    async calculate({ stayId, roomId }) {
        return await invoiceDao.calculateInvoice({ stayId, roomId });
    }
}

export default new InvoiceService();
