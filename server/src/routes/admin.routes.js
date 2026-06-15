import express from 'express'
import { getPool, sql } from '../config/db.js'

const router = express.Router()

router.get('/health', async (req, res) => {
  try {
    const pool = await getPool()
    await pool.request().query('SELECT 1 AS ok')

    res.json({
      ok: true,
      message: 'Connected to SQL Server',
    })
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: error.message,
    })
  }
})

router.get('/users', async (req, res) => {
  try {
    const pool = await getPool()

    const result = await pool.request().query(`
      SELECT
        a.account_id AS id,
        a.username,
        a.role,
        e.employee_id,
        e.full_name AS name,
        e.email,
        e.phone,
        e.position,
        'Active' AS status
      FROM Account a
      LEFT JOIN Employee e ON a.account_id = e.account_id
      ORDER BY a.account_id DESC
    `)

    res.json(result.recordset)
  } catch (error) {
    res.status(500).json({
      message: 'Cannot get users',
      error: error.message,
    })
  }
})

router.post('/users', async (req, res) => {
  const { username, password, role, name, email, phone, position } = req.body

  if (!username || !password || !name || !phone) {
    return res.status(400).json({
      message: 'Vui lòng nhập username, password, họ tên và số điện thoại.',
    })
  }

  const pool = await getPool()
  const transaction = new sql.Transaction(pool)

  try {
    await transaction.begin()

    const accountResult = await new sql.Request(transaction)
      .input('username', sql.VarChar(50), username)
      .input('password', sql.VarChar(255), password)
      .input('role', sql.VarChar(20), role || 'Employee')
      .query(`
        INSERT INTO Account (username, password, role)
        OUTPUT INSERTED.account_id
        VALUES (@username, @password, @role)
      `)

    const accountId = accountResult.recordset[0].account_id

    await new sql.Request(transaction)
      .input('full_name', sql.NVarChar(100), name)
      .input('phone', sql.VarChar(15), phone)
      .input('email', sql.VarChar(100), email || null)
      .input('position', sql.NVarChar(50), position || 'Receptionist')
      .input('account_id', sql.Int, accountId)
      .query(`
        INSERT INTO Employee (full_name, phone, email, position, account_id)
        VALUES (@full_name, @phone, @email, @position, @account_id)
      `)

    await transaction.commit()

    res.status(201).json({
      id: accountId,
      username,
      role: role || 'Employee',
      name,
      email,
      phone,
      position,
      status: 'Active',
    })
  } catch (error) {
    await transaction.rollback()

    res.status(500).json({
      message: 'Cannot create user',
      error: error.message,
    })
  }
})

router.put('/users/:id', async (req, res) => {
  const accountId = Number(req.params.id)
  const { username, role, name, email, phone, position } = req.body

  try {
    const pool = await getPool()

    await pool.request()
      .input('account_id', sql.Int, accountId)
      .input('username', sql.VarChar(50), username)
      .input('role', sql.VarChar(20), role)
      .query(`
        UPDATE Account
        SET username = ISNULL(@username, username),
            role = ISNULL(@role, role)
        WHERE account_id = @account_id
      `)

    await pool.request()
      .input('account_id', sql.Int, accountId)
      .input('full_name', sql.NVarChar(100), name)
      .input('phone', sql.VarChar(15), phone)
      .input('email', sql.VarChar(100), email || null)
      .input('position', sql.NVarChar(50), position)
      .query(`
        UPDATE Employee
        SET full_name = ISNULL(@full_name, full_name),
            phone = ISNULL(@phone, phone),
            email = @email,
            position = ISNULL(@position, position)
        WHERE account_id = @account_id
      `)

    res.json({
      message: 'User updated successfully',
    })
  } catch (error) {
    res.status(500).json({
      message: 'Cannot update user',
      error: error.message,
    })
  }
})

router.delete('/users/:id', async (req, res) => {
  const accountId = Number(req.params.id)

  const pool = await getPool()
  const transaction = new sql.Transaction(pool)

  try {
    await transaction.begin()

    await new sql.Request(transaction)
      .input('account_id', sql.Int, accountId)
      .query(`
        DELETE FROM Employee
        WHERE account_id = @account_id
      `)

    await new sql.Request(transaction)
      .input('account_id', sql.Int, accountId)
      .query(`
        DELETE FROM Account
        WHERE account_id = @account_id
      `)

    await transaction.commit()

    res.json({
      message: 'User deleted successfully',
    })
  } catch (error) {
    await transaction.rollback()

    res.status(500).json({
      message: 'Cannot delete user',
      error: error.message,
    })
  }
})

router.get('/invoices', async (req, res) => {
  try {
    const pool = await getPool()

    const result = await pool.request().query(`
      SELECT
        i.invoice_id AS id,
        CONCAT('HD', RIGHT('000' + CAST(i.invoice_id AS VARCHAR(10)), 3)) AS code,
        c.full_name AS customer,
        r.room_number AS room,
        i.total_amount AS amount,
        i.payment_method AS method,
        i.payment_time,
        N'Đã thanh toán' AS status
      FROM Invoice i
      INNER JOIN Stay s ON i.stay_id = s.stay_id
      INNER JOIN Customer c ON s.customer_id = c.customer_id
      INNER JOIN Room r ON s.room_id = r.room_id
      ORDER BY i.payment_time DESC
    `)

    res.json(result.recordset)
  } catch (error) {
    res.status(500).json({
      message: 'Cannot get invoices',
      error: error.message,
    })
  }
})

router.get('/requests', async (req, res) => {
  try {
    const pool = await getPool()

    const result = await pool.request().query(`
      SELECT
        b.booking_id AS id,
        N'Duyệt đặt phòng' AS type,
        c.full_name AS sender,
        CONCAT(N'Khách ', c.full_name, N' đặt phòng ', r.room_number) AS content,
        CASE
          WHEN b.status = 'Pending' THEN N'Chờ duyệt'
          WHEN b.status = 'Confirmed' THEN N'Đã duyệt'
          WHEN b.status = 'Cancelled' THEN N'Từ chối'
          ELSE b.status
        END AS status
      FROM Booking b
      LEFT JOIN Customer c ON b.customer_id = c.customer_id
      LEFT JOIN Room r ON b.room_id = r.room_id
      ORDER BY b.booking_date DESC
    `)

    res.json(result.recordset)
  } catch (error) {
    res.status(500).json({
      message: 'Cannot get requests',
      error: error.message,
    })
  }
})

router.patch('/requests/:id', async (req, res) => {
  const bookingId = Number(req.params.id)
  const { status } = req.body

  const dbStatus =
    status === 'Đã duyệt'
      ? 'Confirmed'
      : status === 'Từ chối'
      ? 'Cancelled'
      : 'Pending'

  try {
    const pool = await getPool()

    await pool.request()
      .input('booking_id', sql.Int, bookingId)
      .input('status', sql.NVarChar(20), dbStatus)
      .query(`
        UPDATE Booking
        SET status = @status
        WHERE booking_id = @booking_id
      `)

    res.json({
      message: 'Request updated successfully',
    })
  } catch (error) {
    res.status(500).json({
      message: 'Cannot update request',
      error: error.message,
    })
  }
})

export default router