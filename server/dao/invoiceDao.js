// server/dao/invoiceDao.js
import { sql } from '../config/db.js';

class InvoiceDao {
    async calculateInvoice({ stayId, roomId }) {
        try {
            if (!stayId && !roomId) {
                throw new Error('stay_id or room_id is required');
            }

            const request = new sql.Request();
            let filterClause;
            if (stayId) {
                request.input('stayId', sql.Int, stayId);
                filterClause = 'WHERE s.stay_id = @stayId';
            } else {
                request.input('roomId', sql.Int, roomId);
                filterClause = "WHERE s.room_id = @roomId AND (s.actual_check_out IS NULL OR s.status = N'Active')";
            }

            const result = await request.query(`
                SELECT
                    s.stay_id,
                    s.room_id,
                    r.room_number,
                    rt.price_per_night,
                    s.actual_check_in,
                    s.actual_check_out,
                    s.status,
                    DATEDIFF(day, s.actual_check_in, ISNULL(s.actual_check_out, GETDATE())) AS raw_nights,
                    COALESCE(SUM(su.quantity * sv.price), 0) AS service_total
                FROM Stay s
                INNER JOIN Room r ON r.room_id = s.room_id
                INNER JOIN RoomType rt ON rt.room_type_id = r.room_type_id
                LEFT JOIN ServiceUsage su ON su.stay_id = s.stay_id
                LEFT JOIN Service sv ON sv.service_id = su.service_id
                ${filterClause}
                GROUP BY
                    s.stay_id,
                    s.room_id,
                    r.room_number,
                    rt.price_per_night,
                    s.actual_check_in,
                    s.actual_check_out,
                    s.status
            `);

            const record = result.recordset[0];
            if (!record) return null;

            const nights = record.raw_nights <= 0 ? 1 : record.raw_nights;
            const roomCharge = Number(record.price_per_night) * nights;
            const serviceCharge = Number(record.service_total);
            const totalAmount = roomCharge + serviceCharge;

            return {
                stay_id: record.stay_id,
                room_id: record.room_id,
                room_number: record.room_number,
                actual_check_in: record.actual_check_in,
                actual_check_out: record.actual_check_out,
                status: record.status,
                nights,
                price_per_night: Number(record.price_per_night),
                room_charge: roomCharge,
                service_charge: serviceCharge,
                total_amount: totalAmount,
                details: {
                    room_total: roomCharge,
                    service_total: serviceCharge
                }
            };
        } catch (err) {
            throw new Error('DB error: ' + err.message);
        }
    }
}

export default new InvoiceDao();
