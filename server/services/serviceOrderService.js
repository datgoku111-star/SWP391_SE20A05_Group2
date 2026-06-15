// server/services/serviceOrderService.js
import serviceOrderDao from '../dao/serviceOrderDao.js';

class ServiceOrderService {
    async placeOrder({ stay_id, room_id, items }) {
        if (!items || !Array.isArray(items) || items.length === 0) {
            throw new Error('Items array is required');
        }

        let stayId = stay_id;
        if (!stayId) {
            if (!room_id) throw new Error('Either stay_id or room_id is required');
            const stay = await serviceOrderDao.findActiveStayByRoom(room_id);
            if (!stay) throw new Error('No active stay found for room');
            stayId = stay.stay_id;
        }

        // basic items validation
        const validItems = items.map(it => {
            const sid = Number(it.service_id);
            const qty = Number(it.quantity) || 1;
            if (!sid || qty <= 0) throw new Error('Invalid item payload');
            return { service_id: sid, quantity: qty };
        });

        const created = await serviceOrderDao.createUsages(stayId, validItems);
        return { stay_id: stayId, created };
    }
}

export default new ServiceOrderService();
