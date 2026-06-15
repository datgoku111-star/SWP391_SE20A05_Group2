-- ============================================
-- 1. XÓA DATABASE CŨ (NẾU CÓ)
-- ============================================
USE master;
GO

IF EXISTS (SELECT * FROM sys.databases WHERE name = 'hotel_management')
BEGIN
    ALTER DATABASE hotel_management SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE hotel_management;
END;
GO

-- ============================================
-- 2. TẠO DATABASE MỚI
-- ============================================
CREATE DATABASE hotel_management;
GO

USE hotel_management;
GO

-- ============================================
-- 3. BẢNG TÀI KHOẢN
-- ============================================
CREATE TABLE Account (
    account_id INT IDENTITY(1,1) PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'Employee'
);

-- ============================================
-- 4. BẢNG NHÂN VIÊN
-- ============================================
CREATE TABLE Employee (
    employee_id INT IDENTITY(1,1) PRIMARY KEY,
    full_name NVARCHAR(100) NOT NULL,
    gender NVARCHAR(10),
    phone VARCHAR(15) NOT NULL,
    email VARCHAR(100),
    position NVARCHAR(50),
    account_id INT,
    dob DATE NULL,
    address NVARCHAR(200) NULL,
    avatar VARCHAR(255) NULL,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (account_id) REFERENCES Account(account_id) ON DELETE SET NULL
);

-- ============================================
-- 5. BẢNG KHÁCH HÀNG (SỬA: bỏ UNIQUE để tránh lỗi)
-- ============================================
CREATE TABLE Customer (
    customer_id INT IDENTITY(1,1) PRIMARY KEY,
    full_name NVARCHAR(100) NOT NULL,
    identity_card VARCHAR(20) NULL,
    phone VARCHAR(15) NOT NULL,
    email VARCHAR(100),
    gender NVARCHAR(10),
    account_id INT,
    dob DATE NULL,
    address NVARCHAR(200) NULL,
    avatar VARCHAR(255) NULL,
    password VARCHAR(255) NULL,
    created_at DATETIME DEFAULT GETDATE(),
    updated_at DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (account_id) REFERENCES Account(account_id) ON DELETE SET NULL
);

-- ============================================
-- 6. BẢNG LOẠI PHÒNG
-- ============================================
CREATE TABLE RoomType (
    room_type_id INT IDENTITY(1,1) PRIMARY KEY,
    type_name NVARCHAR(50) NOT NULL,
    price_per_night DECIMAL(10, 2) NOT NULL,
    capacity INT NOT NULL
);

-- ============================================
-- 7. BẢNG PHÒNG
-- ============================================
CREATE TABLE Room (
    room_id INT IDENTITY(1,1) PRIMARY KEY,
    room_number VARCHAR(10) NOT NULL UNIQUE,
    status NVARCHAR(20) NOT NULL DEFAULT 'Available',
    room_type_id INT,
    FOREIGN KEY (room_type_id) REFERENCES RoomType(room_type_id) ON DELETE SET NULL
);

-- ============================================
-- 8. BẢNG ĐẶT PHÒNG
-- ============================================
CREATE TABLE Booking (
    booking_id INT IDENTITY(1,1) PRIMARY KEY,
    customer_id INT,
    room_id INT,
    booking_date DATETIME DEFAULT GETDATE(),
    expected_check_in DATETIME NOT NULL,
    expected_check_out DATETIME NOT NULL,
    status NVARCHAR(20) DEFAULT 'Pending',
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id) ON DELETE CASCADE,
    FOREIGN KEY (room_id) REFERENCES Room(room_id) ON DELETE CASCADE
);

-- ============================================
-- 9. BẢNG LƯỢT Ở
-- ============================================
CREATE TABLE Stay (
    stay_id INT IDENTITY(1,1) PRIMARY KEY,
    booking_id INT NULL,
    customer_id INT NOT NULL,
    room_id INT NOT NULL,
    actual_check_in DATETIME NOT NULL,
    actual_check_out DATETIME NULL,
    status NVARCHAR(20) DEFAULT 'Active',
    FOREIGN KEY (booking_id) REFERENCES Booking(booking_id) ON DELETE SET NULL,
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id),
    FOREIGN KEY (room_id) REFERENCES Room(room_id)
);

-- ============================================
-- 10. BẢNG DỊCH VỤ
-- ============================================
CREATE TABLE Service (
    service_id INT IDENTITY(1,1) PRIMARY KEY,
    service_name NVARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL
);

