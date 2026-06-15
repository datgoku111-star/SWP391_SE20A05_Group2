import { sql } from '../config/db.js'

async function searchReservations(term) {
  const pool = sql.connect ? await sql.connect() : null
  const request = pool.request()
  request.input('term', sql.NVarChar, term)
  const q = `SELECT TOP 100 * FROM Reservations WHERE phone = @term OR id_number = @term OR phone LIKE '%' + @term + '%' OR id_number LIKE '%' + @term + '%' ORDER BY check_in_date DESC`;
  const result = await request.query(q)
  return result.recordset
}

async function getReservationById(id) {
  const pool = sql.connect ? await sql.connect() : null
  const request = pool.request()
  request.input('id', sql.Int, id)
  const result = await request.query('SELECT * FROM Reservations WHERE id = @id')
  return result.recordset[0]
}

async function markCheckedIn(id, employeeId) {
  const pool = sql.connect ? await sql.connect() : null
  const transaction = new sql.Transaction(pool)
  try {
    await transaction.begin()
    const tr = transaction.request()
    tr.input('id', sql.Int, id)
    const existing = await tr.query('SELECT status FROM Reservations WHERE id = @id')
    if (!existing.recordset.length) {
      await transaction.rollback()
      return { error: 'Reservation not found' }
    }
    const status = existing.recordset[0].status
    if (status === 'checked-in') {
      await transaction.rollback()
      return { error: 'Already checked-in' }
    }
    tr.input('employeeId', sql.NVarChar, employeeId)
    tr.input('now', sql.DateTime, new Date())
    await tr.query("UPDATE Reservations SET status='checked-in', checkin_by=@employeeId, checkin_at=@now WHERE id=@id")
    tr.input('action', sql.NVarChar, 'check-in')
    tr.input('actor', sql.NVarChar, employeeId)
    await tr.query('INSERT INTO ReservationLogs (reservation_id, action, actor, created_at) VALUES (@id, @action, @actor, @now)')
    await transaction.commit()
    return { success: true }
  } catch (err) {
    try { await transaction.rollback() } catch {}
    throw err
  }
}

async function undoCheckIn(id, employeeId) {
  const pool = sql.connect ? await sql.connect() : null
  const transaction = new sql.Transaction(pool)
  try {
    await transaction.begin()
    const tr = transaction.request()
    tr.input('id', sql.Int, id)
    const existing = await tr.query('SELECT status FROM Reservations WHERE id = @id')
    if (!existing.recordset.length) {
      await transaction.rollback()
      return { error: 'Reservation not found' }
    }
    const status = existing.recordset[0].status
    if (status !== 'checked-in') {
      await transaction.rollback()
      return { error: 'Not checked-in' }
    }
    tr.input('employeeId', sql.NVarChar, employeeId)
    tr.input('now', sql.DateTime, new Date())
    await tr.query("UPDATE Reservations SET status='booked', checkin_by=NULL, checkin_at=NULL WHERE id=@id")
    tr.input('action', sql.NVarChar, 'undo-checkin')
    tr.input('actor', sql.NVarChar, employeeId)
    await tr.query('INSERT INTO ReservationLogs (reservation_id, action, actor, created_at) VALUES (@id, @action, @actor, @now)')
    await transaction.commit()
    return { success: true }
  } catch (err) {
    try { await transaction.rollback() } catch {}
    throw err
  }
}

export { searchReservations, getReservationById, markCheckedIn, undoCheckIn }
