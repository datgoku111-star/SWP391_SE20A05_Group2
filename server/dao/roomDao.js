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
}

export default new RoomDao();