// server/config/db.js
import sql from 'mssql';
import dotenv from 'dotenv';

dotenv.config();

const config = {
    user: 'sa',          
    password: '123456',
    server: 'localhost',
    database: 'hotel_management',
    port: 1433,
    options: {
        encrypt: true,
        trustServerCertificate: true
    }
};

const connectDB = async () => {
    try {
        const pool = await sql.connect(config);
        console.log(' Đã kết nối thành công tới SQL Server (hotel_management)!');
        return pool;
    } catch (err) {
        console.error(' Lỗi kết nối SQL Server:', err.message);
        process.exit(1);
    }
};


export { sql, connectDB };