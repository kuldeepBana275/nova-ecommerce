import express from 'express'
import Cart from '../models/Cart.js'
import Product from '../models/Product.js'
import protect from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/', protect, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
    console.log('[CART] Loaded for user:', req.user.id)
    res.json(cart || { user: req.user.id, items: [] })
  } catch (err) {
    console.log('[CART] Get error:', err.message)
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/', protect, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body
    const product = await Product.findById(productId)
    if (!product) return res.status(404).json({ message: 'Product not found' })

    let cart = await Cart.findOne({ user: req.user.id })
    if (!cart) {
      cart = await Cart.create({
        user: req.user.id,
        items: [{ productId, name: product.name, price: product.price, image: product.image, quantity }],
      })
    } else {
      const idx = cart.items.findIndex((i) => i.productId.toString() === productId)
      if (idx > -1) {
        cart.items[idx].quantity += Number(quantity)
      } else {
        cart.items.push({ productId, name: product.name, price: product.price, image: product.image, quantity })
      }
      await cart.save()
    }
    console.log('[CART] Added item:', product.name, 'Qty:', quantity)
    res.json(cart)
  } catch (err) {
    console.log('[CART] Post error:', err.message)
    res.status(500).json({ message: err.message })
  }
})

router.put('/:productId', protect, async (req, res) => {
  try {
    const { quantity } = req.body
    const cart = await Cart.findOne({ user: req.user.id })
    if (!cart) return res.status(404).json({ message: 'Cart not found' })

    const item = cart.items.find((i) => i.productId.toString() === req.params.productId)
    if (!item) return res.status(404).json({ message: 'Item not found in cart' })

    item.quantity = Number(quantity)
    if (item.quantity <= 0) {
      cart.items = cart.items.filter((i) => i.productId.toString() !== req.params.productId)
    }
    await cart.save()
    console.log('[CART] Updated item:', req.params.productId, 'New Qty:', quantity)
    res.json(cart)
  } catch (err) {
    console.log('[CART] Put error:', err.message)
    res.status(500).json({ message: err.message })
  }
})

router.delete('/:productId', protect, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
    if (!cart) return res.status(404).json({ message: 'Cart not found' })

    cart.items = cart.items.filter((i) => i.productId.toString() !== req.params.productId)
    await cart.save()
    console.log('[CART] Removed item:', req.params.productId)
    res.json(cart)
  } catch (err) {
    console.log('[CART] Delete error:', err.message)
    res.status(500).json({ message: err.message })
  }
})

export default router