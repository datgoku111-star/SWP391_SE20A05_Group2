import { sql } from '../config/db.js'

class UserDao {
  async findById(accountId) {
    try {
      const result = await sql.query`
        SELECT
          a.account_id,
          a.username,
          a.role,
          e.employee_id,
          e.full_name AS employee_full_name,
          e.gender AS employee_gender,
          e.phone AS employee_phone,
          e.email AS employee_email,
          e.position AS employee_position,
          e.dob AS employee_dob,
          e.address AS employee_address,
          e.avatar AS employee_avatar,
          c.customer_id,
          c.full_name AS customer_full_name,
          c.gender AS customer_gender,
          c.phone AS customer_phone,
          c.email AS customer_email,
          c.dob AS customer_dob,
          c.address AS customer_address,
          c.avatar AS customer_avatar
        FROM Account a
        LEFT JOIN Employee e ON e.account_id = a.account_id
        LEFT JOIN Customer c ON c.account_id = a.account_id
        WHERE a.account_id = ${accountId}
      `
      const row = result.recordset[0]
      if (!row) return null
      return this.normalize(row)
    } catch (err) {
      throw new Error('UserDao.findById: ' + err.message)
    }
  }

  async updateProfile(accountId, profile) {
    try {
      const user = await this.findById(accountId)
      if (!user) return null

      const { full_name, phone, address, dob } = profile
      if (user.type === 'Customer') {
        await sql.query`
          UPDATE Customer
          SET full_name = ${full_name}, phone = ${phone}, address = ${address}, dob = ${dob}
          WHERE account_id = ${accountId}
        `
      } else {
        await sql.query`
          UPDATE Employee
          SET full_name = ${full_name}, phone = ${phone}, address = ${address}, dob = ${dob}
          WHERE account_id = ${accountId}
        `
      }

      return this.findById(accountId)
    } catch (err) {
      throw new Error('UserDao.updateProfile: ' + err.message)
    }
  }

  normalize(row) {
    const isCustomer = row.customer_id != null || String(row.role).toLowerCase() === 'customer'
    return {
      account_id: row.account_id,
      username: row.username,
      role: row.role,
      type: isCustomer ? 'Customer' : 'Employee',
      profile: {
        full_name: isCustomer ? row.customer_full_name : row.employee_full_name,
        gender: isCustomer ? row.customer_gender : row.employee_gender,
        phone: isCustomer ? row.customer_phone : row.employee_phone,
        email: isCustomer ? row.customer_email : row.employee_email,
        dob: isCustomer ? row.customer_dob : row.employee_dob,
        address: isCustomer ? row.customer_address : row.employee_address,
        avatar: isCustomer ? row.customer_avatar : row.employee_avatar,
      }
    }
  }
}

export default new UserDao()
