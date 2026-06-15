import fs from 'fs'
import path from 'path'
import { connectDB, sql } from './config/db.js'

function splitBatches(sqlText) {
  // Split on GO statements on their own line (case-insensitive)
  return sqlText
    .split(/\r?\n/) // split lines
    .reduce((acc, line) => {
      if (/^\s*GO\s*$/i.test(line)) {
        acc.push('<<BATCH_BREAK>>')
      } else {
        acc.push(line)
      }
      return acc
    }, [])
    .join('\n')
    .split('<<BATCH_BREAK>>')
    .map(s => s.trim())
    .filter(Boolean)
}

const main = async () => {
  await connectDB()
  const sqlFile = path.join(process.cwd(), 'migrations', 'full_schema.sql')
  const content = fs.readFileSync(sqlFile, 'utf8')
  const batches = splitBatches(content)
  for (const batch of batches) {
    try {
      const res = await sql.query(batch)
      console.log('Batch executed, rowsAffected:', res.rowsAffected)
    } catch (err) {
      console.error('Batch failed:', err.message)
      throw err
    }
  }
  console.log('All migrations executed')
}

main().catch(err => { console.error(err); process.exit(1) })
