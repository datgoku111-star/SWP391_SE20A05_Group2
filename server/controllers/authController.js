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
                return res.status(400).json({ message: 'Vui l�ng nh?p d?y d? t�i kho?n v� m?t kh?u!' });
            }

            const account = await authDao.findAccountByUsername(username);
            if (!account || account.password !== password) {
                return res.status(401).json({ message: 'T�i kho?n ho?c m?t kh?u kh�ng ch�nh x�c!' });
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
                message: '�ang nh?p th�nh c�ng!',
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

    async register(req, res) {
        try {
            const { fullName, username, email, password } = req.body;

            if (!fullName || !username || !email || !password) {
                return res.status(400).json({ message: 'Vui lòng nhập đầy đủ thông tin đăng ký!' });
            }

            const existingAccount = await authDao.findAccountByUsername(username);
            if (existingAccount) {
                return res.status(409).json({ message: 'Tài khoản đã tồn tại. Vui lòng chọn tên khác.' });
            }

            const newAccount = await authDao.createAccount({ fullName, username, email, password });
            return res.status(201).json({
                message: 'Đăng ký thành công!',
                account: {
                    id: newAccount.account_id,
                    username: newAccount.username,
                    role: newAccount.role
                }
            });
        } catch (err) {
            return res.status(500).json({ message: err.message });
        }
    }
}

export default new AuthController();
