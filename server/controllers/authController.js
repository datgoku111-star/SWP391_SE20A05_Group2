// server/controllers/authController.js
import jwt from 'jsonwebtoken'
import authDao from '../dao/authDao.js'
import userDao from '../dao/userDao.js'

const JWT_SECRET = process.env.JWT_SECRET || 'hotel_management_secret'

class AuthController {
    async login(req, res) {
        try {
            const { username, password } = req.body;

            if (!username || !password) {
                return res.status(400).json({ message: 'Vui lòng nh?p d?y d? tài kho?n và m?t kh?u!' });
            }

            const account = await authDao.findAccountByUsername(username);
            if (!account || account.password !== password) {
                return res.status(401).json({ message: 'Tài kho?n ho?c m?t kh?u không chính xác!' });
            }

            const user = await userDao.findById(account.account_id);
            const type = user?.type || 'Employee';
            const payload = {
                id: account.account_id,
                username: account.username,
                role: account.role,
                type,
            };

            const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '8h' });

            return res.status(200).json({
                message: 'Ðang nh?p thành công!',
                token,
                account: {
                    id: account.account_id,
                    username: account.username,
                    role: account.role,
                    type,
                }
            });

        } catch (err) {
            return res.status(500).json({ message: err.message });
        }
    }
}

export default new AuthController();
