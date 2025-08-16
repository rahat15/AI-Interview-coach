import { Router } from 'express'

const router = Router()

// Upload resume
router.post('/upload', (req, res) => {
  res.json({ message: 'Upload resume endpoint' })
})

// Get user resumes
router.get('/', (req, res) => {
  res.json({ message: 'Get resumes endpoint' })
})

// Get specific resume
router.get('/:id', (req, res) => {
  res.json({ message: 'Get resume endpoint' })
})

export default router 