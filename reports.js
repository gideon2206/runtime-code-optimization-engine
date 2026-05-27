const express = require('express')
const auth = require('../middleware/auth')
const Report = require('../models/Report')

const router = express.Router()

router.get('/', auth, async (req, res) => {
  try {
    const reports = await Report.find({ user: req.user.id }).sort({ createdAt: -1 })
    return res.json(reports)
  } catch (error) {
    return res.status(500).json({ message: 'Unable to load reports.' })
  }
})

router.post('/', auth, async (req, res) => {
  const { title, language, score, improvement, executionTime, memoryUsage, cpuUsage, suggestion } = req.body

  if (!title || !language || score == null) {
    return res.status(400).json({ message: 'Missing required report fields.' })
  }

  try {
    const report = new Report({
      user: req.user.id,
      title,
      language,
      score,
      improvement,
      executionTime,
      memoryUsage,
      cpuUsage,
      suggestion,
    })

    await report.save()
    return res.status(201).json(report)
  } catch (error) {
    return res.status(500).json({ message: 'Unable to save report.' })
  }
})

module.exports = router
