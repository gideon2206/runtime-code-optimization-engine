const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const auth = require('../middleware/auth')
const User = require('../models/User')

const router = express.Router()

const createToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      username: user.username,
      email: user.email,
    },
    process.env.JWT_SECRET || 'runtime-secret',
    { expiresIn: '7d' },
  )
}

router.post('/register', async (req, res) => {
  const { username, email, password } = req.body

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'Username, email, and password are required.' })
  }

  try {
    const existingUser = await User.findOne({ $or: [{ email }, { username }] })
    if (existingUser) {
      return res.status(409).json({ message: 'Username or email already exists.' })
    }

    const passwordHash = await bcrypt.hash(password, 11)
    const user = new User({ username, email, passwordHash })
    await user.save()

    return res.status(201).json({ token: createToken(user) })
  } catch (error) {
    return res.status(500).json({ message: 'Unable to create account.' })
  }
})

router.post('/login', async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' })
  }

  try {
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials.' })
    }

    const match = await bcrypt.compare(password, user.passwordHash)
    if (!match) {
      return res.status(401).json({ message: 'Invalid credentials.' })
    }

    return res.json({ token: createToken(user) })
  } catch (error) {
    return res.status(500).json({ message: 'Unable to login. Try again later.' })
  }
})

router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash')
    if (!user) {
      return res.status(404).json({ message: 'User not found.' })
    }

    return res.json(user)
  } catch (error) {
    return res.status(500).json({ message: 'Unable to load profile.' })
  }
})

module.exports = router
