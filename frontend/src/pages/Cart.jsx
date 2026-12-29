import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../api/axiosInstance'
import { ENDPOINTS, TOKEN_KEY, USER_KEY } from '../api/endpoints'
import { theme } from '../theme'
import Loader from '../components/Loader'

const Cart = () => {
  const [cartItems, setCartItems] = useState([])
  const [customerName, setCustomerName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [placingOrder, setPlacingOrder] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]')
    const validCart = savedCart.filter(
      (item) => item && item._id && item.name && item.price !== undefined
    )
    setCartItems(validCart)
    if (validCart.length !== savedCart.length) {
      localStorage.setItem('cart', JSON.stringify(validCart))
    }

    const savedUser = JSON.parse(localStorage.getItem(USER_KEY) || 'null')
    if (savedUser) {
      setCustomerName(savedUser.name || '')
      setEmail(savedUser.email || '')
      setPhone(savedUser.phone || '')
      setAddress(savedUser.address || '')
    }
    console.log('[Cart] Loaded items:', validCart.length)
  }, [])

  const syncCart = (updatedItems) => {
    setCartItems(updatedItems)
    localStorage.setItem('cart', JSON.stringify(updatedItems))
    console.log('[Cart] Synced items:', updatedItems)
  }

  const updateQty = (id, change) => {
    const target = cartItems.find((item) => item._id === id)
    const nextQty = (Number(target?.quantity) || 1) + change

    if (nextQty <= 0) {
      removeItem(id)
      return
    }

    const updated = cartItems.map((item) =>
      item._id === id ? { ...item, quantity: nextQty } : item
    )
    syncCart(updated)
  }

  const removeItem = (id) => {
    const updated = cartItems.filter((item) => item._id !== id)
    syncCart(updated)
    toast.success('Item removed from cart')
  }

  const subtotal = cartItems.reduce(
    (total, item) => total + (Number(item.price) || 0) * (Number(item.quantity) || 1),
    0
  )

  const totalItems = cartItems.reduce(
    (sum, item) => sum + (Number(item.quantity) || 1),
    0
  )

  const handleCheckout = async (e) => {
    e.preventDefault()
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) {
      toast.error('Please login first to place an order')
      navigate('/login')
      return
    }

    if (!customerName || !email || !phone || !address) {
      toast.error('Please fill all shipping details')
      return
    }

    setPlacingOrder(true)
    try {
      const orderPayload = {
        customerName,
        email,
        phone,
        address,
        items: cartItems.map((item) => ({
          productId: item._id,
          name: item.name,
          price: Number(item.price) || 0,
          quantity: Number(item.quantity) || 1,
        })),
      }

      console.log('[Cart] Placing order:', orderPayload)
      const { data } = await api.post(ENDPOINTS.ORDERS, orderPayload)
      console.log('[Cart] Order placed response:', data)

      toast.success('Order placed successfully!')
      syncCart([])
      navigate('/thank-you', { state: { order: data.order || orderPayload, total: subtotal } })
    } catch (err) {
      console.log('[Cart] Checkout error:', err)
      toast.error(err?.response?.data?.message || 'Failed to place order')
    } finally {
      setPlacingOrder(false)
    }
  }

  if (placingOrder) return <Loader text="Placing your order..." />

  return (
    <div className={`${theme.bg} py-6 px-3 sm:px-4 min-h-[calc(100vh-140px)] overflow-x-hidden`}>
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex flex-wrap items-baseline gap-2">
            <h1 className={`text-xl sm:text-2xl font-bold ${theme.primaryText} font-serif`}>
              Your Shopping Cart
            </h1>
            <span className={`text-xs ${theme.mutedText}`}>
              ({totalItems} {totalItems === 1 ? 'item' : 'items'})
            </span>
          </div>
          <Link to="/listing" className={`text-xs font-semibold ${theme.accentText} hover:underline`}>
            ← Continue shopping
          </Link>
        </div>

        {cartItems.length === 0 ? (
          <div className={`${theme.cardBg} border ${theme.border} rounded-xl py-12 text-center shadow-sm`}>
            <p className={`text-sm font-semibold ${theme.primaryText} mb-1`}>Your cart is empty</p>
            <p className={`text-xs ${theme.mutedText} mb-4`}>
              Add items from our store to place an order.
            </p>
            <Link
              to="/listing"
              className={`inline-block ${theme.primaryBg} ${theme.primaryHover} text-white text-xs font-medium px-5 py-2 rounded-lg transition`}
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <div className={`md:col-span-7 ${theme.cardBg} border ${theme.border} rounded-xl shadow-sm overflow-hidden`}>
              <div className={`hidden sm:flex px-4 py-2.5 ${theme.softBg} border-b ${theme.border} items-center justify-between text-[11px] font-semibold text-stone-600 uppercase tracking-wide`}>
                <span>Product</span>
                <span>Qty &amp; Total</span>
              </div>

              <div className="divide-y divide-stone-100">
                {cartItems.map((item, index) => (
                  <div
                    key={item._id || index}
                    className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`${theme.bg} p-1.5 rounded-lg shrink-0 border border-stone-100`}>
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-14 h-14 object-contain rounded"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className={`text-sm font-semibold ${theme.primaryText} truncate`}>
                          {item.name}
                        </h3>
                        <p className={`text-xs font-medium ${theme.accentText}`}>
                          INR {Number(item.price).toLocaleString('en-IN')}
                        </p>
                        <button
                          onClick={() => removeItem(item._id)}
                          className="text-[11px] font-medium text-stone-500 hover:text-red-600 underline mt-1 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                      <div className={`inline-flex items-center border ${theme.border} rounded-md ${theme.bg}`}>
                        <button
                          onClick={() => updateQty(item._id, -1)}
                          className="w-7 h-7 flex items-center justify-center text-stone-700 hover:bg-stone-200/70 rounded-l-md text-xs font-semibold cursor-pointer"
                        >
                          −
                        </button>
                        <span className={`text-xs font-semibold ${theme.primaryText} w-7 text-center`}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQty(item._id, 1)}
                          className="w-7 h-7 flex items-center justify-center text-stone-700 hover:bg-stone-200/70 rounded-r-md text-xs font-semibold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <p className={`text-sm font-bold ${theme.primaryText} text-right`}>
                        INR {(Number(item.price) * Number(item.quantity)).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`md:col-span-5 ${theme.cardBg} border ${theme.border} border-t-4 border-t-[#1a362d] rounded-xl shadow-sm p-4`}>
              <h2 className={`text-sm font-bold ${theme.primaryText} pb-2 border-b border-stone-100`}>
                Order Summary
              </h2>

              <div className="space-y-1.5 py-2.5 text-xs border-b border-stone-100">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>INR {subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Shipping</span>
                  <span className={`${theme.primaryText} font-medium`}>Free</span>
                </div>
                <div className={`flex justify-between text-sm font-bold ${theme.primaryText} pt-1`}>
                  <span>Total</span>
                  <span>INR {subtotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <form onSubmit={handleCheckout} className="mt-3 space-y-2.5">
                <h3 className={`text-xs font-bold ${theme.primaryText}`}>Shipping Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className={`w-full border ${theme.border} rounded-md px-2.5 py-1.5 text-xs outline-none focus:${theme.primaryBorder}`}
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full border ${theme.border} rounded-md px-2.5 py-1.5 text-xs outline-none focus:${theme.primaryBorder}`}
                  />
                </div>
                <input
                  type="text"
                  required
                  placeholder="Mobile Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full border ${theme.border} rounded-md px-2.5 py-1.5 text-xs outline-none focus:${theme.primaryBorder}`}
                />
                <textarea
                  rows="2"
                  required
                  placeholder="Delivery Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className={`w-full border ${theme.border} rounded-md px-2.5 py-1.5 text-xs outline-none focus:${theme.primaryBorder} resize-none`}
                />
                <div className="pt-1 flex justify-end">
                  <button
                    type="submit"
                    className={`w-full sm:w-auto ${theme.primaryBg} ${theme.primaryHover} text-white text-xs font-semibold px-5 py-2 rounded-md shadow-sm transition cursor-pointer`}
                  >
                    Place Order • INR {subtotal.toLocaleString('en-IN')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart