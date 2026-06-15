// server/index.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js'; 
import roomRoutes from './routes/roomRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
dotenv.config(); 
const app = express();

// Use standard CORS middleware so frontend requests from Vite are accepted.
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}));
app.use(express.json()); 

connectDB();

// Đăng ký cổng API cho chức năng Auth
app.use('/api/auth', authRoutes); // <-- THÊM DÒNG NÀY (Tất cả các link trong authRoutes sẽ có tiền tố /api/auth)

// Đăng ký cổng API cho chức năng Room
app.use('/api/rooms', roomRoutes); // <-- THÊM DÒNG NÀY (Tất cả các link trong roomRoutes sẽ có tiền tố /api/rooms)

// Đăng ký cổng API cho chức năng Profile
app.use('/api/profile', profileRoutes);

app.get('/', (req, res) => {
    res.send('🚀 Server Quản lý khách sạn SWP_HSRM đang hoạt động!');
});

const PORT = process.env.PORT || 5000; 
app.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(` Server đang chạy tại cổng: ${PORT}`);
    console.log(`==================================================`);
});