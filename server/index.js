// server/index.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import invoiceRoutes from './routes/invoiceRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import devAuthMiddleware from './middlewares/devAuthMiddleware.js';
import serviceOrderRoutes from './routes/serviceOrderRoutes.js';

dotenv.config(); 
const app = express();

app.use(cors()); 
app.use(express.json()); 

// Dev helper: allow setting req.user via headers for local testing
if (process.env.NODE_ENV !== 'production') {
    app.use(devAuthMiddleware);
}

connectDB();

// Đăng ký cổng API cho chức năng Auth
app.use('/api/auth', authRoutes); // <-- THÊM DÒNG NÀY (Tất cả các link trong authRoutes sẽ có tiền tố /api/auth)
app.use('/api/services', serviceRoutes);
app.use('/api/service-orders', serviceOrderRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/reports', reportRoutes);

app.get('/', (req, res) => {
    res.send('🚀 Server Quản lý khách sạn SWP_HSRM đang hoạt động!');
});

const PORT = process.env.PORT || 5000; 
app.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(` Server đang chạy tại cổng: ${PORT}`);
    console.log(`==================================================`);
});