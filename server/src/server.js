import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import adminRoutes from './routes/admin.routes.js'

dotenv.config()

const app = express()
const port = process.env.PORT || 5000

app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
}))

app.use(express.json())

app.get('/', (req, res) => {
  res.json({ message: 'HSRM API is running' })
})

app.use('/api/admin', adminRoutes)

app.listen(port, () => {
  console.log(`HSRM server is running at http://localhost:${port}`)
})