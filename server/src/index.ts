import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import enquiryRoutes from './routes/enquiry'
import { setDbConnected } from './db'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://localhost:27017/kidrove-workshop'

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Kidrove Workshop API is running' })
})

app.use('/api', enquiryRoutes)

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI)
    setDbConnected(true)
    console.log('Connected to MongoDB')
  } catch {
    console.warn(
      'MongoDB connection failed — enquiries will be stored in memory.'
    )
    console.warn('Set MONGODB_URI in .env to enable MongoDB storage.')
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
  })
}

startServer()
