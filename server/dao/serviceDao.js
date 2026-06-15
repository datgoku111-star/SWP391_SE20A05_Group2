// server/dao/serviceDao.js
import { sql } from '../config/db.js';

class ServiceDao {
    async getAll() {
        try {
            const result = await sql.query`SELECT * FROM Service ORDER BY service_id`;
            return result.recordset;
        } catch (err) {
            throw new Error('DB error: ' + err.message);
        }
    }

    async getById(id) {
        try {
            const result = await sql.query`SELECT * FROM Service WHERE service_id = ${id}`;
            return result.recordset[0];
        } catch (err) {
            throw new Error('DB error: ' + err.message);
        }
    }

    async create({ service_name, price }) {
        try {
            const result = await sql.query`
                INSERT INTO Service (service_name, price)
                OUTPUT INSERTED.*
                VALUES (${service_name}, ${price})
            `;
            return result.recordset[0];
        } catch (err) {
            throw new Error('DB error: ' + err.message);
        }
    }

    async update(id, { service_name, price }) {
        try {
            const result = await sql.query`
                UPDATE Service
                SET service_name = ${service_name}, price = ${price}
                OUTPUT INSERTED.*
                WHERE service_id = ${id}
            `;
            return result.recordset[0];
        } catch (err) {
            throw new Error('DB error: ' + err.message);
        }
    }

    async remove(id) {
        try {
            const result = await sql.query`DELETE FROM Service WHERE service_id = ${id}`;
            return result.rowsAffected[0] > 0;
        } catch (err) {
            throw new Error('DB error: ' + err.message);
        }
    }
}

export default new ServiceDao();
