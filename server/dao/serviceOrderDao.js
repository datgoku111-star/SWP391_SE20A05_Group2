// server/dao/serviceOrderDao.js
import { sql } from '../config/db.js';

class ServiceOrderDao {
    async findActiveStayByRoom(roomId) {
        try {
            const result = await sql.query`
                SELECT TOP (1) * FROM Stay
                WHERE room_id = ${roomId} AND (actual_check_out IS NULL OR status = 'Active')
                ORDER BY actual_check_in DESC
            `;
            return result.recordset[0];
        } catch (err) {
            throw new Error('DB error: ' + err.message);
        }
    }

    // items: [{service_id, quantity}, ...]
    async createUsages(stayId, items) {
        const tx = new sql.Transaction();
        try {
            await tx.begin();
            const request = new sql.Request(tx);
            const inserted = [];
            for (const it of items) {
                const { service_id, quantity } = it;
                const res = await request.query`
                    INSERT INTO ServiceUsage (stay_id, service_id, quantity)
                    OUTPUT INSERTED.*
                    VALUES (${stayId}, ${service_id}, ${quantity})
                `;
                inserted.push(res.recordset[0]);
            }
            await tx.commit();
            return inserted;
        } catch (err) {
            try { await tx.rollback(); } catch (e) {}
            throw new Error('DB error: ' + err.message);
        }
    }
}

export default new ServiceOrderDao();
