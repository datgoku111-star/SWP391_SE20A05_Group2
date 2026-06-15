// server/dao/reportDao.js
import { sql } from '../config/db.js';

class ReportDao {
    async getRevenueByMonth(year) {
        try {
            const request = new sql.Request();
            let whereClause = '';
            if (year) {
                request.input('year', sql.Int, year);
                whereClause = 'WHERE YEAR(ISNULL(s.actual_check_out, GETDATE())) = @year';
            }

            const result = await request.query(`
                SELECT
                    YEAR(ISNULL(s.actual_check_out, GETDATE())) AS [year],
                    MONTH(ISNULL(s.actual_check_out, GETDATE())) AS [month],
                    SUM(
                        CASE
                            WHEN DATEDIFF(day, s.actual_check_in, ISNULL(s.actual_check_out, GETDATE())) <= 0 THEN 1
                            ELSE DATEDIFF(day, s.actual_check_in, ISNULL(s.actual_check_out, GETDATE()))
                        END * rt.price_per_night
                    ) AS room_revenue,
                    COALESCE(SUM(su.quantity * sv.price), 0) AS service_revenue,
                    SUM(
                        CASE
                            WHEN DATEDIFF(day, s.actual_check_in, ISNULL(s.actual_check_out, GETDATE())) <= 0 THEN 1
                            ELSE DATEDIFF(day, s.actual_check_in, ISNULL(s.actual_check_out, GETDATE()))
                        END * rt.price_per_night
                    ) + COALESCE(SUM(su.quantity * sv.price), 0) AS total_revenue
                FROM Stay s
                INNER JOIN Room r ON r.room_id = s.room_id
                INNER JOIN RoomType rt ON rt.room_type_id = r.room_type_id
                LEFT JOIN ServiceUsage su ON su.stay_id = s.stay_id
                LEFT JOIN Service sv ON sv.service_id = su.service_id
                ${whereClause}
                GROUP BY YEAR(ISNULL(s.actual_check_out, GETDATE())), MONTH(ISNULL(s.actual_check_out, GETDATE()))
                ORDER BY [year], [month];
            `);
            return result.recordset;
        } catch (err) {
            throw new Error('DB error: ' + err.message);
        }
    }

    async getRevenueByRoomType() {
        try {
            const result = await sql.query(`
                SELECT
                    rt.room_type_id,
                    rt.type_name,
                    SUM(
                        CASE
                            WHEN DATEDIFF(day, s.actual_check_in, ISNULL(s.actual_check_out, GETDATE())) <= 0 THEN 1
                            ELSE DATEDIFF(day, s.actual_check_in, ISNULL(s.actual_check_out, GETDATE()))
                        END * rt.price_per_night
                    ) AS room_revenue,
                    COALESCE(SUM(su.quantity * sv.price), 0) AS service_revenue,
                    SUM(
                        CASE
                            WHEN DATEDIFF(day, s.actual_check_in, ISNULL(s.actual_check_out, GETDATE())) <= 0 THEN 1
                            ELSE DATEDIFF(day, s.actual_check_in, ISNULL(s.actual_check_out, GETDATE()))
                        END * rt.price_per_night
                    ) + COALESCE(SUM(su.quantity * sv.price), 0) AS total_revenue
                FROM Stay s
                INNER JOIN Room r ON r.room_id = s.room_id
                INNER JOIN RoomType rt ON rt.room_type_id = r.room_type_id
                LEFT JOIN ServiceUsage su ON su.stay_id = s.stay_id
                LEFT JOIN Service sv ON sv.service_id = su.service_id
                GROUP BY rt.room_type_id, rt.type_name
                ORDER BY total_revenue DESC;
            `);
            return result.recordset;
        } catch (err) {
            throw new Error('DB error: ' + err.message);
        }
    }
}

export default new ReportDao();
