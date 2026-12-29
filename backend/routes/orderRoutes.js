import express from 'express'
import Order from '../models/Order.js'
import Product from '../models/Product.js'
import Cart from '../models/Cart.js'
import protect from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/', protect, async (req, res) => {
  try {
    const { customerName, email, phone, address, items } = req.body
    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' })
    }

    let totalAmount = 0
    const verifiedItems = []

    for (const item of items) {
      const product = await Product.findById(item.productId)
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.name}` })
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Only ${product.stock} left in stock for ${product.name}` })
      }
      product.stock -= Number(item.quantity)
      await product.save()

      totalAmount += product.price * Number(item.quantity)
      verifiedItems.push({
        productId: product._id.toString(),
        name: product.name,
        price: product.price,
        quantity: Number(item.quantity),
      })
    }

    const order = await Order.create({
      user: req.user.id,
      customerName,
      email,
      phone,
      address,
      items: verifiedItems,
      totalAmount,
    })

    await Cart.findOneAndDelete({ user: req.user.id })
    console.log('[ORDER] Created:', order._id, 'Verified Total:', totalAmount)
    res.status(201).json({ message: 'Order placed successfully', order })
  } catch (err) {
    console.log('[ORDER] Create error:', err.message)
    res.status(500).json({ message: err.message })
  }
})

router.get('/my-orders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 })
    console.log('[ORDER] My orders count:', orders.length)
    res.json(orders)
  } catch (err) {
    console.log('[ORDER] My orders error:', err.message)
    res.status(500).json({ message: 'Server error' })
  }
})

router.get('/', protect, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 })
    console.log('[ORDER] Admin all orders count:', orders.length)
    res.json(orders)
  } catch (err) {
    console.log('[ORDER] Admin get error:', err.message)
    res.status(500).json({ message: 'Server error' })
  }
})

router.put('/:id/status', protect, async (req, res) => {
  try {
    const { status } = req.body
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true })
    if (!order) return res.status(404).json({ message: 'Order not found' })
    console.log('[ORDER] Status updated:', order._id, '->', status)
    res.json(order)
  } catch (err) {
    console.log('[ORDER] Status error:', err.message)
    res.status(500).json({ message: 'Server error' })
  }
})

router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.json(order)
  } catch (err) {
    console.log('[ORDER] Get by id error:', err.message)
    res.status(500).json({ message: 'Server error' })
  }
})

export default router