import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../api/axiosInstance'
import { ENDPOINTS } from '../api/endpoints'
import { theme } from '../theme'
import Loader from '../components/Loader'

const ProductListing = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        console.log('[ProductListing] Fetching products...')
        const { data } = await api.get(ENDPOINTS.PRODUCTS)
        const list = Array.isArray(data) ? data : data.products || []
        console.log('[ProductListing] Total loaded:', list.length)
        setProducts(list)
      } catch (err) {
        console.log('[ProductListing] Error:', err)
        toast.error('Unable to fetch products')
        setProducts([])
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const categories = ['All', ...new Set(products.map((p) => p.category).filter(Boolean))]

  const filteredProducts = products.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory
    const matchesSearch = item.name?.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className={`${theme.bg} min-h-[calc(100vh-140px)] py-8 px-4`}>
      <div className="max-w-5xl mx-auto">
        <div className="mb-5">
          <input
            type="text"
            placeholder="Product search"
            value={search}
            onChange={(e) => {
              console.log('[ProductListing] Search:', e.target.value)
              setSearch(e.target.value)
            }}
            className={`w-full ${theme.cardBg} border ${theme.border} rounded-xl px-4 py-2.5 text-sm ${theme.primaryText} placeholder:text-stone-400 outline-none focus:${theme.primaryBorder} transition`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                console.log('[ProductListing] Category:', cat)
                setSelectedCategory(cat)
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                selectedCategory === cat
                  ? `${theme.primaryBg} text-white`
                  : `${theme.cardBg} text-stone-700 border ${theme.border} hover:${theme.primaryBorder}`
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className={`text-xs ${theme.mutedText} mb-4`}>
          {filteredProducts.length} products
        </p>

        {loading ? (
          <Loader text="Loading catalog..." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {filteredProducts.map((item) => (
              <div
                key={item._id}
                className={`${theme.cardBg} border ${theme.border} rounded-xl p-3.5 shadow-sm flex flex-col justify-between`}
              >
                <div>
                  <div className={`${theme.softBg} rounded-lg p-4 mb-3 flex items-center justify-center`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-36 object-contain rounded"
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
        )}
      </div>
    </div>
  )
}

export default ProductListing