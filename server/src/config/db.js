import sql from 'mssql'
import dotenv from 'dotenv'

dotenv.config()

const dbConfig = {
  user: process.env.DB_USER || 'sa',
  password: process.env.DB_PASSWORD || '123456',
  server: process.env.DB_SERVER || 'localhost',
  database: process.env.DB_DATABASE || 'hotel_management',
  port: Number(process.env.DB_PORT || 1433),
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE !== 'false',
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
}

let poolPromise

export const getPool = async () => {
  if (!poolPromise) {
    poolPromise = sql.connect(dbConfig)
  }

  return poolPromise
}

export { sql }