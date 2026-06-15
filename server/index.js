// server/index.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js'; 
import roomRoutes from './routes/roomRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import reservationRoutes from './routes/reservationRoutes.js';
dotenv.config(); 
const app = express();

// Custom CORS handler to reflect the request Origin and allow credentials
app.use((req, res, next) => {
    const origin = req.headers.origin || 'http://localhost:5173';
    res.header('Access-Control-Allow-Origin', origin);
    res.header('Access-Control-Allow-Credentials', 'true');
    res.header('Access-Control-Allow-Methods', 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS');
    res.header('Access-Control-Allow-Headers', req.headers['access-control-request-headers'] || 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
});
app.use(express.json()); 

connectDB();

// Đăng ký cổng API cho chức năng Auth
app.use('/api/auth', authRoutes); // <-- THÊM DÒNG NÀY (Tất cả các link trong authRoutes sẽ có tiền tố /api/auth)

// Đăng ký cổng API cho chức năng Room
app.use('/api/rooms', roomRoutes); // <-- THÊM DÒNG NÀY (Tất cả các link trong roomRoutes sẽ có tiền tố /api/rooms)

// Đăng ký cổng API cho chức năng Profile
app.use('/api/profile', profileRoutes);

// Đăng ký cổng API cho chức năng Reservation
app.use('/api/reservations', reservationRoutes);

app.get('/', (req, res) => {
    res.send('🚀 Server Quản lý khách sạn SWP_HSRM đang hoạt động!');
});

const PORT = process.env.PORT || 5000; 
app.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(` Server đang chạy tại cổng: ${PORT}`);
    console.log(`==================================================`);
});