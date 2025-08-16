import { Router } from 'express'

const router = Router()

// Get user profile
router.get('/profile', (req, res) => {
  res.json({ message: 'Get profile endpoint' })
})

// Update user profile
router.put('/profile', (req, res) => {
  res.json({ message: 'Update profile endpoint' })
})

export default router 