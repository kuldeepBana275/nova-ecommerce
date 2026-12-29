import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { theme } from '../theme'
import { TOKEN_KEY, USER_KEY } from '../api/endpoints'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem(USER_KEY) || 'null')

  const handleLogout = () => {
    console.log('[Navbar] Logging out user:', user?.email)
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    setMenuOpen(false)
    toast.success('Logged out successfully')
    navigate('/login')
  }

  const linkClass = ({ isActive }) =>
    isActive
      ? 'text-white font-semibold border-b-2 border-[#c2410c] pb-1'
      : 'text-stone-200 hover:text-white transition pb-1'

  const mobileLinkClass = ({ isActive }) =>
    isActive
      ? 'block py-2 text-amber-200 font-semibold border-b border-white/10'
      : 'block py-2 text-stone-200 hover:text-white border-b border-white/10'

  return (
    <header className={`${theme.primaryBg} text-white sticky top-0 z-50 shadow-sm`}>
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-wider font-serif">
          NOVA
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-sm">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/products" className={linkClass}>Products</NavLink>
          <NavLink to="/listing" className={linkClass}>Listing</NavLink>
          <NavLink to="/cart" className={linkClass}>Cart</NavLink>

          {user ? (
            <div className="flex items-center gap-3 ml-2">
              <Link to="/profile" className="text-xs font-medium text-amber-200 hover:underline">
                Hi, {user.name?.split(' ')[0]}
              </Link>
              <button
                onClick={handleLogout}
                className="text-xs border border-stone-400/60 hover:border-white px-3 py-1 rounded-md transition cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className={`ml-2 ${theme.accentBg} ${theme.accentHover} text-white text-xs font-medium px-3.5 py-1.5 rounded-md transition`}
            >
              Login
            </Link>
          )}
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-xl px-2 py-1 border border-white/30 rounded-md cursor-pointer"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#142a23] px-4 pb-4 text-sm">
          <NavLink to="/" onClick={() => setMenuOpen(false)} className={mobileLinkClass}>Home</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)} className={mobileLinkClass}>About</NavLink>
          <NavLink to="/products" onClick={() => setMenuOpen(false)} className={mobileLinkClass}>Products</NavLink>
          <NavLink to="/listing" onClick={() => setMenuOpen(false)} className={mobileLinkClass}>Listing</NavLink>
          <NavLink to="/cart" onClick={() => setMenuOpen(false)} className={mobileLinkClass}>Cart</NavLink>

          {user ? (
            <div className="flex items-center justify-between pt-3">
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="text-xs font-medium text-amber-200"
              >
                Hi, {user.name?.split(' ')[0]}
              </Link>
              <button
                onClick={handleLogout}
                className="text-xs border border-stone-400/60 px-3 py-1 rounded-md cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className={`mt-3 block text-center ${theme.accentBg} ${theme.accentHover} text-white text-xs font-medium px-3.5 py-2 rounded-md`}
            >
              Login
            </Link>
          )}
        </div>
      )}
    </header>
  )
}

export default Navbar