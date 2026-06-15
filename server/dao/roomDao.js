// server/dao/roomDao.js
import { sql } from '../config/db.js';

class RoomDao {
    async getAllRooms() {
        try {
            // Câu lệnh JOIN để lấy đầy đủ: Số phòng, Trạng thái, Tên loại phòng, Giá tiền
            const result = await sql.query`
                SELECT 
                    r.room_id, 
                    r.room_number, 
                    r.status, 
                    rt.type_name, 
                    rt.price_per_night
                FROM Room r
                JOIN RoomType rt ON r.room_type_id = rt.room_type_id
            `;
            return result.recordset; // Trả về một mảng chứa danh sách các phòng
        } catch (err) {
            throw new Error('Lỗi truy vấn danh sách phòng: ' + err.message);
        }
    }

    async searchAvailableRoomsDao(checkIn, checkOut, roomType) {
        try {
            // Raw SQL với NOT EXISTS để loại trừ phòng có booking chồng lịch
            const result = await sql.query`
                SELECT
                    r.room_id,
                    r.room_number,
                    r.status,
                    rt.type_name,
                    rt.price_per_night,
                    rt.capacity
                FROM Room r
                JOIN RoomType rt ON r.room_type_id = rt.room_type_id
                WHERE r.status NOT IN (N'Occupied', N'Dirty', N'Maintenance')
                  AND NOT EXISTS (
                      SELECT 1
                      FROM Booking b
                      WHERE b.room_id = r.room_id
                        AND b.status <> N'Cancelled'
                        AND b.expected_check_in < ${checkOut}
                        AND b.expected_check_out > ${checkIn}
                  )
                  AND (
                      ${roomType} = N'All'
                      OR rt.type_name = ${roomType}
                  )
                ORDER BY rt.type_name, r.room_number
            `;
            return result.recordset;
        } catch (err) {
            throw new Error('Lỗi truy vấn phòng trống: ' + err.message);
        }
    }
}

export default new RoomDao();