-- ============================================
-- 11. BẢNG SỬ DỤNG DỊCH VỤ
-- ============================================
CREATE TABLE ServiceUsage (
    usage_id INT IDENTITY(1,1) PRIMARY KEY,
    stay_id INT NOT NULL,
    service_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    order_time DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (stay_id) REFERENCES Stay(stay_id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES Service(service_id)
);

-- ============================================
-- 12. BẢNG HÓA ĐƠN
-- ============================================
CREATE TABLE Invoice (
    invoice_id INT IDENTITY(1,1) PRIMARY KEY,
    stay_id INT NOT NULL UNIQUE,
    employee_id INT,
    room_charge DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    service_charge DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    total_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    payment_time DATETIME DEFAULT GETDATE(),
    payment_method NVARCHAR(30) DEFAULT 'Cash',
    FOREIGN KEY (stay_id) REFERENCES Stay(stay_id),
    FOREIGN KEY (employee_id) REFERENCES Employee(employee_id) ON DELETE SET NULL
);

GO

-- ============================================
-- 13. TRIGGER CẬP NHẬT THỜI GIAN CHO NHÂN VIÊN
-- ============================================
CREATE TRIGGER trg_Employee_Update
ON Employee
AFTER UPDATE
AS
BEGIN
    IF UPDATE(full_name) OR UPDATE(phone) OR UPDATE(email) OR 
       UPDATE(address) OR UPDATE(dob) OR UPDATE(avatar) OR UPDATE(gender)
    BEGIN
        UPDATE Employee 
        SET updated_at = GETDATE() 
        WHERE employee_id IN (SELECT DISTINCT employee_id FROM inserted)
    END
END;
GO

-- ============================================
-- 14. TRIGGER CẬP NHẬT THỜI GIAN CHO KHÁCH HÀNG
-- ============================================
CREATE TRIGGER trg_Customer_Update
ON Customer
AFTER UPDATE
AS
BEGIN
    IF UPDATE(full_name) OR UPDATE(phone) OR UPDATE(email) OR 
       UPDATE(address) OR UPDATE(dob) OR UPDATE(avatar) OR UPDATE(gender)
    BEGIN
        UPDATE Customer 
        SET updated_at = GETDATE() 
        WHERE customer_id IN (SELECT DISTINCT customer_id FROM inserted)
    END
END;
GO

-- ============================================
-- 15. DỮ LIỆU MẪU (DỮ LIỆU CŨ CỦA BẠN)
-- ============================================

-- Tài khoản
INSERT INTO Account (username, password, role) VALUES 
('nhanvien1', '123', 'Employee'),
('nhanvien2', '123', 'Employee'),
('admin1', '123', 'Admin'),
('quanly1', '123', 'Manager'),
('khachhang1', '123', 'Customer'),
('khachhang2', '123', 'Customer');
GO

-- Nhân viên
INSERT INTO Employee (full_name, gender, phone, email, position, account_id, dob, address) VALUES
(N'Nguyễn Văn A', N'Nam', '0912345678', 'nva@hotel.com', N'Lễ tân', 1, '1990-05-15', N'Số 1, Đường Lê Lợi, Hà Nội'),
(N'Trần Thị C', N'Nữ', '0987654321', 'ttc@hotel.com', N'Buồng phòng', 2, '1992-08-20', N'Số 5, Đường Hai Bà Trưng, Hà Nội');
GO

-- Khách hàng (cũ)
INSERT INTO Customer (full_name, identity_card, phone, email, gender, account_id, dob, address) VALUES
(N'Trần Thị B', '123456789012', '0978123456', 'ttb@gmail.com', N'Nữ', 5, '1995-08-20', N'Số 10, Đường Nguyễn Huệ, TP HCM'),
(N'Lê Văn D', '987654321098', '0965123456', 'lvd@gmail.com', N'Nam', 6, '1988-03-10', N'Số 20, Đường Lý Tự Trọng, Đà Nẵng');
GO

-- Loại phòng
INSERT INTO RoomType (type_name, price_per_night, capacity) VALUES
(N'Standard', 500000, 2),
(N'Deluxe', 800000, 2),
(N'Family', 1200000, 4),
(N'VIP', 2000000, 2);
GO

-- Phòng
INSERT INTO Room (room_number, status, room_type_id) VALUES
('101', 'Available', 1), ('102', 'Available', 1), ('103', 'Occupied', 1),
('201', 'Available', 2), ('202', 'Available', 2), ('203', 'Maintenance', 2),
('301', 'Available', 3), ('302', 'Available', 3),
('401', 'Available', 4), ('402', 'Occupied', 4);
GO

-- Dịch vụ
INSERT INTO Service (service_name, price) VALUES
(N'Ăn sáng', 100000),
(N'Giặt ủi', 50000),
(N'Minibar', 150000),
(N'Massage', 300000);
GO

-- ============================================
-- 16. THÊM DỮ LIỆU MỚI CHO CHECK-IN
-- ============================================

-- Thêm khách hàng mới
INSERT INTO Customer (full_name, identity_card, phone, email, gender, account_id, dob, address) VALUES
(N'Phạm Văn An', '123456789999', '0903123456', 'an.pham@email.com', N'Nam', NULL, '1990-05-10', N'123 Đường Lê Lợi, Quận 1, TP HCM'),
(N'Nguyễn Thị Bình', '888888888888', '0918123456', 'binh.nguyen@email.com', N'Nữ', NULL, '1985-12-20', N'45 Đường Nguyễn Trãi, Hà Nội'),
(N'Trần Văn Cường', '555555555555', '0933123456', 'cuong.tran@email.com', N'Nam', NULL, '1995-03-15', N'78 Đường Hùng Vương, Đà Nẵng');
GO

-- Thêm Booking
DECLARE @CustomerAn INT, @CustomerBinh INT, @CustomerCuong INT, @CustomerLeVanD INT;
DECLARE @Room101 INT, @Room201 INT, @Room301 INT, @Room402 INT;

SELECT @CustomerAn = customer_id FROM Customer WHERE identity_card = '123456789999';
SELECT @CustomerBinh = customer_id FROM Customer WHERE identity_card = '888888888888';
SELECT @CustomerCuong = customer_id FROM Customer WHERE identity_card = '555555555555';
SELECT @CustomerLeVanD = customer_id FROM Customer WHERE identity_card = '987654321098';
SELECT @Room101 = room_id FROM Room WHERE room_number = '101';
SELECT @Room201 = room_id FROM Room WHERE room_number = '201';
SELECT @Room301 = room_id FROM Room WHERE room_number = '301';
SELECT @Room402 = room_id FROM Room WHERE room_number = '402';

-- Booking cho check-in hôm nay
IF @CustomerAn IS NOT NULL AND @Room101 IS NOT NULL
    INSERT INTO Booking (customer_id, room_id, expected_check_in, expected_check_out, status) 
    VALUES (@CustomerAn, @Room101, '2026-06-16 14:00:00', '2026-06-18 12:00:00', 'Pending');

IF @CustomerBinh IS NOT NULL AND @Room201 IS NOT NULL
    INSERT INTO Booking (customer_id, room_id, expected_check_in, expected_check_out, status) 
    VALUES (@CustomerBinh, @Room201, '2026-06-16 15:00:00', '2026-06-19 11:00:00', 'Pending');

-- Booking cho ngày mai
IF @CustomerCuong IS NOT NULL AND @Room301 IS NOT NULL
    INSERT INTO Booking (customer_id, room_id, expected_check_in, expected_check_out, status) 
    VALUES (@CustomerCuong, @Room301, '2026-06-17 14:00:00', '2026-06-20 12:00:00', 'Pending');

-- Booking đã hoàn thành
IF @CustomerLeVanD IS NOT NULL AND @Room402 IS NOT NULL
    INSERT INTO Booking (customer_id, room_id, expected_check_in, expected_check_out, status) 
    VALUES (@CustomerLeVanD, @Room402, '2026-06-05 14:00:00', '2026-06-07 12:00:00', 'Completed');
GO

-- Thêm Stay
DECLARE @BookingAn INT, @BookingBinh INT, @BookingLeVanD INT;
DECLARE @CusAn INT, @CusBinh INT, @CusLeVanD INT;
DECLARE @R101 INT, @R201 INT, @R402 INT;

SELECT @BookingAn = booking_id FROM Booking WHERE customer_id = (SELECT customer_id FROM Customer WHERE identity_card = '123456789999') AND status = 'Pending';
SELECT @BookingBinh = booking_id FROM Booking WHERE customer_id = (SELECT customer_id FROM Customer WHERE identity_card = '888888888888') AND status = 'Pending';
SELECT @BookingLeVanD = booking_id FROM Booking WHERE customer_id = (SELECT customer_id FROM Customer WHERE identity_card = '987654321098') AND status = 'Completed';
SELECT @CusAn = customer_id FROM Customer WHERE identity_card = '123456789999';
SELECT @CusBinh = customer_id FROM Customer WHERE identity_card = '888888888888';
SELECT @CusLeVanD = customer_id FROM Customer WHERE identity_card = '987654321098';
SELECT @R101 = room_id FROM Room WHERE room_number = '101';
SELECT @R201 = room_id FROM Room WHERE room_number = '201';
SELECT @R402 = room_id FROM Room WHERE room_number = '402';

IF @BookingAn IS NOT NULL AND @CusAn IS NOT NULL
    INSERT INTO Stay (booking_id, customer_id, room_id, actual_check_in, status) 
    VALUES (@BookingAn, @CusAn, @R101, '2026-06-16 14:00:00', 'Active');

IF @BookingBinh IS NOT NULL AND @CusBinh IS NOT NULL
    INSERT INTO Stay (booking_id, customer_id, room_id, actual_check_in, status) 
    VALUES (@BookingBinh, @CusBinh, @R201, '2026-06-16 15:00:00', 'Active');

IF @BookingLeVanD IS NOT NULL AND @CusLeVanD IS NOT NULL
    INSERT INTO Stay (booking_id, customer_id, room_id, actual_check_in, actual_check_out, status) 
    VALUES (@BookingLeVanD, @CusLeVanD, @R402, '2026-06-05 13:30:00', '2026-06-07 11:45:00', 'Completed');
GO

-- Cập nhật trạng thái phòng
UPDATE Room SET status = 'Reserved' WHERE room_number IN ('101', '201');
GO

-- ============================================
-- 17. TẠO STORED PROCEDURE CHECK-IN
-- ============================================
CREATE PROCEDURE sp_CheckInCustomer
    @IdentityCard VARCHAR(20) = NULL,
    @Phone VARCHAR(15) = NULL,
    @EmployeeID INT,
    @ActualCheckInTime DATETIME,
    @ResultMessage NVARCHAR(200) OUTPUT
AS
BEGIN
    DECLARE @CustomerID INT, @BookingID INT, @RoomID INT, @RoomNumber VARCHAR(10);

    IF @IdentityCard IS NULL AND @Phone IS NULL
    BEGIN
        SET @ResultMessage = N'Vui lòng nhập CMND/CCCD hoặc số điện thoại';
        RETURN;
    END;

    SELECT @CustomerID = customer_id FROM Customer 
    WHERE (@IdentityCard IS NOT NULL AND identity_card = @IdentityCard)
       OR (@Phone IS NOT NULL AND phone = @Phone);

    IF @CustomerID IS NULL
    BEGIN
        SET @ResultMessage = N'Không tìm thấy khách hàng';
        RETURN;
    END;

    SELECT TOP 1 @BookingID = booking_id, @RoomID = room_id
    FROM Booking
    WHERE customer_id = @CustomerID AND status = 'Pending'
    AND CAST(expected_check_in AS DATE) <= CAST(GETDATE() AS DATE);

    IF @BookingID IS NULL
    BEGIN
        SET @ResultMessage = N'Không tìm thấy booking hợp lệ';
        RETURN;
    END;

    SELECT @RoomNumber = room_number FROM Room WHERE room_id = @RoomID;

    UPDATE Stay SET actual_check_in = @ActualCheckInTime, status = 'Active' 
    WHERE booking_id = @BookingID;
    
    UPDATE Booking SET status = 'CheckedIn' WHERE booking_id = @BookingID;
    UPDATE Room SET status = 'Occupied' WHERE room_id = @RoomID;

    SET @ResultMessage = N'✅ Check-in thành công! Phòng ' + @RoomNumber;
    
    SELECT c.full_name, c.identity_card, c.phone, r.room_number, b.expected_check_out
    FROM Customer c, Room r, Booking b
    WHERE c.customer_id = @CustomerID AND r.room_id = @RoomID AND b.booking_id = @BookingID;
END;
GO

-- ============================================
-- 18. KIỂM TRA DỮ LIỆU
-- ============================================
SELECT '📊 TỔNG KẾT DỮ LIỆU' AS Title;
SELECT 'Account' AS TableName, COUNT(*) AS Total FROM Account
UNION ALL SELECT 'Employee', COUNT(*) FROM Employee
UNION ALL SELECT 'Customer', COUNT(*) FROM Customer
UNION ALL SELECT 'RoomType', COUNT(*) FROM RoomType
UNION ALL SELECT 'Room', COUNT(*) FROM Room
UNION ALL SELECT 'Service', COUNT(*) FROM Service
UNION ALL SELECT 'Booking', COUNT(*) FROM Booking
UNION ALL SELECT 'Stay', COUNT(*) FROM Stay;
GO

-- ============================================
-- 19. DANH SÁCH KHÁCH CÓ THỂ CHECK-IN HÔM NAY
-- ============================================
SELECT 
    c.full_name AS N'Họ tên',
    c.identity_card AS N'CMND/CCCD',
    c.phone AS N'SĐT',
    r.room_number AS N'Phòng',
    b.expected_check_in AS N'Nhận lúc',
    b.status AS N'Trạng thái'
FROM Booking b
JOIN Customer c ON b.customer_id = c.customer_id
JOIN Room r ON b.room_id = r.room_id
WHERE b.status = 'Pending' 
    AND CAST(b.expected_check_in AS DATE) <= CAST(GETDATE() AS DATE);
GO

-- ============================================
-- 20. TEST CHECK-IN
-- ============================================
DECLARE @Result NVARCHAR(200);
EXEC sp_CheckInCustomer 
    @IdentityCard = '123456789999',
    @Phone = NULL,
    @EmployeeID = 1,
    @ActualCheckInTime = '2026-06-16 14:30:00',
    @ResultMessage = @Result OUTPUT;
SELECT @Result AS ResultMessage;
GO
