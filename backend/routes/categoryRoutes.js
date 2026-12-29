import express from 'express'
import Category from '../models/Category.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 })
    console.log('[CATEGORIES] Sent count:', categories.length)
    res.json(categories)
  } catch (err) {
    console.log('[CATEGORIES] Get error:', err.message)
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/', async (req, res) => {
  try {
    const category = await Category.create(req.body)
    console.log('[CATEGORIES] Created:', category.name)
    res.status(201).json(category)
  } catch (err) {
    console.log('[CATEGORIES] Create error:', err.message)
    res.status(400).json({ message: err.message })
  }
})

export default router