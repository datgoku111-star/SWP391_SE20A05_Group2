// server/controllers/roomController.js
import roomDao from '../dao/roomDao.js';

class RoomController {
    async getRooms(req, res) {
        try {
            const rooms = await roomDao.getAllRooms();
            return res.status(200).json({
                success: true,
                count: rooms.length,
                data: rooms,
            });
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message,
            });
        }
    }

    async searchRooms(req, res) {
        try {
            const { checkInDate, checkOutDate, roomType = 'All' } = req.query;

            if (!checkInDate || !checkOutDate) {
                return res.status(400).json({
                    success: false,
                    message: 'Vui lòng cung cấp cả ngày nhận và ngày trả phòng.',
                });
            }

            const checkIn = new Date(checkInDate);
            const checkOut = new Date(checkOutDate);

            if (Number.isNaN(checkIn.getTime()) || Number.isNaN(checkOut.getTime())) {
                return res.status(400).json({
                    success: false,
                    message: 'Ngày nhận hoặc ngày trả không đúng định dạng.',
                });
            }

            if (checkIn >= checkOut) {
                return res.status(400).json({
                    success: false,
                    message: 'Ngày nhận phải nhỏ hơn ngày trả.',
                });
            }

            const rooms = await roomDao.searchAvailableRoomsDao(checkIn, checkOut, roomType);

            if (!rooms.length) {
                return res.status(200).json({
                    success: true,
                    count: 0,
                    data: [],
                    message: 'Không có phòng trống phù hợp trong khoảng thời gian và loại phòng này.',
                });
            }

            return res.status(200).json({
                success: true,
                count: rooms.length,
                data: rooms,
            });
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message || 'Lỗi server khi tìm phòng trống.',
            });
        }
    }
}

export default new RoomController();