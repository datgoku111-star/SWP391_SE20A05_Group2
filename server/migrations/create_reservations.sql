-- Creates Reservations and ReservationLogs tables used by the check-in feature
IF OBJECT_ID('dbo.Reservations', 'U') IS NULL
BEGIN
  CREATE TABLE dbo.Reservations (
    id INT IDENTITY(1,1) PRIMARY KEY,
    full_name NVARCHAR(200) NULL,
    phone NVARCHAR(50) NULL,
    id_number NVARCHAR(50) NULL,
    room_number NVARCHAR(50) NULL,
    check_in_date DATETIME NULL,
    check_out_date DATETIME NULL,
    services NVARCHAR(MAX) NULL,
    status NVARCHAR(50) DEFAULT 'booked',
    booked_online BIT DEFAULT 0,
    checkin_by NVARCHAR(200) NULL,
    checkin_at DATETIME NULL
  );
  CREATE INDEX IX_Reservations_Phone ON dbo.Reservations(phone);
  CREATE INDEX IX_Reservations_IdNumber ON dbo.Reservations(id_number);
END

IF OBJECT_ID('dbo.ReservationLogs', 'U') IS NULL
BEGIN
  CREATE TABLE dbo.ReservationLogs (
    id INT IDENTITY(1,1) PRIMARY KEY,
    reservation_id INT NULL,
    action NVARCHAR(100) NULL,
    actor NVARCHAR(200) NULL,
    created_at DATETIME DEFAULT GETDATE()
  );
END
