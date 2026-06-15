// server/controllers/roomController.js
import roomDao from '../dao/roomDao.js';

class RoomController {
    async getRooms(req, res) {
        try {
            const rooms = await roomDao.getAllRooms();
            
            // Trả về dữ liệu dạng JSON kèm trạng thái 200 thành công
            return res.status(200).json({
                success: true,
                count: rooms.length,
                data: rooms
            });
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }
    }
}

export default new RoomController();