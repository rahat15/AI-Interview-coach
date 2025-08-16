import { Router } from 'express'

const router = Router()

// Register user
router.post('/register', (req, res) => {
  res.json({ message: 'Register endpoint' })
})

// Login user
router.post('/login', (req, res) => {
  res.json({ message: 'Login endpoint' })
})

// Logout user
router.post('/logout', (req, res) => {
  res.json({ message: 'Logout endpoint' })
})

export default router 