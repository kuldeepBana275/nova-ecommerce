import { Link } from 'react-router-dom'
import { theme } from '../theme'

const About = () => {
  return (
    <div className={`${theme.bg} min-h-[calc(100vh-140px)] py-8 px-4`}>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-6 sm:p-10 shadow-sm`}>
          <p className={`text-[11px] font-semibold uppercase tracking-widest ${theme.accentText} mb-2`}>
            About NOVA
          </p>
          <h1 className={`text-3xl sm:text-4xl font-bold font-serif ${theme.primaryText} leading-tight`}>
            Crafted with Intention, Made for Everyday Life.
          </h1>
          <p className="text-sm text-stone-600 leading-relaxed max-w-3xl mt-4">
            NOVA Store started with a straightforward idea: online shopping should feel calm, clear, and trustworthy. Instead of cluttered layouts and confusing prices, we bring together useful everyday products in one clean storefront—backed by real-time inventory, honest INR pricing, and dependable delivery.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-stone-200">
            <div>
              <p className={`text-2xl font-bold font-serif ${theme.primaryText}`}>12+</p>
              <p className={`text-xs ${theme.mutedText} mt-0.5`}>Curated Products</p>
            </div>
            <div>
              <p className={`text-2xl font-bold font-serif ${theme.primaryText}`}>6</p>
              <p className={`text-xs ${theme.mutedText} mt-0.5`}>Core Categories</p>
            </div>
            <div>
              <p className={`text-2xl font-bold font-serif ${theme.primaryText}`}>Free</p>
              <p className={`text-xs ${theme.mutedText} mt-0.5`}>All-India Shipping</p>
            </div>
            <div>
              <p className={`text-2xl font-bold font-serif ${theme.primaryText}`}>24×7</p>
              <p className={`text-xs ${theme.mutedText} mt-0.5`}>Order Access</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className={`${theme.cardBg} border ${theme.border} rounded-xl p-5 shadow-sm`}>
            <p className={`text-xs font-bold uppercase ${theme.accentText} mb-2`}>01 • Quality First</p>
            <p className="text-xs text-stone-600 leading-relaxed">
              Every item is selected for practical utility, sturdy build, and clean aesthetics that last beyond trends.
            </p>
          </div>
          <div className={`${theme.cardBg} border ${theme.border} rounded-xl p-5 shadow-sm`}>
            <p className={`text-xs font-bold uppercase ${theme.accentText} mb-2`}>02 • Honest Pricing</p>
            <p className="text-xs text-stone-600 leading-relaxed">
              What you see on the product card is what you pay at checkout—zero hidden fees or surprise markups.
            </p>
          </div>
          <div className={`${theme.cardBg} border ${theme.border} rounded-xl p-5 shadow-sm`}>
            <p className={`text-xs font-bold uppercase ${theme.accentText} mb-2`}>03 • Seamless Cart</p>
            <p className="text-xs text-stone-600 leading-relaxed">
              Instant quantity updates, automatic local sync, and one-click Buy Now directly to checkout.
            </p>
          </div>
          <div className={`${theme.cardBg} border ${theme.border} rounded-xl p-5 shadow-sm`}>
            <p className={`text-xs font-bold uppercase ${theme.accentText} mb-2`}>04 • Safe Accounts</p>
            <p className="text-xs text-stone-600 leading-relaxed">
              Protected user authentication with encrypted passwords and secure order history on your profile.
            </p>
          </div>
        </div>

        <div className={`${theme.softBg} border ${theme.border} rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4`}>
          <div>
            <h2 className={`text-xl font-bold font-serif ${theme.primaryText}`}>
              Built on a Modern Full-Stack Foundation
            </h2>
            <p className="text-xs text-stone-600 mt-1 max-w-xl">
              Powered by React.js, Tailwind CSS, Axios, Node.js, Express, and MongoDB for fast browsing and reliable order management.
            </p>
          </div>
          <Link
            to="/listing"
            className={`${theme.primaryBg} ${theme.primaryHover} text-white text-xs font-semibold px-6 py-2.5 rounded-lg transition shrink-0`}
          >
            Explore Products
          </Link>
        </div>
      </div>
    </div>
  )
}

export default About