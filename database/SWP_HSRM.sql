-- 1. Tạo Database chuẩn SQL Server
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'hotel_management')
BEGIN
    CREATE DATABASE hotel_management;
END;
GO

USE hotel_management;
GO

-- 2. Bảng Tài khoản (Account)
CREATE TABLE Account (
    account_id INT IDENTITY(1,1) PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'Employee' -- 'Admin', 'Manager', 'Employee'
);

-- 3. Bảng Nhân viên (Employee)
CREATE TABLE Employee (
    employee_id INT IDENTITY(1,1) PRIMARY KEY,
    full_name NVARCHAR(100) NOT NULL, -- Dùng NVARCHAR để gõ tiếng Việt có dấu
    gender NVARCHAR(10),
    phone VARCHAR(15) NOT NULL,
    email VARCHAR(100),
    position NVARCHAR(50),
    account_id INT UNIQUE,
    FOREIGN KEY (account_id) REFERENCES Account(account_id) ON DELETE SET NULL
);

-- 4. Bảng Khách hàng (Customer)
CREATE TABLE Customer (
    customer_id INT IDENTITY(1,1) PRIMARY KEY,
    full_name NVARCHAR(100) NOT NULL,
    identity_card VARCHAR(20) NOT NULL UNIQUE, -- CMND/CCCD/Passport
    phone VARCHAR(15) NOT NULL,
    email VARCHAR(100),
    gender NVARCHAR(10)
);

-- 5. Bảng Loại phòng (RoomType)
CREATE TABLE RoomType (
    room_type_id INT IDENTITY(1,1) PRIMARY KEY,
    type_name NVARCHAR(50) NOT NULL, -- Single, Double, VIP...
    price_per_night DECIMAL(10, 2) NOT NULL,
    capacity INT NOT NULL -- Sức chứa (số người tối đa)
);

-- 6. Bảng Phòng (Room)
CREATE TABLE Room (
    room_id INT IDENTITY(1,1) PRIMARY KEY,
    room_number VARCHAR(10) NOT NULL UNIQUE,
    status NVARCHAR(20) NOT NULL DEFAULT 'Available', -- 'Available', 'Occupied', 'Maintenance', 'Dirty'
    room_type_id INT,
    FOREIGN KEY (room_type_id) REFERENCES RoomType(room_type_id) ON DELETE SET NULL
);

-- 7. Bảng Đặt phòng trước (Booking)
CREATE TABLE Booking (
    booking_id INT IDENTITY(1,1) PRIMARY KEY,
    customer_id INT,
    room_id INT,
    booking_date DATETIME DEFAULT GETDATE(),
    expected_check_in DATETIME NOT NULL,
    expected_check_out DATETIME NOT NULL,
    status NVARCHAR(20) DEFAULT 'Pending', -- 'Pending', 'Confirmed', 'Cancelled', 'Checked_in'
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id) ON DELETE CASCADE,
    FOREIGN KEY (room_id) REFERENCES Room(room_id) ON DELETE CASCADE
);

-- 8. Bảng Lượt ở thực tế (Stay)
CREATE TABLE Stay (
    stay_id INT IDENTITY(1,1) PRIMARY KEY,
    booking_id INT NULL, 
    customer_id INT NOT NULL,
    room_id INT NOT NULL,
    actual_check_in DATETIME NOT NULL,
    actual_check_out DATETIME NULL, 
    status NVARCHAR(20) DEFAULT 'Active', -- 'Active', 'Completed'
    FOREIGN KEY (booking_id) REFERENCES Booking(booking_id) ON DELETE SET NULL,
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id),
    FOREIGN KEY (room_id) REFERENCES Room(room_id)
);

-- 9. Bảng Dịch vụ (Service)
CREATE TABLE Service (
    service_id INT IDENTITY(1,1) PRIMARY KEY,
    service_name NVARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL
);

-- 10. Bảng Sử dụng dịch vụ (ServiceUsage)
CREATE TABLE ServiceUsage (
    usage_id INT IDENTITY(1,1) PRIMARY KEY,
    stay_id INT NOT NULL,
    service_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    order_time DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (stay_id) REFERENCES Stay(stay_id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES Service(service_id)
);

-- 11. Bảng Hóa đơn (Invoice)
CREATE TABLE Invoice (
    invoice_id INT IDENTITY(1,1) PRIMARY KEY,
    stay_id INT NOT NULL UNIQUE,
    employee_id INT, 
    room_charge DECIMAL(10, 2) NOT NULL DEFAULT 0.00, 
    service_charge DECIMAL(10, 2) NOT NULL DEFAULT 0.00, 
    total_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00, 
    payment_time DATETIME DEFAULT GETDATE(),
    payment_method NVARCHAR(30) DEFAULT 'Cash', -- 'Cash', 'Banking', 'Credit Card'
    FOREIGN KEY (stay_id) REFERENCES Stay(stay_id),
    FOREIGN KEY (employee_id) REFERENCES Employee(employee_id) ON DELETE SET NULL
);
GO