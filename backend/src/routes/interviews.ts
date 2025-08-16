import { Router } from 'express'

const router = Router()

// Create interview
router.post('/', (req, res) => {
  res.json({ message: 'Create interview endpoint' })
})

// Get user interviews
router.get('/', (req, res) => {
  res.json({ message: 'Get interviews endpoint' })
})

// Get specific interview
router.get('/:id', (req, res) => {
  res.json({ message: 'Get interview endpoint' })
})

export default router 