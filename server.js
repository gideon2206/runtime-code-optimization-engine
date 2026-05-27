require('dotenv').config()
require('express-async-errors')

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const bodyParser = require('body-parser')
const authRoutes = require('./routes/auth')
const analysisRoutes = require('./routes/analysis')
const reportRoutes = require('./routes/reports')

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }))
app.use(bodyParser.json())

mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/runtime-optimizer')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err))

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() })
})

app.use('/api/auth', authRoutes)
app.use('/api', analysisRoutes)
app.use('/api/reports', reportRoutes)

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ message: 'Server error. Please try again later.' })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})