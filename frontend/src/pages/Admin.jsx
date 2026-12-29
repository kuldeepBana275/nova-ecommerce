import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import api from '../api/axiosInstance'
import { ENDPOINTS } from '../api/endpoints'
import { theme } from '../theme'
import Loader from '../components/Loader'

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled']

const Admin = () => {
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ name: '', category: '', price: '', stock: 20, image: '', description: '' })

  const loadDashboard = async () => {
    try {
      console.log('[Admin] Loading dashboard...')
      const [prodRes, orderRes] = await Promise.all([
        api.get(ENDPOINTS.PRODUCTS),
        api.get(ENDPOINTS.ORDERS),
      ])
      const prodList = Array.isArray(prodRes.data) ? prodRes.data : prodRes.data.products || []
      const orderList = Array.isArray(orderRes.data) ? orderRes.data : []
      setProducts(prodList)
      setOrders(orderList)
      console.log('[Admin] Products:', prodList.length, 'Orders:', orderList.length)
    } catch (err) {
      console.log('[Admin] Load error:', err)
      toast.error('Please login first to view Admin Dashboard')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  const totalSales = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0)

  const handleAddProduct = async (e) => {
    e.preventDefault()
    try {
      console.log('[Admin] Adding product:', form)
      await api.post(ENDPOINTS.PRODUCTS, {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      })
      toast.success('Product added!')
      setForm({ name: '', category: '', price: '', stock: 20, image: '', description: '' })
      loadDashboard()
    } catch (err) {
      console.log('[Admin] Add product error:', err)
      toast.error('Failed to add product')
    }
  }

  const handleDeleteProduct = async (id) => {
    try {
      console.log('[Admin] Deleting product:', id)
      await api.delete(ENDPOINTS.PRODUCT_BY_ID(id))
      toast.success('Product deleted')
      loadDashboard()
    } catch (err) {
      console.log('[Admin] Delete error:', err)
      toast.error('Delete failed')
    }
  }

  const handleStatusChange = async (orderId, status) => {
    try {
      console.log('[Admin] Updating order status:', orderId, status)
      await api.put(`${ENDPOINTS.ORDERS}/${orderId}/status`, { status })
      toast.success(`Order marked as ${status}`)
      loadDashboard()
    } catch (err) {
      console.log('[Admin] Status update error:', err)
      toast.error('Failed to update status')
    }
  }

  if (loading) return <Loader text="Loading Admin Dashboard..." />

  return (
    <div className={`${theme.bg} min-h-[calc(100vh-140px)] py-8 px-4`}>
      <div className="max-w-6xl mx-auto space-y-6">
        <h1 className={`text-2xl sm:text-3xl font-bold font-serif ${theme.primaryText}`}>
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className={`${theme.cardBg} border ${theme.border} rounded-xl p-4 shadow-sm`}>
            <p className={`text-xs ${theme.mutedText}`}>Total Products</p>
            <p className={`text-2xl font-bold font-serif ${theme.primaryText} mt-1`}>{products.length}</p>
          </div>
          <div className={`${theme.cardBg} border ${theme.border} rounded-xl p-4 shadow-sm`}>
            <p className={`text-xs ${theme.mutedText}`}>Total Orders</p>
            <p className={`text-2xl font-bold font-serif ${theme.primaryText} mt-1`}>{orders.length}</p>
          </div>
          <div className={`${theme.cardBg} border ${theme.border} rounded-xl p-4 shadow-sm`}>
            <p className={`text-xs ${theme.mutedText}`}>Total Sales</p>
            <p className={`text-2xl font-bold font-serif ${theme.accentText} mt-1`}>
              INR {totalSales.toLocaleString('en-IN')}
            </p>
          </div>
          <div className={`${theme.cardBg} border ${theme.border} rounded-xl p-4 shadow-sm`}>
            <p className={`text-xs ${theme.mutedText}`}>Pending Orders</p>
            <p className={`text-2xl font-bold font-serif ${theme.primaryText} mt-1`}>
              {orders.filter((o) => o.status === 'Pending').length}
            </p>
          </div>
        </div>

        <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-6 shadow-sm`}>
          <h2 className={`text-lg font-bold font-serif ${theme.primaryText} mb-4`}>Add New Product</h2>
          <form onSubmit={handleAddProduct} className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <input required placeholder="Product Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={`border ${theme.border} rounded-lg px-3 py-2`} />
            <input required placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={`border ${theme.border} rounded-lg px-3 py-2`} />
            <input required type="number" placeholder="Price (INR)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className={`border ${theme.border} rounded-lg px-3 py-2`} />
            <input required type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className={`border ${theme.border} rounded-lg px-3 py-2`} />
            <input required placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className={`sm:col-span-2 border ${theme.border} rounded-lg px-3 py-2`} />
            <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={`sm:col-span-2 border ${theme.border} rounded-lg px-3 py-2`} />
            <button type="submit" className={`${theme.primaryBg} ${theme.primaryHover} text-white font-semibold py-2 rounded-lg cursor-pointer`}>
              + Add Product
            </button>
          </form>
        </div>

        <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-6 shadow-sm`}>
          <h2 className={`text-lg font-bold font-serif ${theme.primaryText} mb-4`}>Manage Products</h2>
          <div className="space-y-2 text-xs">
            {products.map((p) => (
              <div key={p._id} className={`${theme.softBg} border ${theme.border} rounded-lg px-4 py-2.5 flex items-center justify-between gap-2`}>
                <div className="min-w-0">
                  <p className={`font-semibold ${theme.primaryText} truncate`}>{p.name}</p>
                  <p className={theme.mutedText}>{p.category} • INR {p.price} • Stock: {p.stock}</p>
                </div>
                <button onClick={() => handleDeleteProduct(p._id)} className="text-red-600 hover:underline font-semibold cursor-pointer shrink-0">
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-6 shadow-sm`}>
          <h2 className={`text-lg font-bold font-serif ${theme.primaryText} mb-4`}>Manage Orders</h2>
          <div className="space-y-3 text-xs">
            {orders.map((o) => (
              <div key={o._id} className={`${theme.softBg} border ${theme.border} rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
                <div>
                  <p className={`font-semibold ${theme.primaryText}`}>
                    #{o._id.slice(-6).toUpperCase()} • {o.customerName}
                  </p>
                  <p className={theme.mutedText}>
                    {o.phone} • {o.items?.length} item(s) • INR {Number(o.totalAmount).toLocaleString('en-IN')}
                  </p>
                </div>
                <select
                  value={o.status}
                  onChange={(e) => handleStatusChange(o._id, e.target.value)}
                  className={`bg-white border ${theme.border} rounded-md px-3 py-1.5 text-xs font-medium`}
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Admin