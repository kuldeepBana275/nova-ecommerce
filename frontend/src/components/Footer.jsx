import { Link } from 'react-router-dom'
import { theme } from '../theme'

const Footer = () => {
  return (
    <footer className={`${theme.primaryBg} text-stone-200 mt-8`}>
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-xs">
        <div>
          <h3 className="text-xl font-bold font-serif text-white mb-2">NOVA</h3>
          <p className="text-stone-300 leading-relaxed">
            Everyday finds thoughtfully chosen for clean design, reliable quality, and fair INR pricing.
          </p>
          <p className="text-stone-400 mt-3 text-[11px]">
            Open Mon – Sat, 9:00 AM – 8:00 PM
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white uppercase tracking-wider text-[11px] mb-3">
            Shop
          </h4>
          <ul className="space-y-2 text-stone-300">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/listing" className="hover:text-white transition">All Products</Link></li>
            <li><Link to="/products" className="hover:text-white transition">Featured Item</Link></li>
            <li><Link to="/cart" className="hover:text-white transition">Shopping Cart</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white uppercase tracking-wider text-[11px] mb-3">
            Account &amp; Info
          </h4>
          <ul className="space-y-2 text-stone-300">
            <li><Link to="/about" className="hover:text-white transition">About NOVA</Link></li>
            <li><Link to="/login" className="hover:text-white transition">Login</Link></li>
            <li><Link to="/register" className="hover:text-white transition">Create Account</Link></li>
            <li><Link to="/profile" className="hover:text-white transition">My Orders</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white uppercase tracking-wider text-[11px] mb-3">
            Contact Us
          </h4>
          <ul className="space-y-2 text-stone-300">
            <li>support@novastore.in</li>
            <li>+91 98765 43210</li>
            <li>Indore, Madhya Pradesh</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-stone-400">
          <p>© {new Date().getFullYear()} NOVA Store. All rights reserved.</p>
          <p>Free Shipping • Secure Checkout • Easy Returns</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer