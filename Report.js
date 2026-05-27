const mongoose = require('mongoose')

const reportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  language: { type: String, required: true },
  score: { type: Number, required: true },
  improvement: { type: String, required: true },
  executionTime: { type: String, required: true },
  memoryUsage: { type: String, required: true },
  cpuUsage: { type: String, required: true },
  suggestion: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model('Report', reportSchema)
