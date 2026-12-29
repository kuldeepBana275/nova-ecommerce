import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../api/axiosInstance'
import { ENDPOINTS } from '../api/endpoints'
import { theme } from '../theme'
import Loader from '../components/Loader'

const Products = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true)
      try {
        console.log('[Products] Fetching product id:', id)
        const allRes = await api.get(ENDPOINTS.PRODUCTS)
        const list = Array.isArray(allRes.data) ? allRes.data : allRes.data.products || []

        if (id) {
          const { data } = await api.get(ENDPOINTS.PRODUCT_BY_ID(id))
          const current = data.product || data
          setProduct(current)
          setRelated(list.filter((p) => p._id !== current._id).slice(0, 4))
        } else {
          const current = list[0] || null
          setProduct(current)
          setRelated(list.slice(1, 5))
        }
      } catch (err) {
        console.log('[Products] Error:', err)
        toast.error('Product not found')
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  const addToLocalCart = (item) => {
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]')
    const found = existingCart.find((p) => p._id === item._id)
    const updated = found
      ? existingCart.map((p) =>
          p._id === item._id ? { ...p, quantity: (Number(p.quantity) || 1) + 1 } : p
        )
      : [...existingCart, { ...item, quantity: 1 }]
    localStorage.setItem('cart', JSON.stringify(updated))
    console.log('[Products] Cart updated:', updated)
  }

  const handleAddToCart = () => {
    addToLocalCart(product)
    toast.success(`${product.name} added to cart`)
  }

  const handleBuyNow = () => {
    console.log('[Products] Buy Now clicked:', product._id)
    addToLocalCart(product)
    navigate('/cart')
  }

  if (loading) return <Loader text="Loading product details..." />
  if (!product) {
    return (
      <div className={`${theme.bg} py-12 text-center`}>
        <p className={`text-sm ${theme.mutedText} mb-3`}>Product not found</p>
        <Link to="/listing" className={`${theme.accentText} text-xs font-semibold underline`}>
          Back to Products
        </Link>
      </div>
    )
  }

  return (
    <div className={`${theme.bg} py-6 px-4`}>
      <div className="max-w-6xl mx-auto">
        <Link to="/listing" className={`inline-block text-xs font-semibold ${theme.accentText} hover:underline mb-4`}>
          ← Back to Listing
        </Link>

        <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-5 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center`}>
          <div className={`md:col-span-5 ${theme.softBg} rounded-xl p-6 flex items-center justify-center`}>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-72 object-contain rounded"
            />
          </div>

          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              <span className={`inline-block text-[10px] font-semibold uppercase tracking-widest ${theme.accentText} ${theme.softBg} px-2.5 py-1 rounded-full`}>
                {product.category || 'Collection'}
              </span>
              <h1 className={`text-2xl sm:text-3xl font-bold font-serif ${theme.primaryText} mt-2`}>
                {product.name}
              </h1>
              <p className={`text-xl font-bold ${theme.accentText} mt-2`}>
                INR {Number(product.price).toLocaleString('en-IN')}
              </p>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mt-3">
                {product.description || 'Thoughtfully sourced everyday essential built for reliable daily use and clean style.'}
              </p>

              <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-stone-200 text-xs">
                <div className={`${theme.bg} rounded-lg p-2.5 border ${theme.border}`}>
                  <p className="font-semibold">Free Delivery</p>
                  <p className="text-stone-500 text-[11px]">No hidden charges</p>
                </div>
                <div className={`${theme.bg} rounded-lg p-2.5 border ${theme.border}`}>
                  <p className="font-semibold">In Stock</p>
                  <p className="text-stone-500 text-[11px]">{product.stock ?? 20} available</p>
                </div>
                <div className={`${theme.bg} rounded-lg p-2.5 border ${theme.border}`}>
                  <p className="font-semibold">Easy Returns</p>
                  <p className="text-stone-500 text-[11px]">7-day support</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              <button
                onClick={handleAddToCart}
                className={`${theme.primaryBg} ${theme.primaryHover} text-white text-xs font-semibold px-7 py-2.5 rounded-lg transition cursor-pointer`}
              >
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className={`${theme.accentBg} ${theme.accentHover} text-white text-xs font-semibold px-7 py-2.5 rounded-lg transition cursor-pointer`}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-8">
            <h2 className={`text-lg font-bold font-serif ${theme.primaryText} mb-4`}>
              You Might Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((item) => (
                <div
                  key={item._id}
                  className={`${theme.cardBg} border ${theme.border} rounded-xl p-3.5 shadow-sm flex flex-col justify-between`}
                >
                  <div>
                    <div className={`${theme.softBg} rounded-lg p-3 mb-3 flex items-center justify-center`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-32 object-contain rounded"
                      />
                    </div>
                    <h3 className={`text-sm font-semibold ${theme.primaryText} truncate`}>
                      {item.name}
                    </h3>
                    <p className={`text-xs font-bold ${theme.accentText} mt-1`}>
                      INR {Number(item.price).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <Link
                    to={`/products/${item._id}`}
                    className={`mt-3 block text-center ${theme.primaryBg} ${theme.primaryHover} text-white text-xs font-medium py-2 rounded-lg transition`}
                  >
                    View product
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Products