import { Router } from 'express'

const router = Router()

// Get interview feedback
router.get('/:interviewId', (req, res) => {
  res.json({ message: 'Get feedback endpoint' })
})

// Generate feedback
router.post('/:interviewId', (req, res) => {
  res.json({ message: 'Generate feedback endpoint' })
})

export default router 