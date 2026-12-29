import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../api/axiosInstance'
import { ENDPOINTS } from '../api/endpoints'
import { theme } from '../theme'
import Loader from '../components/Loader'

const Home = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    const loadProducts = async () => {
      try {
        console.log('home: loading products')
        const res = await api.get(ENDPOINTS.PRODUCTS)
        console.log('home: api data', res.data)

        const list = Array.isArray(res.data) ? res.data : res.data.products || []
        console.log('home: products count', list.length)
        setProducts(list)
      } catch (err) {
        console.log('home: fetch failed', err)
        toast.error('Failed to load products')
        setProducts([])
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  const categories = ['All', ...new Set(products.map((p) => p.category).filter(Boolean))]

  const filteredProducts = products.filter((item) => {
    const matchCategory = selectedCategory === 'All' || item.category === selectedCategory
    const matchSearch = item.name?.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  })

  const handleCategoryChange = (cat) => {
    console.log('home: category changed to', cat)
    setSelectedCategory(cat)
  }

  const handleSearchChange = (e) => {
    console.log('home: search text', e.target.value)
    setSearch(e.target.value)
  }

  const handleProductClick = (item) => {
    console.log('home: product clicked', item._id, item.name)
  }

  return (
    <div className={`${theme.bg} text-[#1a362d]`}>
      <section className="max-w-6xl mx-auto px-4 pt-6 pb-4">
        <div className="bg-[#f2efe9] border border-stone-200 rounded-2xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#c2410c] mb-2">
              NOVA Store
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold font-serif leading-tight text-[#1a362d]">
              Everyday Finds.
              <br />
              Thoughtfully Chosen.
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed max-w-md">
              Explore our curated collection directly from the store—clean design, fair INR pricing, and reliable doorstep delivery.
            </p>

            <div className="flex flex-wrap gap-3 mt-5">
              <a
                href="#shop"
                onClick={() => console.log('home: shop now clicked')}
                className="bg-[#1a362d] hover:bg-[#142a23] text-white text-xs font-semibold px-6 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
              >
                Shop Now
              </a>
              <Link
                to="/listing"
                onClick={() => console.log('home: view all products clicked')}
                className="bg-[#c2410c] hover:bg-[#a6360a] text-white text-xs font-semibold px-6 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
              >
                View All Products
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 mt-7 pt-5 border-t border-stone-300/70 text-xs">
              <div>
                <p className="font-bold text-sm text-[#1a362d]">{products.length || 12}+</p>
                <p className="text-stone-500">Products</p>
              </div>
              <div>
                <p className="font-bold text-sm text-[#1a362d]">Free</p>
                <p className="text-stone-500">Shipping</p>
              </div>
              <div>
                <p className="font-bold text-sm text-[#1a362d]">Secure</p>
                <p className="text-stone-500">JWT Checkout</p>
              </div>
            </div>
          </div>

          {products[0]?.image && (
            <div className="flex justify-center">
              <div className="group bg-white border border-stone-200 rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 max-w-sm w-full">
                <div className="bg-[#f2efe9] rounded-xl p-4 flex items-center justify-center overflow-hidden">
                  <img
                    src={products[0].image}
                    alt={products[0].name}
                    className="w-full h-56 object-contain rounded-lg transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="min-w-0 pr-2">
                    <p className="text-xs font-semibold text-[#1a362d] truncate">
                      {products[0].name}
                    </p>
                    <p className="text-xs font-bold text-[#c2410c]">
                      INR {Number(products[0].price).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <Link
                    to={`/products/${products[0]._id}`}
                    onClick={() => handleProductClick(products[0])}
                    className="bg-[#1a362d] hover:bg-[#c2410c] text-white text-[11px] font-semibold px-4 py-1.5 rounded-md shrink-0 transition-colors duration-300"
                  >
                    View
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold font-serif text-[#1a362d]">Shop by Category</h2>
          <Link to="/listing" className="text-xs font-semibold text-[#c2410c] hover:underline">
            See all →
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#1a362d] text-white shadow-sm'
                  : 'bg-white text-stone-700 border border-stone-200 hover:border-[#1a362d] hover:text-[#1a362d]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section id="shop" className="max-w-6xl mx-auto px-4 py-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-2xl font-bold font-serif text-[#1a362d]">Featured Products</h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Showing {filteredProducts.length} products from store
            </p>
          </div>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={handleSearchChange}
            className="w-full sm:w-72 bg-white border border-stone-200 rounded-lg px-3.5 py-2 text-xs text-[#1a362d] outline-none focus:border-[#1a362d] transition"
          />
        </div>

        {loading ? (
          <Loader text="Loading featured products..." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {filteredProducts.map((item) => (
              <div
                key={item._id}
                className="group bg-white border border-stone-200 hover:border-[#1a362d]/40 rounded-xl p-3.5 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  <div className="bg-[#f2efe9] rounded-lg p-3 mb-3 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-36 object-contain rounded transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
                    {item.category}
                  </p>
                  <h3 className="text-sm font-semibold text-[#1a362d] truncate mt-0.5">
                    {item.name}
                  </h3>
                  <p className="text-xs font-bold text-[#c2410c] mt-1">
                    INR {Number(item.price).toLocaleString('en-IN')}
                  </p>
                </div>

                <Link
                  to={`/products/${item._id}`}
                  onClick={() => handleProductClick(item)}
                  className="mt-3 block text-center bg-[#1a362d] group-hover:bg-[#c2410c] text-white text-xs font-semibold py-2 rounded-lg transition-colors duration-300"
                >
                  View product
                </Link>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-6">
          <Link
            to="/listing"
            onClick={() => console.log('home: browse full catalog clicked')}
            className="inline-block border border-[#1a362d] text-[#1a362d] hover:bg-[#1a362d] hover:text-white text-xs font-semibold px-6 py-2.5 rounded-lg transition-colors duration-300"
          >
            Browse Full Catalog
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#c2410c] mb-1">
                About NOVA
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif leading-snug text-[#1a362d]">
                Crafted with Intention, Made for Everyday Life.
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mt-3">
                NOVA was built to make everyday shopping simple, honest, and enjoyable. We focus on reliable products, transparent INR pricing, and smooth order tracking from cart to doorstep.
              </p>
              <Link
                to="/about"
                onClick={() => console.log('home: about link clicked')}
                className="inline-block mt-4 text-xs font-semibold text-[#c2410c] hover:underline"
              >
                Read our full story →
              </Link>
            </div>

            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#faf9f6] border border-stone-200 rounded-xl p-4 hover:border-[#1a362d]/40 transition">
                <p className="text-xs font-bold text-[#c2410c] uppercase mb-1">Quality First</p>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Every product is checked for durability, finish, and real everyday value before listing.
                </p>
              </div>
              <div className="bg-[#faf9f6] border border-stone-200 rounded-xl p-4 hover:border-[#1a362d]/40 transition">
                <p className="text-xs font-bold text-[#c2410c] uppercase mb-1">Free Shipping</p>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Clear INR pricing with zero hidden delivery fees or surprise charges at checkout.
                </p>
              </div>
              <div className="bg-[#faf9f6] border border-stone-200 rounded-xl p-4 hover:border-[#1a362d]/40 transition">
                <p className="text-xs font-bold text-[#c2410c] uppercase mb-1">Easy Checkout</p>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Fast cart updates, automatic subtotal calculation, and instant order confirmation.
                </p>
              </div>
              <div className="bg-[#faf9f6] border border-stone-200 rounded-xl p-4 hover:border-[#1a362d]/40 transition">
                <p className="text-xs font-bold text-[#c2410c] uppercase mb-1">Secure Accounts</p>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Protected with hashed passwords and token-based authentication for every order.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-8">
        <div className="bg-[#1a362d] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold font-serif">Ready to upgrade your everyday?</h3>
            <p className="text-xs text-stone-300 mt-1">
              Create your account to save details and track all your orders in one place.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/register"
              onClick={() => console.log('home: get started clicked')}
              className="bg-[#c2410c] hover:bg-[#a6360a] text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition-all duration-300"
            >
              Get Started
            </Link>
            <Link
              to="/about"
              onClick={() => console.log('home: our story clicked')}
              className="border border-stone-400 hover:border-white text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition-all duration-300"
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home